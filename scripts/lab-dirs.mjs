#!/usr/bin/env node
/**
 * مصدر واحد لاكتشاف مجلدات المخابر في المستودع.
 *
 * المخبر = أي مجلد في جذر المستودع يحوي package.json + src/ + vite.config.*
 * لذلك لا توجد قائمة يدوية تُحدَّث: أي مجلد مخبر جديد يُلتقط تلقائياً
 * من سكربت البناء (build-labs) ومن إعداد ESLint.
 *
 * يُستخدم من:
 *   • scripts/build-labs.mjs  — بناء كل المخابر ونسخها إلى public/labs
 *   • eslint.config.mjs       — استثناء المخابر من فحص المنصة
 */

import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

/** مجلدات المنصة نفسها — ليست مخابر. */
const SKIP = new Set([
  "node_modules",
  "src",
  "public",
  "scripts",
  "out",
  "dist",
  "build",
  "coverage",
  ".next",
  ".git",
  ".github",
]);

/** أسماء مجلدات المخابر الموجودة فعلاً في جذر المستودع (مرتّبة). */
export function listLabDirs(root = process.cwd()) {
  return readdirSync(root, { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isDirectory() && !entry.name.startsWith(".") && !SKIP.has(entry.name),
    )
    .map((entry) => entry.name)
    .filter((name) => {
      const dir = join(root, name);
      return (
        existsSync(join(dir, "package.json")) &&
        existsSync(join(dir, "src")) &&
        readdirSync(dir).some((file) => file.startsWith("vite.config"))
      );
    })
    .sort();
}

/**
 * أسماء المجلدات المسجّلة في src/lib/data.ts (الحقول folder: "…")،
 * أي المخابر التي لها بطاقة في المنصة. تُستعمل للتحقّق من تطابق
 * السجلّ مع المجلدات الموجودة.
 */
export function readRegisteredFolders(root = process.cwd()) {
  const file = join(root, "src", "lib", "data.ts");
  if (!existsSync(file)) return [];
  const text = readFileSync(file, "utf8");
  const found = [];
  for (const match of text.matchAll(/folder:\s*"([^"]+)"/g)) found.push(match[1]);
  return [...new Set(found)];
}
