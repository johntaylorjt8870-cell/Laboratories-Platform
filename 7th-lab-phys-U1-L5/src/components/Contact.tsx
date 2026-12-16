import { ArrowUpLeft, Cog, MessageCircleHeart } from "lucide-react";

const PHONE_LOCAL = "0930215022";
const PHONE_INTL = "963930215022";
const WA_TEXT = "السلام عليكم م. سومر، أتواصل معك من «مختبر الآلات البسيطة» 🌿";
export const WA_LINK = `https://wa.me/${PHONE_INTL}?text=${encodeURIComponent(WA_TEXT)}`;

/** شعار واتساب مرسوم يدوياً — فقاعة حوار وسماعة هاتف */
export function WhatsAppLogo({ size = 44, pulse = false }: { size?: number; pulse?: boolean }) {
  return (
    <span className="relative inline-grid shrink-0 place-items-center" style={{ width: size, height: size }}>
      {pulse && <span className="absolute inset-0 rounded-full bg-[#25d366] animate-pulse-ring" aria-hidden />}
      <svg viewBox="0 0 64 64" width={size} height={size} className="relative drop-shadow-[0_4px_10px_rgba(18,140,126,0.45)]" aria-hidden>
        <defs>
          <linearGradient id="wa-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#5df08f" />
            <stop offset="0.55" stopColor="#25d366" />
            <stop offset="1" stopColor="#0e9f5b" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="31" fill="url(#wa-g)" />
        <circle cx="32" cy="32" r="30" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="1.2" />
        {/* الفقاعة */}
        <path
          d="M20.8 48 L11.5 52.5 L13.7 38.7 A19.5 19.5 0 1 1 20.8 48 Z"
          fill="none"
          stroke="#fff"
          strokeWidth="3.4"
          strokeLinejoin="round"
        />
        {/* سماعة الهاتف */}
        <g transform="translate(21.500 21.500) scale(0.915)">
          <path
            d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
            fill="#fff"
          />
        </g>
      </svg>
    </span>
  );
}

function Phone({ className = "" }: { className?: string }) {
  return (
    <bdi dir="ltr" className={"tabular font-bold tracking-wider " + className}>
      {PHONE_LOCAL}
    </bdi>
  );
}

/** الشريط العلوي */
export function ContactTop() {
  return (
    <div className="no-print relative overflow-hidden bg-moss-950 text-moss-50">
      <div className="pointer-events-none absolute inset-0 opacity-30" style={{ backgroundImage: "repeating-linear-gradient(115deg, transparent 0 22px, rgba(120,176,140,.12) 22px 23px)" }} />
      <div className="relative mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-2.5">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-moss-500 to-moss-700 shadow-inner ring-1 ring-white/20">
            <Cog size={19} className="text-sand-200" strokeWidth={2.2} />
          </span>
          <div className="leading-tight">
            <div className="text-[0.7rem] font-medium tracking-wide text-moss-300">إعداد وإشراف</div>
            <div className="text-[1.02rem] font-bold text-white">المهندس سومر شاهين</div>
          </div>
        </div>
        <a
          href={WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="تواصل مع المهندس سومر شاهين عبر واتساب"
          className="group flex items-center gap-3 rounded-full bg-white/8 py-1.5 pe-5 ps-1.5 ring-1 ring-white/20 transition hover:bg-[#25d366]/20 hover:ring-[#25d366]/70"
        >
          <WhatsAppLogo size={38} pulse />
          <span className="flex flex-col leading-tight">
            <span className="text-[0.7rem] text-moss-300 group-hover:text-white">تواصل مباشرة عبر واتساب</span>
            <Phone className="text-[1.08rem] text-white" />
          </span>
          <ArrowUpLeft size={18} className="text-[#6df0a0] transition group-hover:-translate-y-0.5 group-hover:-translate-x-0.5" />
        </a>
      </div>
    </div>
  );
}

/** التذييل */
export function ContactFooter() {
  return (
    <footer className="no-print relative mt-16 overflow-hidden bg-gradient-to-b from-moss-900 to-moss-950 text-moss-50">
      <svg className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 animate-[spin-slow_60s_linear_infinite] opacity-[0.07]" viewBox="0 0 100 100" aria-hidden>
        <circle cx="50" cy="50" r="40" fill="none" stroke="#fff" strokeWidth="10" strokeDasharray="6 6.5" />
        <circle cx="50" cy="50" r="30" fill="none" stroke="#fff" strokeWidth="2" />
        <circle cx="50" cy="50" r="8" fill="#fff" />
      </svg>
      <svg className="pointer-events-none absolute -left-10 top-6 h-56 w-56 animate-[spin-slow_45s_linear_infinite_reverse] opacity-[0.06]" viewBox="0 0 100 100" aria-hidden>
        <circle cx="50" cy="50" r="40" fill="none" stroke="#fff" strokeWidth="10" strokeDasharray="6 6.5" />
        <circle cx="50" cy="50" r="30" fill="none" stroke="#fff" strokeWidth="2" />
      </svg>
      <div className="relative mx-auto max-w-6xl px-4 py-12">
        <div className="mx-auto max-w-3xl rounded-[2rem] bg-gradient-to-br from-white/12 to-white/4 p-6 text-center ring-1 ring-white/20 backdrop-blur sm:p-9">
          <div className="mb-4 flex justify-center">
            <WhatsAppLogo size={72} pulse />
          </div>
          <p className="text-sm font-medium text-moss-300">لديك سؤال أو ملاحظة أو تريد دروساً إضافية؟</p>
          <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">المهندس سومر شاهين</h2>
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="group mx-auto mt-5 inline-flex items-center gap-4 rounded-2xl bg-gradient-to-l from-[#1faf59] to-[#25d366] px-6 py-3.5 text-moss-950 shadow-[0_12px_30px_-8px_rgba(37,211,102,0.6)] transition hover:scale-[1.03] hover:shadow-[0_16px_36px_-8px_rgba(37,211,102,0.8)] active:scale-[0.98]"
          >
            <MessageCircleHeart size={26} strokeWidth={2.2} />
            <span className="flex flex-col text-start leading-tight">
              <span className="text-xs font-semibold opacity-80">اضغط للمراسلة عبر واتساب</span>
              <Phone className="text-2xl" />
            </span>
          </a>
          <p className="mt-5 text-xs leading-7 text-moss-300">يفتح الرابط محادثة واتساب مباشرة مع رسالة جاهزة — لا حاجة لحفظ الرقم.</p>
        </div>
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-sm text-moss-300 sm:flex-row">
          <span>مختبر الآلات البسيطة · الفيزياء — الصف السابع · الوحدة الأولى · الدرس الخامس</span>
          <span className="flex items-center gap-2">
            <Cog size={14} className="text-sand-300" /> صُمّم بعناية للتعلّم بالتجربة
          </span>
        </div>
      </div>
    </footer>
  );
}
