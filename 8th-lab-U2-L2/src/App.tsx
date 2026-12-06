import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactElement,
} from "react";
import { Footer, Hero, MidBanner, TopBar } from "@/components/Chrome";
import {
  IconAmp,
  IconArrowNext,
  IconArrowPrev,
  IconBattery,
  IconBolt,
  IconFlow,
  IconOhm,
  IconQuiz,
  IconResistor,
  IconVoltmeter,
} from "@/components/icons";
import { StationCurrent } from "@/tabs/StationCurrent";
import { StationIntensity } from "@/tabs/StationIntensity";
import { StationAmmeter } from "@/tabs/StationAmmeter";
import { StationVoltage } from "@/tabs/StationVoltage";
import { StationVoltmeter } from "@/tabs/StationVoltmeter";
import { StationOhm } from "@/tabs/StationOhm";
import { StationResistance } from "@/tabs/StationResistance";
import { StationQuiz } from "@/tabs/StationQuiz";

type IconType = (p: { className?: string }) => ReactElement;

type TabMeta = {
  id: string;
  index: string;
  title: string;
  short: string;
  blurb: string;
  icon: IconType;
};

const TABS: TabMeta[] = [
  {
    id: "current",
    index: "1",
    title: "ما التيار الكهربائي؟",
    short: "مفهوم التيار",
    blurb: "إلكترونات حرّة، اتجاهان للتيار، وتشبيه مائي حيّ يجعل الفكرة حدساً — كلها بين يديك.",
    icon: IconBolt,
  },
  {
    id: "intensity",
    index: "2",
    title: "شدة التيار الكهربائي",
    short: "الشدة I=Q/t",
    blurb: "حرّك منزلقات الشحنة والزمن، وشاهد عداد الأمبير وناقل المعدن يستجيبان لحظياً.",
    icon: IconFlow,
  },
  {
    id: "ammeter",
    index: "3",
    title: "قياس الشدة: الأمبيرمتر",
    short: "الأمبيرمتر",
    blurb: "اربط الجهاز صح أو خطأ بنفسك، وراقب عواقب الربط الخاطئ — بأمان تام هنا.",
    icon: IconAmp,
  },
  {
    id: "voltage",
    index: "4",
    title: "التوتر الكهربائي",
    short: "التوتر V=W/Q",
    blurb: "من بطارية الساعة حتى خطوط النقل العملاقة: سلّم توترات تفاعلي مع قصص كل جهاز.",
    icon: IconBattery,
  },
  {
    id: "voltmeter",
    index: "5",
    title: "قياس التوتر: الفولطمتر",
    short: "الفولطمتر",
    blurb: "لماذا على التوازي؟ بدّل طريقة الربط وهدف القياس واقرأ الفرق بنفسك.",
    icon: IconVoltmeter,
  },
  {
    id: "ohm",
    index: "6",
    title: "قانون أوم",
    short: "قانون أوم",
    blurb: "مثلث سحري، مختبر كامل بمنزلقين، مصباح يسطع، ورسم بياني يُرسم أمام عينيك.",
    icon: IconOhm,
  },
  {
    id: "resistance",
    index: "7",
    title: "المقاومة الكهربائية وعواملها",
    short: "المقاومة R=ρL/A",
    blurb: "غيّر الطول والمقطع والمادة والحرارة، واحسب المقاومة فورياً مع شيفرة الألوان.",
    icon: IconResistor,
  },
  {
    id: "quiz",
    index: "8",
    title: "اختبر نفسي",
    short: "التقويم",
    blurb: "عشرة أسئلة متدرّجة مع تفسير لكل إجابة، وشريط تقدم، وبطاقة نتيجة نهائية.",
    icon: IconQuiz,
  },
];

export default function App() {
  const initial = useMemo(() => {
    const h = window.location.hash.replace("#", "");
    return TABS.some((t) => t.id === h) ? h : "current";
  }, []);
  const [active, setActive] = useState(initial);
  const contentRef = useRef<HTMLDivElement>(null);

  const goTo = useCallback((id: string, scroll = true) => {
    setActive(id);
    window.history.replaceState(null, "", `#${id}`);
    if (scroll) {
      window.requestAnimationFrame(() => {
        const el = contentRef.current;
        if (!el) return;
        const top = el.getBoundingClientRect().top + window.scrollY - 96;
        window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
      });
    }
  }, []);

  useEffect(() => {
    const onHash = () => {
      const h = window.location.hash.replace("#", "");
      if (TABS.some((t) => t.id === h)) setActive(h);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const idx = TABS.findIndex((t) => t.id === active);
  const current = TABS[idx];
  const prev = idx > 0 ? TABS[idx - 1] : null;
  const next = idx < TABS.length - 1 ? TABS[idx + 1] : null;

  return (
    <div className="min-h-screen">
      <TopBar />
      <Hero onBegin={() => goTo("current")} />

      <main className="mx-auto max-w-6xl px-4">
        <div ref={contentRef} className="pt-8">
          {/* شريط المحطات اللاصق */}
          <nav className="sticky top-0 z-40 -mx-4 mb-8 border-b border-forest-200 bg-paper/90 px-4 py-3 backdrop-blur">
            <div className="no-scrollbar flex gap-2 overflow-x-auto">
              {TABS.map((t) => {
                const Icon = t.icon;
                const on = t.id === active;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => goTo(t.id)}
                    className={`flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-bold transition-all duration-300 sm:text-sm ${
                      on
                        ? "border-forest-900 bg-forest-900 text-volt-300 shadow-panel"
                        : "border-forest-200 bg-white text-forest-700 hover:-translate-y-0.5 hover:border-forest-400"
                    }`}
                  >
                    <span dir="ltr" className={`font-mono text-[10px] ${on ? "text-volt-400" : "text-forest-400"}`}>{t.index}</span>
                    <Icon className="size-4" />
                    {t.short}
                  </button>
                );
              })}
            </div>
          </nav>

          {/* ترويسة المحطة */}
          <div className="mb-10 rounded-[28px] border border-forest-200 bg-white p-6 shadow-panel sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-bold">
                  <span dir="ltr" className="rounded-full bg-forest-950 px-3 py-1 font-mono text-volt-300">
                    STATION {current.index} / {TABS.length}
                  </span>
                  <span className="rounded-full border border-volt-300 bg-volt-100 px-3 py-1 text-volt-700">
                    التيار الكهربائي المتواصل
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-forest-950 sm:text-3xl">{current.title}</h2>
                <p className="mt-2 max-w-2xl text-[15px] leading-7 text-ink/60">{current.blurb}</p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => prev && goTo(prev.id)}
                  disabled={!prev}
                  title={prev ? prev.title : undefined}
                  className="grid size-11 place-items-center rounded-full border border-forest-200 bg-white text-forest-700 transition-all hover:border-forest-500 hover:bg-forest-50 disabled:opacity-30"
                >
                  <IconArrowPrev className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => next && goTo(next.id)}
                  disabled={!next}
                  title={next ? next.title : undefined}
                  className="grid size-11 place-items-center rounded-full bg-forest-800 text-volt-300 transition-all hover:bg-forest-700 disabled:opacity-30"
                >
                  <IconArrowNext className="size-5" />
                </button>
              </div>
            </div>
            <div className="mt-6 flex gap-1">
              {TABS.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => goTo(t.id)}
                  aria-label={t.title}
                  className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
                    t.id === active ? "bg-volt-500" : i < idx ? "bg-forest-500" : "bg-forest-100"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* محتوى المحطة */}
          <div key={active}>
            {active === "current" && <StationCurrent />}
            {active === "intensity" && <StationIntensity />}
            {active === "ammeter" && <StationAmmeter />}
            {active === "voltage" && <StationVoltage />}
            {active === "voltmeter" && <StationVoltmeter />}
            {active === "ohm" && <StationOhm />}
            {active === "resistance" && <StationResistance />}
            {active === "quiz" && <StationQuiz />}
          </div>

          {/* تنقل سفلي */}
          <div className="mt-14 grid gap-3 sm:grid-cols-2">
            {prev ? (
              <button
                type="button"
                onClick={() => goTo(prev.id)}
                className="group card-hover flex items-center gap-3 rounded-3xl border border-forest-200 bg-white p-5 text-right"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-forest-200 text-forest-700 transition-colors group-hover:border-forest-500">
                  <IconArrowPrev className="size-5" />
                </span>
                <span>
                  <span className="block text-xs font-bold text-forest-500">المحطة السابقة</span>
                  <span className="block font-bold text-forest-900">{prev.title}</span>
                </span>
              </button>
            ) : (
              <div />
            )}
            {next && (
              <button
                type="button"
                onClick={() => goTo(next.id)}
                className="group card-hover flex items-center justify-end gap-3 rounded-3xl border border-forest-200 bg-white p-5 text-left sm:col-start-2"
              >
                <span>
                  <span className="block text-xs font-bold text-forest-500">المحطة التالية</span>
                  <span className="block font-bold text-forest-900">{next.title}</span>
                </span>
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-forest-800 text-volt-300">
                  <IconArrowNext className="size-5" />
                </span>
              </button>
            )}
          </div>

          <MidBanner />
        </div>
      </main>

      <Footer onGo={(id) => goTo(id)} />
    </div>
  );
}
