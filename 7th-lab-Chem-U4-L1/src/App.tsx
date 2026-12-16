import { useCallback, useEffect, useRef, useState, type ElementType } from "react";
import {
  Atom,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Check,
  FlaskConical,
  Fingerprint,
  ListChecks,
  Ruler,
  Scale,
  Scissors,
  Tag,
  Telescope,
  Weight,
} from "lucide-react";
import { cn } from "@/utils/cn";
import { WhatsAppFooter, WhatsAppTopBar } from "@/components/WhatsApp";
import Hero from "@/components/Hero";
import { Btn } from "@/components/ui";
import type { TabProps } from "@/tabs/types";
import CuttingTab from "@/tabs/CuttingTab";
import ComponentsTab from "@/tabs/ComponentsTab";
import ChargeTab from "@/tabs/ChargeTab";
import ScaleTab from "@/tabs/ScaleTab";
import IdentityTab from "@/tabs/IdentityTab";
import MassTab from "@/tabs/MassTab";
import SymbolTab from "@/tabs/SymbolTab";
import BuilderTab from "@/tabs/BuilderTab";
import PracticeTab from "@/tabs/PracticeTab";
import DiscoveryTab from "@/tabs/DiscoveryTab";
import SummaryTab from "@/tabs/SummaryTab";

interface TabDef {
  id: string;
  short: string;
  icon: ElementType;
  comp: (p: TabProps) => React.ReactElement;
}

const TABS: TabDef[] = [
  { id: "cutting", short: "التقطيع", icon: Scissors, comp: CuttingTab },
  { id: "components", short: "مكوّنات الذرّة", icon: Atom, comp: ComponentsTab },
  { id: "charge", short: "التعادل", icon: Scale, comp: ChargeTab },
  { id: "scale", short: "الأبعاد", icon: Ruler, comp: ScaleTab },
  { id: "identity", short: "هوية العنصر", icon: Fingerprint, comp: IdentityTab },
  { id: "mass", short: "العدد الكلي", icon: Weight, comp: MassTab },
  { id: "symbol", short: "الرمز الذرّي", icon: Tag, comp: SymbolTab },
  { id: "builder", short: "مختبر البناء", icon: FlaskConical, comp: BuilderTab },
  { id: "practice", short: "تدريب واختبار", icon: ClipboardCheck, comp: PracticeTab },
  { id: "discovery", short: "رحلة الاكتشاف", icon: Telescope, comp: DiscoveryTab },
  { id: "summary", short: "الخلاصة", icon: ListChecks, comp: SummaryTab },
];

function load<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function save(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* التخزين غير متاح */
  }
}

export default function App() {
  const [tab, setTab] = useState<string>(() => {
    const h = typeof window !== "undefined" ? window.location.hash.replace("#", "") : "";
    return TABS.some((t) => t.id === h) ? h : TABS[0].id;
  });
  const [visited, setVisited] = useState<string[]>(() => load<string[]>("atom-lab:visited", []));
  const [quizBest, setQuizBest] = useState<number | null>(() => load<number | null>("atom-lab:quiz", null));
  const contentRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useEffect(() => {
    setVisited((v) => {
      if (v.includes(tab)) return v;
      const next = [...v, tab];
      save("atom-lab:visited", next);
      return next;
    });
    try {
      history.replaceState(null, "", `#${tab}`);
    } catch {
      /* لا شيء */
    }
    // تمرير الزر النشط إلى مجال الرؤية داخل الشريط
    const btn = navRef.current?.querySelector<HTMLElement>(`[data-tab="${tab}"]`);
    btn?.scrollIntoView({ inline: "center", block: "nearest", behavior: first.current ? "auto" : "smooth" });
  }, [tab]);

  const go = useCallback((id: string) => {
    setTab(id);
    requestAnimationFrame(() => {
      const el = contentRef.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - 92;
      window.scrollTo({ top: Math.max(0, top), behavior: first.current ? "auto" : "smooth" });
    });
  }, []);

  useEffect(() => {
    first.current = false;
  }, []);

  const onQuizScore = useCallback((s: number) => {
    setQuizBest((prev) => {
      const best = prev === null ? s : Math.max(prev, s);
      save("atom-lab:quiz", best);
      return best;
    });
  }, []);

  const idx = TABS.findIndex((t) => t.id === tab);
  const Active = TABS[idx].comp;
  const prev = TABS[idx - 1];
  const next = TABS[idx + 1];
  const pct = Math.round((visited.filter((v) => TABS.some((t) => t.id === v)).length / TABS.length) * 100);

  return (
    <div className="min-h-screen">
      <WhatsAppTopBar />
      <Hero onGo={go} />

      {/* شريط التبويبات */}
      <div className="sticky top-0 z-40 border-y border-leaf-200/80 bg-white/85 backdrop-blur-xl">
        <div className="relative mx-auto max-w-6xl">
          <div ref={navRef} role="tablist" aria-label="تبويبات مختبر الذرّة" className="thin-scroll flex gap-1.5 overflow-x-auto px-3 py-2.5">
            {TABS.map((t, i) => {
              const Icon = t.icon;
              const active = t.id === tab;
              const seen = visited.includes(t.id);
              return (
                <button
                  key={t.id}
                  data-tab={t.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => go(t.id)}
                  className={cn(
                    "group relative flex min-w-[78px] shrink-0 flex-col items-center gap-1 rounded-2xl px-2.5 py-2 text-[12px] font-semibold leading-tight transition sm:min-w-[92px] sm:text-[13px]",
                    active
                      ? "bg-gradient-to-b from-leaf-500 to-leaf-700 text-white shadow-lg shadow-leaf-600/30"
                      : "text-leaf-800 hover:bg-leaf-100",
                  )}
                >
                  <span
                    className={cn(
                      "grid h-8 w-8 place-items-center rounded-xl transition",
                      active ? "bg-white/20" : "bg-leaf-100 group-hover:bg-white",
                    )}
                  >
                    <Icon size={18} />
                  </span>
                  <span className="whitespace-nowrap">{t.short}</span>
                  <span
                    className={cn(
                      "kx absolute start-1.5 top-1 text-[10px] opacity-60",
                      active ? "text-white" : "text-leaf-600",
                    )}
                  >
                    {i + 1}
                  </span>
                  {seen && !active && (
                    <span className="absolute end-1.5 top-1.5 grid h-4 w-4 place-items-center rounded-full bg-leaf-500 text-white">
                      <Check size={10} strokeWidth={3} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          <div className="absolute inset-x-0 bottom-0 h-[3px] bg-leaf-100" dir="rtl">
            <div className="h-full rounded-full bg-gradient-to-l from-leaf-500 to-leaf-300 transition-all duration-700" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>

      {/* المحتوى */}
      <main ref={contentRef} className="mx-auto max-w-6xl px-3 py-6 sm:px-4 sm:py-8">
        <div key={tab}>
          <Active go={go} visited={visited} quizBest={quizBest} onQuizScore={onQuizScore} />
        </div>

        <nav className="mt-8 flex items-center justify-between gap-3" aria-label="التنقّل بين التبويبات">
          {prev ? (
            <Btn variant="outline" onClick={() => go(prev.id)}>
              <ChevronRight size={18} />
              <span className="text-start">
                <span className="block text-[11px] text-leaf-600">السابق</span>
                {prev.short}
              </span>
            </Btn>
          ) : (
            <span />
          )}
          {next ? (
            <Btn variant="primary" onClick={() => go(next.id)}>
              <span className="text-start">
                <span className="block text-[11px] text-leaf-100">التالي</span>
                {next.short}
              </span>
              <ChevronLeft size={18} />
            </Btn>
          ) : (
            <span />
          )}
        </nav>
      </main>

      <WhatsAppFooter />
    </div>
  );
}
