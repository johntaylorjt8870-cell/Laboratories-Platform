import { useEffect, useRef, useState } from "react";
import {
  Compass,
  Ruler,
  Plus,
  Minus,
  Scale,
  Repeat,
  Calculator,
  Trophy,
  ClipboardCheck,
  BookOpen,
  ArrowLeft,
  ArrowRight,
  Atom,
} from "lucide-react";
import { TopBar, BottomContact } from "./components/Contact";
import { M } from "./components/Math";
import IntroTab from "./tabs/IntroTab";
import SupportTab from "./tabs/SupportTab";
import SameDirTab from "./tabs/SameDirTab";
import OppositeTab from "./tabs/OppositeTab";
import BalanceTab from "./tabs/BalanceTab";
import ActionTab from "./tabs/ActionTab";
import AlgebraTab from "./tabs/AlgebraTab";
import TugTab from "./tabs/TugTab";
import QuizTab from "./tabs/QuizTab";
import SummaryTab from "./tabs/SummaryTab";

const TABS = [
  { id: "intro", label: "انطلق", icon: Compass, C: IntroTab },
  { id: "support", label: "القوة والحامل", icon: Ruler, C: SupportTab },
  { id: "same", label: "جهة واحدة (جمع)", icon: Plus, C: SameDirTab },
  { id: "opposite", label: "جهتان متعاكستان (طرح)", icon: Minus, C: OppositeTab },
  { id: "balance", label: "التوازن", icon: Scale, C: BalanceTab },
  { id: "action", label: "الفعل وردّ الفعل", icon: Repeat, C: ActionTab },
  { id: "algebra", label: "المحصّلة الجبرية", icon: Calculator, C: AlgebraTab },
  { id: "tug", label: "تحدّي الحبل", icon: Trophy, C: TugTab },
  { id: "quiz", label: "اختبر نفسك", icon: ClipboardCheck, C: QuizTab },
  { id: "summary", label: "تعلّمت", icon: BookOpen, C: SummaryTab },
] as const;

function Hero() {
  return (
    <header className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-leaf-700 via-leaf-600 to-leaf-500 text-white shadow-2xl">
      <svg className="absolute inset-0 w-full h-full opacity-[0.14]" viewBox="0 0 800 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <pattern id="hg" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="#fff" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="800" height="300" fill="url(#hg)" />
      </svg>
      <div className="absolute -top-24 -end-16 w-72 h-72 rounded-full bg-white/10 blur-xl" />
      <div className="absolute -bottom-20 start-1/3 w-64 h-64 rounded-full bg-sand-200/20 blur-2xl" />

      <div className="relative grid md:grid-cols-[1.25fr_1fr] gap-6 items-center p-6 md:p-10">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-4 text-xs md:text-sm">
            <span className="rounded-full bg-white/15 border border-white/25 px-3 py-1 flex items-center gap-1.5"><Atom size={14} /> الفيزياء — الصف السابع</span>
            <span className="rounded-full bg-white/15 border border-white/25 px-3 py-1">الوحدة الأولى: الحركة والتحريك</span>
          </div>
          <div className="text-leaf-100 font-semibold mb-1">الدرس الثالث</div>
          <h1 className="text-3xl md:text-5xl font-bold leading-tight">
            القوى على <span className="text-sand-200">حامل واحد</span>
          </h1>
          <p className="mt-3 text-leaf-50/90 text-base md:text-lg max-w-xl">
            مختبر تفاعلي كامل: كيف نحسب محصّلة قوتين على خط واحد؟ ولماذا لكل فعلٍ ردُّ فعل؟ — جرّب، شاهد، واكتشف بنفسك.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-sm">
            {["10 تجارب ومحاكاة", "حلول خطوة بخطوة", "محتوى إثرائي", "اختبار ذاتي"].map((t) => (
              <span key={t} className="rounded-xl bg-black/15 px-3 py-1.5">{t}</span>
            ))}
          </div>
        </div>

        {/* رسم الغلاف */}
        <div className="hidden md:block">
          <svg viewBox="0 0 360 240" className="w-full drop-shadow-2xl" style={{ direction: "ltr" }} aria-hidden="true">
            <defs>
              <radialGradient id="hb" cx="0.35" cy="0.3" r="0.9">
                <stop offset="0" stopColor="#f6efe0" />
                <stop offset="1" stopColor="#cdb878" />
              </radialGradient>
            </defs>
            <rect x="8" y="30" width="344" height="180" rx="28" fill="#ffffff" opacity="0.12" />
            <line x1="24" y1="120" x2="336" y2="120" stroke="#fff" strokeOpacity="0.5" strokeDasharray="8 7" strokeWidth="2.5" className="dash-flow" />
            <g className="floaty">
              <circle cx="180" cy="120" r="30" fill="url(#hb)" />
              <circle cx="180" cy="120" r="6" fill="#2f5837" />
            </g>
            <g>
              <line x1="150" y1="120" x2="62" y2="120" stroke="#8fd0f0" strokeWidth="11" strokeLinecap="round" />
              <polygon points="34,120 66,98 66,142" fill="#8fd0f0" />
              <line x1="210" y1="120" x2="290" y2="120" stroke="#ffc27a" strokeWidth="11" strokeLinecap="round" />
              <polygon points="326,120 288,98 288,142" fill="#ffc27a" />
            </g>
            <foreignObject x="20" y="150" width="120" height="40"><div style={{ color: "#fff", fontSize: 20, direction: "ltr" }}><M tex="\vec{F_1}" /></div></foreignObject>
            <foreignObject x="250" y="150" width="120" height="40"><div style={{ color: "#fff", fontSize: 20, direction: "ltr" }}><M tex="\vec{F_2}" /></div></foreignObject>
            <foreignObject x="70" y="40" width="230" height="44"><div style={{ color: "#fff", fontSize: 24, textAlign: "center", direction: "ltr" }}><M tex="F = F_2 - F_1" /></div></foreignObject>
          </svg>
        </div>
      </div>
    </header>
  );
}

export default function App() {
  const [active, setActive] = useState(0);
  const [visited, setVisited] = useState<Set<number>>(new Set([0]));
  const navRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  const go = (id: string) => {
    const idx = TABS.findIndex((t) => t.id === id);
    if (idx >= 0) setActive(idx);
  };

  useEffect(() => {
    setVisited((v) => new Set(v).add(active));
    const btn = navRef.current?.querySelector<HTMLElement>(`[data-i="${active}"]`);
    btn?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
    if (first.current) {
      first.current = false;
      return;
    }
    const top = contentRef.current?.getBoundingClientRect().top;
    if (top !== undefined) window.scrollTo({ top: window.scrollY + top - 74, behavior: "smooth" });
  }, [active]);

  const Cur = TABS[active].C;

  return (
    <div className="min-h-screen">
      <TopBar />
      <div className="max-w-6xl mx-auto px-3 md:px-4 pt-5 pb-10">
        <Hero />

        <nav className="sticky top-2 z-30 mt-5" aria-label="تبويبات المختبر">
          <div className="glass rounded-2xl border border-leaf-200 shadow-lg p-1.5">
            <div ref={navRef} className="flex gap-1.5 overflow-x-auto hide-scroll">
              {TABS.map((t, i) => {
                const Icon = t.icon;
                const on = i === active;
                return (
                  <button
                    key={t.id}
                    data-i={i}
                    onClick={() => setActive(i)}
                    className={`relative shrink-0 flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition cursor-pointer whitespace-nowrap ${
                      on ? "bg-leaf-700 text-white shadow-md" : "text-leaf-700 hover:bg-leaf-100"
                    }`}
                  >
                    <span className={`w-6 h-6 rounded-lg grid place-items-center ${on ? "bg-white/20" : "bg-leaf-100"}`}>
                      <Icon size={15} />
                    </span>
                    {t.label}
                    {!on && visited.has(i) && <span className="absolute top-1.5 end-1.5 w-1.5 h-1.5 rounded-full bg-leaf-400" />}
                  </button>
                );
              })}
            </div>
          </div>
        </nav>

        <main ref={contentRef} className="mt-5">
          <div key={TABS[active].id} className="fade-up">
            <Cur go={go} />
          </div>
        </main>

        <div className="mt-8 flex items-center justify-between gap-3">
          <button
            disabled={active === 0}
            onClick={() => setActive((a) => a - 1)}
            className="flex items-center gap-2 rounded-xl border-2 border-leaf-300 text-leaf-700 font-semibold px-4 py-2.5 hover:bg-leaf-100 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
          >
            <ArrowRight size={18} /> السابق
          </button>
          <div className="text-sm text-leaf-600 hidden sm:block">
            <span className="ltr font-semibold">{active + 1}</span> / <span className="ltr">{TABS.length}</span> — {TABS[active].label}
          </div>
          <button
            disabled={active === TABS.length - 1}
            onClick={() => setActive((a) => a + 1)}
            className="flex items-center gap-2 rounded-xl bg-leaf-700 text-white font-semibold px-5 py-2.5 hover:bg-leaf-800 shadow disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
          >
            التالي <ArrowLeft size={18} />
          </button>
        </div>

        <BottomContact />
        <footer className="text-center text-xs text-leaf-600 mt-6">
          المرجع: كتاب الفيزياء والكيمياء — الصف السابع (المنهاج السوري)، الدرس الثالث، الصفحات 29–38. جميع الرسوم أُعيد إنتاجها تفاعلياً.
        </footer>
      </div>
    </div>
  );
}
