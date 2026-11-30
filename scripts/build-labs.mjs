#!/usr/bin/env node
/**
 * يبني كل المخابر المضمنة (Vite) وينسخ مخرجاتها إلى public/labs/
 *
 * المخابر تُكتشف تلقائياً من جذر المستودع (انظر scripts/lab-dirs.mjs):
 * أي مجلد فيه package.json + src/ + vite.config.* يُبنى بدون تسجيل يدوي.
 * مجلدات المخابر نفسها تبقى كما هي بدون تعديل — تُبنى إلى dist/index.html
 * ثم تُنسخ إلى public/labs/ ليتولى Next.js نسخها إلى out/ أثناء next build.
 *
 * الاستخدام:
 *   npm run build:labs                  → كل المخابر
 *   npm run build:labs -- --only=7th-l3-lab   → مخبر محدّد (أو أكثر بفاصلة)
 *
 * وفي الـ CI: نفس الأمر قبل npm run build
 */

import { existsSync, mkdirSync, cpSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { listLabDirs, readRegisteredFolders } from "./lab-dirs.mjs";

const ROOT = process.cwd();

function run(cmd, args, cwd) {
  console.log(`\n▶ ${cmd} ${args.join(" ")} (في ${cwd})`);
  const r = spawnSync(cmd, args, { cwd, stdio: "inherit", shell: false });
  if (r.status !== 0) {
    console.error(`✖ فشل: ${cmd} ${args.join(" ")} داخل ${cwd}`);
    process.exit(r.status ?? 1);
  }
}

/* ---- 1) الاكتشاف + مطابقة السجلّ (src/lib/data.ts) ---- */

const discovered = listLabDirs(ROOT);
const registered = readRegisteredFolders(ROOT);

const registeredButMissing = registered.filter((f) => !discovered.includes(f));
if (registeredButMissing.length > 0) {
  console.error(
    `\n✖ مخابر مسجّلة في src/lib/data.ts لكن مجلداتها غير موجودة في جذر المستودع:\n   - ${registeredButMissing.join(
      "\n   - ",
    )}\n  أصلح اسم folder في السجلّ أو أضف مجلد المخبر.`,
  );
  process.exit(1);
}

const onlyArg = process.argv.find((arg) => arg.startsWith("--only="));
const only = onlyArg
  ? onlyArg
      .slice("--only=".length)
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
  : null;

let labs = discovered;
if (only) {
  const unknown = only.filter((name) => !discovered.includes(name));
  if (unknown.length > 0) {
    console.error(
      `✖ لا يوجد مخبر بالاسم: ${unknown.join(", ")}\n  المتاح: ${discovered.join(", ")}`,
    );
    process.exit(1);
  }
  labs = only;
}

console.log(`\nمخابر مكتشفة في جذر المستودع: ${discovered.join(", ") || "(لا شيء)"}`);
console.log(`سيُبنى الآن: ${labs.join(", ") || "(لا شيء)"}`);

/* ---- 2) البناء والنسخ ---- */

for (const lab of labs) {
  const labDir = join(ROOT, lab);
  const pkgJson = join(labDir, "package.json");
  if (!existsSync(pkgJson)) {
    console.log(`— تخطي ${lab}: لا يوجد package.json`);
    continue;
  }

  console.log(`\n=== بناء المخبر: ${lab} ===`);

  // تثبيت اعتماديات المخبر
  run("npm", ["ci", "--no-audit", "--no-fund"], labDir);

  // بناء المخبر (Vite + singlefile → dist/index.html)
  run("npm", ["run", "build"], labDir);

  const distHtml = join(labDir, "dist", "index.html");
  if (!existsSync(distHtml)) {
    console.error(`✖ لم يُعثر على ${distHtml} بعد البناء — محتويات dist:`);
    try {
      console.log(readdirSync(join(labDir, "dist")));
    } catch {}
    process.exit(1);
  }

  const destDir = join(ROOT, "public", "labs", lab);
  mkdirSync(destDir, { recursive: true });
  const dest = join(destDir, "index.html");
  cpSync(distHtml, dest);
  const sz = statSync(dest).size;
  console.log(`✓ نُسخ إلى public/labs/${lab}/index.html (${(sz / 1024).toFixed(1)} KB)`);
}

/* ---- 3) تنبيهات السجلّ ---- */

const unregistered = discovered.filter((f) => !registered.includes(f));
if (unregistered.length > 0) {
  console.warn(
    `\n⚠ مخابر مبنيّة لكن بلا بطاقة في المنصة (أضفها إلى READY_LABS أو EXTRA_LABS في src/lib/data.ts):\n   - ${unregistered.join(
      "\n   - ",
    )}`,
  );
}

console.log("\n✓ اكتمل بناء المخابر المضمنة");
