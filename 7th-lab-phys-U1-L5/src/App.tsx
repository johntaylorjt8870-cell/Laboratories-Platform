import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/utils/cn";
import { ContactFooter, ContactTop } from "@/components/Contact";
import { Defs } from "@/components/Art";
import { Hero } from "@/components/Hero";
import { M } from "@/components/Math";
import { useStored } from "@/hooks/usePlayer";
import { TABS } from "@/tabs";

const idFromHash = () => {
  const h = decodeURIComponent(window.location.hash.replace(/^#\/?/, ""));
  return TABS.some((t) => t.id === h) ? h : null;
};

export default function App() {
  const [active, setActive] = useState<string>(() => idFromHash() ?? TABS[0].id);
  const [visited, setVisited] = useStored<string[]>("sm-lab-visited-v1", []);
  const navWrap = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const btns = useRef<Record<string, HTMLButtonElement | null>>({});

  const idx = Math.max(0, TABS.findIndex((t) => t.id === active));
  const tab = TABS[idx];
  const Comp = tab.Component;

  const go = useCallback((id: string, scroll = true) => {
    setActive(id);
    history.replaceState(null, "", `#/${id}`);
    if (scroll && navWrap.current) {
      const top = navWrap.current.getBoundingClientRect().top + window.scrollY - 0;
      if (window.scrollY > top) window.scrollTo({ top, behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    setVisited((v) => (v.includes(active) ? v : [...v, active]));
    btns.current[active]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [active, setVisited]);

  useEffect(() => {
    const onHash = () => {
      const id = idFromHash();
      if (id) setActive(id);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const prev = TABS[idx - 1];
  const next = TABS[idx + 1];
  const done = TABS.filter((t) => visited.includes(t.id)).length;

  return (
    <div dir="rtl" lang="ar" className="min-h-screen">
      <svg width="0" height="0" className="absolute" aria-hidden focusable="false">
        <Defs />
      </svg>
      <ContactTop />
      <Hero done={done} total={TABS.length} />

      {/* شريط التبويبات */}
      <div ref={navWrap} className="no-print sticky top-0 z-40 border-b border-moss-200/80 bg-[#f1f7f3]/90 shadow-[0_6px_24px_-14px_rgba(30,59,46,0.45)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center gap-1 px-2 py-2">
          <button
            type="button"
            aria-label="تمرير يميناً"
            onClick={() => scroller.current?.scrollBy({ left: 280, behavior: "smooth" })}
            className="hidden h-10 w-9 shrink-0 place-items-center rounded-xl text-moss-700 hover:bg-moss-100 md:grid"
          >
            <ChevronRight size={20} />
          </button>
          <div ref={scroller} role="tablist" aria-label="أفكار الدرس" className="scroll-x flex flex-1 gap-1.5 overflow-x-auto px-1 py-1">
            {TABS.map((t, i) => {
              const on = t.id === active;
              const seen = visited.includes(t.id);
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  ref={(el) => {
                    btns.current[t.id] = el;
                  }}
                  role="tab"
                  aria-selected={on}
                  onClick={() => go(t.id)}
                  className={cn(
                    "group relative flex shrink-0 items-center gap-2 rounded-2xl px-3.5 py-2 text-[0.92rem] font-semibold transition",
                    on
                      ? "bg-gradient-to-l from-moss-700 to-moss-600 text-white shadow-lg shadow-moss-800/25"
                      : "bg-white/70 text-moss-800 ring-1 ring-moss-200 hover:bg-white hover:ring-moss-400",
                  )}
                >
                  <span className={cn("grid h-7 w-7 place-items-center rounded-lg text-xs", on ? "bg-white/20" : "bg-moss-100 text-moss-700")}>
                    <Icon size={16} strokeWidth={2.2} />
                  </span>
                  <span className="whitespace-nowrap">
                    <span className={cn("me-1 text-[0.72rem] font-bold", on ? "text-sand-200" : "text-moss-500")}>
                      <M t={String(i + 1)} />
                    </span>
                    {t.short}
                  </span>
                  {seen && !on && (
                    <span className="absolute -start-1 -top-1 grid h-4 w-4 place-items-center rounded-full bg-moss-500 text-white ring-2 ring-[#f1f7f3]">
                      <Check size={10} strokeWidth={3.5} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            aria-label="تمرير يساراً"
            onClick={() => scroller.current?.scrollBy({ left: -280, behavior: "smooth" })}
            className="hidden h-10 w-9 shrink-0 place-items-center rounded-xl text-moss-700 hover:bg-moss-100 md:grid"
          >
            <ChevronLeft size={20} />
          </button>
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-3 pb-6 pt-6 sm:px-4">
        <div key={tab.id} role="tabpanel" aria-label={tab.title} className="animate-fade-up space-y-6">
          <Comp no={idx + 1} total={TABS.length} />
        </div>

        {/* التنقل */}
        <nav className="no-print mt-10 grid gap-3 sm:grid-cols-2" aria-label="التنقل بين الأفكار">
          {prev ? (
            <button
              type="button"
              onClick={() => go(prev.id)}
              className="group flex items-center gap-4 rounded-2xl border border-moss-200 bg-white/90 p-4 text-start shadow-sm transition hover:-translate-y-0.5 hover:border-moss-400 hover:shadow-lg"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-moss-100 text-moss-700 transition group-hover:bg-moss-600 group-hover:text-white">
                <ArrowRight size={21} />
              </span>
              <span>
                <span className="block text-xs font-medium text-moss-500">الفكرة السابقة</span>
                <span className="font-bold text-moss-900">{prev.title}</span>
              </span>
            </button>
          ) : (
            <span />
          )}
          {next ? (
            <button
              type="button"
              onClick={() => go(next.id)}
              className="group flex items-center justify-between gap-4 rounded-2xl bg-gradient-to-l from-moss-700 to-moss-600 p-4 text-start text-white shadow-lg shadow-moss-800/20 transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              <span>
                <span className="block text-xs font-medium text-moss-200">الفكرة التالية</span>
                <span className="font-bold">{next.title}</span>
              </span>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/15 transition group-hover:bg-white/25">
                <ArrowLeft size={21} />
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => go(TABS[0].id)}
              className="rounded-2xl bg-gradient-to-l from-sand-300 to-sand-200 p-4 font-bold text-moss-950 shadow-lg transition hover:-translate-y-0.5"
            >
              🎉 أنهيت الدرس — عُد إلى البداية
            </button>
          )}
        </nav>
      </main>

      <ContactFooter />
    </div>
  );
}
