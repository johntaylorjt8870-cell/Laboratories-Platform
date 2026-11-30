#!/usr/bin/env node
/**
 * يبني كل المخابر المضمنة (Vite) وينسخ مخرجاتها إلى public/labs/
 * المجلدات مصدرها كما هي بدون تعديل — فقط نبنيها كـ dist/index.html
 * ثم تنسخ إلى public ليتولى Next.js نسخها إلى out/ أثناء next build
 *
 * الاستخدام محلياً:
 *   npm run build:labs
 *   npm run build
 *
 * وفي الـ CI: نفس الأمر قبل npm run build
 */

import { existsSync, mkdirSync, cpSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const LABS = [
  // نحتفظ بالاسم الأصلي كما رُفع: 7th-l3-lab
  "7th-l3-lab",
  "8th-U2-L3-lab",
  // كيمياء الصف الثامن — الوحدة الأولى، الدرس الأول (الذرّة والعنصر)
  "8th-Chem-U1-L1-Lab",
];

function run(cmd, args, cwd) {
  console.log(`\n▶ ${cmd} ${args.join(" ")} (في ${cwd})`);
  const r = spawnSync(cmd, args, { cwd, stdio: "inherit", shell: false });
  if (r.status !== 0) {
    console.error(`✖ فشل: ${cmd} ${args.join(" ")} داخل ${cwd}`);
    process.exit(r.status ?? 1);
  }
}

for (const lab of LABS) {
  const labDir = join(process.cwd(), lab);
  if (!existsSync(labDir)) {
    console.log(`— تخطي ${lab}: المجلد غير موجود`);
    continue;
  }
  const pkgLock = join(labDir, "package-lock.json");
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

  const destDir = join(process.cwd(), "public", "labs", lab);
  mkdirSync(destDir, { recursive: true });
  const dest = join(destDir, "index.html");
  cpSync(distHtml, dest);
  const sz = statSync(dest).size;
  console.log(`✓ نُسخ إلى public/labs/${lab}/index.html (${(sz / 1024).toFixed(1)} KB)`);
}

console.log("\n✓ اكتمل بناء جميع المخابر المضمنة");
