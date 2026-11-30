import type { ReactNode } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

/**
 * مجموعة صفحات المنصة: كل ما هو تصفّح (رئيسية، اختيار الصف، قائمة المخابر)
 * يظهر بالرأس والتذييل المعتاد.
 *
 * مجلد (platform) لا يظهر في الرابط — المسارات تبقى كما هي تماماً.
 */
export default function PlatformLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <div className="relative">{children}</div>
      <SiteFooter />
    </>
  );
}
