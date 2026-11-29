import { useEffect, useRef, useState, lazy, Suspense } from "react";
import { WhatsAppBanner, WhatsAppIcon } from "./components/WhatsAppBanner";
import OverviewTab from "./tabs/OverviewTab";

const ChargeTab = lazy(() => import("./tabs/ChargeTab"));
const ElectroscopeTab = lazy(() => import("./tabs/ElectroscopeTab"));
const RubbingTab = lazy(() => import("./tabs/RubbingTab"));
const InteractionTab = lazy(() => import("./tabs/InteractionTab"));
const MethodsTab = lazy(() => import("./tabs/MethodsTab"));
const CoulombTab = lazy(() => import("./tabs/CoulombTab"));
const LightningTab = lazy(() => import("./tabs/LightningTab"));
const QuizTab = lazy(() => import("./tabs/QuizTab"));

const TABS = [
  { id: "overview", label: "نظرة عامة", icon: "🏠" },
  { id: "charge", label: "الشحنة", icon: "⚛️" },
  { id: "electroscope", label: "الكاشف", icon: "🔬" },
  { id: "rubbing", label: "الدلك", icon: "🧤" },
  { id: "interaction", label: "تجاذب وتنافر", icon: "🎱" },
  { id: "methods", label: "اللمس والتأثير", icon: "🤝" },
  { id: "coulomb", label: "قانون كولوم", icon: "⚖️" },
  { id: "lightning", label: "البرق", icon: "⛈️" },
  { id: "quiz", label: "اختبر نفسك", icon: "🏆" },
] as const;

type TabId = (typeof TABS)[number]["id"];

function Loader() {
  return (
    <div className="flex items-center justify-center py-24">
      <div className="flex items-center gap-3 text-moss-700">
        <span className="h-3 w-3 animate-bounce rounded-full bg-moss-600" style={{ animationDelay: "0s" }} />
        <span className="h-3 w-3 animate-bounce rounded-full bg-moss-500" style={{ animationDelay: "0.15s" }} />
        <span className="h-3 w-3 animate-bounce rounded-full bg-moss-400" style={{ animationDelay: "0.3s" }} />
        <span className="font-semibold">جارٍ تحميل المحطة…</span>
      </div>
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState<TabId>(() => {
    const h = window.location.hash.replace("#", "") as TabId;
    return TABS.some((t) => t.id === h) ? h : "overview";
  });
  const contentRef = useRef<HTMLDivElement>(null);

  const goTo = (id: string) => {
    if (TABS.some((t) => t.id === id)) {
      setTab(id as TabId);
      window.location.hash = id;
      window.setTimeout(() => contentRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 30);
    }
  };

  useEffect(() => {
    const onHash = () => {
      const h = window.location.hash.replace("#", "") as TabId;
      if (TABS.some((t) => t.id === h)) setTab(h);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const idx = TABS.findIndex((t) => t.id === tab);
  const prev = TABS[idx - 1];
  const next = TABS[idx + 1];

  return (
    <div dir="rtl" className="min-h-screen font-arabic">
      <WhatsAppBanner variant="top" />

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-moss-200 glass">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-moss-600 to-moss-800 text-white shadow-lg">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
              <span className="absolute -end-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-clay-500 text-[10px] font-bold">+</span>
            </div>
            <div className="leading-tight">
              <h1 className="text-base font-bold text-moss-950 md:text-lg">مختبر الكهرباء الساكنة التفاعلي</h1>
              <p className="text-xs text-moss-700">الفيزياء · الصف الثامن · الوحدة الثانية · الدرس الأول</p>
            </div>
          </div>
          <a
            href="https://wa.me/963930215022"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full border border-emerald-300 bg-white px-3 py-1.5 text-sm font-semibold text-moss-900 shadow-sm transition hover:bg-emerald-50 md:flex"
          >
            <WhatsAppIcon className="h-6 w-6" />
            <bdi dir="ltr" className="num">0930215022</bdi>
          </a>
        </div>
        {/* Tabs */}
        <nav className="mx-auto max-w-7xl px-2 pb-2" aria-label="محطات الدرس">
          <div className="scrollbar-thin flex gap-1.5 overflow-x-auto pb-1">
            {TABS.map((t, i) => {
              const active = t.id === tab;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => goTo(t.id)}
                  aria-current={active ? "page" : undefined}
                  className={`flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition ${
                    active ? "tab-active" : "text-moss-800 hover:bg-moss-100"
                  }`}
                >
                  <span className="text-base">{t.icon}</span>
                  <span>{t.label}</span>
                  {i > 0 && (
                    <span className={`num rounded-md px-1.5 text-[10px] ${active ? "bg-white/20" : "bg-moss-100 text-moss-700"}`}>
                      <bdi dir="ltr">{i}</bdi>
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      {/* Content */}
      <main ref={contentRef} className="mx-auto max-w-7xl scroll-mt-32 px-4 py-6 md:py-8">
        <Suspense fallback={<Loader />}>
          <div key={tab} className="animate-fade-in">
            {tab === "overview" && <OverviewTab goTo={goTo} />}
            {tab === "charge" && <ChargeTab />}
            {tab === "electroscope" && <ElectroscopeTab />}
            {tab === "rubbing" && <RubbingTab />}
            {tab === "interaction" && <InteractionTab />}
            {tab === "methods" && <MethodsTab />}
            {tab === "coulomb" && <CoulombTab />}
            {tab === "lightning" && <LightningTab />}
            {tab === "quiz" && <QuizTab />}
          </div>
        </Suspense>

        {/* Prev / Next */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-moss-200 pt-6">
          {prev ? (
            <button type="button" onClick={() => goTo(prev.id)} className="flex items-center gap-2 rounded-2xl border border-moss-300 bg-white px-4 py-3 text-sm font-semibold text-moss-800 transition hover:bg-moss-50">
              <span>→</span>
              <span>
                السابق: {prev.icon} {prev.label}
              </span>
            </button>
          ) : (
            <span />
          )}
          {next ? (
            <button type="button" onClick={() => goTo(next.id)} className="flex items-center gap-2 rounded-2xl bg-moss-700 px-4 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-moss-800">
              <span>
                التالي: {next.icon} {next.label}
              </span>
              <span>←</span>
            </button>
          ) : (
            <span />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-6">
        <div className="mx-auto max-w-7xl px-4 pb-6 text-center text-xs text-moss-700">
          <p>
            المحتوى المقتبس من الكتاب المدرسي (ص 73–86) موسوم بـ «من الكتاب»، وما عداه شرح وإثراء من إعداد المنصة. جميع المحاكاة نماذج
            تعليمية مبسّطة.
          </p>
        </div>
        <WhatsAppBanner variant="bottom" />
      </footer>
    </div>
  );
}
