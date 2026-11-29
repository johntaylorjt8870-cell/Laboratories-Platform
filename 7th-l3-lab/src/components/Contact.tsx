import { ShieldCheck, Sparkles } from "lucide-react";

const PHONE_DISPLAY = "0930215022";
const WA_LINK =
  "https://wa.me/963930215022?text=" +
  encodeURIComponent("مرحباً م. سومر، أتواصل معك بخصوص مختبر القوى على حامل واحد (الصف السابع)");

/** شعار واتساب (دائرة خضراء + فقاعة + سمّاعة) */
export function WhatsAppLogo({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <linearGradient id="waG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5df08f" />
          <stop offset="1" stopColor="#1fb855" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="23" fill="url(#waG)" />
      <circle cx="24" cy="24" r="23" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="1.5" />
      <path
        d="M24 8.8a15.2 15.2 0 1 1-7.7 28.3L9.2 39.2l2.2-6.9A15.2 15.2 0 0 1 24 8.8z"
        fill="none"
        stroke="#fff"
        strokeWidth="2.7"
        strokeLinejoin="round"
      />
      <g transform="translate(15.2 15) scale(0.72)">
        <path
          fill="#fff"
          d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
        />
      </g>
    </svg>
  );
}

function WhatsAppButton({ big = false }: { big?: boolean }) {
  return (
    <a
      href={WA_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative inline-flex items-center gap-3 rounded-full bg-white text-leaf-900 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition ${
        big ? "ps-2 pe-6 py-2" : "ps-1.5 pe-4 py-1"
      }`}
      aria-label="تواصل مع المهندس سومر شاهين عبر واتساب"
    >
      <span className="relative pulse-ring rounded-full grid place-items-center">
        <WhatsAppLogo size={big ? 54 : 34} />
      </span>
      <span className="leading-tight text-start">
        <span className={`block text-leaf-600 font-medium ${big ? "text-xs" : "text-[10px]"}`}>راسلني على واتساب</span>
        <span dir="ltr" className={`block font-bold tracking-wider ${big ? "text-xl" : "text-sm"}`} style={{ unicodeBidi: "isolate" }}>
          {PHONE_DISPLAY}
        </span>
      </span>
    </a>
  );
}

export function TopBar() {
  return (
    <div className="relative bg-gradient-to-l from-leaf-900 via-leaf-800 to-leaf-700 text-white overflow-hidden">
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "18px 18px" }} />
      <div className="relative max-w-6xl mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-white/15 border border-white/25 grid place-items-center font-bold">م</div>
          <div className="leading-tight">
            <div className="text-[11px] text-leaf-200 flex items-center gap-1">
              <ShieldCheck size={12} /> إعداد وإشراف
            </div>
            <div className="font-bold text-sm md:text-base">المهندس سومر شاهين</div>
          </div>
        </div>
        <WhatsAppButton />
      </div>
    </div>
  );
}

export function BottomContact() {
  return (
    <section className="relative mt-14 overflow-hidden rounded-[2rem] bg-gradient-to-br from-leaf-900 via-leaf-800 to-leaf-600 text-white shadow-2xl">
      <svg className="absolute inset-0 w-full h-full opacity-[0.12]" viewBox="0 0 600 200" preserveAspectRatio="none" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, i) => (
          <path key={i} d={`M0 ${15 * i + 10} Q150 ${15 * i - 20} 300 ${15 * i + 10} T600 ${15 * i + 10}`} fill="none" stroke="#fff" strokeWidth="1.2" />
        ))}
      </svg>
      <div className="absolute -bottom-16 -start-10 w-56 h-56 rounded-full bg-[#25d366]/25 blur-2xl" />
      <div className="relative px-6 py-8 md:px-12 md:py-10 flex flex-col md:flex-row items-center gap-6 md:gap-10">
        <div className="shrink-0 relative">
          <div className="w-24 h-24 rounded-3xl bg-white/10 border border-white/25 grid place-items-center text-5xl font-bold floaty">م</div>
          <div className="absolute -bottom-2 -end-2">
            <Sparkles className="text-sand-200" size={26} />
          </div>
        </div>
        <div className="text-center md:text-start flex-1">
          <div className="text-leaf-200 text-sm mb-1">تعلّم الفيزياء بالتجربة والمتعة</div>
          <div className="text-2xl md:text-3xl font-bold">المهندس سومر شاهين</div>
          <p className="text-leaf-100/90 mt-2 text-sm md:text-base max-w-xl">
            للاستفسار، أو لطلب دروس ومختبرات تفاعلية إضافية، أو لإبداء ملاحظاتك — يسعدني تواصلك في أي وقت.
          </p>
        </div>
        <WhatsAppButton big />
      </div>
    </section>
  );
}
