import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Atom, BookOpen, ChevronLeft, ChevronRight, FlaskConical, Grid3x3, Handshake, ListChecks, Magnet, Rocket, Scale, Sparkles, Trophy, Zap } from "lucide-react";
import { Footer, Header } from "./components/Chrome";
import { Tex } from "./components/Tex";
import { ProgressProvider, useProgress } from "./lib/progress";
import { StartTab } from "./tabs/StartTab";
import { AtomTab } from "./tabs/AtomTab";
import { IonTab } from "./tabs/IonTab";
import { ElementsTab } from "./tabs/ElementsTab";
import { IonicTab } from "./tabs/IonicTab";
import { CovalentTab } from "./tabs/CovalentTab";
import { PropsTab } from "./tabs/PropsTab";
import { CompareTab } from "./tabs/CompareTab";
import { EnrichTab } from "./tabs/EnrichTab";
import { BookTab } from "./tabs/BookTab";
import { SummaryTab } from "./tabs/SummaryTab";
import { ExamTab } from "./tabs/ExamTab";

interface TabDef {
  id: string;
  label: string;
  icon: ReactNode;
  render: (go: (id: string) => void) => ReactNode;
}

const TABS: TabDef[] = [
  { id: "start", label: "ابدأ هنا", icon: <Rocket size={17} />, render: (go) => <StartTab go={go} /> },
  { id: "atom", label: "الذرّة", icon: <Atom size={17} />, render: () => <AtomTab /> },
  { id: "ions", label: "الأيونات", icon: <Zap size={17} />, render: () => <IonTab /> },
  { id: "elements", label: "فلزّ أم لافلزّ", icon: <Grid3x3 size={17} />, render: () => <ElementsTab /> },
  { id: "ionic", label: "الرابطة الأيونية", icon: <Magnet size={17} />, render: (go) => <IonicTab go={go} /> },
  { id: "covalent", label: "الرابطة المشتركة", icon: <Handshake size={17} />, render: (go) => <CovalentTab go={go} /> },
  { id: "props", label: "مختبر الخواص", icon: <FlaskConical size={17} />, render: () => <PropsTab /> },
  { id: "compare", label: "المقارنة والمحقّق", icon: <Scale size={17} />, render: () => <CompareTab /> },
  { id: "enrich", label: "إثراء", icon: <Sparkles size={17} />, render: () => <EnrichTab /> },
  { id: "book", label: "أسئلة الكتاب", icon: <BookOpen size={17} />, render: () => <BookTab /> },
  { id: "summary", label: "الخلاصة", icon: <ListChecks size={17} />, render: () => <SummaryTab /> },
  { id: "exam", label: "الاختبار الشامل", icon: <Trophy size={17} />, render: (go) => <ExamTab go={go} /> },
];

function Shell() {
  const initial = TABS.find((t) => t.id === window.location.hash.slice(1))?.id ?? "start";
  const [tab, setTab] = useState(initial);
  const { visit, visited } = useProgress();
  const barRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const idx = TABS.findIndex((t) => t.id === tab);

  const go = useCallback((id: string) => {
    setTab(id);
    window.history.replaceState(null, "", `#${id}`);
    requestAnimationFrame(() => {
      const el = topRef.current;
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 66, behavior: "smooth" });
    });
  }, []);

  useEffect(() => {
    visit(tab);
    const btn = barRef.current?.querySelector<HTMLElement>(`[data-tab="${tab}"]`);
    btn?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [tab, visit]);

  const cur = TABS[idx];
  const prev = TABS[idx - 1];
  const next = TABS[idx + 1];

  return (
    <div className="min-h-screen" dir="rtl" lang="ar">
      <Header />

      <div ref={topRef} />
      <nav className="sticky top-0 z-40 border-b border-g-200 bg-[#f6faf6]/90 backdrop-blur-md" aria-label="تبويبات الدرس">
        <div ref={barRef} role="tablist" className="tabs-scroll mx-auto max-w-6xl flex gap-1.5 overflow-x-auto px-3 py-2">
          {TABS.map((t, i) => {
            const on = t.id === tab;
            return (
              <button
                key={t.id}
                role="tab"
                aria-selected={on}
                data-tab={t.id}
                onClick={() => go(t.id)}
                className={`group shrink-0 flex items-center gap-2 rounded-xl px-3 py-2 text-[14px] font-semibold cursor-pointer transition border ${on ? "bg-g-700 text-white border-g-700 shadow-md" : "bg-white/70 text-g-800 border-g-200 hover:bg-g-100"}`}
              >
                <span className={`w-5 h-5 rounded-md grid place-items-center text-[11px] ${on ? "bg-white/20" : "bg-g-100 text-g-700"}`}><Tex c={String(i + 1)} /></span>
                {t.icon}
                <span className="whitespace-nowrap">{t.label}</span>
                {!on && visited.includes(t.id) && <span className="w-1.5 h-1.5 rounded-full bg-g-500" />}
              </button>
            );
          })}
        </div>
      </nav>

      <main className="mx-auto max-w-6xl px-3 sm:px-4 pt-6" role="tabpanel" aria-label={cur.label}>
        <div key={tab}>{cur.render(go)}</div>

        <div className="mt-8 grid grid-cols-2 gap-3">
          {prev ? (
            <button onClick={() => go(prev.id)} className="group card flex items-center gap-3 p-4 text-start hover:border-g-500 transition cursor-pointer">
              <ChevronRight className="text-g-500 group-hover:translate-x-1 transition" />
              <span><span className="block text-xs text-g-500">السابق</span><span className="font-bold text-g-900">{prev.label}</span></span>
            </button>
          ) : <span />}
          {next ? (
            <button onClick={() => go(next.id)} className="group card flex items-center justify-end gap-3 p-4 text-end hover:border-g-500 transition cursor-pointer">
              <span><span className="block text-xs text-g-500">التالي</span><span className="font-bold text-g-900">{next.label}</span></span>
              <ChevronLeft className="text-g-500 group-hover:-translate-x-1 transition" />
            </button>
          ) : <span />}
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
