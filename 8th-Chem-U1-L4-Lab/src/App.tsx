import { useEffect, useRef, type ComponentType } from "react";
import { Check, ChevronLeft, ChevronRight, FlaskConical, GraduationCap, Sparkles } from "lucide-react";
import { cn } from "@/utils/cn";
import { GROUPS, LabProvider, TABS, useLab, type TabId } from "@/state";
import { HeroArt, SvgDefs } from "@/components/art";
import { ContactCard, ContactChip } from "@/components/Contact";
import { BookTag, EnrichTag, Num, Ring } from "@/components/ui";
import Home from "@/tabs/Home";
import Scenes from "@/tabs/Scenes";
import Definition from "@/tabs/Definition";
import Magnesium from "@/tabs/Magnesium";
import Sorting from "@/tabs/Sorting";
import Equations from "@/tabs/Equations";
import Combustion from "@/tabs/Combustion";
import Burner from "@/tabs/Burner";
import Types from "@/tabs/Types";
import Gas from "@/tabs/Gas";
import CarbonMonoxide from "@/tabs/CarbonMonoxide";
import Co2Test from "@/tabs/Co2Test";
import Names from "@/tabs/Names";
import Quiz from "@/tabs/Quiz";
import Summary from "@/tabs/Summary";

const VIEWS: Record<TabId, ComponentType> = {
  home: Home,
  scenes: Scenes,
  definition: Definition,
  magnesium: Magnesium,
  sorting: Sorting,
  equations: Equations,
  combustion: Combustion,
  burner: Burner,
  types: Types,
  gas: Gas,
  co: CarbonMonoxide,
  co2: Co2Test,
  names: Names,
  quiz: Quiz,
  summary: Summary,
};

function Hero() {
  const { visited, go } = useLab();
  const pct = Math.round((visited.length / TABS.length) * 100);
  return (
    <header className="hex-bg relative overflow-hidden bg-gradient-to-bl from-leaf-950 via-leaf-800 to-leaf-600 text-white">
      <div className="pointer-events-none absolute -end-24 top-0 h-80 w-80 rounded-full bg-leaf-300/20 blur-3xl" />
      <div className="pointer-events-none absolute -start-20 bottom-0 h-72 w-72 rounded-full bg-sun-300/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-6 px-4 pb-12 pt-8 md:grid-cols-[1.25fr_1fr] md:pb-16 md:pt-12">
        <div>
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1 text-sm font-medium ring-1 ring-white/25">
              <GraduationCap size={16} /> الصف الثامن · الوحدة الأولى
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sun-300/90 px-3 py-1 text-sm font-bold text-sun-900">
              الدرس <Num>4</Num>
            </span>
          </div>
          <h1 className="text-[2.3rem] font-bold leading-[1.25] md:text-[3.2rem]">
            مختبر
            <span className="mx-2 bg-gradient-to-l from-sun-200 to-leaf-200 bg-clip-text text-transparent">التفاعلات الكيميائية</span>
            التفاعلي
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-9 text-leaf-50/90">
            لا تحفظ… بل <b className="text-sun-200">جرّب، لاحظ، استنتج</b>، ثم اكتب المعادلة بنفسك. خمس عشرة محطة تفاعلية تأخذك من
            الفوران وتعكّر رائق الكلس إلى الاحتراق التام وغير التام وأمان الغاز المنزلي.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              onClick={() => go("scenes")}
              className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 font-bold text-leaf-900 shadow-lg shadow-leaf-950/30 transition hover:-translate-y-0.5 hover:bg-leaf-50"
            >
              <FlaskConical size={20} /> ادخل المختبر الآن
            </button>
            <div className="flex items-center gap-3 rounded-2xl bg-white/10 py-1.5 pe-5 ps-2 ring-1 ring-white/25 backdrop-blur">
              <Ring value={pct} size={52} stroke={6}>
                <span className="text-[13px] font-bold text-white">
                  <Num>{pct}%</Num>
                </span>
              </Ring>
              <div className="text-sm leading-6">
                <p className="font-bold">تقدّمك في الدرس</p>
                <p className="text-leaf-100">
                  <Num>{visited.length}</Num> من <Num>{TABS.length}</Num> محطة
                </p>
              </div>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-2 text-xs">
            <BookTag p="24–29" label="مبني على الكتاب" />
            <EnrichTag>مع إثراء علمي مميّز</EnrichTag>
          </div>
        </div>
        <div className="mx-auto w-full max-w-md">
          <HeroArt />
        </div>
      </div>
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-8 w-full text-[#f2f8f4]" aria-hidden>
        <path fill="currentColor" d="M0 30C240 70 480 0 720 24s480 50 720 6V60H0z" />
      </svg>
    </header>
  );
}

function Nav() {
  const { tab, go, visited } = useLab();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current?.querySelector<HTMLElement>('[aria-current="page"]');
    el?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [tab]);
  return (
    <nav aria-label="محطات المختبر" className="no-print sticky top-0 z-30 border-b border-leaf-200/70 bg-white/85 shadow-sm backdrop-blur-lg">
      <div ref={ref} className="scroll-none mx-auto flex max-w-6xl items-stretch gap-1 overflow-x-auto px-3 py-2.5">
        {TABS.map((t, i) => {
          const active = t.id === tab;
          const seen = visited.includes(t.id);
          const newGroup = i > 0 && TABS[i - 1].group !== t.group;
          const g = GROUPS[t.group];
          return (
            <div key={t.id} className="flex items-stretch">
              {newGroup && <span className="mx-1.5 my-1 w-px shrink-0 bg-leaf-200" aria-hidden />}
              <button
                onClick={() => go(t.id)}
                aria-current={active ? "page" : undefined}
                title={t.title}
                className={cn(
                  "group relative flex shrink-0 items-center gap-2 rounded-2xl px-3.5 py-2 text-[14px] font-semibold transition",
                  active
                    ? "bg-gradient-to-l from-leaf-800 to-leaf-600 text-white shadow-md shadow-leaf-900/25"
                    : "text-leaf-900 hover:bg-leaf-100",
                )}
              >
                <span
                  className={cn(
                    "grid h-7 w-7 place-items-center rounded-lg",
                    active ? "bg-white/20" : "bg-leaf-100 text-leaf-700 group-hover:bg-white",
                  )}
                >
                  <t.icon size={16} />
                </span>
                <span className="whitespace-nowrap">{t.label}</span>
                {seen && !active ? (
                  <span className="grid h-4 w-4 place-items-center rounded-full bg-leaf-500 text-white">
                    <Check size={10} strokeWidth={3.5} />
                  </span>
                ) : (
                  <span className={cn("h-1.5 w-1.5 rounded-full", active ? "bg-sun-300" : g.dot)} />
                )}
              </button>
            </div>
          );
        })}
      </div>
    </nav>
  );
}

function Pager() {
  const { tab, go } = useLab();
  const i = TABS.findIndex((t) => t.id === tab);
  const prev = TABS[i - 1];
  const next = TABS[i + 1];
  return (
    <div className="no-print mt-8 grid gap-3 sm:grid-cols-2">
      {prev ? (
        <button
          onClick={() => go(prev.id)}
          className="group flex items-center gap-3 rounded-2xl border border-leaf-200 bg-white p-3.5 text-start transition hover:-translate-y-0.5 hover:border-leaf-400 hover:shadow-lg"
        >
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-leaf-100 text-leaf-700 transition group-hover:bg-leaf-600 group-hover:text-white">
            <ChevronRight size={22} />
          </span>
          <span className="leading-tight">
            <span className="text-xs text-muted">المحطة السابقة</span>
            <span className="block font-bold text-leaf-900">{prev.label}</span>
          </span>
        </button>
      ) : (
        <span />
      )}
      {next && (
        <button
          onClick={() => go(next.id)}
          className="group flex items-center justify-between gap-3 rounded-2xl bg-gradient-to-l from-leaf-800 to-leaf-600 p-3.5 text-start text-white shadow-lg shadow-leaf-900/20 transition hover:-translate-y-0.5 hover:shadow-xl"
        >
          <span className="leading-tight">
            <span className="text-xs text-leaf-200">المحطة التالية</span>
            <span className="block font-bold">{next.label}</span>
          </span>
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/20 transition group-hover:bg-white/30">
            <ChevronLeft size={22} />
          </span>
        </button>
      )}
    </div>
  );
}

function Shell() {
  const { tab } = useLab();
  const View = VIEWS[tab];
  const first = useRef(true);
  const navAnchor = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const el = navAnchor.current;
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 4;
      if (window.scrollY > top) window.scrollTo({ top, behavior: "smooth" });
    }
  }, [tab]);
  const meta = TABS.find((t) => t.id === tab)!;
  const idx = TABS.findIndex((t) => t.id === tab);

  return (
    <div className="min-h-screen">
      <SvgDefs />
      {/* شريط علوي: التواصل */}
      <div className="no-print relative z-40 bg-leaf-950 text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2.5">
          <p className="flex items-center gap-2 text-sm text-leaf-100">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-white/10">
              <Sparkles size={15} className="text-sun-300" />
            </span>
            <span>
              إعداد وإشراف: <b className="text-white">المهندس سومر شاهين</b>
            </span>
          </p>
          <ContactChip />
        </div>
      </div>

      <Hero />
      <div ref={navAnchor} />
      <Nav />

      <main className="mx-auto max-w-6xl px-4 py-6 md:py-8" id="lab-content">
        <p className="mb-3 flex items-center gap-2 text-sm font-medium text-muted">
          <span className={cn("h-2.5 w-2.5 rounded-full", GROUPS[meta.group].dot)} />
          {GROUPS[meta.group].name} · المحطة <Num>{idx + 1}</Num> من <Num>{TABS.length}</Num>
        </p>
        <div key={tab} className="animate-fadeup space-y-6">
          <View />
        </div>
        <Pager />
      </main>

      <footer className="no-print mt-6 bg-gradient-to-b from-transparent to-leaf-100/70 px-4 pb-10 pt-8">
        <div className="mx-auto max-w-6xl space-y-6">
          <ContactCard />
          <div className="flex flex-col items-center justify-between gap-2 text-center text-sm text-muted md:flex-row md:text-start">
            <p>
              مختبر الدرس الرابع «التفاعلات الكيميائية» — الصف الثامن، الوحدة الأولى. المحتوى المنقول من الكتاب موسوم بـ
              «من الكتاب»، وما عداه شرح وإثراء من المنصة.
            </p>
            <p className="font-semibold text-leaf-800">المهندس سومر شاهين · جميع الحقوق محفوظة</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <LabProvider>
      <Shell />
    </LabProvider>
  );
}
