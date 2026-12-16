import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, HelpCircle, RotateCcw, Scissors, ZoomIn } from "lucide-react";
import { cn } from "@/utils/cn";
import { Btn, Callout, Panel, QuickCheckSet, SubTitle, TabIntro, type MCQ } from "@/components/ui";
import AtomViz from "@/components/AtomViz";
import { R, Tex } from "@/lib/rich";
import type { TabProps } from "./types";

/* ───────── أحجام تقريبية لقطعة من تفاحة (حجمها ≈ 200 سم³) بعد n تنصيفاً للحجم ───────── */
const SIZES: { n: number; t: string }[] = [
  { n: 0, t: "تفاحة كاملة" },
  { n: 1, t: "نصف تفاحة" },
  { n: 3, t: "شريحة تفاح" },
  { n: 5, t: "حبّة عنب" },
  { n: 8, t: "حبّة حمّص" },
  { n: 10, t: "حبّة بازلاء" },
  { n: 13, t: "حبّة أرز" },
  { n: 15, t: "رأس دبّوس" },
  { n: 18, t: "حبّة ملح خشنة" },
  { n: 22, t: "حبّة ملح ناعمة" },
  { n: 27, t: "ذرّة غبار تكاد لا تُرى" },
  { n: 32, t: "بسُمك شعرة تقريباً" },
  { n: 40, t: "بحجم خليّة حيّة تقريباً" },
  { n: 50, t: "بحجم بكتيريا صغيرة" },
  { n: 60, t: "بحجم فيروس" },
  { n: 70, t: "بحجم جزيء بروتين كبير" },
  { n: 80, t: "بحجم جزيء صغير" },
  { n: 85, t: "بحجم ذرّة!" },
];
const MARKS = [
  { n: 5, t: "عنب" },
  { n: 15, t: "دبّوس" },
  { n: 25, t: "غبار" },
  { n: 40, t: "خليّة" },
  { n: 60, t: "فيروس" },
  { n: 85, t: "ذرّة" },
];
const MAX_CUTS = 90;

function sizeLabel(n: number) {
  let r = SIZES[0].t;
  for (const s of SIZES) if (n >= s.n) r = s.t;
  return r;
}

function fractionTex(n: number): string {
  if (n === 0) return "1";
  if (n <= 12) return `\\dfrac{1}{${2 ** n}}`;
  return `\\dfrac{1}{2^{${n}}}`;
}

/* ───────── رسوم ───────── */

function Piece({ scale, full }: { scale: number; full: boolean }) {
  if (full) {
    return (
      <g transform={`scale(${scale})`}>
        <defs>
          <radialGradient id="apBody" cx=".35" cy=".3" r=".9">
            <stop offset="0" stopColor="#ff8a78" />
            <stop offset=".55" stopColor="#d8433a" />
            <stop offset="1" stopColor="#9c2a2a" />
          </radialGradient>
        </defs>
        <path
          d="M0 -38 C -40 -62 -88 -30 -80 28 C -74 78 -34 100 0 88 C 34 100 74 78 80 28 C 88 -30 40 -62 0 -38 Z"
          fill="url(#apBody)"
          stroke="#8a2424"
          strokeWidth="2"
        />
        <path d="M-48 -8 C -56 10 -52 34 -40 50" stroke="#fff" strokeOpacity=".45" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M0 -38 C -2 -56 4 -68 14 -76" stroke="#5b4430" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M10 -62 C 28 -86 58 -82 66 -72 C 50 -52 26 -52 10 -62 Z" fill="#6aa84f" stroke="#3f7a32" strokeWidth="2" />
      </g>
    );
  }
  return (
    <g transform={`scale(${scale})`}>
      <defs>
        <linearGradient id="apFlesh" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffbea" />
          <stop offset="1" stopColor="#f1e2a8" />
        </linearGradient>
      </defs>
      <path d="M-62 -6 Q -56 -62 0 -64 Q 56 -62 62 -6 Q 58 52 0 60 Q -58 52 -62 -6 Z" fill="url(#apFlesh)" stroke="#d9c37a" strokeWidth="2" />
      <path d="M-62 -6 Q -56 -62 0 -64 Q 56 -62 62 -6" fill="none" stroke="#c93d3d" strokeWidth="9" strokeLinecap="round" />
      <circle cx="0" cy="14" r="7" fill="#7a4a2a" opacity=".75" />
    </g>
  );
}

function Knife() {
  return (
    <g>
      <path d="M-70 -6 L 70 -6 L 70 6 L -60 6 Q -72 6 -70 -6 Z" fill="#dfe6e3" stroke="#8fa098" strokeWidth="1.5" />
      <rect x="70" y="-9" width="58" height="18" rx="9" fill="#5b4430" />
      <rect x="64" y="-8" width="8" height="16" fill="#9aa8a2" />
    </g>
  );
}

function CuttingBoard({ cuts }: { cuts: number }) {
  const s = Math.pow(2, -cuts / 3);
  const tiny = s < 0.07;
  const prev = Math.pow(2, -(cuts - 1) / 3);
  return (
    <svg viewBox="0 0 460 300" className="h-auto w-full" role="img" aria-label="لوح التقطيع">
      <defs>
        <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9b788" />
          <stop offset="1" stopColor="#b98f5a" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="460" height="300" rx="24" fill="#f4f9f5" />
      <ellipse cx="230" cy="250" rx="190" ry="16" fill="#000" opacity=".08" />
      <rect x="30" y="206" width="400" height="54" rx="14" fill="url(#wood)" />
      {[222, 236, 248].map((y, i) => (
        <path key={y} d={`M${50 + i * 14} ${y} Q 230 ${y - 6} ${410 - i * 20} ${y}`} stroke="#a37c48" strokeOpacity=".5" fill="none" />
      ))}
      <rect x="30" y="206" width="400" height="10" rx="5" fill="#e6c89c" />

      {/* القطعة التي في اليد */}
      <g transform="translate(190 190)">
        {tiny ? (
          <g transform="translate(0 6)">
            <circle r="3" fill="#c93d3d" />
            <circle r="14" fill="none" stroke="#e0604e" strokeWidth="2" className="ping-ring" style={{ transformOrigin: "0 0" }} />
            <text y="-26" textAnchor="middle" fontSize="13" fill="#2d5b42" fontWeight="600">
              القطعة هنا (صغيرة جداً)
            </text>
          </g>
        ) : (
          <g transform={`translate(0 ${(1 - s) * 40})`}>
            <Piece scale={s} full={cuts === 0} />
          </g>
        )}
      </g>

      {/* النصف المفصول */}
      {cuts > 0 && !tiny && (
        <g key={`d${cuts}`} transform={`translate(190 ${190 + (1 - prev * 0.8) * 40})`}>
          <g className="slide-away">
            <Piece scale={prev * 0.8} full={false} />
          </g>
        </g>
      )}

      {/* السكين */}
      {cuts > 0 && (
        <g key={`k${cuts}`} transform="translate(160 118)">
          <g className="chop" style={{ transformOrigin: "0 0" }}>
            <g transform="rotate(-10)">
              <Knife />
            </g>
          </g>
        </g>
      )}
    </svg>
  );
}

function HalvingBar({ cuts }: { cuts: number }) {
  const shown = Math.min(cuts, 22);
  return (
    <div dir="ltr" className="relative">
      <div className="flex h-14 overflow-hidden rounded-2xl ring-2 ring-leaf-300">
        {Array.from({ length: shown }).map((_, k) => (
          <div
            key={k}
            className="relative grid place-items-center overflow-hidden border-e border-white/60 text-[12px] text-white"
            style={{
              flex: `0 1 ${100 / 2 ** (k + 1)}%`,
              background: `linear-gradient(180deg, hsl(${6 + k * 2} ${62 - k}% ${58 - k}%), hsl(${6 + k * 2} ${58 - k}% ${44 - k}%))`,
            }}
          >
            {k < 4 && (
              <span className="kx drop-shadow">
                <Tex>{`\\tfrac{1}{${2 ** (k + 1)}}`}</Tex>
              </span>
            )}
          </div>
        ))}
        <div
          className="relative grid place-items-center bg-gradient-to-b from-gold-300 to-gold-500 text-[12px] text-[#4a360a]"
          style={{ flex: `0 1 ${100 / 2 ** Math.min(cuts, 40)}%`, minWidth: cuts === 0 ? "100%" : 4 }}
        >
          {cuts <= 3 && <span className="px-1 font-semibold" dir="rtl">في يدك</span>}
        </div>
      </div>
      {cuts > 3 && (
        <div className="mt-1 flex justify-end text-[12px] font-semibold text-gold-700" dir="rtl">
          <span className="rounded-full bg-gold-100 px-2.5 py-0.5">◀ القطعة التي في يدك — الشريحة الذهبية في أقصى اليمين</span>
        </div>
      )}
    </div>
  );
}

/* ───────── رحلة التكبير ───────── */

function CellsScene() {
  const hexes: { x: number; y: number }[] = [];
  const r = 34;
  for (let row = -3; row <= 3; row++)
    for (let col = -3; col <= 3; col++) hexes.push({ x: 150 + col * r * 1.74 + (row % 2 ? r * 0.87 : 0), y: 150 + row * r * 1.5 });
  const pts = (x: number, y: number) =>
    Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 3) * i + Math.PI / 6;
      return `${x + r * Math.cos(a)},${y + r * Math.sin(a)}`;
    }).join(" ");
  return (
    <svg viewBox="0 0 300 300" className="h-full w-full">
      <rect width="300" height="300" fill="#eaf5e4" />
      {hexes.map((h, i) => (
        <g key={i}>
          <polygon points={pts(h.x, h.y)} fill="#d6ecc9" stroke="#6aa84f" strokeWidth="2.4" />
          <circle cx={h.x + 6} cy={h.y - 4} r="8" fill="#488d62" />
          <circle cx={h.x - 8} cy={h.y + 9} r="9" fill="#f4faf0" stroke="#b9dca8" />
        </g>
      ))}
    </svg>
  );
}

function MoleculeScene() {
  const cx = 150,
    cy = 150,
    rr = 58;
  const v = Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    return { x: cx + rr * Math.cos(a), y: cy + rr * Math.sin(a), a };
  });
  return (
    <svg viewBox="0 0 300 300" className="h-full w-full">
      <defs>
        <radialGradient id="mC" cx=".35" cy=".3" r=".9">
          <stop offset="0" stopColor="#8fa097" />
          <stop offset="1" stopColor="#3a4a43" />
        </radialGradient>
        <radialGradient id="mO" cx=".35" cy=".3" r=".9">
          <stop offset="0" stopColor="#ff9d8c" />
          <stop offset="1" stopColor="#c0392b" />
        </radialGradient>
        <radialGradient id="mH" cx=".35" cy=".3" r=".9">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#cbd6d1" />
        </radialGradient>
      </defs>
      <rect width="300" height="300" fill="#eef4fb" />
      {v.map((p, i) => {
        const n = v[(i + 1) % 6];
        return <line key={i} x1={p.x} y1={p.y} x2={n.x} y2={n.y} stroke="#6a7a73" strokeWidth="6" strokeLinecap="round" />;
      })}
      {v.map((p, i) => {
        const ox = p.x + 46 * Math.cos(p.a);
        const oy = p.y + 46 * Math.sin(p.a);
        const hx = ox + 30 * Math.cos(p.a + 0.5);
        const hy = oy + 30 * Math.sin(p.a + 0.5);
        return (
          <g key={i}>
            <line x1={p.x} y1={p.y} x2={ox} y2={oy} stroke="#6a7a73" strokeWidth="5" strokeLinecap="round" />
            <line x1={ox} y1={oy} x2={hx} y2={hy} stroke="#9aa8a2" strokeWidth="4" strokeLinecap="round" />
            <circle cx={ox} cy={oy} r="13" fill="url(#mO)" />
            <circle cx={hx} cy={hy} r="8" fill="url(#mH)" stroke="#9aa8a2" />
          </g>
        );
      })}
      {v.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="16" fill="url(#mC)" />
      ))}
    </svg>
  );
}

function AppleScene() {
  return (
    <svg viewBox="-120 -110 240 220" className="h-full w-full">
      <rect x="-120" y="-110" width="240" height="220" fill="#f6efe0" />
      <Piece scale={1.2} full />
    </svg>
  );
}

const STOPS = [
  { name: "تفاحة", exp: -1, tex: "10^{-1}\\ \\mathrm{m}", drop: "", cap: "ما نراه ونقطعه بأيدينا.", scene: <AppleScene /> },
  { name: "خلايا التفاحة", exp: -5, tex: "10^{-5}\\ \\mathrm{m}", drop: "10^{4}", cap: "التفاحة مبنيّة من خلايا لا تُرى إلا بالمجهر.", scene: <CellsScene /> },
  { name: "جزيئات", exp: -9, tex: "10^{-9}\\ \\mathrm{m}", drop: "10^{8}", cap: "الخلية مبنيّة من جزيئات؛ وهذه تتّحد فيها الذرّات معاً (ص 124).", scene: <MoleculeScene /> },
  { name: "ذرّة", exp: -10, tex: "10^{-10}\\ \\mathrm{m}", drop: "10^{9}", cap: "أصغر جزء يحمل خصائص العنصر النقي.", scene: <AtomViz protons={6} neutrons={6} className="scale-110" /> },
  { name: "نواة الذرّة", exp: -15, tex: "10^{-15}\\ \\mathrm{m}", drop: "10^{14}", cap: "نصف قطرها نحو 1/100000 من نصف قطر الذرّة.", scene: <AtomViz protons={6} neutrons={6} mode="nucleus" /> },
];

function Journey() {
  const [i, setI] = useState(0);
  const s = STOPS[i];
  return (
    <Panel title="رحلة التكبير: من التفاحة إلى النواة" icon={ZoomIn} badge={<span className="rounded-full bg-gold-500 px-3 py-0.5 text-xs font-semibold text-white">إثراء</span>}>
      <div className="grid items-center gap-6 md:grid-cols-[320px_1fr]">
        <div className="mx-auto w-full max-w-[320px]">
          <div
            key={i}
            className="pop-in relative aspect-square overflow-hidden rounded-full border-[10px] border-white bg-white shadow-[0_20px_50px_-15px_rgba(39,74,55,0.5)] ring-2 ring-leaf-300"
          >
            {s.scene}
            <div className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_40px_rgba(17,35,26,0.25)]" />
          </div>
        </div>
        <div>
          <div className="mb-3 flex items-center gap-1.5" dir="rtl">
            {STOPS.map((st, k) => (
              <button
                key={k}
                onClick={() => setI(k)}
                aria-label={st.name}
                className={cn(
                  "h-3 flex-1 rounded-full transition",
                  k === i ? "bg-leaf-600" : k < i ? "bg-leaf-300" : "bg-leaf-100 hover:bg-leaf-200",
                )}
              />
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <h4 className="text-2xl font-bold text-leaf-900">{s.name}</h4>
            <span className="rounded-full bg-leaf-100 px-3 py-1 text-sm text-leaf-800">
              الحجم التقريبي: <Tex>{s.tex}</Tex>
            </span>
          </div>
          <p className="mt-2 text-[15px] leading-8 text-leaf-800">
            <R>{s.cap}</R>
          </p>
          {s.drop && (
            <p className="mt-2 text-[15px] text-leaf-800">
              أصغر من التفاحة بنحو <Tex>{s.drop}</Tex> مرة.
            </p>
          )}
          <div className="mt-4 flex gap-2">
            <Btn variant="outline" size="sm" disabled={i === 0} onClick={() => setI(i - 1)}>
              <ChevronRight size={16} /> تصغير
            </Btn>
            <Btn variant="primary" size="sm" disabled={i === STOPS.length - 1} onClick={() => setI(i + 1)}>
              تكبير <ChevronLeft size={16} />
            </Btn>
          </div>
        </div>
      </div>
      <Callout kind="enrich" className="mt-5" title="هل لاحظت؟">
        <R>{"من الذرّة إلى النواة نصل إلى $\\dfrac{1}{100000}$ تقريباً؛ وهذا مطابق لنسبة الكتاب: $\\dfrac{10^{-15}}{10^{-10}}=\\dfrac{1}{10^{5}}$."}</R>
      </Callout>
    </Panel>
  );
}

/* ───────── التبويب ───────── */

const GUESSES = [
  {
    t: "يمكن الاستمرار بلا نهاية.",
    fb: "فكرة رياضية جميلة: العدد يُنصَّف دائماً. لكن المادة الحقيقية مبنيّة من وحدات بناء؛ سنكتشف أين تنتهي.",
  },
  {
    t: "يتوقّف عند جزء صغير جداً لا يمكن تقسيمه مع بقاء خصائص العنصر.",
    fb: "هذا قريب جداً من تعريف الذرّة في الكتاب (ص 124): أصغر جزء من المادة يحمل خصائص العنصر النقي.",
  },
  {
    t: "يتوقّف عندما تصبح القطعة أصغر من أن نمسكها بالأصابع والأداة.",
    fb: "هذا حدّ عملي لليد والسكّين، لا حدّ للمادة نفسها؛ فالمادة تستمرّ بعد ذلك بكثير.",
  },
];

const CHECK: MCQ[] = [
  {
    q: "قبل أن نكمل: ما أدقّ وصف لما يحدث في هذا التقطيع؟",
    options: [
      "التقطيع الحقيقي يفصل قطعاً من المادة، وفكرة الذرّة مفهوم نصل إليه بالسؤال والتجربة الفكرية، لا بالتقطيع الفعلي.",
      "السكّين تصل إلى الذرّات ويتوقّف التقطيع عندها؛ لأن الذرّة أصغر جزء في المادة.",
      "بعد خطوات قليلة لا يبقى شيء في اليد، ولا توجد قطع أصغر من ذلك.",
    ],
    correct: 0,
    explain:
      "الأداة تفصل قطعاً من المادة فقط. أما الذرّة فهي أصغر جزء من المادة يحمل خصائص العنصر النقي (ص 124)، ونصل إلى هذا المفهوم بالسؤال والتجربة الفكرية، لا بأن تتوقّف السكّين عند الذرّة.",
  },
];

export default function CuttingTab(_: TabProps) {
  const [guess, setGuess] = useState<number | null>(null);
  const [cuts, setCuts] = useState(0);
  const label = useMemo(() => sizeLabel(cuts), [cuts]);
  const atAtom = cuts >= 85;
  const cut = (k: number) => setCuts((c) => Math.min(MAX_CUTS, c + k));

  return (
    <div className="space-y-6">
      <TabIntro
        icon={Scissors}
        step="الفكرة 1"
        title="هل للتفاحة أصغر قطعة؟"
        page="123"
        enrich
        lead="تبدأ قصة الذرّة بسؤال بسيط: نقطع تفاحة إلى نصفين، ثم نأخذ نصفاً ونقطعه، ونكرّر… فإلى متى نستطيع الاستمرار؟ قطّع بنفسك، ثم اركب رحلة التكبير لترى أين تنتهي القصة."
      />

      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4">
          <Callout kind="book" title="تجربة الكتاب" page="123">
            <p className="mb-1 font-semibold">أدوات التجربة: تفاحة، لوح من الخشب، أداة تقطيع.</p>
            <ol className="mt-1 space-y-1.5">
              {[
                "أضع قطعة من التفاح على اللوح الخشبي.",
                "أقطع التفاحة إلى قطعتين.",
                "آخذ إحدى القطعتين وأقطعها إلى قطعتين مرة أخرى.",
                "أكرّر الخطوات السابقة عدة مرات، وأسأل: إلى متى يمكن الاستمرار في عملية التقطيع هذه؟",
              ].map((s, i) => (
                <li key={i} className="flex gap-2.5">
                  <span className="kx mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-leaf-600 text-xs text-white">{i + 1}</span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </Callout>
          <Callout kind="warn" title="سلامة">
            استعمل أداة التقطيع بحضور شخص بالغ، وأبعد أصابعك عن حدّ الأداة. هنا نقطّع افتراضياً فلا خطر!
          </Callout>

          <Panel title="توقّع أولاً" icon={HelpCircle}>
            <p className="mb-3 text-[15px] font-medium text-leaf-900">إلى متى تتوقّع أن نستطيع الاستمرار في التقطيع؟</p>
            <div className="grid gap-2">
              {GUESSES.map((g, i) => (
                <button
                  key={i}
                  onClick={() => setGuess(i)}
                  className={cn(
                    "rounded-xl border px-3.5 py-2.5 text-start text-[15px] transition",
                    guess === i ? "border-leaf-500 bg-leaf-100 text-leaf-900" : "border-leaf-200 bg-white hover:border-leaf-400",
                  )}
                >
                  {g.t}
                </button>
              ))}
            </div>
            {guess !== null && (
              <p className="fade-up mt-3 rounded-xl bg-gold-50 px-3.5 py-2.5 text-sm leading-7 text-[#5a4410]">
                <b>تعليق: </b>
                {GUESSES[guess].fb} الآن قطّع وراقب!
              </p>
            )}
          </Panel>
        </div>

        <Panel title="لوح التقطيع التفاعلي" icon={Scissors}>
          <CuttingBoard cuts={cuts} />
          <div className="mt-4">
            <HalvingBar cuts={cuts} />
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-2xl bg-leaf-50 p-2.5">
              <div className="text-xs text-leaf-700">عدد التقطيعات</div>
              <div className="kx text-3xl text-leaf-800">{cuts}</div>
            </div>
            <div className="rounded-2xl bg-gold-50 p-2.5">
              <div className="text-xs text-gold-700">حجم القطعة التي في يدك</div>
              <div className="min-h-9 text-xl text-[#5a4410]">
                <Tex>{fractionTex(cuts)}</Tex>
              </div>
            </div>
            <div className="rounded-2xl bg-sky-50 p-2.5">
              <div className="text-xs text-sky-600">تشبيه تقريبي</div>
              <div className="text-[13px] font-semibold leading-5 text-[#1c4a74]">{label}</div>
            </div>
          </div>

          <input
            type="range"
            min={0}
            max={MAX_CUTS}
            value={cuts}
            onChange={(e) => setCuts(+e.target.value)}
            className="mt-5"
            aria-label="عدد التقطيعات"
          />
          <div dir="ltr" className="relative mt-2 h-9">
            {MARKS.map((m) => (
              <button
                key={m.n}
                onClick={() => setCuts(m.n)}
                className={cn(
                  "absolute -translate-x-1/2 rounded-full px-2 py-0.5 text-[11px] font-semibold transition",
                  cuts >= m.n ? "bg-leaf-600 text-white" : "bg-leaf-100 text-leaf-700 hover:bg-leaf-200",
                )}
                style={{ left: `${(m.n / MAX_CUTS) * 100}%` }}
              >
                {m.t}
              </button>
            ))}
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            <Btn onClick={() => cut(1)} disabled={cuts >= MAX_CUTS}>
              <Scissors size={17} /> قطّع مرة
            </Btn>
            <Btn variant="soft" onClick={() => cut(5)} disabled={cuts >= MAX_CUTS}>
              <span className="kx">5</span> مرات
            </Btn>
            <Btn variant="soft" onClick={() => cut(10)} disabled={cuts >= MAX_CUTS}>
              <span className="kx">10</span> مرات
            </Btn>
            <Btn variant="ghost" onClick={() => setCuts(0)} className="ms-auto">
              <RotateCcw size={16} /> من جديد
            </Btn>
          </div>

          <div className="mt-4">
            {atAtom ? (
              <Callout kind="tip" title="وصلنا — فكرياً!">
                بعد نحو <Tex>85</Tex> تنصيفاً لحجم القطعة صار حجمها بحجم ذرّة. لكن انتبه: التقطيع الحقيقي بالأداة يفصل قطعاً من المادة ولا يفصل ذرّاتها؛ فالذرّة مفهوم نصل إليه بالسؤال والتجربة الفكرية وبتعريف الصفحة 124.
                {guess !== null && <span className="mt-2 block text-sm opacity-90">توقّعك كان: «{GUESSES[guess].t}»</span>}
              </Callout>
            ) : cuts >= 15 ? (
              <Callout kind="info" title="تابع…">
                القطعة صغيرة جداً على الأصابع، ومع ذلك ما زالت <b>مادةً كاملة الخصائص</b>. ما زلنا بعيدين عن الذرّة!
              </Callout>
            ) : (
              <Callout kind="info" title="جرّب">
                كل تقطيعة تُنصّف <b>حجم</b> القطعة التي تمسكها. اضغط «5 مرات» وراقب الشريحة الذهبية في الشريط.
              </Callout>
            )}
          </div>
        </Panel>
      </div>

      <Callout kind="enrich" title="كم تنصيفاً نحتاج للوصول إلى حجم ذرّة؟">
        <p>
          إذا كان حجم التفاحة نحو <Tex>{"200\\ \\mathrm{cm^{3}}"}</Tex> وحجم الذرّة نحو <Tex>{"4\\times10^{-24}\\ \\mathrm{cm^{3}}"}</Tex> فالنسبة بينهما نحو <Tex>{"5\\times10^{25}"}</Tex>.
        </p>
        <p className="mt-1">
          وبما أن <Tex>{"2^{85}\\approx 3.9\\times10^{25}"}</Tex> فنحتاج نحو <Tex>85</Tex> تنصيفاً — رقم صغير مقابل ضخامة الفرق، وهذا يبيّن مدى صِغَر الذرّة!
        </p>
        <p className="mt-1 text-sm opacity-80">لو نصّفنا <b>طول</b> التفاحة بدل حجمها لاحتجنا نحو <Tex>30</Tex> تنصيفاً فقط.</p>
      </Callout>

      <Journey />

      <Panel title="ماذا تعني «الذرّة» إذن؟" icon={ZoomIn}>
        <SubTitle>الفكرة في جملة</SubTitle>
        <p className="text-[15.5px] leading-9">
          <R>**الذرّة** هي أصغر جزء من المادة، يحمل خصائص العنصر النقي. وحتى بداية القرن العشرين ظنّ العلماء أنها لا تحتوي على مكوّنات أصغر منها، ثم اكتُشف أن هناك مكوّنات أخرى داخلها — وهذا ما سنراه في التبويب التالي.</R>
        </p>
        <div className="mt-3">
          <Btn variant="gold" onClick={() => _.go("components")}>
            هيّا نفتح الذرّة <ChevronLeft size={17} />
          </Btn>
        </div>
      </Panel>

      <QuickCheckSet title="تحقّق قبل أن نكمل" items={CHECK} page="123" />
    </div>
  );
}
