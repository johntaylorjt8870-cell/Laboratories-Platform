import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, FlaskConical, Rocket } from "lucide-react";
import { Footer, TopBar } from "@/components/Contact";
import { HeroArt } from "@/components/art";
import { ProgressProvider, useProgress } from "@/lib/progress";
import { Rich } from "@/lib/tex";
import { cn } from "@/utils/cn";
import { TABS, type TabId } from "@/tabs/meta";
import Intro from "@/tabs/Intro";
import Read from "@/tabs/Read";
import Covalent from "@/tabs/Covalent";
import Ionic from "@/tabs/Ionic";
import ValenceTable from "@/tabs/ValenceTable";
import Radicals from "@/tabs/Radicals";
import Builder from "@/tabs/Builder";
import Naming from "@/tabs/Naming";
import Quiz from "@/tabs/Quiz";
import Enrich from "@/tabs/Enrich";
import Summary from "@/tabs/Summary";

const initialTab = (): TabId => {
  const h = window.location.hash.replace("#", "") as TabId;
  return TABS.some((t) => t.id === h) ? h : "intro";
};

function ProgressRing({ done, total }: { done: number; total: number }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative grid h-[68px] w-[68px] place-items-center">
      <svg viewBox="0 0 64 64" className="diagram absolute inset-0 -rotate-90">
        <circle cx="32" cy="32" r={r} fill="none" stroke="rgba(255,255,255,.2)" strokeWidth="6" />
        <circle
          cx="32"
          cy="32"
          r={r}
          fill="none"
          stroke="#bfe6c8"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - done / total)}
          style={{ transition: "stroke-dashoffset .8s ease" }}
        />
      </svg>
      <span className="num relative text-[1.1rem] font-bold text-white">
        {done}/{total}
      </span>
    </div>
  );
}

function Hero({ go }: { go: (id: TabId) => void }) {
  const { visited } = useProgress();
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-leaf-800 via-leaf-700 to-leaf-600 text-white">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='112' height='194' viewBox='0 0 112 194'%3E%3Cg fill='none' stroke='white' stroke-width='1.4'%3E%3Cpath d='M56 2l27 15.5v31L56 64 29 48.5v-31z'/%3E%3Cpath d='M0 99l27 15.5v31L0 161M112 99l-27 15.5v31L112 161'/%3E%3Cpath d='M56 131l27 15.5v31L56 193 29 177.5v-31z'/%3E%3C/g%3E%3C/svg%3E\")",
        }}
      />
      <div aria-hidden className="absolute -start-24 top-10 h-72 w-72 rounded-full bg-leaf-400/25 blur-3xl" />
      <div aria-hidden className="absolute -bottom-24 end-10 h-72 w-72 rounded-full bg-sand-300/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 lg:grid-cols-[1.15fr_1fr] lg:py-14">
        <div>
          <div className="mb-4 flex flex-wrap gap-2 text-[0.82rem] font-semibold">
            {["الكيمياء", "الصف الثامن", "الوحدة الأولى", "الدرس الثالث"].map((t) => (
              <span key={t} className="rounded-full bg-white/12 px-3 py-1 ring-1 ring-white/25">{t}</span>
            ))}
            <span className="rounded-full bg-sand-300/90 px-3 py-1 text-leaf-950">
              <Rich>الصفحات 18–23</Rich>
            </span>
          </div>
          <h1 className="text-[2.2rem] font-bold leading-[1.35] sm:text-[2.9rem]">
            صيغةُ <span className="shimmer-text">المركّباتِ الكيميائيَّةِ</span>
          </h1>
          <p className="mt-3 max-w-xl text-[1.08rem] leading-[2] text-leaf-50/95">
            مختبر تفاعلي كامل: تنقل الإلكترونات بيدك، وتبني الجذور وتفكّكها، وتوازن الشحنات على ميزان، وتكتب الصيغ وتسمّيها، مع إثراء يتجاوز الكتاب.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => go("intro")} className="btn bg-white !px-5 !py-3 text-leaf-800 shadow-lg hover:-translate-y-0.5 hover:bg-leaf-50">
              <Rocket size={18} /> ابدأ الاستكشاف
            </button>
            <button type="button" onClick={() => go("builder")} className="btn !px-5 !py-3 text-white ring-1 ring-white/40 hover:bg-white/10">
              <FlaskConical size={18} /> مختبر كتابة الصيغة
            </button>
            <div className="ms-1 flex items-center gap-3">
              <ProgressRing done={visited.length} total={TABS.length} />
              <div className="text-[0.85rem] leading-snug text-leaf-100">
                تبويبات
                <br />
                زرتَها
              </div>
            </div>
          </div>
        </div>
        <HeroArt />
      </div>
    </section>
  );
}

function Shell() {
  const [tab, setTab] = useState<TabId>(initialTab);
  const { visit, visited } = useProgress();
  const barRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  const go = useCallback((id: TabId) => {
    setTab(id);
    window.history.replaceState(null, "", `#${id}`);
  }, []);

  useEffect(() => {
    visit(tab);
    const el = barRef.current?.querySelector<HTMLElement>(`[data-tab="${tab}"]`);
    el?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const top = topRef.current;
    if (top) {
      const y = top.getBoundingClientRect().top + window.scrollY - 6;
      if (window.scrollY > y) window.scrollTo({ top: y, behavior: "smooth" });
    }
  }, [tab, visit]);

  const idx = TABS.findIndex((t) => t.id === tab);
  const prev = idx > 0 ? TABS[idx - 1] : null;
  const next = idx < TABS.length - 1 ? TABS[idx + 1] : null;

  const onKey = (e: React.KeyboardEvent) => {
    // الواجهة من اليمين إلى اليسار: السهم الأيسر = التالي
    if (e.key === "ArrowLeft" && next) go(next.id);
    if (e.key === "ArrowRight" && prev) go(prev.id);
  };

  const view: Record<TabId, ReactNode> = {
    intro: <Intro go={go} />,
    read: <Read />,
    covalent: <Covalent />,
    ionic: <Ionic />,
    valence: <ValenceTable />,
    radicals: <Radicals />,
    builder: <Builder />,
    naming: <Naming />,
    quiz: <Quiz />,
    enrich: <Enrich />,
    summary: <Summary />,
  };

  return (
    <div className="min-h-screen">
      <TopBar />
      <Hero go={go} />

      <div ref={topRef} />
      <nav
        aria-label="تبويبات الدرس"
        className="no-print sticky top-0 z-30 border-b border-leaf-100 bg-white/85 shadow-[0_6px_20px_-12px_rgba(28,55,39,.25)] backdrop-blur-md"
      >
        <div ref={barRef} role="tablist" onKeyDown={onKey} className="scroll-x mx-auto flex max-w-6xl gap-1 px-3 py-2.5">
          {TABS.map((t, i) => {
            const active = t.id === tab;
            const seen = visited.includes(t.id);
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                id={`tab-${t.id}`}
                aria-selected={active}
                aria-controls="panel"
                tabIndex={active ? 0 : -1}
                data-tab={t.id}
                onClick={() => go(t.id)}
                className={cn(
                  "group relative flex shrink-0 items-center gap-2 rounded-2xl px-3.5 py-2 text-[0.95rem] font-semibold transition",
                  active
                    ? "bg-gradient-to-l from-leaf-600 to-leaf-700 text-white shadow-md shadow-leaf-700/25"
                    : "text-leaf-800 hover:bg-leaf-100"
                )}
              >
                <span className={cn("transition", active ? "text-white" : "text-leaf-500 group-hover:text-leaf-700")}>{t.icon}</span>
                <span className="num hidden text-[0.78rem] opacity-60 xl:inline">{i + 1}</span>
                <span title={t.label}>{t.short}</span>
                {seen && !active && <CheckCircle2 size={14} className="text-leaf-400" />}
              </button>
            );
          })}
        </div>
      </nav>

      <main className="mx-auto max-w-6xl px-4 pb-6 pt-8 sm:pt-10">
        <div id="panel" role="tabpanel" aria-labelledby={`tab-${tab}`} key={tab} className="fade-up">
          {view[tab]}
        </div>

        <div className="no-print mt-12 grid gap-3 sm:grid-cols-2">
          {prev ? (
            <button type="button" onClick={() => go(prev.id)} className="card group flex items-center gap-3 p-4 text-start transition hover:-translate-y-0.5 hover:border-leaf-300 hover:shadow-lift">
              <ArrowRight className="shrink-0 text-leaf-500 transition group-hover:translate-x-1" />
              <span>
                <span className="block text-[0.8rem] text-muted">التبويب السابق</span>
                <span className="font-bold text-leaf-900">{prev.label}</span>
              </span>
            </button>
          ) : (
            <span />
          )}
          {next && (
            <button type="button" onClick={() => go(next.id)} className="card group flex items-center justify-between gap-3 bg-gradient-to-l from-leaf-50 to-white p-4 text-start transition hover:-translate-y-0.5 hover:border-leaf-300 hover:shadow-lift">
              <span>
                <span className="block text-[0.8rem] text-muted">التبويب التالي</span>
                <span className="font-bold text-leaf-900">{next.label}</span>
              </span>
              <ArrowLeft className="shrink-0 text-leaf-500 transition group-hover:-translate-x-1" />
            </button>
          )}
        </div>
      </main>

      <Footer />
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
