import type { NextConfig } from "next";

/**
 * نشر ثابت بالكامل (Static Export) على GitHub Pages:
 * لا خادم، لا قاعدة بيانات، لا API، ولا تسجيل دخول — ملفات HTML/CSS/JS فقط.
 *
 * NEXT_PUBLIC_BASE_PATH:
 *   - على GitHub Pages = "/<اسم المستودع>"  (مثال: /Laboratories-Platform)
 *   - محلياً = فارغ، فيعمل الموقع على http://localhost:3000
 */
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");

const nextConfig: NextConfig = {
  // يبني مجلد out/ يحتوي موقعاً ثابتاً قابلاً للرفع كما هو.
  output: "export",

  // يجعل كل صفحة مجلداً مع index.html → روابط نظيفة تعمل على GitHub Pages.
  trailingSlash: true,

  basePath,
  assetPrefix: basePath || undefined,

  images: {
    // لا يوجد مُحسِّن صور على استضافة ثابتة.
    unoptimized: true,
  },
};

export default nextConfig;
