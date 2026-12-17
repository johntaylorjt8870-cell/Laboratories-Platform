import { cn } from "@/utils/cn";

export const PHONE_LOCAL = "0930215022";
export const WA_LINK =
  "https://wa.me/963930215022?text=" +
  encodeURIComponent("مرحباً م. سومر، أتواصل معك بخصوص مختبر العناصر والمركّبات 🌿");

/** شعار واتساب: شارة خضراء متدرّجة وفقاعة محادثة بيضاء وسمّاعة */
export function WhatsAppLogo({ size = 44, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      className={cn("shrink-0 drop-shadow-[0_6px_10px_rgba(18,140,126,0.45)]", className)}
      role="img"
      aria-label="شعار واتساب"
    >
      <defs>
        <linearGradient id="wa-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5df08a" />
          <stop offset="55%" stopColor="#25d366" />
          <stop offset="100%" stopColor="#0e9f6e" />
        </linearGradient>
        <radialGradient id="wa-shine" cx="30%" cy="22%" r="60%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="1" y="1" width="46" height="46" rx="14" fill="url(#wa-g)" />
      <rect x="1" y="1" width="46" height="46" rx="14" fill="url(#wa-shine)" />
      <g transform="translate(8.4 8.4) scale(1.3)" fill="#fff">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
      </g>
    </svg>
  );
}

function WaButton({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <a
      href={WA_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="التواصل مع المهندس سومر شاهين عبر واتساب"
      className={cn(
        "group inline-flex items-center gap-3 rounded-full border border-white/30 bg-white/10 py-1.5 pe-5 ps-1.5 text-white backdrop-blur transition hover:bg-white/20 hover:shadow-[0_0_0_4px_rgba(37,211,102,0.25)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25d366]",
        className
      )}
    >
      {children}
    </a>
  );
}

/** الشريط العلوي: اسم المهندس + رابط واتساب */
export function TopRibbon() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-l from-forest-950 via-forest-900 to-forest-800 text-white">
      <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.12]" aria-hidden="true">
        <defs>
          <pattern id="hex" width="56" height="48" patternUnits="userSpaceOnUse" patternTransform="scale(0.9)">
            <path d="M14 0 L42 0 L56 24 L42 48 L14 48 L0 24 Z" fill="none" stroke="#9fe5c3" strokeWidth="1.2" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hex)" />
      </svg>
      <div className="relative mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-2.5 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-forest-300 to-forest-500 text-lg font-bold text-forest-950 ring-2 ring-white/30">
            م
          </span>
          <div className="leading-tight">
            <div className="text-[11px] font-semibold tracking-wide text-forest-200">إشراف وتصميم المختبر التفاعلي</div>
            <div className="text-[15px] font-bold">المهندس سومر شاهين</div>
          </div>
        </div>
        <WaButton>
          <span className="rounded-full [animation:var(--animate-pulse-ring)]">
            <WhatsAppLogo size={38} />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-[11px] font-semibold text-forest-100">تواصل عبر واتساب</span>
            <span dir="ltr" className="num text-lg font-bold tracking-wider">{PHONE_LOCAL}</span>
          </span>
        </WaButton>
      </div>
    </div>
  );
}

/** التذييل: بطاقة كبيرة جذّابة */
export function BottomContact() {
  return (
    <footer className="relative mt-16 overflow-hidden bg-gradient-to-br from-forest-950 via-forest-900 to-forest-800 text-white">
      <svg className="pointer-events-none absolute -top-10 end-0 h-72 w-72 opacity-20" viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r="80" fill="none" stroke="#7fe0b0" strokeWidth="1.5" strokeDasharray="4 8" />
        <ellipse cx="100" cy="100" rx="80" ry="30" fill="none" stroke="#7fe0b0" strokeWidth="1.5" />
        <ellipse cx="100" cy="100" rx="80" ry="30" fill="none" stroke="#7fe0b0" strokeWidth="1.5" transform="rotate(60 100 100)" />
        <ellipse cx="100" cy="100" rx="80" ry="30" fill="none" stroke="#7fe0b0" strokeWidth="1.5" transform="rotate(120 100 100)" />
        <circle cx="100" cy="100" r="9" fill="#7fe0b0" />
      </svg>
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-5 py-12 sm:px-8 md:grid-cols-[1.2fr_1fr]">
        <div>
          <div className="eyebrow !bg-white/10 !text-forest-100">الفيزياء والكيمياء — الصف السابع</div>
          <h2 className="mt-3 text-3xl font-bold leading-snug sm:text-4xl">
            للاستفسار والدعم والمتابعة
            <span className="block text-forest-300">يسعدنا تواصلكم</span>
          </h2>
          <p className="mt-3 max-w-xl text-forest-100/85">
            مختبر «العناصر والمركّبات» من الوحدة الرابعة: المادة والطاقة. نصٌّ علميّ دقيق، وتجارب تفاعلية، وهدفنا أن يفهم كلّ طالب لا أن يحفظ فقط.
          </p>
        </div>
        <div className="rounded-3xl border border-white/15 bg-white/[0.07] p-6 text-center shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)] backdrop-blur">
          <div className="mx-auto mb-3 w-fit [animation:var(--animate-float)]">
            <WhatsAppLogo size={78} />
          </div>
          <div className="text-sm font-semibold text-forest-200">المهندس</div>
          <div className="text-2xl font-bold">سومر شاهين</div>
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="ابدأ محادثة واتساب مع المهندس سومر شاهين"
            className="mt-4 inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-b from-[#34e27a] to-[#12a455] px-5 py-3.5 text-lg font-bold text-white shadow-[0_14px_30px_-10px_rgba(37,211,102,0.8)] transition hover:brightness-110 active:scale-[0.98]"
          >
            <span>ابدأ محادثة واتساب</span>
            <span dir="ltr" className="num rounded-xl bg-black/20 px-3 py-1 text-xl tracking-wider">{PHONE_LOCAL}</span>
          </a>
          <div className="mt-3 text-xs text-forest-200/80">اضغط على الرقم لفتح المحادثة مباشرةً</div>
        </div>
      </div>
      <div className="relative border-t border-white/10 py-3 text-center text-xs text-forest-200/80">
        المحتوى العلمي مبنيّ على كتاب الفيزياء والكيمياء للصف السابع (ص 131–140) مع مادة إثرائية. الألوان والأحجام في النماذج تمثيلية.
      </div>
      <div className="relative bg-black/20 py-3 text-center text-[13px] text-forest-100">
        إشراف وتصميم: <b>المهندس سومر شاهين</b> —{" "}
        <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-bold text-[#6ff0a2] underline-offset-4 hover:underline">
          <WhatsAppLogo size={18} className="drop-shadow-none" />
          <span dir="ltr" className="num">{PHONE_LOCAL}</span>
        </a>
      </div>
    </footer>
  );
}
