import Link from "next/link";
import { AtomIllustration } from "@/components/Illustrations";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata = {
  title: "الصفحة غير موجودة | مخبرنا التفاعلي",
};

/**
 * صفحة 404: تُرسم داخل التخطيط الجذري فقط (بلا رأس ولا تذييل)،
 * لذلك نضع إطار المنصة هنا يدوياً لتبقى التجربة متناسقة.
 */
export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex max-w-3xl flex-col items-center px-4 py-20 text-center sm:px-6">
        <AtomIllustration className="w-40 anim-float" />
        <p className="mt-8 rounded-full bg-emerald-100 px-4 py-1 text-xs font-semibold text-emerald-800">
          404
        </p>
        <h1 className="mt-4 text-3xl font-bold text-emerald-950 sm:text-4xl">
          هذه الصفحة غير موجودة
        </h1>
        <p className="mt-3 max-w-md leading-8 text-emerald-900/70">
          ربما تغيّر الرابط أو حُذف المخبر. يمكنك العودة إلى الصفحة الرئيسية واختيار صفّك من جديد.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-emerald-900 px-6 py-3 font-semibold text-white transition hover:bg-emerald-800"
        >
          العودة إلى الرئيسية
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
