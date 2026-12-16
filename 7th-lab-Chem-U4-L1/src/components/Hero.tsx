import { BookOpen, Clock3, Layers, Target } from "lucide-react";
import AtomViz from "@/components/AtomViz";
import { R } from "@/lib/rich";

const OBJECTIVES: { text: string; tab: string }[] = [
  { text: "أعرّف الذرّة.", tab: "components" },
  { text: "أتعرّف الإلكترونات.", tab: "components" },
  { text: "أتعرّف كتلة الذرّة.", tab: "mass" },
  { text: "أصف أبعاد النواة والذرّة.", tab: "scale" },
  { text: "أكتب التمثيل الرمزي للذرّة.", tab: "symbol" },
  { text: "أتعرّف العدد الذري والعدد الكلي والعلاقة بينهما.", tab: "identity" },
];

export default function Hero({ onGo }: { onGo: (tab: string) => void }) {
  return (
    <header className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-70 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="pointer-events-none absolute -start-20 top-10 h-72 w-72 rounded-full bg-leaf-300/30 blur-3xl" />
      <div className="pointer-events-none absolute -end-10 top-40 h-72 w-72 rounded-full bg-gold-100/70 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 pb-6 pt-10 lg:grid-cols-[1.15fr_1fr] lg:pt-14">
        <div className="fade-up">
          <div className="mb-4 flex flex-wrap items-center gap-2 text-sm">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-leaf-700 px-3.5 py-1 font-semibold text-white">
              <Layers size={14} /> الوحدة الرابعة: المادة والطاقة
            </span>
            <span className="rounded-full bg-white/80 px-3.5 py-1 font-semibold text-leaf-800 ring-1 ring-leaf-200">الدرس الأول</span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3.5 py-1 text-leaf-800 ring-1 ring-leaf-200">
              <BookOpen size={14} /> <R>ص 123–130</R>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3.5 py-1 text-leaf-800 ring-1 ring-leaf-200">
              <Clock3 size={14} /> حصتان دراسيتان
            </span>
          </div>

          <h1 className="text-5xl font-extrabold leading-tight sm:text-7xl">
            <span className="bg-gradient-to-l from-leaf-800 via-leaf-600 to-leaf-500 bg-clip-text text-transparent">مختبر الذرّة</span>
          </h1>
          <p className="mt-3 max-w-xl text-lg leading-9 text-leaf-800/90">
            من تقطيع التفاحة إلى مكوّنات الذرّة، والعدد الذري، والعدد الكلي، والتمثيل الرمزي — ستجرّب كل فكرة بيدك داخل
            <b className="text-leaf-700"> أحد عشر تبويباً </b>
            تفاعلياً، مع إثراء يتجاوز الكتاب.
          </p>

          <div className="mt-6">
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-leaf-700">
              <Target size={16} /> أهداف الدرس — اضغط على أي هدف لتبدأ منه
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {OBJECTIVES.map((o, i) => (
                <button
                  key={i}
                  onClick={() => onGo(o.tab)}
                  className="group flex items-center gap-3 rounded-2xl border border-leaf-200 bg-white/80 px-3.5 py-2.5 text-start text-[14.5px] font-medium text-leaf-900 shadow-sm transition hover:-translate-y-0.5 hover:border-leaf-400 hover:bg-white hover:shadow-md"
                >
                  <span className="kx grid h-7 w-7 shrink-0 place-items-center rounded-full bg-leaf-100 text-sm text-leaf-700 transition group-hover:bg-leaf-600 group-hover:text-white">
                    {i + 1}
                  </span>
                  {o.text}
                </button>
              ))}
            </div>
            <p className="mt-3 text-sm text-leaf-700">
              <R>الكلمات المفتاحية: نواة – بروتون – نيوترون – إلكترون – العدد الذري – العدد الكلي.</R>
            </p>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute inset-6 rounded-full bg-gradient-to-br from-leaf-200/70 to-white blur-2xl" />
          <div className="float-y relative">
            <AtomViz protons={6} neutrons={6} />
          </div>
          <FloatChip className="start-0 top-6" color="#e0604e" sign="+" text="بروتون" />
          <FloatChip className="end-0 top-16" color="#3a84c6" sign="−" text="إلكترون" />
          <FloatChip className="start-4 bottom-10" color="#7f8f88" sign="0" text="نيوترون" />
        </div>
      </div>
    </header>
  );
}

function FloatChip({ className, color, sign, text }: { className: string; color: string; sign: string; text: string }) {
  return (
    <div className={`absolute ${className} flex items-center gap-2 rounded-full bg-white/90 py-1 pe-3.5 ps-1.5 text-sm font-semibold text-leaf-900 shadow-lg ring-1 ring-leaf-200`}>
      <span className="kx grid h-7 w-7 place-items-center rounded-full text-lg text-white" style={{ background: color }}>
        {sign}
      </span>
      {text}
    </div>
  );
}
