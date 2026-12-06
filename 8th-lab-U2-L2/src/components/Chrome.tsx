import { useState, type ReactNode } from "react";
import { M } from "@/lib/Math";
import { FlowDots } from "./ui";
import { IconAtom, IconBolt, IconBulb, IconFlask, IconStar, IconWhatsApp } from "./icons";

/* ---------------- بيانات المهندس ---------------- */
export const ENGINEER = {
  name: "المهندس سومر شاهين",
  shortName: "م. سومر شاهين",
  phoneDisplay: "0930 215 022",
  phoneRaw: "0930215022",
  phoneIntl: "+963 930 215 022",
  waUrl: `https://wa.me/963930215022?text=${encodeURIComponent(
    "مرحباً مهندس سومر 👋، لدي استفسار حول درس التيار الكهربائي المتواصل (الوحدة الثانية — فيزياء الصف الثامن)."
  )}`,
};

export function WaPill({ className = "" }: { className?: string }) {
  return (
    <a
      href={ENGINEER.waUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`wa-pulse group inline-flex items-center gap-2 rounded-full bg-wa px-3.5 py-2 text-xs font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-wa-dark sm:text-sm ${className}`}
    >
      <IconWhatsApp className="size-5 transition-transform duration-300 group-hover:rotate-12" />
      <span className="hidden sm:inline">راسل {ENGINEER.shortName}</span>
      <span className="sm:hidden">واتساب</span>
    </a>
  );
}

export function WaButton({
  className = "",
  variant = "solid",
  children,
}: {
  className?: string;
  variant?: "solid" | "outline";
  children: ReactNode;
}) {
  const look =
    variant === "solid"
      ? "bg-wa text-white shadow-lg hover:bg-wa-dark"
      : "bg-transparent text-wa ring-2 ring-wa/70 hover:bg-wa/10";
  return (
    <a
      href={ENGINEER.waUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-2.5 rounded-full px-6 py-3 font-bold transition-all duration-300 hover:-translate-y-0.5 ${look} ${className}`}
    >
      <IconWhatsApp className="size-5 transition-transform duration-300 group-hover:rotate-12" />
      {children}
    </a>
  );
}

/* ---------------- الشريط العلوي ---------------- */
export function TopBar() {
  return (
    <header className="bg-blueprint text-forest-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-2xl bg-volt-400 text-forest-950 shadow-lift">
            <IconAtom className="size-7" />
          </span>
          <div>
            <p className="text-sm font-bold leading-tight sm:text-base">مختبر الفيزياء التفاعلي</p>
            <p dir="ltr" className="text-right font-mono text-[10px] text-forest-300 sm:text-[11px]">
              PHYS-G8 · UNIT 2 · LESSON 2
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span dir="ltr" className="hidden font-mono text-xs text-forest-300 md:block">
            {ENGINEER.phoneRaw}
          </span>
          <WaPill />
        </div>
      </div>
    </header>
  );
}

/* ---------------- دارة البطل المتحركة ---------------- */
const HERO_LOOP = "M90 70 H330 V250 H90 Z";

function HeroCircuit() {
  const [closed, setClosed] = useState(true);
  return (
    <div className="relative">
      <div className="relative overflow-hidden rounded-[28px] border border-forest-800 bg-forest-900/70 p-3 shadow-lift sm:p-4">
        <svg viewBox="0 0 420 320" className="w-full">
          {/* أسلاك الدارة */}
          <path d={HERO_LOOP} fill="none" stroke="#123a2a" strokeWidth="8" strokeLinejoin="round" />
          <path
            d={HERO_LOOP}
            fill="none"
            stroke={closed ? "#58aa7f" : "#2c5240"}
            strokeWidth="4"
            strokeLinejoin="round"
            style={{ transition: "stroke .4s" }}
          />

          {/* المصباح */}
          <circle cx="210" cy="70" r="34" fill="#f2b647" opacity={closed ? 0.22 : 0} style={closed ? { animation: "glowpulse 2.4s ease-in-out infinite" } : undefined} />
          <circle cx="210" cy="70" r="17" fill={closed ? "#fff3cf" : "#1b3a2c"} stroke={closed ? "#f2b647" : "#3c6a52"} strokeWidth="2.5" style={{ transition: "fill .4s, stroke .4s" }} />
          <path
            d="M201 77 l4.5 -9 4.5 9 4.5 -9 4.5 9"
            fill="none"
            stroke={closed ? "#e89f22" : "#3c6a52"}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={closed ? { animation: "glowpulse 1.6s ease-in-out infinite" } : undefined}
          />
          <text x="210" y="38" textAnchor="middle" fontSize="12" fill="#8bc8a6" fontFamily="IBM Plex Sans Arabic">مصباح</text>

          {/* البطارية */}
          <rect x="180" y="242" width="60" height="16" fill="#0f2c20" />
          <line x1="198" y1="231" x2="198" y2="269" stroke="#f2b647" strokeWidth="4" strokeLinecap="round" />
          <line x1="222" y1="241" x2="222" y2="259" stroke="#6db9ec" strokeWidth="7" strokeLinecap="round" />
          <text x="198" y="287" textAnchor="middle" fontSize="13" fill="#f8d078" fontFamily="IBM Plex Mono">+</text>
          <text x="222" y="287" textAnchor="middle" fontSize="13" fill="#9ed1f5" fontFamily="IBM Plex Mono">−</text>
          <text x="210" y="303" textAnchor="middle" fontSize="12" fill="#8bc8a6" fontFamily="IBM Plex Sans Arabic">مولد (بطارية)</text>

          {/* المفتاح التفاعلي */}
          <g onClick={() => setClosed((c) => !c)} className="cursor-pointer">
            <circle cx="90" cy="140" r="26" fill="transparent" />
            <circle cx="90" cy="126" r="5" fill="#f2b647" />
            <circle cx="90" cy="170" r="5" fill="#f2b647" />
            <line
              x1="90"
              y1="170"
              x2={closed ? 90 : 62}
              y2={closed ? 126 : 133}
              stroke="#e9f5ec"
              strokeWidth="4.5"
              strokeLinecap="round"
              style={{ transition: "all .35s ease" }}
            />
            <text x="46" y="152" fontSize="12" fill={closed ? "#f8d078" : "#7ba58c"} fontFamily="IBM Plex Sans Arabic">
              {closed ? "مغلق" : "مفتوح"}
            </text>
          </g>

          {/* الإلكترونات */}
          <FlowDots d={HERO_LOOP} n={10} dur={closed ? 7 : 0} r={4.5} color="#6db9ec" reverse running={closed} />

          {/* أسهم الاتجاه الاصطلاحي */}
          {closed && (
            <g fill="#f2b647">
              <path d="M90 108 l-7 12 h14 Z" />
              <path d="M292 70 l-12 -7 v14 Z" />
              <path d="M330 212 l7 -12 h-14 Z" />
            </g>
          )}
        </svg>

        {/* رقائق عائمة */}
        <div className="anim-floaty absolute right-5 top-5 rounded-xl border border-volt-400/40 bg-forest-950/90 px-3 py-1.5 text-volt-300 shadow-lg">
          <M tex="I=\tfrac{Q}{t}" />
        </div>
        <div className="anim-floaty-slow absolute bottom-16 left-5 rounded-xl border border-skyel-400/40 bg-forest-950/90 px-3 py-1.5 text-skyel-300 shadow-lg">
          <M tex="V=R \times I" />
        </div>
        <button
          type="button"
          onClick={() => setClosed((c) => !c)}
          className="absolute bottom-4 right-4 rounded-full border border-forest-700 bg-forest-950/80 px-3.5 py-1.5 text-xs font-bold text-forest-200 transition-colors hover:border-volt-400 hover:text-volt-300"
        >
          {closed ? "⏸ افتح المفتاح" : "▶︎ أغلق الدارة"}
        </button>
      </div>
      <p className="mt-3 text-center text-xs font-semibold text-forest-300">
        جرّبها! النقاط الزرقاء إلكترونات حقيقية الحركة، والأسهم الذهبية اتجاه التيار الاصطلاحي.
      </p>
    </div>
  );
}

/* ---------------- الافتتاحية ---------------- */
export function Hero({ onBegin }: { onBegin: () => void }) {
  return (
    <section className="bg-blueprint relative overflow-hidden text-forest-50">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:py-16">
        <div>
          <div className="mb-5 flex flex-wrap items-center gap-2 text-xs font-bold">
            <span className="rounded-full border border-forest-700 bg-forest-900/80 px-3 py-1.5 text-forest-200">
              الوحدة الثانية · الكهرباء
            </span>
            <span className="text-forest-500">◄</span>
            <span className="rounded-full border border-volt-500/50 bg-volt-500/10 px-3 py-1.5 text-volt-300">
              الدرس الثاني · التيّار المتواصل
            </span>
          </div>

          <h1 className="text-4xl font-bold leading-[1.2] sm:text-5xl lg:text-[3.3rem]">
            التيّار الكهربائي
            <br />
            <span className="relative inline-block text-volt-400">
              المتواصل
              <svg viewBox="0 0 220 14" className="absolute -bottom-2 right-0 w-full" preserveAspectRatio="none" aria-hidden>
                <path d="M4 10 C 60 2, 150 2, 216 8" fill="none" stroke="#e89f22" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-[15px] leading-8 text-forest-200/90 sm:text-base">
            من لحظة ضغطك على مفتاح الضوء حتى عمل هاتفك وشاحنك، ثمّة نهرٌ خفيّ من الإلكترونات يجري في
            الأسلاك. في هذا المختبر لن تقرأ الفكرة فحسب — بل <b className="text-volt-300">تُشغّلها بيدك</b>:
            أغلق دارات، حرّك منزلقات، أخطئ بأمان، وشاهد العدّادات تستجيب لحظة بلحظة.
          </p>

          <div className="mt-6 flex flex-wrap gap-2 text-xs font-bold">
            <span className="flex items-center gap-1.5 rounded-full bg-forest-900/80 px-3 py-1.5 text-forest-100 ring-1 ring-forest-700">
              <IconFlask className="size-4 text-volt-300" /> مختبرات تحاكي الواقع
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-forest-900/80 px-3 py-1.5 text-forest-100 ring-1 ring-forest-700">
              <IconBulb className="size-4 text-volt-300" /> أمثلة من بيتك ويومك
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-forest-900/80 px-3 py-1.5 text-forest-100 ring-1 ring-forest-700">
              <IconStar className="size-4 text-volt-300" /> شرحٌ يتجاوز الكتاب
            </span>
          </div>

          <div className="mt-8 grid max-w-md grid-cols-4 gap-3 border-y border-forest-800 py-5">
            {[
              { v: "8", l: "محطات تعليمية" },
              { v: "7", l: "تجارب حيّة" },
              { v: "+25", l: "مثالاً حياتياً" },
              { v: "10", l: "أسئلة تقويم" },
            ].map((s) => (
              <div key={s.l} className="text-center">
                <p dir="ltr" className="font-mono text-2xl font-bold text-volt-400 sm:text-3xl">{s.v}</p>
                <p className="mt-1 text-[11px] font-semibold text-forest-300">{s.l}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onBegin}
              className="group inline-flex items-center gap-2 rounded-full bg-volt-400 px-6 py-3 font-bold text-forest-950 shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-volt-300"
            >
              <IconBolt className="size-5 transition-transform group-hover:scale-125" />
              ابدأ الرحلة من المحطة الأولى
            </button>
            <WaButton variant="outline">اسأل المهندس</WaButton>
          </div>
        </div>

        <HeroCircuit />
      </div>
    </section>
  );
}

/* ---------------- بانر واتساب أوسط ---------------- */
export function MidBanner() {
  return (
    <div className="bg-blueprint relative mt-12 overflow-hidden rounded-[28px] border border-forest-800 p-6 text-forest-50 sm:p-8">
      <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <span className="wa-pulse grid size-14 shrink-0 place-items-center rounded-2xl bg-wa text-white">
            <IconWhatsApp className="size-8" />
          </span>
          <div>
            <p className="text-lg font-bold">علقت في ذهنك فكرة، أو توقّف عندك سؤال؟</p>
            <p className="mt-1 text-sm text-forest-300">
              {ENGINEER.name} يجيبك شخصياً على واتساب —{" "}
              <span dir="ltr" className="font-mono font-semibold text-volt-300">
                {ENGINEER.phoneIntl}
              </span>
            </p>
          </div>
        </div>
        <WaButton className="shrink-0">افتح المحادثة الآن</WaButton>
      </div>
    </div>
  );
}

/* ---------------- التذييل ---------------- */
const STATIONS = [
  { id: "current", t: "مفهوم التيار" },
  { id: "intensity", t: "شدة التيار" },
  { id: "ammeter", t: "الأمبيرمتر" },
  { id: "voltage", t: "التوتر الكهربائي" },
  { id: "voltmeter", t: "الفولطمتر" },
  { id: "ohm", t: "قانون أوم" },
  { id: "resistance", t: "المقاومة وعواملها" },
  { id: "quiz", t: "اختبر نفسي" },
];

export function Footer({ onGo }: { onGo: (id: string) => void }) {
  return (
    <footer className="bg-blueprint mt-20 text-forest-100">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-[1.05fr_0.85fr_1.1fr]">
        {/* الهوية */}
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-12 place-items-center rounded-2xl bg-volt-400 text-forest-950">
              <IconAtom className="size-8" />
            </span>
            <div>
              <p className="text-lg font-bold text-white">مختبر الفيزياء التفاعلي</p>
              <p dir="ltr" className="text-right font-mono text-[11px] text-forest-400">Interactive Physics Lab — Grade 8</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-7 text-forest-300">
            سلسلة مختبرات رقمية تشرح منهاج الفيزياء للصف الثامن بالتجربة واللعب: تحريك منزلقات، دارات
            تُبنى وتُخطئ، ورسوم بيانية تُرسم أمام عينيك — لأن الفيزياء تُفهَم حين تُعاش.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="rounded-full border border-volt-500/40 bg-volt-500/10 px-3 py-1 text-[11px] font-bold text-volt-300">
              الوحدة الثانية · الدرس الثاني
            </span>
            <span dir="ltr" className="rounded-full border border-forest-700 px-3 py-1 font-mono text-[10px] text-forest-400">React · TS</span>
            <span dir="ltr" className="rounded-full border border-forest-700 px-3 py-1 font-mono text-[10px] text-forest-400">KaTeX · SVG</span>
          </div>
        </div>

        {/* المحطات */}
        <div>
          <p className="mb-3 text-sm font-bold text-volt-300">محطات المختبر</p>
          <div className="grid grid-cols-2 gap-1.5">
            {STATIONS.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => onGo(s.id)}
                className="flex items-center gap-2 rounded-xl border border-forest-800 bg-forest-900/70 px-2.5 py-2 text-right text-xs font-semibold text-forest-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-volt-500/60 hover:text-volt-300"
              >
                <span dir="ltr" className="font-mono text-[10px] text-volt-400">{i + 1}</span>
                {s.t}
              </button>
            ))}
          </div>
        </div>

        {/* بطاقة المهندس */}
        <div className="rounded-3xl border border-forest-700 bg-forest-900/80 p-5 shadow-lift">
          <div className="flex items-center gap-3">
            <span className="wa-pulse grid size-12 shrink-0 place-items-center rounded-2xl bg-wa text-white">
              <IconWhatsApp className="size-7" />
            </span>
            <div>
              <p className="font-bold text-white">{ENGINEER.name}</p>
              <p className="text-[11px] text-forest-300">إعداد المحتوى · التدقيق العلمي · البرمجة</p>
            </div>
          </div>
          <p dir="ltr" className="mt-4 text-center font-mono text-2xl font-semibold tracking-wider text-volt-300">
            {ENGINEER.phoneIntl}
          </p>
          <WaButton className="mt-4 w-full justify-center">
            تواصل عبر واتساب مباشرة
          </WaButton>
          <p className="mt-3 text-center text-[11px] text-forest-400">
            لاستفسارات الطلاب وأولياء الأمور والمعلمين — الردّ بأسرع وقت بإذن الله
          </p>
          <p dir="ltr" className="mt-3 border-t border-forest-800 pt-3 text-center font-mono text-xs italic text-volt-400/90">
            “ Perfection is my Target! ”
          </p>
        </div>
      </div>

      <div className="border-t border-forest-800">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-4 text-[11px] text-forest-400 sm:flex-row">
          <p>مختبر الفيزياء التفاعلي · منهاج الصف الثامن — الجمهورية العربية السورية</p>
          <p>صُمّم وبرمج بإتقان © 2026</p>
        </div>
      </div>
    </footer>
  );
}
