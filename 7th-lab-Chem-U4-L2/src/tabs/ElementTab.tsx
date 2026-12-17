import { useEffect, useMemo, useState } from "react";
import { Atom, Microscope, ScanSearch, Search } from "lucide-react";
import { cn } from "@/utils/cn";
import { F, M } from "@/components/ui/M";
import { Callout, Pill, SubTitle, TabHeader } from "@/components/ui/common";
import { MiniCheck } from "@/components/ui/MiniCheck";
import { AtomBall } from "@/components/ui/AtomDefs";
import { EL } from "@/data/elements";
import { useProgress } from "@/context/progress";

/* ------------------------------------------------------------------ */
/*  عدسة التكبير: من السلك إلى الذرّات                                  */
/* ------------------------------------------------------------------ */
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const STEPS = [
  { tex: "10^{-2}\\,\\mathrm{m}", title: "سلك نحاسي", text: "نرى قطعة معدن برتقالية لامعة. تبدو مادةً متّصلة، لكنّها ليست كذلك." },
  { tex: "10^{-4}\\,\\mathrm{m}", title: "حبيبات بلّورية", text: "بالمجهر نرى حبيبات صغيرة متلاصقة تكوّن سطح المعدن." },
  { tex: "10^{-8}\\,\\mathrm{m}", title: "صفوف من الذرّات", text: "داخل كل حبيبة تترتّب الذرّات في صفوف منتظمة. كلّها متماثلة." },
  { tex: "10^{-9}\\,\\mathrm{m}", title: "ذرّات النحاس", text: "ذرّات النحاس كلّها من نوع واحد: لهذا يُسمّى النحاس عنصراً." },
];

function LensScenes({ step }: { step: number }) {
  const grains = useMemo(() => {
    const r = rng(7);
    const out: { x: number; y: number; rot: number; s: number; tint: string }[] = [];
    for (let row = 0; row < 7; row++)
      for (let col = 0; col < 8; col++) {
        const x = 70 + col * 52 + (row % 2) * 26;
        const y = 40 + row * 45;
        const t = r();
        out.push({ x, y, rot: (r() - 0.5) * 40, s: 0.88 + r() * 0.14, tint: t < 0.33 ? "#d98a4e" : t < 0.66 ? "#c7743a" : "#e29a5f" });
      }
    return out;
  }, []);
  const rows = useMemo(() => {
    const out: { x: number; y: number; d: number }[] = [];
    for (let row = 0; row < 9; row++)
      for (let col = 0; col < 12; col++) out.push({ x: 110 + col * 22 + (row % 2) * 11, y: 62 + row * 19, d: (row * 12 + col) % 7 });
    return out;
  }, []);

  const wrap = (i: number): React.CSSProperties => ({
    opacity: step === i ? 1 : 0,
    transform: `scale(${step === i ? 1 : step > i ? 0.7 : 1.3})`,
    transformOrigin: "240px 150px",
    transition: "opacity 0.7s ease, transform 0.9s cubic-bezier(0.3,1.1,0.4,1)",
  });

  return (
    <svg viewBox="0 0 480 300" className="block h-auto w-full" direction="ltr" role="img" aria-label="تكبير متدرّج لسلك نحاسي حتى تظهر الذرّات">
      <defs>
        <clipPath id="lens-clip"><circle cx="240" cy="150" r="132" /></clipPath>
        <linearGradient id="cu-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f3b583" />
          <stop offset="50%" stopColor="#d58043" />
          <stop offset="100%" stopColor="#9c5224" />
        </linearGradient>
        <radialGradient id="lens-glass" cx="35%" cy="28%" r="80%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="40%" stopColor="#fff" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="lens-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f1faf5" />
          <stop offset="100%" stopColor="#d7ece0" />
        </linearGradient>
      </defs>
      <rect width="480" height="300" rx="22" fill="url(#lens-bg)" />
      <g clipPath="url(#lens-clip)">
        <rect width="480" height="300" fill="#fffdf7" />
        {/* 0: سلك */}
        <g style={wrap(0)}>
          <path d="M-30 190 C80 70 190 250 310 140 S440 120 520 80" fill="none" stroke="#7d3f17" strokeWidth="52" strokeLinecap="round" />
          <path d="M-30 190 C80 70 190 250 310 140 S440 120 520 80" fill="none" stroke="url(#cu-grad)" strokeWidth="44" strokeLinecap="round" />
          <path d="M-30 180 C80 60 190 240 310 130 S440 110 520 70" fill="none" stroke="#ffe0c2" strokeOpacity="0.7" strokeWidth="7" strokeLinecap="round" />
        </g>
        {/* 1: حبيبات */}
        <g style={wrap(1)}>
          <rect width="480" height="300" fill="#b9682f" />
          {grains.map((g, i) => (
            <polygon
              key={i}
              points="0,-30 26,-15 26,15 0,30 -26,15 -26,-15"
              transform={`translate(${g.x} ${g.y}) rotate(${g.rot}) scale(${g.s})`}
              fill={g.tint}
              stroke="#7d3f17"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          ))}
        </g>
        {/* 2: صفوف ذرّات */}
        <g style={wrap(2)}>
          <rect width="480" height="300" fill="#fdf1e4" />
          {rows.map((a, i) => (
            <g key={i} style={{ animation: `jiggle ${2.4 + (a.d % 3) * 0.5}s ease-in-out ${-a.d * 0.4}s infinite` }}>
              <AtomBall cx={a.x} cy={a.y} r={10} sym="Cu" />
            </g>
          ))}
        </g>
        {/* 3: ذرّات كبيرة */}
        <g style={wrap(3)}>
          <rect width="480" height="300" fill="#fff6ec" />
          {[[170, 112], [262, 112], [354, 112], [124, 192], [216, 192], [308, 192]].map(([x, y], i) => (
            <g key={i} style={{ animation: `jiggle ${3 + (i % 3) * 0.6}s ease-in-out ${-i * 0.5}s infinite` }}>
              <AtomBall cx={x} cy={y} r={42} sym="Cu" label="Cu" />
            </g>
          ))}
        </g>
      </g>
      {/* إطار العدسة */}
      <circle cx="240" cy="150" r="132" fill="url(#lens-glass)" />
      <circle cx="240" cy="150" r="134" fill="none" stroke="#1d6147" strokeWidth="9" />
      <circle cx="240" cy="150" r="140" fill="none" stroke="#5fb78f" strokeWidth="2" strokeOpacity="0.6" />
      <g transform="rotate(-45 240 150)">
        <rect x="372" y="141" width="86" height="18" rx="9" fill="#1d6147" />
        <rect x="372" y="141" width="86" height="6" rx="3" fill="#5fb78f" opacity="0.6" />
      </g>
    </svg>
  );
}

function ZoomLab() {
  const { mark } = useProgress();
  const [step, setStep] = useState(0);
  useEffect(() => { if (step === 3) mark("zoom"); }, [step, mark]);
  const s = STEPS[step];
  return (
    <div className="card">
      <SubTitle icon={<Microscope size={18} />}>عدسة التكبير: ماذا يوجد داخل قطعة نحاس؟</SubTitle>
      <p className="prose-ar !mt-0">
        حرّك المنزلق لتقرّب العدسة من سلك نحاسي حتى تصل إلى الذرّات. في المجموع يصغر الحقل الذي ننظر إليه نحو <b>عشرة ملايين مرّة</b> (من <M t="10^{-2}\,\mathrm{m}" /> إلى <M t="10^{-9}\,\mathrm{m}" />).
      </p>
      <div className="mt-3 grid items-center gap-5 lg:grid-cols-[1.25fr_1fr]">
        <div className="overflow-hidden rounded-3xl ring-1 ring-forest-100">
          <LensScenes step={step} />
        </div>
        <div className="space-y-4">
          <div>
            <input
              type="range" min={0} max={3} step={1} value={step}
              onChange={(e) => setStep(+e.target.value)}
              className="w-full" aria-label="درجة التكبير"
            />
            <div dir="ltr" className="mt-2 flex justify-between px-1 text-xs font-bold text-forest-600">
              {STEPS.map((x, i) => (
                <button key={i} onClick={() => setStep(i)} className={cn("cursor-pointer rounded-lg px-1.5 py-1 transition", i === step && "bg-forest-600 text-white")}>
                  <M t={x.tex} />
                </button>
              ))}
            </div>
          </div>
          <div key={step} className="fade-in rounded-2xl bg-forest-50 p-4 ring-1 ring-forest-100">
            <div className="flex items-center justify-between gap-2">
              <div className="text-lg font-bold text-forest-800">{s.title}</div>
              <Pill tone="sky">عرض الحقل ≈ <M t={s.tex} /></Pill>
            </div>
            <p className="prose-ar !mb-0">{s.text}</p>
          </div>
          <div className="rounded-2xl border border-sand-deep/60 bg-sand/60 p-4">
            <div className="mb-1 text-sm font-bold text-[#7a5f1a]">كم هي صغيرة؟ (إثراء)</div>
            <div className="text-[15px] leading-8 text-forest-900">
              قطر ذرّة النحاس نحو <M t="2.6\times10^{-10}\,\mathrm{m}" />، أي أنّ على امتداد ملّيمتر واحد نحو:
            </div>
            <M block t="\dfrac{10^{-3}\,\mathrm{m}}{2.6\times10^{-10}\,\mathrm{m}}\approx 3.8\times10^{6}" />
            <div className="text-center text-sm font-semibold text-forest-700">نحو أربعة ملايين ذرّة نحاس بجانب بعضها!</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  مستكشف العناصر: ذرّات متماثلة                                       */
/* ------------------------------------------------------------------ */
const PICK = ["Cu", "C", "Ag", "Au", "Fe", "He", "H", "O", "N"];

function SampleBox({ sym, count }: { sym: string; count: number }) {
  const e = EL.get(sym)!;
  const pos = useMemo(() => {
    const r = rng(sym.charCodeAt(0) * 31 + (sym.charCodeAt(1) || 3));
    const cols = 8;
    return Array.from({ length: 40 }).map((_, i) => ({
      x: 34 + (i % cols) * 40 + (Math.floor(i / cols) % 2) * 18 + (r() - 0.5) * 8,
      y: 36 + Math.floor(i / cols) * 36 + (r() - 0.5) * 8,
      d: r() * 3,
    }));
  }, [sym]);
  const rad = 10 + e.rBall * 12;
  return (
    <svg viewBox="0 0 360 220" className="block h-auto w-full" direction="ltr" role="img" aria-label={`عيّنة من ذرّات ${e.ar}`}>
      <rect x="4" y="4" width="352" height="212" rx="20" fill="#fbfefc" stroke="#9fd8bd" strokeWidth="3" strokeDasharray="2 7" strokeLinecap="round" />
      {pos.slice(0, count).map((p, i) => (
        <g key={i} style={{ animation: `jiggle ${2.2 + (i % 4) * 0.45}s ease-in-out ${-p.d}s infinite` }}>
          <AtomBall cx={p.x} cy={p.y} r={rad} sym={sym} label={rad > 16 ? sym : undefined} />
        </g>
      ))}
    </svg>
  );
}

function ElementExplorer() {
  const [a, setA] = useState("Cu");
  const [b, setB] = useState("Ag");
  const [n, setN] = useState(24);
  const ea = EL.get(a)!;
  const eb = EL.get(b)!;
  return (
    <div className="card">
      <SubTitle icon={<Search size={18} />}>ذرّات العنصر الواحد متماثلة</SubTitle>
      <p className="prose-ar !mt-0">
        يمثَّل كلّ عنصر في الرسوم بكرات متماثلة، وتختلف عن ذرّات العناصر الأخرى. اختر عنصرين لتقارن عيّنتيهما.
      </p>
      <div className="mt-3 grid gap-4 md:grid-cols-2">
        {[{ k: "a", sym: a, set: setA, e: ea }, { k: "b", sym: b, set: setB, e: eb }].map(({ k, sym, set, e }) => (
          <div key={k} className="rounded-3xl border border-forest-100 bg-white p-4">
            <div className="mb-3 flex flex-wrap gap-1.5">
              {PICK.map((s) => (
                <button key={s} onClick={() => set(s)} className={cn("chip !px-3 !py-1", sym === s && "chip-on")}>
                  <span className="num">{s}</span>
                </button>
              ))}
            </div>
            <SampleBox sym={sym} count={n} />
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-xl font-bold text-forest-800">{e.ar}</span>
              <Pill tone="green">الرمز <span className="num">{e.sym}</span></Pill>
              <Pill tone="sand">أنواع الذرّات: <span className="num">1</span></Pill>
              <Pill tone="sky">العدد الذرّي <span className="num">{e.z}</span></Pill>
            </div>
            <p className="prose-ar !mb-0 text-sm">{e.fact}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3 rounded-2xl bg-forest-50 p-3 ring-1 ring-forest-100">
        <label className="flex flex-1 items-center gap-3 text-sm font-bold text-forest-700">
          عدد الذرّات في العيّنة
          <input type="range" min={4} max={40} value={n} onChange={(e) => setN(+e.target.value)} className="min-w-40 flex-1" aria-label="عدد الذرّات" />
          <span className="num w-7 text-center text-lg">{n}</span>
        </label>
      </div>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <Callout kind="info" title="الملاحظة المهمّة">
          مهما زاد عدد الذرّات في العيّنة يبقى <b>عدد أنواع الذرّات = 1</b>. ولهذا تسمّى المادة <b>عنصراً</b>.
        </Callout>
        <Callout kind="warn" title="الألوان والأحجام تمثيلية">
          لا يعني أنّ ذرّة النحاس برتقالية حقاً: اللون والحجم في الرسوم وسيلة لتمييز نوع الذرّة فقط.
        </Callout>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
export default function ElementTab() {
  return (
    <div className="space-y-6">
      <TabHeader icon={<Atom size={30} />} eyebrow="الذرّة والعنصر" title="الذرّة وحدة بناء المادّة" page="133">
        <p>الذرّة وحدة بنائية للمادّة. وذرّات العنصر الواحد من نوع واحد، وتختلف عن ذرّات العناصر الأخرى.</p>
      </TabHeader>

      <div className="card relative overflow-hidden bg-gradient-to-br from-forest-50 to-white">
        <div className="eyebrow">تعريف</div>
        <div className="mt-2 grid items-center gap-4 md:grid-cols-[1fr_auto]">
          <div>
            <h3 className="text-2xl font-bold text-forest-800">العنصر</h3>
            <p className="prose-ar text-lg">
              مادّة <b className="text-forest-600">نقيّة</b> تتألّف من <b className="text-forest-600">نوع واحد من الذرّات</b>، ولا يمكن تحليلها كيميائياً إلى مواد أبسط.
            </p>
            <div className="mt-2 flex flex-wrap gap-2 text-sm">
              {["النحاس", "الكربون", "الفضة", "الهيدروجين", "الأكسجين"].map((x) => (
                <Pill key={x} tone="green">{x}</Pill>
              ))}
              <span className="text-forest-600">أمثلة على العناصر</span>
            </div>
          </div>
          <svg viewBox="0 0 200 90" className="hidden h-24 w-52 md:block" direction="ltr" aria-hidden="true">
            {[0, 1, 2, 3].map((i) => (
              <AtomBall key={i} cx={30 + i * 46} cy={46 + (i % 2) * 6} r={20} sym="Cu" />
            ))}
          </svg>
        </div>
      </div>

      <ZoomLab />
      <ElementExplorer />

      <div className="card">
        <SubTitle icon={<ScanSearch size={18} />}>اختبر فهمك</SubTitle>
        <MiniCheck
          q={<>هل جزيء الأكسجين <F f="O2" /> عنصر أم مركّب؟</>}
          options={["عنصر", "مركّب"]}
          correct={0}
          explain="إنه عنصر لأن جزيئه يحوي نوعاً واحداً من الذرّات، رغم وجود ذرّتين."
        />
        <div className="mt-3">
          <Callout kind="enrich" title="هل ذرّات النحاس مختلفة عن ذرّات الفضة فعلاً؟ (إثراء)">
            نعم. اختلاف نوع الذرّة سببه اختلاف بنيتها الداخلية (عدد الجسيمات في نواتها وحولها)، كما درست في درس «الذرّة». لذلك يكفي رمز واحد لكلّ عنصر، مثل <F f="Cu" /> للنحاس و<F f="Ag" /> للفضة.
          </Callout>
        </div>
      </div>
    </div>
  );
}
