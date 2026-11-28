import Link from "next/link";
import { BrandMark } from "./Illustrations";
import { Tex } from "./Tex";
import { WhatsAppPill } from "./WhatsApp";

export function SiteHeader() {
  return (
    <header className="relative z-20">
      {/* الشريط العلوي: التواصل */}
      <div className="relative overflow-hidden bg-gradient-to-l from-emerald-950 via-emerald-900 to-teal-900">
        <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.35)_1px,transparent_0)] [background-size:18px_18px]" />
        <div className="pointer-events-none absolute -top-10 left-1/3 size-32 rounded-full bg-lime-300/20 blur-2xl" />
        <div className="relative mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-2.5 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-lime-200 to-emerald-300 text-lg font-bold text-emerald-950 ring-2 ring-white/30">
              س
            </span>
            <div className="leading-tight">
              <p className="text-[11px] font-light text-emerald-100/80">للتواصل والاستفسار</p>
              <p className="text-sm font-semibold text-white sm:text-base">المهندس سومر شاهين</p>
            </div>
          </div>
          <div className="hidden items-center gap-2 text-emerald-100/70 md:flex">
            <Tex tex="E=mc^2" />
            <span className="opacity-40">•</span>
            <Tex tex="2H_2+O_2\rightarrow 2H_2O" />
          </div>
          <WhatsAppPill />
        </div>
      </div>

      {/* شريط التنقل */}
      <div className="border-b border-emerald-900/10 bg-white/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/" className="group flex items-center gap-3">
            <BrandMark className="size-11 transition group-hover:rotate-6 group-hover:scale-105" />
            <span className="leading-tight">
              <span className="block text-lg font-bold text-emerald-950">مخبرنا التفاعلي</span>
              <span className="block text-xs text-emerald-800/70">فيزياء • كيمياء</span>
            </span>
          </Link>
          <nav className="flex items-center gap-1 text-sm font-medium text-emerald-900">
            <Link href="/" className="rounded-full px-4 py-2 transition hover:bg-emerald-100">
              الرئيسية
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
