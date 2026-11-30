import { defineConfig, globalIgnores } from "eslint/config";
import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import { listLabDirs } from "./scripts/lab-dirs.mjs";

// مجلدات المخابر مشاريع Vite مستقلة باعتمادياتها الخاصة — تُكتشف تلقائياً
// فتُستثنى من فحص المنصة بدون الحاجة لإضافة اسم كل مخبر جديد هنا.
const labIgnores = listLabDirs().map((dir) => `${dir}/**`);

export default defineConfig([
  // Keep the starter on the flat config export that actually runs under the pinned ESLint/Next toolchain.
  ...nextCoreWebVitals,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "public/labs/**",
    ...labIgnores,
  ]),
]);
