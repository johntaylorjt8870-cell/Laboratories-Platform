import { useState } from "react";
import { ArrowDownLeft, BookOpenCheck, Trophy } from "lucide-react";
import { useAnimation } from "@/lib/hooks";
import { useProgress } from "@/lib/progress";
import { clamp } from "@/lib/physics";
import { Arrow, Cloud, Crate, Dim, Ground, SvgVar, Worker } from "./svgkit";
import { M } from "./math";
import { Btn } from "./ui";

function HeroScene() {
  const [t, setT] = useState(0);
  useAnimation(true, (dt) => setT((v) => v + dt));

  const cycle = 9;
  const c = t % cycle;
  const p = clamp(c / 5.5, 0, 1);
  const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
  const fade = clamp(Math.min(c / 0.5, (cycle - c) / 0.6), 0, 1);
  const dx = e * 150;
  const moving = p > 0 && p < 1;
  const phase = moving ? t * 7 : undefined;

  /* الرافعة: ارتفاع الصندوق */
  const lift = 0.5 - 0.5 * Math.cos(t * 0.55);
  const hookY = 250 - lift * 150;
  const hand = Math.floor(t * 2) % 60;

  return (
    <svg viewBox="0 0 800 400" className="ltr h-auto w-full" role="img" aria-label="رسم توضيحي: عامل يدفع صندوقاً على الأرض ورافعة ترفع حمولة وساعة إيقاف">
      <rect width="800" height="400" rx="28" fill="url(#g-sky)" />
      <circle cx="118" cy="86" r="78" fill="url(#g-sun)" />
      <circle cx="118" cy="86" r="25" fill="#f6dd92" />
      <Cloud x={300} y={70} s={1.1} />
      <Cloud x={470} y={112} s={0.8} o={0.8} />
      <Cloud x={720} y={60} s={0.7} o={0.7} />

      <path d="M0 262 Q130 190 290 250 T610 228 T800 252 V400 H0Z" fill="#cfe6d8" />
      <path d="M0 300 Q210 238 420 290 T800 276 V400 H0Z" fill="#a8d0b9" />
      <Ground y={320} depth={80} />

      {/* خط المسافة والصندوق الشبحي */}
      <g opacity={0.9}>
        <Crate x={410} y={320} w={70} h={56} />
      </g>
      <rect x={375} y={264} width={70} height={56} rx={7} fill="#f4f8f5" opacity={0.7} />
      <rect x={375} y={264} width={70} height={56} rx={7} fill="none" stroke="#2e6c4e" strokeWidth={2} strokeDasharray="6 6" opacity={0.55} />
      <Dim x1={260} x2={410} y={352}>
        <tspan>d</tspan>
      </Dim>

      {/* العامل والصندوق المتحرك */}
      <g opacity={fade}>
        <g transform={`translate(${dx} 0)`}>
          <Worker x={170} y={320} lean={1} hand={[56, -52]} phase={phase} s={1.05} />
          <Crate x={266} y={320} w={70} h={56} />
          <Arrow x1={232} y1={246} x2={316} y2={246} color="#d9604a" w={5} />
          <SvgVar x={274} y={236} v="F" size={22} fill="#d9604a" />
        </g>
      </g>

      {/* الرافعة */}
      <g>
        <rect x={596} y={296} width={62} height={24} rx={6} fill="#98a8a1" />
        <rect x={604} y={74} width={9} height={224} fill="#e8b94a" />
        <rect x={640} y={74} width={9} height={224} fill="#e8b94a" />
        {Array.from({ length: 9 }).map((_, i) => (
          <g key={i} stroke="#c8953c" strokeWidth={4}>
            <line x1={613} y1={80 + i * 25} x2={640} y2={104 + i * 25} />
            <line x1={640} y1={80 + i * 25} x2={613} y2={104 + i * 25} opacity={0.5} />
          </g>
        ))}
        <rect x={500} y={58} width={230} height={12} rx={5} fill="#e8b94a" />
        <rect x={500} y={70} width={230} height={4} fill="#c8953c" />
        <rect x={712} y={70} width={30} height={34} rx={5} fill="#6b7f86" />
        <rect x={612} y={40} width={30} height={20} rx={4} fill="#2e6c4e" />
        <rect x={528} y={70} width={20} height={11} rx={3} fill="#34505c" />
        <line x1={538} y1={81} x2={538} y2={hookY} stroke="#34505c" strokeWidth={2.5} />
        <path d={`M538 ${hookY} v8 q0 10 8 10 q8 0 8 -8`} fill="none" stroke="#34505c" strokeWidth={3.5} strokeLinecap="round" />
        <g transform={`translate(0 ${hookY + 20 - 262})`}>
          <line x1={518} y1={248} x2={538} y2={236} stroke="#6b7f86" strokeWidth={2} />
          <line x1={558} y1={248} x2={538} y2={236} stroke="#6b7f86" strokeWidth={2} />
          <Crate x={538} y={308} w={62} h={50} heavy />
        </g>
        <Arrow x1={470} y1={hookY + 40} x2={470} y2={hookY - 8} color="#2e6c4e" w={4} />
      </g>

      {/* ساعة الإيقاف */}
      <g transform="translate(402 74)">
        <circle r={36} fill="#fff" stroke="#2e6c4e" strokeWidth={4} filter="url(#f-soft)" />
        <rect x={-6} y={-46} width={12} height={8} rx={2} fill="#2e6c4e" />
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={i} x1={0} y1={-29} x2={0} y2={i % 3 === 0 ? -22 : -25} stroke="#2e6c4e" strokeWidth={i % 3 === 0 ? 2.4 : 1.4} transform={`rotate(${i * 30})`} />
        ))}
        <line x1={0} y1={4} x2={0} y2={-24} stroke="#d9604a" strokeWidth={3} strokeLinecap="round" transform={`rotate(${hand * 6})`} />
        <circle r={4.5} fill="#2e6c4e" />
        <SvgVar x={0} y={-6} v="t" size={15} fill="#4d6a60" />
      </g>
    </svg>
  );
}

function Ring({ value, total }: { value: number; total: number }) {
  const r = 26;
  const C = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 64 64" className="h-16 w-16 -rotate-90" aria-hidden>
      <circle cx="32" cy="32" r={r} fill="none" stroke="#dfeee5" strokeWidth="7" />
      <circle cx="32" cy="32" r={r} fill="none" stroke="#2e6c4e" strokeWidth="7" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - value / total)} style={{ transition: "stroke-dashoffset .6s ease" }} />
    </svg>
  );
}

export function Hero({ total, onStart, onQuiz }: { total: number; onStart: () => void; onQuiz: () => void }) {
  const { done } = useProgress();
  const count = Math.min(done.length, total);
  return (
    <section className="relative mx-auto max-w-7xl px-4 pb-6 pt-8 sm:pt-12">
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.08fr]">
        <div className="anim-rise">
          <div className="mb-4 flex flex-wrap items-center gap-2 text-[13px] font-semibold">
            <span className="rounded-full bg-forest-600 px-3 py-1 text-white">الوحدة الأولى · الحركة والتحريك</span>
            <span className="rounded-full bg-sand-100 px-3 py-1 text-[#5a4413] ring-1 ring-sand-200">الدرس الرابع</span>
            <span className="rounded-full bg-white px-3 py-1 text-forest-800 ring-1 ring-forest-200">الصف السابع</span>
          </div>
          <h1 className="text-4xl font-extrabold leading-[1.25] text-forest-950 sm:text-5xl">
            مختبر{" "}
            <span className="relative inline-block bg-gradient-to-l from-forest-500 to-forest-800 bg-clip-text text-transparent">
              العمل والاستطاعة
              <svg aria-hidden viewBox="0 0 300 14" className="absolute -bottom-2 start-0 w-full" preserveAspectRatio="none">
                <path d="M2 9 Q75 0 150 7 T298 5" fill="none" stroke="#dcc17a" strokeWidth="5" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-[17px] leading-9 text-forest-900/85">
            متى تُنجز القوة عملاً؟ وكيف نقيس سرعة إنجازه؟ جرّب بنفسك <b>تسع أفكار تفاعلية</b> بأمثلة من حياتك اليومية — من دفع جدار لا يتحرّك، إلى صعود الدرج وسباق الرافعات.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Btn onClick={onStart} className="px-6 text-base">
              <ArrowDownLeft className="h-5 w-5" aria-hidden /> ابدأ الرحلة
            </Btn>
            <Btn variant="sand" onClick={onQuiz}>
              <Trophy className="h-5 w-5" aria-hidden /> اختبر نفسك مباشرة
            </Btn>
          </div>

          <div className="mt-7 flex items-center gap-4 rounded-3xl border border-forest-200 bg-white/80 p-3 pe-5 shadow-[0_16px_30px_-24px_rgba(26,57,43,0.7)] sm:max-w-md">
            <div className="relative">
              <Ring value={count} total={total} />
              <span className="kx absolute inset-0 flex items-center justify-center text-sm font-bold text-forest-800">
                {count}/{total}
              </span>
            </div>
            <div className="leading-7">
              <div className="flex items-center gap-1.5 font-bold text-forest-900">
                <BookOpenCheck className="h-4.5 w-4.5 text-forest-600" aria-hidden /> تقدّمك في المختبر
              </div>
              <div className="text-sm text-muted">أجب عن سؤال «تحقّق سريع» في نهاية كل فكرة لتتقن الفكرة وتضيء نجمتها.</div>
            </div>
          </div>
        </div>

        <div className="relative anim-rise" style={{ animationDelay: "0.12s" }}>
          <div className="relative overflow-hidden rounded-[2rem] border border-forest-200 bg-white p-2 shadow-[0_30px_60px_-34px_rgba(26,57,43,0.8)]">
            <HeroScene />
          </div>
          <FloatPill className="-top-4 end-6" delay="0s">
            <M>{"W = F\\,d"}</M>
          </FloatPill>
          <FloatPill className="-bottom-5 start-6" delay="1.2s">
            <M>{"P = \\dfrac{W}{t}"}</M>
          </FloatPill>
          <FloatPill className="top-1/3 -start-3 hidden sm:flex" delay="0.6s" tone="sand">
            <M>{"1\\,\\text{J} = 1\\,\\text{N}\\times 1\\,\\text{m}"}</M>
          </FloatPill>
          <FloatPill className="bottom-1/4 -end-3 hidden sm:flex" delay="1.8s" tone="sand">
            <M>{"1\\,\\text{HP} = 750\\,\\text{W}"}</M>
          </FloatPill>
        </div>
      </div>
    </section>
  );
}

function FloatPill({ children, className, delay, tone = "forest" }: { children: React.ReactNode; className?: string; delay?: string; tone?: "forest" | "sand" }) {
  return (
    <div
      className={`anim-floaty absolute z-10 flex items-center rounded-2xl border px-4 py-1.5 shadow-[0_14px_26px_-14px_rgba(26,57,43,0.7)] backdrop-blur ${
        tone === "forest" ? "border-forest-200 bg-white/95 text-forest-900" : "border-sand-200 bg-sand-50/95 text-[#5a4413]"
      } ${className ?? ""}`}
      style={{ animationDelay: delay }}
    >
      {children}
    </div>
  );
}
