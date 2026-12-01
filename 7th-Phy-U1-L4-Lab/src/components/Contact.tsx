import { ArrowUpLeft, ShieldCheck, Sparkles } from "lucide-react";
import { cn } from "@/utils/cn";

const PHONE_LOCAL = "0930215022";
const PHONE_INTL = "963930215022";
const MSG = "السلام عليكم م. سومر 🌿 أتواصل معك من «مختبر العمل والاستطاعة».";
export const WA_URL = `https://wa.me/${PHONE_INTL}?text=${encodeURIComponent(MSG)}`;

/** شعار واتساب (أيقونة مرسومة بمسار SVG) داخل دائرة خضراء متدرجة */
export function WhatsAppLogo({ size = 44, className, ring }: { size?: number; className?: string; ring?: boolean }) {
  return (
    <span className={cn("relative inline-flex shrink-0", ring && "pulse-ring", className)} style={{ width: size, height: size }}>
      <svg viewBox="0 0 48 48" width={size} height={size} role="img" aria-label="واتساب">
        <defs>
          <linearGradient id="wa-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#5df08f" />
            <stop offset="0.55" stopColor="#25d366" />
            <stop offset="1" stopColor="#0f9d58" />
          </linearGradient>
        </defs>
        <circle cx="24" cy="24" r="23" fill="url(#wa-g)" />
        <circle cx="24" cy="24" r="22.2" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="1.2" />
        <g transform="translate(9.6 9.6) scale(1.2)" fill="#fff">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </g>
      </svg>
    </span>
  );
}

/** شريط علوي أنيق */
export function TopContactBar() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-l from-forest-950 via-forest-900 to-forest-800 text-white">
      <div aria-hidden className="pointer-events-none absolute -start-10 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-wa/15 blur-2xl" />
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
      <div className="relative mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2.5">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-sand-200 to-sand-400 text-sm font-extrabold text-forest-950 ring-2 ring-white/30">م.س</span>
          <div className="leading-tight">
            <div className="flex items-center gap-1.5 text-[15px] font-bold">
              المهندس سومر شاهين
              <ShieldCheck className="h-4 w-4 text-sand-300" aria-hidden />
            </div>
            <div className="text-[12px] text-forest-200">للاستفسار والدعم التعليمي — تواصل مباشر</div>
          </div>
        </div>
        <a
          href={WA_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`فتح محادثة واتساب مع المهندس سومر شاهين على الرقم ${PHONE_LOCAL}`}
          className="group relative flex items-center gap-3 overflow-hidden rounded-full bg-white/10 py-1 ps-1 pe-4 ring-1 ring-white/25 backdrop-blur transition hover:bg-white/20"
        >
          <WhatsAppLogo size={38} ring />
          <span className="flex flex-col leading-tight">
            <span className="text-[11px] text-forest-200">راسلني عبر واتساب</span>
            <span dir="ltr" className="kx text-[17px] font-bold tracking-wider text-white">
              {PHONE_LOCAL}
            </span>
          </span>
          <ArrowUpLeft className="h-4 w-4 text-wa transition group-hover:-translate-y-0.5 group-hover:-translate-x-0.5" aria-hidden />
        </a>
      </div>
    </div>
  );
}

/** بطاقة ختامية كبيرة */
export function BottomContactCard() {
  return (
    <footer className="relative mt-14 overflow-hidden bg-gradient-to-br from-forest-950 via-forest-900 to-forest-700 text-white">
      <svg aria-hidden className="pointer-events-none absolute inset-x-0 -top-px w-full text-forest-50" viewBox="0 0 1440 60" preserveAspectRatio="none" height="40">
        <path d="M0 0H1440V20C1200 60 960 0 720 22C480 44 240 56 0 20Z" fill="currentColor" />
      </svg>
      <div aria-hidden className="pointer-events-none absolute -end-24 top-10 h-72 w-72 rounded-full border border-white/10" />
      <div aria-hidden className="pointer-events-none absolute -end-12 top-22 h-48 w-48 rounded-full border border-white/10" />
      <div aria-hidden className="pointer-events-none absolute -start-16 bottom-0 h-64 w-64 rounded-full bg-wa/15 blur-3xl" />

      <div className="relative mx-auto max-w-5xl px-4 pb-10 pt-20">
        <div className="grid items-center gap-8 rounded-[2rem] border border-white/15 bg-white/[0.07] p-6 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] backdrop-blur-md sm:p-9 md:grid-cols-[auto_1fr_auto]">
          <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-sand-100 via-sand-200 to-sand-400 p-1 shadow-xl ring-4 ring-white/20 md:mx-0">
            <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-forest-900 text-center">
              <span className="text-2xl font-extrabold text-sand-200">م.س</span>
              <span className="text-[10px] tracking-widest text-forest-200">ENGINEER</span>
            </div>
          </div>

          <div className="text-center md:text-start">
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-sand-200 ring-1 ring-white/20">
              <Sparkles className="h-3.5 w-3.5" aria-hidden /> لأي سؤال أو ملاحظة حول المختبر
            </div>
            <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl">المهندس سومر شاهين</h2>
            <p className="mt-1 text-forest-100">يسعدني تواصلك — اضغط على الزر لبدء محادثة واتساب مباشرة.</p>
          </div>

          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`فتح محادثة واتساب مع المهندس سومر شاهين على الرقم ${PHONE_LOCAL}`}
            className="group relative mx-auto flex items-center gap-4 overflow-hidden rounded-3xl bg-gradient-to-br from-[#2be07a] to-wa-dark p-3 pe-6 shadow-[0_18px_36px_-14px_rgba(37,211,102,0.8)] ring-1 ring-white/30 transition hover:-translate-y-1 hover:shadow-[0_24px_44px_-14px_rgba(37,211,102,0.95)] sheen md:mx-0"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-inner">
              <WhatsAppLogo size={52} />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-sm font-semibold text-white/90">ابدأ المحادثة على واتساب</span>
              <span dir="ltr" className="kx mt-0.5 text-[26px] font-extrabold tracking-wider text-white drop-shadow">
                {PHONE_LOCAL}
              </span>
            </span>
          </a>
        </div>

        <p className="mt-8 text-center text-sm leading-7 text-forest-200">
          مختبر «العمل والاستطاعة» — الدرس الرابع، الوحدة الأولى · الفيزياء والكيمياء للصف السابع
          <br />
          <span className="text-forest-300/90">صُنع بعناية 🌿 ليتعلّم الفيزياء بالتجربة والفهم.</span>
        </p>
      </div>
    </footer>
  );
}
