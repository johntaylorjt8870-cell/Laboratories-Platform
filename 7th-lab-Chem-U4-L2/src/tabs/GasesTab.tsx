import { useEffect, useRef, useState } from "react";
import { AlertOctagon, BellRing, Flame, Leaf, ShieldCheck, Skull, Wind } from "lucide-react";
import { cn } from "@/utils/cn";
import { F, M } from "@/components/ui/M";
import { Callout, Pill, SubTitle, TabHeader, Verdict } from "@/components/ui/common";
import { MoleculeViewer } from "@/components/viz/MoleculeViewer";
import { MiniMol } from "@/components/viz/MiniMol";
import { MiniCheck } from "@/components/ui/MiniCheck";
import { MODELS } from "@/data/geometry";
import { mix } from "@/data/elements";
import { useProgress } from "@/context/progress";

/* ------------------------------------------------------------------ */
/*  مقارنة CO و CO2                                                     */
/* ------------------------------------------------------------------ */
function CompareGases() {
  const rows: [string, React.ReactNode, React.ReactNode][] = [
    ["الاسم", "أحادي أكسيد الكربون", "ثنائي أكسيد الكربون"],
    ["الذرّات", <>ذرّة كربون + ذرّة أكسجين: <M t="1+1=2" /></>, <>ذرّة كربون + ذرّتا أكسجين: <M t="1+2=3" /></>],
    ["ينتج من", "الاحتراق غير الكامل للوقود", "احتراق الوقود (وكذلك الزفير والتخمّر)"],
    ["الأثر", "غاز سام: يقلّل قدرة الدم على نقل الأكسجين", "زيادته في الجوّ تزيد الاحتباس الحراري وتغيّر المناخ"],
    ["الحدّ من خطره", "صيانة الأجهزة · تهوية · كاشف للغاز", "ترشيد الطاقة · نقل أنظف · طاقة نظيفة · حماية النبات"],
  ];
  return (
    <div className="card">
      <SubTitle icon={<Wind size={18} />}>أحادي أكسيد الكربون وثنائي أكسيد الكربون: مادّتان مختلفتان</SubTitle>
      <div className="grid gap-4 md:grid-cols-2">
        {[
          { k: "CO", f: "CO", tone: "from-clay/15", badge: <Pill tone="clay"><Skull size={13} /> غاز سام</Pill> },
          { k: "CO2", f: "CO2", tone: "from-sky/20", badge: <Pill tone="sky"><Leaf size={13} /> غاز الاحتباس</Pill> },
        ].map((g) => (
          <div key={g.k} className={cn("rounded-3xl border border-forest-100 bg-gradient-to-b to-white p-3", g.tone)}>
            <div className="mb-2 flex items-center justify-between px-1">
              <F f={g.f} size="big" />
              {g.badge}
            </div>
            <MoleculeViewer model={MODELS[g.k]} ariaLabel={`نموذج ${g.k}`} />
          </div>
        ))}
      </div>
      <div className="mt-4 overflow-x-auto rounded-2xl ring-1 ring-forest-100">
        <table className="w-full min-w-[34rem] border-collapse text-[15px]">
          <thead>
            <tr className="bg-forest-700 text-white">
              <th className="p-3 text-start" />
              <th className="bg-clay p-3 text-start"><F f="CO" /></th>
              <th className="bg-[#3b8ea2] p-3 text-start"><F f="CO2" /></th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([a, b, c], i) => (
              <tr key={i} className={i % 2 ? "bg-forest-50/60" : "bg-white"}>
                <td className="p-3 font-bold text-forest-800">{a}</td>
                <td className="p-3">{b}</td>
                <td className="p-3">{c}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3">
        <Callout kind="enrich" title="سرّ الاسم (إثراء)">
          «أحادي» تعني أنّ فيه ذرّة أكسجين <b>واحدة</b> <F f="CO" />، و«ثنائي» تعني ذرّتين <F f="CO2" />. وللسبب نفسه نقول «ثنائي أكسيد الكبريت» <F f="SO2" /> الذي ذكره الكتاب.
        </Callout>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  مختبر الاحتراق                                                      */
/* ------------------------------------------------------------------ */
function CombustionScene({ o2 }: { o2: number }) {
  const f = Math.max(0, Math.min(1, (o2 - 20) / 60)); // نسبة الاحتراق الكامل
  const flameCol = mix("#ffb02e", "#6fb6ff", f);
  const flameIn = mix("#ffe27a", "#d6ecff", f);
  const h = 0.62 + 0.38 * Math.min(1, o2 / 70);
  const soot = Math.round((1 - f) * 9);
  return (
    <svg viewBox="0 0 440 290" className="block h-auto w-full" direction="ltr" role="img" aria-label="موقد يحترق فيه الكربون بكميات مختلفة من الأكسجين">
      <defs>
        <linearGradient id="cb-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f5faf7" />
          <stop offset="100%" stopColor="#e1efe7" />
        </linearGradient>
        <radialGradient id="cb-coal" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ff8a4d" />
          <stop offset="60%" stopColor="#5c2a1a" />
          <stop offset="100%" stopColor="#1f1410" />
        </radialGradient>
      </defs>
      <rect width="440" height="290" rx="22" fill="url(#cb-bg)" />
      <rect y="250" width="440" height="40" fill="#c5ddcf" />
      {/* هواء داخل */}
      {[0, 1, 2].map((i) => (
        <g key={`l${i}`} opacity={Math.min(1, o2 / 40 + 0.1)}>
          <path d={`M${24 + i * 6} ${200 + i * 12} h${30 + (o2 / 100) * 44}`} stroke="#7fc4d8" strokeWidth={2 + (o2 / 100) * 4} strokeLinecap="round" strokeDasharray="8 8" style={{ animation: "dash 1s linear infinite" }} />
          <path d={`M${416 - i * 6} ${200 + i * 12} h-${30 + (o2 / 100) * 44}`} stroke="#7fc4d8" strokeWidth={2 + (o2 / 100) * 4} strokeLinecap="round" strokeDasharray="8 8" style={{ animation: "dash 1s linear infinite" }} />
        </g>
      ))}
      <text x="50" y="186" fontSize="12" fontWeight="700" fill="#2b5f73">هواء</text>
      <text x="390" y="186" fontSize="12" fontWeight="700" fill="#2b5f73">هواء</text>
      {/* الموقد */}
      <path d="M130 250 L150 215 H290 L310 250 Z" fill="#59666a" />
      <path d="M118 215 H322" stroke="#3d484b" strokeWidth="8" strokeLinecap="round" />
      <ellipse cx="220" cy="214" rx="76" ry="10" fill="url(#cb-coal)" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle key={i} cx={176 + i * 17} cy={208 + (i % 2) * 3} r={8 + (i % 3)} fill="url(#cb-coal)" />
      ))}
      {/* اللهب */}
      <g transform={`translate(220 208) scale(${0.85 + f * 0.15} ${h})`} style={{ animation: "flicker 0.5s ease-in-out infinite", transformOrigin: "220px 208px" }}>
        <path d="M-52 0 C-64 -50 -20 -78 0 -150 C20 -78 64 -50 52 0 Z" fill={flameCol} opacity="0.92" />
        <path d="M-30 0 C-38 -30 -12 -50 0 -92 C12 -50 38 -30 30 0 Z" fill={flameIn} />
      </g>
      {/* سُخام (دليل الاحتراق غير الكامل) */}
      {Array.from({ length: soot }).map((_, i) => (
        <circle key={i} cx={190 + (i * 13) % 60} cy={120} r={2.5 + (i % 3)} fill="#2c2c2c" opacity="0.7" style={{ animation: `steamUp ${2 + (i % 4) * 0.4}s ease-out ${i * 0.3}s infinite` }} />
      ))}
      <text x="220" y="30" textAnchor="middle" fontSize="15" fontWeight="700" fill={f > 0.6 ? "#1d6147" : f > 0.25 ? "#a07313" : "#a04a28"}>
        {f > 0.6 ? "احتراق كامل: لهب أزرق نظيف" : f > 0.25 ? "احتراق جزئي" : "احتراق غير كامل: لهب أصفر ومُسوِّد"}
      </text>
    </svg>
  );
}

function Combustion() {
  const { mark } = useProgress();
  const [o2, setO2] = useState(60);
  const [, setSeen] = useState({ lo: false, hi: false });
  const f = Math.max(0, Math.min(1, (o2 - 20) / 60));
  const nCO2 = Math.round(f * 10);

  useEffect(() => {
    setSeen((s) => {
      const n = { lo: s.lo || o2 <= 22, hi: s.hi || o2 >= 80 };
      if (n.lo && n.hi) mark("combustion");
      return n;
    });
  }, [o2, mark]);

  return (
    <div className="card">
      <SubTitle icon={<Flame size={18} />}>مختبر الاحتراق: كمية الأكسجين تحدّد الناتج</SubTitle>
      <p className="prose-ar !mt-0">حرّك المنزلق لتغيير كمية الهواء التي تصل إلى الوقود الكربوني، وراقب نواتج الاحتراق.</p>
      <div className="mt-3 grid gap-5 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <div className="overflow-hidden rounded-3xl ring-1 ring-forest-100"><CombustionScene o2={o2} /></div>
          <label className="mt-3 block rounded-2xl bg-forest-50 p-3 text-sm font-bold text-forest-700 ring-1 ring-forest-100">
            <div className="mb-1 flex justify-between"><span>كمية الأكسجين الواصلة</span><span className="num">{o2}%</span></div>
            <input type="range" min={0} max={100} value={o2} onChange={(e) => setO2(+e.target.value)} className="w-full" aria-label="كمية الأكسجين" />
            <div className="mt-1 flex justify-between text-xs font-semibold text-forest-500"><span>قليل (تهوية سيئة)</span><span>وفير</span></div>
          </label>
        </div>
        <div className="space-y-3">
          <div className="rounded-2xl border border-forest-100 bg-white p-4">
            <div className="mb-2 font-bold text-forest-800">النواتج (تمثيل تقريبي لعشرة جزيئات)</div>
            <div className="flex flex-wrap items-center justify-center gap-2 rounded-2xl bg-forest-50 p-3" dir="ltr">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="[animation:var(--animate-pop)]" style={{ animationDelay: `${i * 0.04}s` }}>
                  <MiniMol modelKey={i < nCO2 ? "CO2" : "CO"} size={48} />
                </div>
              ))}
            </div>
            <div className="mt-3 flex overflow-hidden rounded-full text-center text-xs font-bold text-white" dir="ltr">
              <div className="bg-[#3b8ea2] py-1.5 transition-all" style={{ width: `${f * 100}%` }}>{f > 0.12 && <span><F f="CO2" /> <span className="num">{Math.round(f * 100)}%</span></span>}</div>
              <div className="bg-clay py-1.5 transition-all" style={{ width: `${(1 - f) * 100}%` }}>{f < 0.88 && <span><F f="CO" /> <span className="num">{Math.round((1 - f) * 100)}%</span></span>}</div>
            </div>
          </div>
          <div className="grid gap-2">
            <div className={cn("rounded-2xl border p-3 transition", f > 0.5 ? "border-[#3b8ea2] bg-[#e6f4f8]" : "border-forest-100 bg-white opacity-60")}>
              <div className="text-xs font-bold text-[#256b7a]">احتراق كامل (أكسجين وفير)</div>
              <M block t="\mathrm{C}+\mathrm{O_2}\longrightarrow\mathrm{CO_2}" />
            </div>
            <div className={cn("rounded-2xl border p-3 transition", f <= 0.5 ? "border-clay bg-clay/10" : "border-forest-100 bg-white opacity-60")}>
              <div className="text-xs font-bold text-[#a04a28]">احتراق غير كامل (أكسجين قليل)</div>
              <M block t="2\,\mathrm{C}+\mathrm{O_2}\longrightarrow2\,\mathrm{CO}" />
            </div>
          </div>
          {f <= 0.5 && (
            <Verdict ok={false}><b>تحذير:</b> ينتج غاز <F f="CO" /> السام. وهو <b>بلا لون ولا رائحة</b>، فلا نشعر به!</Verdict>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  غرفة آمنة من CO                                                     */
/* ------------------------------------------------------------------ */
const ZONES = [
  { max: 50, label: "آمن", col: "#5fb78f" },
  { max: 200, label: "تحذير", col: "#e5b84a" },
  { max: 400, label: "خطر", col: "#e2803f" },
  { max: Infinity, label: "خطر شديد", col: "#c8402f" },
];
const zoneOf = (v: number) => ZONES.find((z) => v < z.max)!;
const CAP = 800;

function RoomScene({ ppm, heater, windowOpen, detector, alarm }: { ppm: number; heater: boolean; windowOpen: boolean; detector: boolean; alarm: boolean }) {
  const z = zoneOf(ppm);
  const cloud = Math.min(0.55, ppm / 900);
  const dizzy = ppm > 200;
  return (
    <svg viewBox="0 0 440 280" className="block h-auto w-full" direction="ltr" role="img" aria-label="غرفة فيها مدفأة وكاشف غاز ونافذة">
      <rect width="440" height="280" rx="22" fill="#f3f8f4" />
      <rect x="18" y="18" width="404" height="226" rx="12" fill="#fbfdfb" stroke="#bfe4d0" strokeWidth="3" />
      <rect x="18" y="18" width="404" height="226" rx="12" fill={z.col} opacity={cloud} style={{ transition: "all 0.4s" }} />
      <rect x="18" y="226" width="404" height="18" fill="#d8e8de" />
      {/* نافذة */}
      <g>
        <rect x="300" y="52" width="86" height="96" rx="6" fill={windowOpen ? "#cfeaf5" : "#e9f3f7"} stroke="#7fa9b8" strokeWidth="4" />
        {windowOpen ? (
          <>
            <path d="M300 52 L270 66 V160 L300 148 Z" fill="#e9f3f7" stroke="#7fa9b8" strokeWidth="3" />
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M${290 - i * 4} ${84 + i * 20} h-40`} stroke="#7fc4d8" strokeWidth="3" strokeLinecap="round" strokeDasharray="8 7" style={{ animation: "dash 0.9s linear infinite" }} />
            ))}
          </>
        ) : (
          <path d="M343 52 V148 M300 100 H386" stroke="#7fa9b8" strokeWidth="3" />
        )}
      </g>
      {/* المدفأة */}
      <g>
        <rect x="52" y="176" width="86" height="50" rx="8" fill="#6d7b80" />
        <rect x="60" y="184" width="70" height="30" rx="4" fill="#2b3538" />
        {heater && [0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${72 + i * 16} 212 c-5 -8 5 -14 0 -22 c9 6 10 14 0 22`} fill={i % 2 ? "#6fb6ff" : "#ffb02e"} style={{ animation: `flicker ${0.4 + i * 0.1}s ease-in-out infinite`, transformOrigin: `${72 + i * 16}px 212px` }} />
        ))}
        {heater && [0, 1, 2].map((i) => (
          <circle key={i} cx={88 + i * 18} cy={170} r={5} fill="#7c7c7c" opacity="0.55" style={{ animation: `steamUp ${2 + i * 0.5}s ease-out ${i * 0.5}s infinite` }} />
        ))}
      </g>
      {/* الكاشف */}
      <g>
        <rect x="190" y="42" width="58" height="40" rx="9" fill={detector ? (alarm ? "#c8402f" : "#f6f6f2") : "#ececec"} stroke={detector ? "#5d6a63" : "#c8c8c8"} strokeWidth="3" strokeDasharray={detector ? undefined : "5 4"} style={alarm ? { animation: "alarm 0.4s infinite" } : undefined} />
        <circle cx="219" cy="62" r="11" fill={detector ? (alarm ? "#fff" : "#8fd4b6") : "#d6d6d6"} />
        <text x="219" y="66" textAnchor="middle" fontSize="11" fontWeight="700" fill="#17382c" style={{ fontFamily: "KaTeX_Main, serif" }}>CO</text>
        <text x="219" y="100" textAnchor="middle" fontSize="12" fontWeight="700" fill="#4a5a52">{detector ? "كاشف الغاز" : "لا يوجد كاشف"}</text>
      </g>
      {alarm && (
        <g style={{ animation: "alarm 0.4s infinite" }}>
          {[0, 1, 2].map((i) => <path key={i} d={`M${262 + i * 12} ${50 - i * 6} q10 12 0 ${24 + i * 12}`} fill="none" stroke="#c8402f" strokeWidth="3.5" strokeLinecap="round" />)}
        </g>
      )}
      {/* شخص */}
      <g transform="translate(200 150)">
        <circle cx="0" cy="-8" r="15" fill="#f3cfa5" stroke="#b58a5b" strokeWidth="2" />
        <path d="M-14 8 q14 -8 28 0 v44 h-28 z" fill={dizzy ? "#9aa8a3" : "#5fb78f"} />
        <path d="M-12 52 v22 M12 52 v22" stroke="#4a5a52" strokeWidth="6" strokeLinecap="round" />
        {dizzy ? (
          <>
            <path d="M-7 -11 l5 5 m0 -5 l-5 5 M3 -11 l5 5 m0 -5 l-5 5" stroke="#4a3a2a" strokeWidth="2" />
            <path d="M-6 0 q6 -4 12 0" stroke="#4a3a2a" strokeWidth="2" fill="none" />
            {[0, 1, 2].map((i) => <circle key={i} cx={-20 + i * 20} cy={-34 - (i % 2) * 6} r={3.4} fill="#e5b84a" style={{ animation: `alarm ${0.8 + i * 0.2}s infinite` }} />)}
          </>
        ) : (
          <>
            <circle cx="-5" cy="-10" r="2" fill="#4a3a2a" /><circle cx="5" cy="-10" r="2" fill="#4a3a2a" />
            <path d="M-6 -2 q6 5 12 0" stroke="#4a3a2a" strokeWidth="2" fill="none" />
          </>
        )}
      </g>
    </svg>
  );
}

function SafetyRoom() {
  const { mark } = useProgress();
  const [heater, setHeater] = useState(false);
  const [maint, setMaint] = useState(false);
  const [win, setWin] = useState(false);
  const [det, setDet] = useState(false);
  const [ppm, setPpm] = useState(0);
  const [hist, setHist] = useState<number[]>(Array(80).fill(0));
  const ref = useRef({ heater, maint, win });
  ref.current = { heater, maint, win };
  const ppmRef = useRef(0);
  const safeTicks = useRef(0);

  useEffect(() => {
    const id = setInterval(() => {
      const { heater: h, maint: m, win: w } = ref.current;
      const gen = h ? (m ? 1.3 : 6.5) : 0;
      const vent = w ? 0.08 : 0.008;
      const n = Math.max(0, Math.min(CAP, ppmRef.current + gen - vent * ppmRef.current));
      ppmRef.current = n;
      if (h && n < 50) {
        safeTicks.current += 1;
        if (safeTicks.current > 120 && (m || w)) mark("safety");
      } else safeTicks.current = 0;
      setPpm(n);
    }, 100);
    return () => clearInterval(id);
  }, [mark]);

  useEffect(() => { setHist((h) => [...h.slice(1), ppm]); }, [ppm]);

  const z = zoneOf(ppm);
  const alarm = det && ppm > 50;
  const pts = hist.map((v, i) => `${(i / (hist.length - 1)) * 300},${100 - (Math.min(v, CAP) / CAP) * 96}`).join(" ");

  const sw = (label: string, on: boolean, set: (v: boolean) => void, hint: string) => (
    <button
      onClick={() => set(!on)}
      aria-pressed={on}
      className={cn("flex w-full cursor-pointer items-center gap-3 rounded-2xl border-2 p-3 text-start transition", on ? "border-forest-500 bg-forest-100" : "border-forest-100 bg-white hover:border-forest-300")}
    >
      <span className={cn("relative h-6 w-11 shrink-0 rounded-full transition", on ? "bg-forest-500" : "bg-slate-300")} dir="ltr">
        <span className={cn("absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all", on ? "left-[22px]" : "left-0.5")} />
      </span>
      <span>
        <span className="block font-bold text-forest-900">{label}</span>
        <span className="block text-xs text-forest-600">{hint}</span>
      </span>
    </button>
  );

  return (
    <div className="card">
      <SubTitle icon={<ShieldCheck size={18} />}>غرفة المدفأة: كيف نقلّل خطر التسمّم بـ <F f="CO" />؟</SubTitle>
      <p className="prose-ar !mt-0">
        شغّل المدفأة وراقب مستوى الغاز في الغرفة. ثم جرّب الإجراءات الوقائية. <b>التحدّي:</b> أبقِ المدفأة تعمل والمستوى في المنطقة الآمنة.
      </p>
      <div className="mt-3 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <div className="overflow-hidden rounded-3xl ring-1 ring-forest-100"><RoomScene ppm={ppm} heater={heater} windowOpen={win} detector={det} alarm={alarm} /></div>
          <div className="mt-3 rounded-2xl bg-white p-3 ring-1 ring-forest-100">
            <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-bold text-forest-700">مستوى <F f="CO" /> في الغرفة (قيم تمثيلية)</span>
              <span className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-bold text-white" style={{ background: z.col }}>
                {z.label} · <span className="num">{Math.round(ppm)}</span>
              </span>
            </div>
            <svg viewBox="0 0 300 100" className="h-24 w-full" preserveAspectRatio="none" direction="ltr" role="img" aria-label="تغيّر مستوى الغاز مع الزمن">
              <rect x="0" y={100 - (50 / CAP) * 96 - 0} width="300" height={(50 / CAP) * 96} fill="#5fb78f" opacity="0.25" />
              <rect x="0" y={100 - (200 / CAP) * 96} width="300" height={((200 - 50) / CAP) * 96} fill="#e5b84a" opacity="0.2" />
              <rect x="0" y={100 - (400 / CAP) * 96} width="300" height={((400 - 200) / CAP) * 96} fill="#e2803f" opacity="0.2" />
              <rect x="0" y="0" width="300" height={100 - (400 / CAP) * 96} fill="#c8402f" opacity="0.15" />
              <polyline points={pts} fill="none" stroke="#164c38" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
            <div className="mt-1 flex justify-between text-[11px] font-semibold text-forest-500"><span>الزمن ←</span><span>المستوى ↑</span></div>
          </div>
        </div>
        <div className="space-y-2.5">
          <button onClick={() => setHeater((h) => !h)} className={cn("flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl py-3 text-lg font-bold text-white shadow-lg transition active:scale-[0.98]", heater ? "bg-clay" : "bg-forest-600")}>
            <Flame size={20} /> {heater ? "أطفئ المدفأة" : "شغّل المدفأة"}
          </button>
          {sw("صيانة الجهاز", maint, setMaint, "احتراق أكمل ← كمية أقلّ من CO")}
          {sw("تهوية: نافذة مفتوحة", win, setWin, "يخرج الغاز ويدخل هواء نقيّ")}
          {sw("كاشف غاز CO", det, setDet, "ينذرك مبكّراً بغاز لا نراه ولا نشمّه")}
          <button className="btn w-full" onClick={() => { ppmRef.current = 0; safeTicks.current = 0; setPpm(0); setHeater(false); setHist(Array(80).fill(0)); }}>إعادة ضبط الغرفة</button>
        </div>
      </div>
      <div className="mt-3 space-y-2" aria-live="polite">
        {alarm && <Verdict ok={false}><BellRing size={16} className="me-1 inline" /> <b>إنذار!</b> افتح النوافذ فوراً، أطفئ الجهاز، واخرج إلى الهواء الطلق واطلب المساعدة.</Verdict>}
        {!det && ppm > 200 && <Verdict ok={false}><AlertOctagon size={16} className="me-1 inline" /> لا كاشف في الغرفة! الغاز بلا لون ولا رائحة، والأعراض (صداع ودوار) قد تبدأ دون أن ننتبه للسبب.</Verdict>}
        {heater && ppm < 50 && (maint || win) && <Verdict ok>ممتاز! المدفأة تعمل والمستوى آمن. استمر دقيقة لتُتمّ التحدّي.</Verdict>}
      </div>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <Callout kind="safety" title="لا تفعل أبداً">
          لا تشغّل محرّكاً أو مولّداً يعمل بالوقود في مكان مغلق (كراج مغلق مثلاً)، ولا تُغلق فتحات التهوية أثناء التدفئة بالوقود.
        </Callout>
        <Callout kind="good" title="افعل دائماً">
          صيانة أجهزة الاحتراق دورياً، تأمين تهوية مناسبة، واستخدام كاشف مناسب للغاز.
        </Callout>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  عادات تخفّض CO2                                                     */
/* ------------------------------------------------------------------ */
const HABITS = [
  { t: "ترشيد استهلاك الطاقة", d: -14 },
  { t: "استخدام وسائل نقل أقلّ إصداراً للانبعاثات", d: -18 },
  { t: "الاعتماد على مصادر طاقة أنظف", d: -22 },
  { t: "حماية الغطاء النباتي وزراعة الأشجار", d: -14 },
  { t: "ترك الأجهزة تعمل دون حاجة", d: +12 },
  { t: "إبقاء السيارة تعمل وهي واقفة", d: +10 },
  { t: "حرق الأشجار والنفايات", d: +16 },
];

function Habits() {
  const [on, setOn] = useState<Set<number>>(new Set());
  const total = 100 + [...on].reduce((a, i) => a + HABITS[i].d, 0);
  const pct = Math.max(0, Math.min(100, ((total - 40) / (150 - 40)) * 100));
  const tone = total < 85 ? "#5fb78f" : total <= 105 ? "#e5b84a" : "#c8402f";
  return (
    <div className="card">
      <SubTitle icon={<Leaf size={18} />}>ماذا أفعل لأحدّ من انبعاثات <F f="CO2" />؟</SubTitle>
      <p className="prose-ar !mt-0">اختر العادات التي تمارسها، وانظر كيف يتحرّك مؤشّر الانبعاثات.</p>
      <div className="mt-3 grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <div className="grid gap-2 sm:grid-cols-2">
          {HABITS.map((h, i) => {
            const sel = on.has(i);
            return (
              <button
                key={i}
                aria-pressed={sel}
                onClick={() => setOn((s) => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n; })}
                className={cn("flex cursor-pointer items-center gap-3 rounded-2xl border-2 p-3 text-start text-[15px] font-semibold transition", sel ? (h.d < 0 ? "border-forest-500 bg-forest-100" : "border-clay bg-clay/10") : "border-forest-100 bg-white hover:border-forest-300")}
              >
                <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-full text-white", h.d < 0 ? "bg-forest-500" : "bg-clay")}>{h.d < 0 ? "↓" : "↑"}</span>
                {h.t}
              </button>
            );
          })}
        </div>
        <div className="rounded-3xl bg-gradient-to-b from-forest-50 to-white p-4 text-center ring-1 ring-forest-100">
          <div className="text-sm font-bold text-forest-700">مؤشّر الانبعاثات (100 = الوضع الحالي)</div>
          <svg viewBox="0 0 200 120" className="mx-auto mt-2 w-56" direction="ltr" role="img" aria-label="عدّاد الانبعاثات">
            <path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="#e1efe7" strokeWidth="18" strokeLinecap="round" />
            <path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke={tone} strokeWidth="18" strokeLinecap="round" strokeDasharray={`${(pct / 100) * 251} 251`} style={{ transition: "all 0.5s" }} />
            <text x="100" y="92" textAnchor="middle" fontSize="34" fontWeight="700" fill="#164c38" style={{ fontFamily: "KaTeX_Main, serif" }}>{total}</text>
          </svg>
          <div className="mt-1 font-bold" style={{ color: tone }}>{total < 85 ? "ممتاز! انبعاثات أقلّ" : total <= 105 ? "يمكنك فعل المزيد" : "الانبعاثات ترتفع!"}</div>
          <p className="mt-2 text-xs leading-6 text-forest-600">أرقام تمثيلية للتعلّم. زيادة تركيز <F f="CO2" /> في الغلاف الجوي تسهم في الاحتباس الحراري وتغيّر المناخ.</p>
        </div>
      </div>
    </div>
  );
}

export default function GasesTab() {
  return (
    <div className="space-y-6">
      <TabHeader icon={<Wind size={30} />} eyebrow="الغازات والبيئة" title="غازان من الكربون والأكسجين، وأثران مختلفان" page="138">
        <p>الصيغة تحدّد المادّة وخواصّها: ذرّة أكسجين زائدة تغيّر غازاً سامّاً إلى غاز آخر له أثر مختلف تماماً.</p>
      </TabHeader>
      <CompareGases />
      <Combustion />
      <SafetyRoom />
      <Habits />
      <MiniCheck
        q="أي إجراء يقلّل خطر التسمّم بأحادي أكسيد الكربون؟"
        options={["تشغيل المحرّك في مكان مغلق", "صيانة أجهزة الاحتراق والتهوية واستخدام كاشف", "إغلاق فتحات التهوية"]}
        correct={1}
        explain="الصيانة والتهوية والكاشف تساعد على تقليل خطر تراكم الغاز السام."
      />
    </div>
  );
}
