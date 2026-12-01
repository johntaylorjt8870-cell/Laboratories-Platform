import { useEffect, useMemo, useState } from "react";
import { Zap, RotateCcw, Wand2, Check, X, ChevronRight, ChevronLeft, Eye } from "lucide-react";
import { BallDefs } from "@/components/art";
import { Callout, Counter, Lab, MiniQuiz, SectionTitle, SubTitle, Tag } from "@/components/ui";
import { C, M, MB, P, Rich } from "@/lib/tex";
import { chargeCe } from "@/data/chem";
import { cn } from "@/utils/cn";

/* ---------------------------------------------------------------------------
   بيانات الذرّات
   ------------------------------------------------------------------------ */
type IonAtom = {
  el: string;
  ar: string;
  Z: number;
  shells: number[];
  metal: boolean;
  n: number; // عدد الإلكترونات المفقودة/المكتسبة
  extra?: boolean;
};

const ION_ATOMS: IonAtom[] = [
  { el: "Na", ar: "الصوديوم", Z: 11, shells: [2, 8, 1], metal: true, n: 1 },
  { el: "Mg", ar: "المغنزيوم", Z: 12, shells: [2, 8, 2], metal: true, n: 2 },
  { el: "Ca", ar: "الكالسيوم", Z: 20, shells: [2, 8, 8, 2], metal: true, n: 2 },
  { el: "Cl", ar: "الكلور", Z: 17, shells: [2, 8, 7], metal: false, n: 1 },
  { el: "O", ar: "الأكسجين", Z: 8, shells: [2, 6], metal: false, n: 2 },
  { el: "Al", ar: "الألمنيوم", Z: 13, shells: [2, 8, 3], metal: true, n: 3, extra: true },
  { el: "S", ar: "الكبريت", Z: 16, shells: [2, 8, 6], metal: false, n: 2, extra: true },
];

const ionCe = (el: string, q: number) => (q === 0 ? el : `${el}^${chargeCe(q)}`);

const CX = 175;
const CY = 172;
const radius = (i: number) => 52 + 31 * i;
const angleOf = (i: number, count: number, offset = -90) => offset + (360 / count) * i;
const ptOn = (r: number, deg: number) => ({
  x: CX + r * Math.cos((deg * Math.PI) / 180),
  y: CY + r * Math.sin((deg * Math.PI) / 180),
});
const trayPos = (k: number) => ({ x: 460, y: 140 + k * 44 });

/* إلكترون: دائرة مرجانية صغيرة بإشارة سالب */
function Elec({
  x,
  y,
  onClick,
  invite,
  label,
}: {
  x: number;
  y: number;
  onClick?: () => void;
  invite?: boolean;
  label?: string;
}) {
  return (
    <g
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={label}
      onClick={onClick}
      onKeyDown={onClick ? (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onClick()) : undefined}
      style={{
        transform: `translate(${x}px, ${y}px)`,
        transition: "transform .85s cubic-bezier(.25,.8,.25,1)",
        cursor: onClick ? "pointer" : "default",
        outline: "none",
      }}
    >
      {invite && <circle r={15} fill="none" stroke="#cf6450" strokeWidth={2} className="wa-ring" style={{ transformBox: "fill-box", transformOrigin: "center" }} />}
      <circle r={9.5} fill="#e0836f" stroke="#fff" strokeWidth={1.8} />
      <text textAnchor="middle" dominantBaseline="central" fontFamily="KaTeX_Main" fontWeight={700} fontSize={13} fill="#fff">
        −
      </text>
    </g>
  );
}

/* ---------------------------------------------------------------------------
   مختبر نقل الإلكترونات
   ------------------------------------------------------------------------ */
function ElectronLab() {
  const [idx, setIdx] = useState(0);
  const [done, setDone] = useState<number[]>([]);
  const a = ION_ATOMS[idx];

  useEffect(() => setDone([]), [idx]);

  const outer = a.shells.length - 1;
  const outerCount = a.shells[outer];
  const movers = a.metal ? outerCount : 8 - outerCount;
  const m = done.length;
  const complete = m === a.n;
  const electrons = a.metal ? a.Z - m : a.Z + m;
  const q = a.metal ? m : -m;

  const toggle = (k: number) =>
    setDone((d) => (d.includes(k) ? d.filter((x) => x !== k) : [...d, k]));
  const all = () => setDone(Array.from({ length: movers }, (_, k) => k));
  const reset = () => setDone([]);

  const slotAngle = (k: number) => (a.metal ? angleOf(k, outerCount) : angleOf(outerCount + k, 8));
  const outerR = radius(outer);

  const newShells = useMemo(() => {
    const s = [...a.shells];
    if (a.metal) {
      s.pop();
      return s;
    }
    s[outer] = 8;
    return s;
  }, [a, outer]);

  const eq = a.metal
    ? m === 0
      ? `\\ce{${a.el}}`
      : `\\ce{${a.el} -> ${ionCe(a.el, m)} + ${m === 1 ? "" : m}e-}`
    : m === 0
    ? `\\ce{${a.el}}`
    : `\\ce{${a.el} + ${m === 1 ? "" : m}e- -> ${ionCe(a.el, -m)}}`;

  const qTex = `(+${a.Z}) + (-${electrons}) = ${q > 0 ? "+" : ""}${q}`;
  const qTone = q > 0 ? "pos" : q < 0 ? "neg" : "leaf";

  return (
    <Lab title="مختبر الأيونات: انقل الإلكترونات بيدك" hint="اضغط الإلكترونات (أو الفتحات الفارغة) لتنفّذ المعادلة">
      <div className="mb-4 flex flex-wrap items-center gap-2" role="group" aria-label="اختر الذرّة">
        <span className="text-[0.95rem] font-semibold text-leaf-800">اختر الذرّة:</span>
        {ION_ATOMS.map((x, i) => (
          <button key={x.el} type="button" aria-pressed={idx === i} onClick={() => setIdx(i)} className={cn("chip", x.metal ? "is-pos" : "is-neg")}>
            <C f={x.el} /> {x.ar}
            {x.extra && <span className="rounded-full bg-pos-100 px-1.5 text-[0.7rem] text-pos-700">إثراء</span>}
          </button>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.45fr_1fr]">
        <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-white via-leaf-50 to-pos-50/50 ring-1 ring-leaf-100">
          <svg viewBox="0 0 520 344" className="diagram w-full" role="img" aria-label={`نموذج بوهر لذرّة ${a.ar}`}>
            <BallDefs />
            {/* المستودع */}
            <rect x="412" y="60" width="96" height="236" rx="22" fill="rgba(255,255,255,.7)" stroke={a.metal ? "#4fa3be" : "#e0836f"} strokeWidth="2" strokeDasharray="6 6" className="dash-flow" />
            <text x="460" y="84" textAnchor="middle" className="ar" fontSize="12.5" fontWeight="600" fill="#5c7164">
              <tspan x="460" dy="0">{a.metal ? "الإلكترونات" : "إلكترونات"}</tspan>
              <tspan x="460" dy="16">{a.metal ? "المفقودة" : "قادمة"}</tspan>
            </text>

            {/* السويّات */}
            {a.shells.map((_, s) => {
              const emptied = a.metal && s === outer && m === outerCount;
              return (
                <circle
                  key={s}
                  cx={CX}
                  cy={CY}
                  r={radius(s)}
                  fill="none"
                  stroke={emptied ? "#d6e6da" : s === outer ? "#6db07f" : "#c6e3cd"}
                  strokeWidth={s === outer ? 2.6 : 1.8}
                  strokeDasharray={emptied ? "3 7" : undefined}
                  style={{ transition: "all .6s" }}
                />
              );
            })}
            {complete && (
              <circle
                cx={CX}
                cy={CY}
                r={radius(a.metal ? outer - 1 : outer)}
                fill="none"
                stroke={a.metal ? "#4fa3be" : "#e0836f"}
                strokeWidth={5}
                strokeOpacity={0.35}
                className="pop-in"
                style={{ transformOrigin: `${CX}px ${CY}px` }}
              />
            )}

            {/* إلكترونات السويّات الداخلية */}
            {a.shells.slice(0, outer).map((cnt, s) =>
              Array.from({ length: cnt }).map((_, i) => {
                const p = ptOn(radius(s), angleOf(i, cnt, -90 + s * 17));
                return <Elec key={`in${s}-${i}`} x={p.x} y={p.y} />;
              })
            )}

            {/* إلكترونات السطح الأصلية في اللافلزّ */}
            {!a.metal &&
              Array.from({ length: outerCount }).map((_, i) => {
                const p = ptOn(outerR, angleOf(i, 8));
                return <Elec key={`own${i}`} x={p.x} y={p.y} />;
              })}

            {/* الفتحات الفارغة (اللافلزّ) */}
            {!a.metal &&
              Array.from({ length: movers }).map((_, k) => {
                const p = ptOn(outerR, slotAngle(k));
                const filled = done.includes(k);
                return (
                  <g key={`slot${k}`} role="button" tabIndex={0} aria-label="املأ الفتحة بإلكترون" onClick={() => toggle(k)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), toggle(k))} style={{ cursor: "pointer", outline: "none" }}>
                    <circle cx={p.x} cy={p.y} r={17} fill={filled ? "transparent" : "#fdf1ee"} stroke="#e0836f" strokeWidth={2.2} strokeDasharray={filled ? undefined : "4 4"} style={{ transition: "all .4s" }} />
                  </g>
                );
              })}

            {/* النواة */}
            <g>
              <circle cx={CX} cy={CY} r={33} fill="url(#ball-pos)" stroke="#256c85" strokeWidth={1.6} filter="url(#soft-shadow)" />
              <text x={CX} y={CY - 7} textAnchor="middle" dominantBaseline="central" fontFamily="KaTeX_Main" fontWeight={700} fontSize={17} fill="#fff">{a.el}</text>
              <text x={CX} y={CY + 12} textAnchor="middle" dominantBaseline="central" fontFamily="KaTeX_Main" fontWeight={600} fontSize={13} fill="#d5ebf2">+{a.Z}</text>
            </g>

            {/* الإلكترونات المتحرّكة */}
            {Array.from({ length: movers }).map((_, k) => {
              const isDone = done.includes(k);
              const atomP = ptOn(outerR, slotAngle(k));
              const tray = trayPos(k);
              const inAtom = a.metal ? !isDone : isDone;
              const p = inAtom ? atomP : tray;
              return <Elec key={`mv${k}`} x={p.x} y={p.y} onClick={() => toggle(k)} invite={!isDone} label={a.metal ? "انقل الإلكترون إلى المستودع" : "ضع الإلكترون في الفتحة"} />;
            })}

            {/* شارة الشحنة */}
            {q !== 0 && (
              <g className="pop-in" key={q} style={{ transformOrigin: `${CX + outerR * 0.78}px ${CY - outerR * 0.78}px` }}>
                <circle cx={CX + outerR * 0.78} cy={CY - outerR * 0.78} r={19} fill={q > 0 ? "#2f86a3" : "#cf6450"} stroke="#fff" strokeWidth={2.5} />
                <text x={CX + outerR * 0.78} y={CY - outerR * 0.78} textAnchor="middle" dominantBaseline="central" fontFamily="KaTeX_Main" fontWeight={700} fontSize={15} fill="#fff">
                  {Math.abs(q) === 1 ? "" : Math.abs(q)}
                  {q > 0 ? "+" : "−"}
                </text>
              </g>
            )}
          </svg>
        </div>

        <div className="flex flex-col gap-3.5">
          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="rounded-2xl bg-pos-50 p-3 ring-1 ring-pos-100">
              <div className="text-[0.78rem] font-semibold text-pos-600">بروتونات <M t="p^+" /></div>
              <div className="num text-[1.7rem] font-bold text-pos-700">{a.Z}</div>
            </div>
            <div className="rounded-2xl bg-neg-50 p-3 ring-1 ring-neg-100">
              <div className="text-[0.78rem] font-semibold text-neg-600">إلكترونات <M t="e^-" /></div>
              <div key={electrons} className="num pop-in text-[1.7rem] font-bold text-neg-700">{electrons}</div>
            </div>
            <div className={cn("rounded-2xl p-3 ring-1", qTone === "pos" ? "bg-pos-100 ring-pos-200" : qTone === "neg" ? "bg-neg-100 ring-neg-200" : "bg-leaf-50 ring-leaf-100")}>
              <div className="text-[0.78rem] font-semibold text-leaf-800">الشحنة الصافية</div>
              <div key={q} className="pop-in text-[1.55rem] font-bold text-leaf-950"><M t={q === 0 ? "0" : `${Math.abs(q) === 1 ? "" : Math.abs(q)}${q > 0 ? "+" : "-"}`} /></div>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-3 ring-1 ring-leaf-100">
            <div className="mb-1 text-center text-[0.82rem] font-semibold text-muted">حساب الشحنة (من اليسار إلى اليمين)</div>
            <MB t={qTex} />
          </div>

          <div className="rounded-2xl bg-white p-3 ring-1 ring-leaf-100">
            <div className="mb-1 text-center text-[0.82rem] font-semibold text-muted">المعادلة الأيونية الحيّة</div>
            <div key={eq} className="fade-up"><MB t={eq} /></div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={all} disabled={complete} className="btn btn-primary"><Wand2 size={16} /> نفّذ المعادلة</button>
            <button type="button" onClick={reset} disabled={m === 0} className="btn btn-ghost"><RotateCcw size={16} /> إعادة</button>
          </div>
        </div>
      </div>

      <div className={cn("mt-4 rounded-2xl p-4 text-[1rem] leading-[1.95] ring-1 transition", complete ? "bg-leaf-50 text-leaf-900 ring-leaf-300" : "bg-sand-50 ring-sand-200")} aria-live="polite">
        {complete ? (
          <>
            <Rich>{`**تكوّن الأيون** ${a.metal ? "الموجب" : "السالب"}. ${a.ar} ${a.metal ? "فقد" : "اكتسب"} **${a.n}** ${a.n === 1 ? "إلكترونًا واحدًا" : a.n === 2 ? "إلكترونين" : "إلكترونات"}، إذن **تكافؤه الأيوني ${a.n}**. توزيعه الجديد: $${newShells.join(",")}$ — سويّته الأخيرة مكتملة.`}</Rich>
            <div className="mt-2 text-[0.92rem] text-leaf-800">
              <Rich>{`لاحظ أن عدد البروتونات بقي $${a.Z}$ ولم تتغيّر هوية العنصر؛ تغيّرت الإلكترونات فقط.`}</Rich>
            </div>
          </>
        ) : m === 0 ? (
          <Rich>{a.metal ? `${a.ar} يملك **${outerCount}** ${outerCount === 1 ? "إلكترونًا" : "إلكترونات"} في سطحه. اضغط على ${outerCount === 1 ? "الإلكترون الوامض" : "الإلكترونات الوامضة"} ${outerCount === 1 ? "لتنقله" : "لتنقلها"} إلى المستودع.` : `${a.ar} ينقصه **${movers}** ${movers === 1 ? "إلكترون" : "إلكترونان"} ليكمل سويّته الأخيرة. اضغط الفتحات المنقّطة (أو الإلكترونات في المستودع).`}</Rich>
        ) : (
          <Rich>{a.metal ? `فقدت الذرّة حتى الآن ${m} من أصل ${a.n} — الأيون الجزئي $${m}+$ غير مستقر ما دام سطحها غير مكتمل. تابع.` : `اكتسبت الذرّة ${m} من أصل ${a.n}، وما زال السطح ناقصًا. تابع.`}</Rich>
        )}
      </div>
    </Lab>
  );
}

/* ---------------------------------------------------------------------------
   جدول نشاط الأيونات (ص19)
   ------------------------------------------------------------------------ */
const TABLE_COLS = [
  { el: "Na", ion: 1, cnt: 1, eq: "Na -> Na+ + e-" },
  { el: "Ca", ion: 2, cnt: 2, eq: "Ca -> Ca^2+ + 2e-" },
  { el: "Mg", ion: 2, cnt: 2, eq: "Mg -> Mg^2+ + 2e-" },
  { el: "Cl", ion: -1, cnt: 1, eq: "Cl + e- -> Cl-" },
  { el: "O", ion: -2, cnt: 2, eq: "O + 2e- -> O^2-" },
];

function IonTable() {
  const [charge, setCharge] = useState<Record<string, number>>({});
  const [count, setCount] = useState<Record<string, number>>({});
  const [checked, setChecked] = useState(false);

  const reveal = () => {
    setCharge(Object.fromEntries(TABLE_COLS.map((c) => [c.el, c.ion])));
    setCount(Object.fromEntries(TABLE_COLS.map((c) => [c.el, c.cnt])));
    setChecked(true);
  };
  const clear = () => {
    setCharge({});
    setCount({});
    setChecked(false);
  };
  const okAll = TABLE_COLS.every((c) => (charge[c.el] ?? 0) === c.ion && (count[c.el] ?? 0) === c.cnt);

  return (
    <Lab title="أملأ جدول نشاط الأيونات (ص19)" hint="حدّد الشحنة وعدد الإلكترونات لكل عمود ثم اضغط «تحقّق»">
      <div className="mb-3 flex flex-wrap items-center gap-2"><Tag kind="book">ألاحظ المعادلات الأيونية الآتية، وأملأ الجدول الآتي</Tag></div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {TABLE_COLS.map((c) => {
          const q = charge[c.el] ?? 0;
          const n = count[c.el] ?? 0;
          const okIon = q === c.ion;
          const okCnt = n === c.cnt;
          return (
            <div
              key={c.el}
              className={cn(
                "rounded-2xl border-2 bg-white p-3 transition",
                !checked ? "border-leaf-100" : okIon && okCnt ? "border-leaf-500 bg-leaf-50" : "border-neg-300 bg-neg-50/50"
              )}
            >
              <div className="mb-2 rounded-xl bg-leaf-50 p-1.5 text-center text-[0.85rem]"><M t={`\\ce{${c.eq}}`} /></div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[0.82rem] font-semibold text-muted">الذرّة</span>
                <span className="text-[1.15rem] font-bold"><C f={c.el} /></span>
              </div>
              <div className="mb-1 text-[0.82rem] font-semibold text-muted">الأيون</div>
              <div className="mb-2.5 flex justify-center">
                <Counter value={q} min={-3} max={3} onChange={(v) => { setCharge((s) => ({ ...s, [c.el]: v })); setChecked(false); }} tone={q > 0 ? "pos" : q < 0 ? "neg" : "leaf"} render={(v) => <M t={`\\ce{${ionCe(c.el, v)}}`} />} />
              </div>
              <div className="mb-1 text-[0.82rem] font-semibold text-muted">عدد الإلكترونات {q < 0 ? "المكتسبة" : q > 0 ? "المفقودة" : "المفقودة/المكتسبة"}</div>
              <div className="flex justify-center">
                <Counter value={n} min={0} max={4} onChange={(v) => { setCount((s) => ({ ...s, [c.el]: v })); setChecked(false); }} />
              </div>
              {checked && (
                <div className={cn("fade-up mt-2.5 flex items-center justify-center gap-1.5 text-[0.88rem] font-semibold", okIon && okCnt ? "text-leaf-700" : "text-neg-600")}>
                  {okIon && okCnt ? <><Check size={16} /> صحيح</> : <><X size={16} /> {okIon ? "راجع عدد الإلكترونات" : okCnt ? "راجع إشارة الشحنة ومقدارها" : "راجع الشحنة والعدد"}</>}
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button type="button" className="btn btn-primary" onClick={() => setChecked(true)}><Check size={16} /> تحقّق</button>
        <button type="button" className="btn btn-soft" onClick={reveal}><Eye size={16} /> اكشف الحل</button>
        <button type="button" className="btn btn-ghost" onClick={clear}><RotateCcw size={16} /> مسح</button>
        {checked && okAll && <span className="pop-in rounded-full bg-leaf-600 px-4 py-1.5 text-[0.95rem] font-bold text-white">أحسنت! أكملت الجدول بصورة صحيحة</span>}
      </div>
      <Callout tone="book" title="أستنتج (نصّ الكتاب)" className="mt-4">
        <p><Rich>**التكافؤ الكيميائي في المركّبات ذات الروابط الأيونية** هو: عدد الإلكترونات التي تفقدها أو تكتسبها ذرّة عنصر ما عند ارتباطها بذرّة عنصر آخر.</Rich></p>
      </Callout>
    </Lab>
  );
}

/* ---------------------------------------------------------------------------
   قصة التحوّل: Na + Cl ← Na⁺ + Cl⁻ ← NaCl
   ------------------------------------------------------------------------ */
function PairStory() {
  const [step, setStep] = useState(0);
  const naX = step === 2 ? 178 : 110;
  const clX = step === 2 ? 292 : 350;
  const Y = 130;
  const slot = (cx: number, deg: number, r: number) => ({ x: cx + r * Math.cos((deg * Math.PI) / 180), y: Y + r * Math.sin((deg * Math.PI) / 180) });
  const R = 56;
  const clSlotDeg = 180 + 45 * 0; // الفتحة المواجهة لـ Na
  const elecPos = step === 0 ? slot(naX, 0, R) : slot(clX, clSlotDeg, R);

  const captions = [
    { t: "ذرّتان متعادلتان", d: "سطح الصوديوم فيه إلكترون واحد، وسطح الكلور فيه $7$ إلكترونات وتنقصه فتحة واحدة. الشحنة الصافية لكل منهما $0$.", eq: "\\ce{Na + Cl}" },
    { t: "انتقال إلكترون", d: "ينتقل إلكترون السطح من الصوديوم إلى الكلور. الصوديوم صار $11$ بروتونًا مقابل $10$ إلكترونات: **$+1$**. والكلور صار $17$ بروتونًا مقابل $18$ إلكترونًا: **$-1$**.", eq: "\\ce{Na + Cl -> Na+ + Cl-}" },
    { t: "تجاذب ورابطة أيونية", d: "الشحنتان المختلفتان تتجاذبان كهربائيًا فيقتربان ويتكوّن المركّب **كلوريد الصوديوم**. بقي التعادل: $(+1)+(-1)=0$.", eq: "\\ce{Na+ + Cl- -> NaCl}" },
  ];
  const cap = captions[step];

  return (
    <Lab title="قصة تكوّن مركّب أيوني: الصوديوم والكلور" hint="تنقّل بين المراحل الثلاث">
      <div className="overflow-hidden rounded-2xl bg-gradient-to-b from-white to-leaf-50 ring-1 ring-leaf-100">
        <svg viewBox="0 0 460 260" className="diagram w-full" role="img" aria-label="انتقال إلكترون من الصوديوم إلى الكلور">
          <BallDefs />
          {/* الصوديوم */}
          <g style={{ transform: `translate(${naX}px, ${Y}px)`, transition: "transform 1s cubic-bezier(.25,.8,.25,1)" }}>
            <circle r={R} fill="none" stroke={step === 0 ? "#6db07f" : "#d6e6da"} strokeWidth={2.4} strokeDasharray={step === 0 ? undefined : "3 7"} style={{ transition: "all .6s" }} />
            <circle r={31} fill="url(#ball-Na)" stroke="#7658ad" strokeWidth={1.5} filter="url(#soft-shadow)" />
            <text textAnchor="middle" dominantBaseline="central" fontFamily="KaTeX_Main" fontWeight={700} fontSize={22} fill="#fff">Na</text>
            {step > 0 && (
              <g className="pop-in">
                <circle cx={36} cy={-40} r={15} fill="#2f86a3" stroke="#fff" strokeWidth={2.2} />
                <text x={36} y={-40} textAnchor="middle" dominantBaseline="central" fontFamily="KaTeX_Main" fontWeight={700} fontSize={14} fill="#fff">+</text>
              </g>
            )}
          </g>
          {/* الكلور */}
          <g style={{ transform: `translate(${clX}px, ${Y}px)`, transition: "transform 1s cubic-bezier(.25,.8,.25,1)" }}>
            <circle r={R} fill="none" stroke="#6db07f" strokeWidth={2.4} />
            <circle r={31} fill="url(#ball-Cl)" stroke="#3f9455" strokeWidth={1.5} filter="url(#soft-shadow)" />
            <text textAnchor="middle" dominantBaseline="central" fontFamily="KaTeX_Main" fontWeight={700} fontSize={22} fill="#fff">Cl</text>
            {Array.from({ length: 7 }).map((_, i) => {
              const d = 180 + 45 * (i + 1);
              const p = { x: R * Math.cos((d * Math.PI) / 180), y: R * Math.sin((d * Math.PI) / 180) };
              return (
                <g key={i}>
                  <circle cx={p.x} cy={p.y} r={9.5} fill="#e0836f" stroke="#fff" strokeWidth={1.8} />
                  <text x={p.x} y={p.y} textAnchor="middle" dominantBaseline="central" fontFamily="KaTeX_Main" fontWeight={700} fontSize={13} fill="#fff">−</text>
                </g>
              );
            })}
            {step === 0 && (
              <circle cx={R * Math.cos((clSlotDeg * Math.PI) / 180)} cy={R * Math.sin((clSlotDeg * Math.PI) / 180)} r={15} fill="#fdf1ee" stroke="#e0836f" strokeWidth={2.2} strokeDasharray="4 4" className="dash-flow" />
            )}
            {step > 0 && (
              <g className="pop-in">
                <circle cx={38} cy={-42} r={15} fill="#cf6450" stroke="#fff" strokeWidth={2.2} />
                <text x={38} y={-42} textAnchor="middle" dominantBaseline="central" fontFamily="KaTeX_Main" fontWeight={700} fontSize={16} fill="#fff">−</text>
              </g>
            )}
          </g>

          {/* الإلكترون المنتقل */}
          <Elec x={elecPos.x} y={elecPos.y} />

          {/* سهم التجاذب */}
          {step === 2 && (
            <g className="pop-in" style={{ transformOrigin: "235px 130px" }}>
              <line x1="214" y1="130" x2="256" y2="130" stroke="#8f3f31" strokeWidth="3" strokeDasharray="5 5" className="dash-flow" />
              <path d="M214 130l9-6v12zM256 130l-9-6v12z" fill="#8f3f31" />
            </g>
          )}
          {step === 1 && (
            <path d="M166 92Q230 40 294 92" fill="none" stroke="#cf6450" strokeWidth="2.5" strokeDasharray="5 5" className="dash-flow" markerEnd="url(#arr)" />
          )}
          <defs>
            <marker id="arr" markerWidth="8" markerHeight="8" refX="5" refY="4" orient="auto">
              <path d="M0 0L8 4L0 8z" fill="#cf6450" />
            </marker>
          </defs>
          <text x="230" y="248" textAnchor="middle" className="ar" fontSize="11.5" fill="#5c7164">
            (المبيَّن: إلكترونات سطح الذرّتين فقط)
          </text>
        </svg>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-[1fr_auto]">
        <div className="rounded-2xl bg-white p-4 ring-1 ring-leaf-100" aria-live="polite">
          <div className="mb-1 flex items-center gap-2">
            <span className="num grid h-7 w-7 place-items-center rounded-full bg-leaf-600 text-[0.9rem] font-bold text-white">{step + 1}</span>
            <strong className="text-[1.05rem] text-leaf-900">{cap.t}</strong>
          </div>
          <p key={step} className="fade-up text-[1rem] leading-[1.95]"><Rich>{cap.d}</Rich></p>
        </div>
        <div className="grid place-items-center rounded-2xl bg-leaf-100 px-6 py-3 ring-1 ring-leaf-200">
          <div key={step} className="fade-up"><MB t={cap.eq} /></div>
        </div>
      </div>
      <div className="mt-4 flex gap-2">
        <button type="button" className="btn btn-ghost" disabled={step === 0} onClick={() => setStep((s) => s - 1)}><ChevronRight size={18} /> السابق</button>
        <button type="button" className="btn btn-primary" disabled={step === 2} onClick={() => setStep((s) => s + 1)}>التالي <ChevronLeft size={18} /></button>
      </div>
    </Lab>
  );
}

/* ---------------------------------------------------------------------------
   الصفحة
   ------------------------------------------------------------------------ */
export default function Ionic() {
  return (
    <div className="space-y-9">
      <SectionTitle
        kicker="ص19 · المعادلات الأيونية وجدول نشاط الأيونات"
        title="التكافؤ في المركّبات الأيونية"
        sub="هنا لا تتشارك الذرّات الإلكترونات بل تنقلها: ذرّة تفقد وأخرى تكسب، فيتكوّن أيونان متعاكسان في الشحنة."
        icon={<Zap size={22} />}
      />

      <div className="grid gap-5 md:grid-cols-3">
        {[
          { t: "فقد إلكترونات", d: "الفلزّات تفقد إلكترونات سطحها فتصير أيونات **موجبة**.", e: "\\ce{Na -> Na+ + e-}", c: "border-pos-200 bg-pos-50" },
          { t: "اكتساب إلكترونات", d: "اللافلزّات تكتسب إلكترونات فتصير أيونات **سالبة**.", e: "\\ce{Cl + e- -> Cl-}", c: "border-neg-200 bg-neg-50" },
          { t: "التكافؤ", d: "هو **عدد** الإلكترونات المفقودة أو المكتسبة، وإشارة الأيون تخبرنا بالنوع.", e: "V=|q|", c: "border-leaf-200 bg-leaf-50" },
        ].map((x, i) => (
          <div key={x.t} className={cn("fade-up rounded-2xl border p-4", x.c)} style={{ animationDelay: `${i * 90}ms` }}>
            <div className="mb-2 text-[1.1rem] font-bold text-leaf-900">{x.t}</div>
            <div className="mb-2 grid place-items-center rounded-xl bg-white py-2"><MB t={x.e} /></div>
            <p className="text-[0.97rem] leading-[1.9]"><Rich>{x.d}</Rich></p>
          </div>
        ))}
      </div>

      <ElectronLab />

      <div>
        <SubTitle>لماذا تظهر الشحنة؟</SubTitle>
        <P>الذرّة المتعادلة فيها بروتونات موجبة بعدد إلكتروناتها السالبة، فمجموع الشحنات $0$. البروتونات في النواة **لا تتحرك** في التفاعلات الكيميائية، فإذا فقدت الذرّة إلكترونًا زاد البروتونات على الإلكترونات فتظهر شحنة موجبة؛ وإذا اكتسبت إلكترونًا زاد الإلكترونات فتظهر شحنة سالبة.</P>
      </div>

      <IonTable />
      <PairStory />

      <div className="grid gap-5 lg:grid-cols-2">
        <Callout tone="enrich" title="إثراء: الأيون يشبه الغاز النبيل">
          <p><Rich>بعد الانتقال، يصبح لكل أيون في هذه الأمثلة **سويّة أخيرة مكتملة** مثل أقرب غاز نبيل: $ce:Na^+$ و$ce:O^2-$ يشبهان النيون ($2,8$)، و$ce:Ca^2+$ و$ce:Cl^-$ يشبهان الأرغون ($2,8,8$). هذا هو سبب «رغبة» الذرّات في الفقد أو الاكتساب.</Rich></p>
        </Callout>
        <Callout tone="warn" title="انتبه">
          <p><Rich>الإلكترونات هي التي تنتقل لا البروتونات. ولا تُكتب الشحنة على الذرّة المتعادلة: رمز الصوديوم $ce:Na$، وأيونه $ce:Na^+$. والشحنة تُكتب **أعلى يمين** الرمز: $ce:Ca^2+$ لا $ce:Ca2+$.</Rich></p>
        </Callout>
      </div>

      <div>
        <SubTitle>تحقّق من فهمك</SubTitle>
        <div className="grid gap-4 lg:grid-cols-2">
          <MiniQuiz
            id="ion-q1"
            q="ذرّة المغنزيوم $ce:Mg$ فقدت إلكترونين. ما الأيون الناتج وما تكافؤه؟"
            options={["$ce:Mg^+$ وتكافؤه $1$", "$ce:Mg^2+$ وتكافؤه $2$", "$ce:Mg^2-$ وتكافؤه $2$", "$ce:Mg^2+$ وتكافؤه $12$"]}
            answer={1}
            explain="فقدان إلكترونين يترك شحنة $2+$، والتكافؤ يساوي عدد الإلكترونات المفقودة: $2$."
            hint="الفقد يعني شحنة موجبة، والتكافؤ هو عدد الإلكترونات التي انتقلت."
          />
          <MiniQuiz
            id="ion-q2"
            q="لماذا يصبح أيون الصوديوم موجبًا مع أن عدد بروتوناته لم يتغيّر؟"
            options={["لأن بروتوناته زادت", "لأن عدد إلكتروناته صار أقلّ من عدد بروتوناته", "لأن نيوتروناته غادرت", "لأنه اكتسب إلكترونًا"]}
            answer={1}
            explain="الصوديوم $11$ بروتونًا و$10$ إلكترونات بعد الفقد: $(+11)+(-10)=+1$."
            hint="قارن عدد البروتونات بعدد الإلكترونات بعد الفقد."
          />
          <MiniQuiz
            id="ion-q3"
            q="ذرّة الأكسجين اكتسبت إلكترونين. ما رمز الأيون الناتج؟"
            options={["$ce:O^2+$", "$ce:O^-$", "$ce:O^2-$", "$ce:O2$"]}
            answer={2}
            explain="اكتساب إلكترونين يعطي شحنة سالبة مقدارها $2$: $ce:O^2-$، وتكافؤ الأكسجين الأيوني $2$."
            hint="الاكتساب شحنة سالبة، والعدد يُكتب قبل الإشارة."
          />
          <MiniQuiz
            id="ion-q4"
            q="ذرّة ألمنيوم $ce:Al$ فقدت $3$ إلكترونات. ما شحنة الأيون الناتج؟"
            options={["$3-$", "$3+$", "$13+$", "$+$"]}
            answer={1}
            explain="فقد $3$ إلكترونات يعني زيادة $3$ بروتونات على الإلكترونات: $ce:Al^3+$، وتكافؤه $3$ كما في جدول ص20."
            hint="عدد الإلكترونات المفقودة هو مقدار الشحنة الموجبة."
          />
        </div>
      </div>
    </div>
  );
}
