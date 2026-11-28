import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource/ibm-plex-sans-arabic/300.css";
import "@fontsource/ibm-plex-sans-arabic/400.css";
import "@fontsource/ibm-plex-sans-arabic/500.css";
import "@fontsource/ibm-plex-sans-arabic/600.css";
import "@fontsource/ibm-plex-sans-arabic/700.css";
import "katex/dist/katex.min.css";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "مخبرنا التفاعلي | فيزياء وكيمياء",
  description:
    "منصة مخابر تفاعلية وحركية مع شروحات وافية وتجارب من الحياة الواقعية لمادتي الفيزياء والكيمياء للصفوف السابع والثامن والتاسع.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-screen font-sans antialiased">
        <SiteHeader />
        <div className="relative">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
