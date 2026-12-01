import { useCallback, useEffect, useRef, useState, type ComponentType, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight, Calculator, Check, Compass, Dumbbell, Gauge, RotateCcw, Scale, Sparkles, Timer, Trophy, Zap, type LucideIcon } from "lucide-react";
import { cn } from "@/utils/cn";
import { ProgressProvider, useProgress } from "@/lib/progress";
import { GlobalDefs } from "@/components/svgkit";
import { BottomContactCard, TopContactBar } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { MB, M, Panel, SectionTitle } from "@/components/ui";
import { r } from "@/lib/physics";
import EffortTab from "@/tabs/EffortTab";
import LawTab from "@/tabs/LawTab";
import SignTab from "@/tabs/SignTab";
import JouleTab from "@/tabs/JouleTab";
import PowerTab from "@/tabs/PowerTab";
import UnitsTab from "@/tabs/UnitsTab";
import EnrichTab from "@/tabs/EnrichTab";
import SolveTab from "@/tabs/SolveTab";
import QuizTab from "@/tabs/QuizTab";

type TabDef = { id: string; short: string; title: string; icon: LucideIcon; Comp: ComponentType };

const TABS: TabDef[] = [
  { id: "effort", short: "الجهد والعمل", title: "الجهد ليس عملاً", icon: Dumbbell, Comp: EffortTab },
  { id: "law", short: "قانون العمل", title: "قانون العمل", icon: Scale, Comp: LawTab },
  { id: "sign", short: "إشارة العمل", title: "إشارة العمل", icon: Compass, Comp: SignTab },
  { id: "joule", short: "الجول", title: "الجول", icon: Zap, Comp: JouleTab },
  { id: "power", short: "الاستطاعة", title: "الاستطاعة", icon: Timer, Comp: PowerTab },
  { id: "units", short: "الواط والحصان", title: "الواط والحصان البخاري", icon: Gauge, Comp: UnitsTab },
  { id: "enrich", short: "إثراء", title: "إثراء", icon: Sparkles, Comp: EnrichTab },
  { id: "solve", short: "حلّ المسائل", title: "حلّ المسائل", icon: Calculator, Comp: SolveTab },
  { id: "quiz", short: "اختبر نفسك", title: "اختبر نفسك", icon: Trophy, Comp: QuizTab },
];

function initialTab(): number {
  const h = typeof location !== "undefined" ? location.hash.replace("#", "") : "";
  const i = TABS.findIndex((t) => t.id === h);
  return i >= 0 ? i : 0;
}

/* ───────── ملخص القوانين ───────── */
function CheatSheet() {
  return (
    <Panel className="bg-gradient-to-br from-white via-forest-50 to-sand-50">
      <SectionTitle icon={<Check className="h-5 w-5" />} sub="ملخّص «تعلمت» — كل ما تحتاجه في بطاقة واحدة.">
        بطاقة قوانين الدرس
      </SectionTitle>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-forest-200 bg-white p-3">
          <div className="text-center text-sm font-bold text-forest-700">العمل</div>
          <MB>{r`W = F\,d`}</MB>
          <p className="text-center text-[13px] leading-6 text-muted">
            <M>W</M> بالجول، <M>F</M> بالنيوتن، <M>d</M> بالمتر (القوة والانتقال في الاتجاه نفسه).
          </p>
        </div>
        <div className="rounded-2xl border border-forest-200 bg-white p-3">
          <div className="text-center text-sm font-bold text-forest-700">الجول</div>
          <MB>{r`1\,\text{J} = 1\,\text{N}\times 1\,\text{m}`}</MB>
          <p className="text-center text-[13px] leading-6 text-muted">عمل قوة نيوتن واحد تنقل نقطة تأثيرها متراً.</p>
        </div>
        <div className="rounded-2xl border border-forest-200 bg-white p-3">
          <div className="text-center text-sm font-bold text-forest-700">الاستطاعة</div>
          <MB>{r`P = \dfrac{W}{t}`}</MB>
          <p className="text-center text-[13px] leading-6 text-muted">
            <M>P</M> بالواط، <M>W</M> بالجول، <M>t</M> بالثانية.
          </p>
        </div>
        <div className="rounded-2xl border border-forest-200 bg-white p-3">
          <div className="text-center text-sm font-bold text-forest-700">الواط والحصان</div>
          <MB small>{r`1\,\text{W} = 1\,\dfrac{\text{J}}{\text{s}}`}</MB>
          <MB small>{r`1\,\text{HP} = 750\,\text{W}`}</MB>
        </div>
      </div>
      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        <div className="rounded-xl bg-forest-100 px-4 py-2 text-center text-[14.5px] font-semibold text-forest-900">
          القوة موافقة للانتقال ⇐ <span className="kx">W &gt; 0</span> موجب
        </div>
        <div className="rounded-xl bg-coral-100 px-4 py-2 text-center text-[14.5px] font-semibold text-coral-700">
          القوة معاكسة للانتقال ⇐ <span className="kx">W &lt; 0</span> سالب
        </div>
        <div className="rounded-xl bg-mist-100 px-4 py-2 text-center text-[14.5px] font-semibold text-mist-700">
          عمودية أو لا انتقال ⇐ <span className="kx">W = 0</span> معدوم
        </div>
      </div>
    </Panel>
  );
}

function Shell() {
  const [idx, setIdx] = useState(initialTab);
  const { done, reset } = useProgress();
  const listRef = useRef<HTMLDivElement>(null);
  const userNav = useRef(false);

  const go = useCallback((i: number, user = true) => {
    userNav.current = user;
    setIdx(Math.max(0, Math.min(TABS.length - 1, i)));
  }, []);

  useEffect(() => {
    history.replaceState(null, "", `#${TABS[idx].id}`);
    const btn = listRef.current?.querySelector<HTMLElement>(`[data-tab="${TABS[idx].id}"]`);
    btn?.scrollIntoView({ inline: "center", block: "nearest", behavior: userNav.current ? "smooth" : "auto" });
    if (userNav.current) {
      document.getElementById("lab-top")?.scrollIntoView({ behavior: "smooth", block: "start" });
      userNav.current = false;
    }
  }, [idx]);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    // الصفحة RTL: السهم الأيسر = التالي، الأيمن = السابق
    let n = idx;
    if (e.key === "ArrowLeft") n = idx + 1;
    else if (e.key === "ArrowRight") n = idx - 1;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = TABS.length - 1;
    else return;
    e.preventDefault();
    go(n);
    listRef.current?.querySelector<HTMLElement>(`[data-tab="${TABS[Math.max(0, Math.min(TABS.length - 1, n))].id}"]`)?.focus();
  };

  const T = TABS[idx];
  const prev = TABS[idx - 1];
  const next = TABS[idx + 1];

  return (
    <>
      <TopContactBar />
      <Hero total={TABS.length} onStart={() => document.getElementById("lab-top")?.scrollIntoView({ behavior: "smooth" })} onQuiz={() => go(TABS.length - 1)} />

      <div id="lab-top" className="scroll-mt-0" />
      <nav aria-label="أفكار الدرس" className="sticky top-0 z-40 border-y border-forest-200/80 bg-forest-50/90 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-2 sm:px-4">
          <div ref={listRef} role="tablist" aria-label="تبويبات المختبر" onKeyDown={onKey} className="no-scrollbar flex gap-2 overflow-x-auto py-2.5">
            {TABS.map((t, i) => {
              const on = i === idx;
              const ok = done.includes(t.id);
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  role="tab"
                  id={`tab-${t.id}`}
                  data-tab={t.id}
                  aria-selected={on}
                  aria-controls={`panel-${t.id}`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => go(i)}
                  className={cn(
                    "group relative flex min-h-12 shrink-0 cursor-pointer items-center gap-2 rounded-2xl border px-3 text-sm font-bold transition sm:px-4",
                    on ? "border-forest-700 bg-gradient-to-b from-forest-600 to-forest-700 text-white shadow-[0_12px_22px_-12px_rgba(26,57,43,0.9)]" : "border-forest-200 bg-white text-forest-800 hover:bg-forest-100",
                  )}
                >
                  <span className={cn("kx flex h-6 w-6 items-center justify-center rounded-full text-xs", on ? "bg-white/20" : "bg-forest-100 text-forest-700")}>{i + 1}</span>
                  <Icon className="h-4.5 w-4.5" aria-hidden />
                  <span className="whitespace-nowrap">{t.short}</span>
                  {ok && (
                    <span className={cn("flex h-5 w-5 items-center justify-center rounded-full", on ? "bg-sand-300 text-forest-950" : "bg-forest-600 text-white")} title="أتقنت هذه الفكرة">
                      <Check className="h-3.5 w-3.5" aria-hidden />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-3 pb-6 pt-6 sm:px-4">
        <div key={T.id} role="tabpanel" id={`panel-${T.id}`} aria-labelledby={`tab-${T.id}`} className="anim-rise">
          <T.Comp />
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          {prev ? (
            <button type="button" onClick={() => go(idx - 1)} className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-2xl border border-forest-200 bg-white px-5 font-bold text-forest-800 transition hover:bg-forest-50">
              <ArrowRight className="h-5 w-5" aria-hidden /> السابق: {prev.title}
            </button>
          ) : (
            <span />
          )}
          {next && (
            <button type="button" onClick={() => go(idx + 1)} className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-2xl bg-forest-600 px-5 font-bold text-white shadow-[0_12px_22px_-12px_rgba(26,57,43,0.9)] transition hover:bg-forest-700">
              التالي: {next.title} <ArrowLeft className="h-5 w-5" aria-hidden />
            </button>
          )}
        </div>

        <div className="mt-10 space-y-4">
          <CheatSheet />
          <div className="flex justify-center">
            <button type="button" onClick={reset} className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-forest-200 bg-white px-4 py-1.5 text-[13px] font-semibold text-muted transition hover:bg-forest-50">
              <RotateCcw className="h-3.5 w-3.5" aria-hidden /> مسح تقدّمي في المختبر
            </button>
          </div>
        </div>
      </main>

      <BottomContactCard />
    </>
  );
}

export default function App() {
  return (
    <ProgressProvider>
      <GlobalDefs />
      <Shell />
    </ProgressProvider>
  );
}
