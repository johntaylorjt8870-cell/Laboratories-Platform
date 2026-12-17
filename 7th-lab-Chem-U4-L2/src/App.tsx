import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";
import {
  ArrowLeft, ArrowRight, Atom, BookOpen, Timer, BookOpenCheck, Blend, CheckCircle2, FlaskConical, Orbit, Puzzle, ScanSearch, Table2, Trophy, Wind, Network, RotateCcw,
} from "lucide-react";
import { cn } from "@/utils/cn";
import { ProgressProvider, TASKS, useProgress } from "@/context/progress";
import { AtomDefs, AtomBall } from "@/components/ui/AtomDefs";
import { BottomContact, TopRibbon } from "@/components/ui/Contact";
import { M } from "@/components/ui/M";
import IntroTab from "@/tabs/IntroTab";
import ExperimentsTab from "@/tabs/ExperimentsTab";
import ElementTab from "@/tabs/ElementTab";
import MoleculeTab from "@/tabs/MoleculeTab";
import CompoundTab from "@/tabs/CompoundTab";
import SymbolsTab from "@/tabs/SymbolsTab";
import FormulasTab from "@/tabs/FormulasTab";
import BookTab from "@/tabs/BookTab";
import GasesTab from "@/tabs/GasesTab";
import ReviewTab from "@/tabs/ReviewTab";
import QuizTab from "@/tabs/QuizTab";

interface TabDef {
  id: string;
  label: string;
  short: string;
  icon: typeof Atom;
  C: ComponentType<{ go: (t: string) => void }>;
}

const TABS: TabDef[] = [
  { id: "intro", label: "تمهيد وورشة الذرّات", short: "تمهيد", icon: Puzzle, C: IntroTab },
  { id: "experiments", label: "تجربتا الكتاب", short: "التجربتان", icon: FlaskConical, C: ExperimentsTab },
  { id: "element", label: "الذرّة والعنصر", short: "الذرّة والعنصر", icon: Atom, C: ElementTab },
  { id: "molecule", label: "الجزيء", short: "الجزيء", icon: Orbit, C: MoleculeTab },
  { id: "compound", label: "المركّب", short: "المركّب", icon: Blend, C: CompoundTab },
  { id: "symbols", label: "الرموز الكيميائية", short: "الرموز", icon: Table2, C: SymbolsTab },
  { id: "formulas", label: "الصيغ الكيميائية", short: "الصيغ", icon: ScanSearch, C: FormulasTab },
  { id: "book", label: "تطبيقات الكتاب", short: "التطبيقات", icon: BookOpenCheck, C: BookTab },
  { id: "gases", label: "الغازات والبيئة", short: "الغازات والبيئة", icon: Wind, C: GasesTab },
  { id: "review", label: "مراجعة وترابط", short: "المراجعة", icon: Network, C: ReviewTab },
  { id: "quiz", label: "اختبر نفسك", short: "الاختبار", icon: Trophy, C: QuizTab },
];

function ProgressRing({ value, size = 92 }: { value: number; size?: number }) {
  const r = (size - 12) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(255,255,255,0.18)" strokeWidth="9" fill="none" />
        <circle
          cx={size / 2} cy={size / 2} r={r} stroke="url(#ring-g)" strokeWidth="9" fill="none" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c * (1 - value)} style={{ transition: "stroke-dashoffset 0.8s ease" }}
        />
        <defs>
          <linearGradient id="ring-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#bff0d6" />
            <stop offset="100%" stopColor="#5fe0a0" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute text-center leading-none">
        <div className="num text-2xl font-bold text-white">{Math.round(value * 100)}%</div>
      </div>
    </div>
  );
}

function HeroArt() {
  return (
    <svg viewBox="0 0 460 400" className="h-auto w-full max-w-[480px]" aria-hidden="true" direction="ltr">
      <defs>
        <radialGradient id="hero-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#9fe5c3" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#9fe5c3" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hero-liquid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8fe3b9" />
          <stop offset="100%" stopColor="#2fa577" />
        </linearGradient>
        <clipPath id="hero-flask">
          <path d="M190 90 H270 V170 C270 190 345 250 345 305 C345 340 322 352 292 352 H168 C138 352 115 340 115 305 C115 250 190 190 190 170 Z" />
        </clipPath>
      </defs>
      <circle cx="230" cy="215" r="200" fill="url(#hero-glow)" />
      {/* مدارات */}
      <g fill="none" stroke="#bff0d6" strokeOpacity="0.35" strokeWidth="1.4">
        <ellipse cx="230" cy="215" rx="205" ry="70" transform="rotate(-18 230 215)" />
        <ellipse cx="230" cy="215" rx="205" ry="70" transform="rotate(42 230 215)" />
        <ellipse cx="230" cy="215" rx="205" ry="70" transform="rotate(102 230 215)" />
      </g>
      {/* الدورق */}
      <g>
        <g clipPath="url(#hero-flask)">
          <rect x="100" y="235" width="260" height="130" fill="url(#hero-liquid)" />
          <path d="M100 240 q20 -12 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="3">
            <animateTransform attributeName="transform" type="translate" values="0 0; -40 0; 0 0" dur="5s" repeatCount="indefinite" />
          </path>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <circle key={i} cx={165 + i * 24} cy={330} r={4 + (i % 3) * 2} fill="#fff" fillOpacity="0.7"
              style={{ animation: `bubbleUp ${3 + i * 0.6}s ease-in ${i * 0.5}s infinite` }} />
          ))}
        </g>
        <path d="M190 90 H270 V170 C270 190 345 250 345 305 C345 340 322 352 292 352 H168 C138 352 115 340 115 305 C115 250 190 190 190 170 Z"
          fill="rgba(255,255,255,0.12)" stroke="#e6faf0" strokeWidth="5" strokeLinejoin="round" />
        <rect x="182" y="80" width="96" height="14" rx="7" fill="#e6faf0" />
        <path d="M140 300 q6 -42 40 -70" stroke="#fff" strokeOpacity="0.75" strokeWidth="6" fill="none" strokeLinecap="round" />
      </g>
      {/* جزيئات عائمة */}
      <g style={{ animation: "float 6s ease-in-out infinite" }}>
        <AtomBall cx={60} cy={100} r={26} sym="O" label="O" />
        <AtomBall cx={26} cy={142} r={15} sym="H" label="H" />
        <AtomBall cx={96} cy={140} r={15} sym="H" label="H" />
      </g>
      <g style={{ animation: "float 7s ease-in-out -2s infinite" }}>
        <AtomBall cx={380} cy={86} r={22} sym="C" label="C" />
        <AtomBall cx={335} cy={86} r={25} sym="O" label="O" />
        <AtomBall cx={425} cy={86} r={25} sym="O" label="O" />
      </g>
      <g style={{ animation: "float 5s ease-in-out -1s infinite" }}>
        <AtomBall cx={385} cy={265} r={24} sym="Na" label="Na" />
        <AtomBall cx={428} cy={297} r={21} sym="Cl" label="Cl" />
      </g>
      <g style={{ animation: "float 6.5s ease-in-out -3s infinite" }}>
        <AtomBall cx={50} cy={290} r={24} sym="N" label="N" />
        <AtomBall cx={20} cy={336} r={13} sym="H" label="H" />
        <AtomBall cx={82} cy={338} r={13} sym="H" label="H" />
        <AtomBall cx={58} cy={246} r={11} sym="He" />
      </g>
    </svg>
  );
}

function Hero({ onStart }: { onStart: () => void }) {
  const { done } = useProgress();
  const pct = done.size / TASKS.length;
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-forest-900 via-forest-800 to-forest-700 text-white">
      <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.09]" aria-hidden="true">
        <defs>
          <pattern id="dots" width="26" height="26" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="1.6" fill="#bff0d6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dots)" />
      </svg>
      <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-5 py-10 sm:px-8 md:grid-cols-[1.15fr_1fr] md:py-14">
        <div>
          <div className="eyebrow !bg-white/12 !text-forest-100">الوحدة الرابعة · المادة والطاقة · الدرس الثاني</div>
          <h1 className="mt-4 text-4xl font-bold leading-[1.35] sm:text-5xl">
            مختبر <span className="bg-gradient-to-l from-[#c9f5dd] to-[#7be6ae] bg-clip-text text-transparent">العناصر والمركّبات</span>
          </h1>
          <p className="mt-3 max-w-xl text-lg leading-9 text-forest-100/90">
            من الذرّة والجزيء إلى قراءة الصيغ الكيميائية: ابنِ، حلّل، دوّر الجزيئات بيدك، وتحدَّ نفسك — لتفهم لا لتحفظ فقط.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-sm font-semibold">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3.5 py-1.5"><BookOpen size={15} /> الكتاب: ص <span className="num">131–140</span></span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3.5 py-1.5"><Timer size={15} /> حصتان دراسيتان</span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3.5 py-1.5"><FlaskConical size={15} /> <span className="num">{TABS.length}</span> تبويباً تفاعلياً</span>
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <button onClick={onStart} className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-white px-6 py-3 text-base font-bold text-forest-800 shadow-[0_14px_30px_-12px_rgba(0,0,0,0.6)] transition hover:-translate-y-0.5 hover:bg-forest-50 active:scale-[0.97]">
              ابدأ التجربة <ArrowLeft size={18} />
            </button>
            <div className="flex items-center gap-3">
              <ProgressRing value={pct} />
              <div className="text-sm leading-6 text-forest-100">
                <div className="font-bold text-white">تقدّمك في المختبر</div>
                <div><span className="num">{done.size}</span> من <span className="num">{TASKS.length}</span> مهمة</div>
              </div>
            </div>
          </div>
          <div className="mt-7 hidden items-center gap-3 rounded-2xl bg-black/15 px-4 py-3 text-forest-100 sm:inline-flex">
            <span className="text-xs font-bold text-forest-200">مثال:</span>
            <M t="\mathrm{H_2O}" size="big" />
            <span className="text-forest-300">·</span>
            <M t="\mathrm{CO_2}" size="big" />
            <span className="text-forest-300">·</span>
            <M t="\mathrm{NaCl}" size="big" />
            <span className="text-forest-300">·</span>
            <M t="\mathrm{O_3}" size="big" />
          </div>
        </div>
        <div className="flex justify-center">
          <HeroArt />
        </div>
      </div>
      <svg className="absolute bottom-[-1px] left-0 w-full text-[#f4f8f3]" viewBox="0 0 1440 40" preserveAspectRatio="none" aria-hidden="true" height="30">
        <path fill="currentColor" d="M0 40V18C180 -2 360 -2 540 14s360 22 540 8 270-18 360-8v26z" />
      </svg>
    </section>
  );
}

function TabBar({ active, onSelect }: { active: string; onSelect: (id: string) => void }) {
  const { done } = useProgress();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current?.querySelector<HTMLElement>(`[data-tab="${active}"]`);
    el?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [active]);
  return (
    <nav aria-label="تبويبات المختبر" className="sticky top-0 z-30 border-b border-forest-100 bg-[#f4f8f3]/90 backdrop-blur-md">
      <div ref={ref} role="tablist" className="no-scrollbar mx-auto flex max-w-7xl gap-1.5 overflow-x-auto px-3 py-2.5 sm:px-6">
        {TABS.map((t, i) => {
          const tasks = TASKS.filter((k) => k.tab === t.id);
          const complete = tasks.length > 0 && tasks.every((k) => done.has(k.id));
          const on = active === t.id;
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              data-tab={t.id}
              role="tab"
              aria-selected={on}
              onClick={() => onSelect(t.id)}
              className={cn(
                "relative flex shrink-0 cursor-pointer items-center gap-1.5 rounded-2xl px-3 py-2 text-sm font-bold transition",
                on
                  ? "bg-gradient-to-b from-forest-500 to-forest-700 text-white shadow-[0_8px_18px_-8px_rgba(29,97,71,0.9)]"
                  : "text-forest-800 hover:bg-forest-100"
              )}
            >
              <span className={cn("grid h-6 w-6 place-items-center rounded-lg text-[11px]", on ? "bg-white/20" : "bg-forest-100 text-forest-600")}>
                <span className="num">{i + 1}</span>
              </span>
              <Icon size={17} className="hidden 2xl:block" />
              <span className="whitespace-nowrap">{t.short}</span>
              {complete && <CheckCircle2 size={15} className={on ? "text-[#bff0d6]" : "text-forest-500"} />}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

function Shell() {
  const initial = (() => {
    const h = typeof location !== "undefined" ? location.hash.replace("#", "") : "";
    return TABS.some((t) => t.id === h) ? h : "intro";
  })();
  const [active, setActive] = useState(initial);
  const { reset, done } = useProgress();
  const barRef = useRef<HTMLDivElement>(null);

  const go = useCallback((id: string) => {
    setActive(id);
    history.replaceState(null, "", `#${id}`);
    requestAnimationFrame(() => {
      const top = (barRef.current?.getBoundingClientRect().top ?? 0) + window.scrollY - 2;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    });
  }, []);

  const idx = TABS.findIndex((t) => t.id === active);
  const Cur = TABS[idx].C;
  const prev = TABS[idx - 1];
  const next = TABS[idx + 1];

  return (
    <div dir="rtl" lang="ar" className="min-h-screen">
      <AtomDefs />
      <TopRibbon />
      <Hero onStart={() => go(active)} />
      <div ref={barRef}>
        <TabBar active={active} onSelect={go} />
      </div>
      <main className="mx-auto max-w-7xl px-3 pb-6 pt-6 sm:px-6">
        <div key={active} className="fade-in">
          <Cur go={go} />
        </div>

        <div className="mt-10 flex flex-wrap items-stretch justify-between gap-3 border-t border-forest-100 pt-6">
          {prev ? (
            <button onClick={() => go(prev.id)} className="btn !px-5 !py-3 !text-base">
              <ArrowRight size={18} /> السابق: {prev.short}
            </button>
          ) : <span />}
          {next ? (
            <button onClick={() => go(next.id)} className="btn-primary !px-6 !py-3 !text-base">
              التالي: {next.short} <ArrowLeft size={18} />
            </button>
          ) : (
            <button onClick={() => go("intro")} className="btn-primary !px-6 !py-3 !text-base">
              العودة إلى البداية <ArrowLeft size={18} />
            </button>
          )}
        </div>
        {done.size > 0 && (
          <div className="mt-4 text-center">
            <button onClick={reset} className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-forest-500 hover:text-forest-700">
              <RotateCcw size={13} /> تصفير التقدّم المحفوظ
            </button>
          </div>
        )}
      </main>
      <BottomContact />
    </div>
  );
}

export default function App() {
  return (
    <ProgressProvider>
      <Shell />
    </ProgressProvider>
  );
}
