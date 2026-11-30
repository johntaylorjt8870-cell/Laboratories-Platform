import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource/ibm-plex-sans-arabic/300.css";
import "@fontsource/ibm-plex-sans-arabic/400.css";
import "@fontsource/ibm-plex-sans-arabic/500.css";
import "@fontsource/ibm-plex-sans-arabic/600.css";
import "@fontsource/ibm-plex-sans-arabic/700.css";
import "katex/dist/katex.min.css";
import "./globals.css";

/**
 * التخطيط الجذري: <html> و<body> فقط — بلا رأس ولا تذييل.
 *
 * السبب: صفحتان مختلفتا الشكل تماماً تعيشان في موقع واحد:
 *   • (platform) — صفحات المنصة (رئيسية / صف / مادة) بالرأس والتذييل.
 *   • (lab)      — المخبر نفسه بملء الشاشة (Full Page) بشريط علوي فيه زر العودة.
 * لو وضعنا الرأس هنا لظهر فوق كل مخبر وأكل جزءاً من الشاشة.
 */
export const metadata: Metadata = {
  title: "مخبرنا التفاعلي | فيزياء وكيمياء",
  description:
    "منصة مخابر تفاعلية وحركية مع شروحات وافية وتجارب من الحياة الواقعية لمادتي الفيزياء والكيمياء للصفوف السابع والثامن والتاسع.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  );
}
