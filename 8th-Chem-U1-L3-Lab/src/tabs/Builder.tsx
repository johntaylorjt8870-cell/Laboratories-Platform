import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Wrench, ChevronLeft, ChevronRight, Shuffle, Scale, CheckCircle2, AlertTriangle, Info } from "lucide-react";
import { Callout, Counter, Lab, MiniQuiz, SectionTitle, SubTitle } from "@/components/ui";
import { C, M, MB, Rich } from "@/lib/tex";
import {
  ANIONS,
  CATIONS,
  buildCompound,
  gcd,
  netCharge,
  orderedAtoms,
  speciesCe,
  sp,
  type Built,
  type Species,
} from "@/data/chem";
import { cn } from "@/utils/cn";

/* ---------------------------------------------------------------------------
   المراحل الأربع (نصّ الكتاب ص21)
   ------------------------------------------------------------------------ */
const STAGES = [
  { n: 1, t: "أكتبُ رموز (صيغ أو جذور) مكوّنات الصيغة" },
  { n: 2, t: "أكتبُ التكافؤات" },
  { n: 3, t: "أبادلُ بين تكافؤات مكوّنات الصيغة بحيث يتحقق التعادل الكهربائي" },
  { n: 4, t: "أحصلُ على الصيغة المطلوبة" },
];

const PRESETS = [
  { cat: "Zn", an: "Cl", label: "كلوريد الزنك", page: "ص21" },
  { cat: "Al", an: "O", label: "أكسيد الألمنيوم", page: "ص21" },
  { cat: "Al", an: "SO4", label: "كبريتات الألمنيوم", page: "ص22" },
  { cat: "Ca", an: "O", label: "أكسيد الكالسيوم", page: "ص22" },
];

/* ---------------------------------------------------------------------------
   مخطط التبادل بالأسهم المتقاطعة
   ------------------------------------------------------------------------ */
type Seg = { d: string };

function CrossDiagram({ b, stage }: { b: Built; stage: number }) {
  const wrap = useRef<HTMLDivElement>(null);
  const badgeA = useRef<HTMLSpanElement>(null);
  const badgeB = useRef<HTMLSpanElement>(null);
  const slotA = useRef<HTMLSpanElement>(null);
  const slotB = useRef<HTMLSpanElement>(null);
  const [geo, setGeo] = useState<{ w: number; h: number; p1: Seg; p2: Seg } | null>(null);

  const measure = useCallback(() => {
    const w = wrap.current;
    if (!w || !badgeA.current || !badgeB.current || !slotA.current || !slotB.current) return;
    const wr = w.getBoundingClientRect();
    const pt = (el: HTMLElement, side: "top" | "bottom") => {
      const r = el.getBoundingClientRect();
      return { x: r.left + r.width / 2 - wr.left, y: (side === "top" ? r.top : r.bottom) - wr.top };
    };
    const a = pt(badgeA.current, "bottom");
    const bb = pt(badgeB.current, "bottom");
    const sa = pt(slotA.current, "top");
    const sb = pt(slotB.current, "top");
    const curve = (from: { x: number; y: number }, to: { x: number; y: number }) => {
      const my = Math.min(from.y, to.y) + (Math.abs(to.y - from.y) * 0.6 + 14);
      return { d: `M ${from.x} ${from.y + 4} C ${from.x} ${my}, ${to.x} ${my - 8}, ${to.x} ${to.y - 6}` };
    };
    setGeo({ w: wr.width, h: wr.height, p1: curve(a, sb), p2: curve(bb, sa) });
  }, []);

  useLayoutEffect(() => {
    measure();
  }, [b.ce, b.cat.id, b.an.id, stage, measure]);

  useEffect(() => {
    const ro = new ResizeObserver(measure);
    if (wrap.current) ro.observe(wrap.current);
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure).catch(() => undefined);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  const catTex = `\\ce{${b.cat.base}}`;
  const anTex = b.an.kind === "radical" ? `\\ce{(${b.an.base})}` : `\\ce{${b.an.base}}`;
  const catTexR = b.cat.kind === "radical" ? `\\ce{(${b.cat.base})}` : catTex;

  return (
    <div ref={wrap} dir="ltr" className="relative mx-auto flex max-w-2xl items-end justify-center gap-10 px-2 pb-4 pt-16 sm:gap-20">
      {/* الأيون الموجب */}
      <div className="flex flex-col items-center">
        <span
          ref={badgeA}
          className={cn("num mb-3 grid h-11 w-11 place-items-center rounded-full bg-pos-600 text-[1.35rem] font-bold text-white shadow-md transition-all duration-500", stage < 2 && "scale-50 opacity-0")}
        >
          {b.a}
        </span>
        <div className="flex items-end">
          <div className="tex-xl text-pos-700">
            <M t={stage >= 3 ? catTexR : catTex} />
          </div>
          <span
            ref={slotA}
            className={cn(
              "num mb-1 ms-1 grid h-9 min-w-9 place-items-center rounded-lg border-2 border-dashed px-1 text-[1.25rem] font-bold transition-all duration-500",
              stage >= 3 ? "border-neg-400 bg-neg-50 text-neg-700" : "border-transparent opacity-0"
            )}
          >
            {b.crossCat}
          </span>
        </div>
        <div className={cn("mt-1 text-[0.82rem] font-semibold text-pos-700 transition-opacity", stage < 2 && "opacity-0")}>
          <C f={speciesCe(b.cat)} />
        </div>
      </div>

      {/* الأيون السالب */}
      <div className="flex flex-col items-center">
        <span
          ref={badgeB}
          className={cn("num mb-3 grid h-11 w-11 place-items-center rounded-full bg-neg-600 text-[1.35rem] font-bold text-white shadow-md transition-all duration-500", stage < 2 && "scale-50 opacity-0")}
        >
          {b.b}
        </span>
        <div className="flex items-end">
          <div className="tex-xl text-neg-700">
            <M t={anTex} />
          </div>
          <span
            ref={slotB}
            className={cn(
              "num mb-1 ms-1 grid h-9 min-w-9 place-items-center rounded-lg border-2 border-dashed px-1 text-[1.25rem] font-bold transition-all duration-500",
              stage >= 3 ? "border-pos-400 bg-pos-50 text-pos-700" : "border-transparent opacity-0"
            )}
          >
            {b.crossAn}
          </span>
        </div>
        <div className={cn("mt-1 text-[0.82rem] font-semibold text-neg-700 transition-opacity", stage < 2 && "opacity-0")}>
          <C f={speciesCe(b.an)} />
        </div>
      </div>

      {geo && (
        <svg className="pointer-events-none absolute inset-0" width={geo.w} height={geo.h} viewBox={`0 0 ${geo.w} ${geo.h}`} aria-hidden>
          <defs>
            <marker id="cross-arr-a" markerWidth="9" markerHeight="9" refX="6" refY="4.5" orient="auto">
              <path d="M0 0L9 4.5L0 9z" fill="#256c85" />
            </marker>
            <marker id="cross-arr-b" markerWidth="9" markerHeight="9" refX="6" refY="4.5" orient="auto">
              <path d="M0 0L9 4.5L0 9z" fill="#b24f3d" />
            </marker>
          </defs>
          <path d={geo.p1.d} fill="none" stroke="#256c85" strokeWidth={3} strokeLinecap="round" markerEnd="url(#cross-arr-a)" pathLength={1} strokeDasharray={1} strokeDashoffset={stage >= 3 ? 0 : 1} style={{ opacity: stage >= 3 ? 1 : 0, transition: "stroke-dashoffset 1s ease .1s, opacity .2s" }} />
          <path d={geo.p2.d} fill="none" stroke="#b24f3d" strokeWidth={3} strokeLinecap="round" markerEnd="url(#cross-arr-b)" pathLength={1} strokeDasharray={1} strokeDashoffset={stage >= 3 ? 0 : 1} style={{ opacity: stage >= 3 ? 1 : 0, transition: "stroke-dashoffset 1s ease .35s, opacity .2s" }} />
        </svg>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------------------
   المختار: الأيون الموجب والسالب
   ------------------------------------------------------------------------ */
function Picker({
  title,
  list,
  value,
  onPick,
  tone,
}: {
  title: string;
  list: Species[];
  value: string;
  onPick: (id: string) => void;
  tone: "pos" | "neg";
}) {
  return (
    <div>
      <div className={cn("mb-2 text-[0.95rem] font-bold", tone === "pos" ? "text-pos-700" : "text-neg-700")}>{title}</div>
      <div className="flex flex-wrap gap-2">
        {list.map((s) => (
          <button
            key={s.id}
            type="button"
            title={`${s.label}`}
            aria-pressed={value === s.id}
            onClick={() => onPick(s.id)}
            className={cn("chip", tone === "pos" ? "is-pos" : "is-neg")}
          >
            <C f={speciesCe(s)} />
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   ميزان التعادل الكهربائي
   ------------------------------------------------------------------------ */
function Tokens({ n, charge, tone }: { n: number; charge: number; tone: "pos" | "neg" }) {
  return (
    <>
      {Array.from({ length: n }).map((_, i) => {
        const row = Math.floor(i / 4);
        const col = i % 4;
        const inRow = Math.min(4, n - row * 4);
        const x = (col - (inRow - 1) / 2) * 34;
        const y = -18 - row * 34;
        return (
          <g key={i} className="pop-in" style={{ transformOrigin: `${x}px ${y}px` }}>
            <circle cx={x} cy={y} r={15} fill={tone === "pos" ? "url(#ball-pos)" : "url(#ball-neg)"} stroke={tone === "pos" ? "#1f566b" : "#8f3f31"} strokeWidth={1.4} />
            <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontFamily="KaTeX_Main" fontWeight={700} fontSize={13} fill="#fff">
              {charge > 0 ? "+" : "−"}
              {Math.abs(charge)}
            </text>
          </g>
        );
      })}
    </>
  );
}

function BalanceLab({ cat, an }: { cat: Species; an: Species }) {
  const best = useMemo(() => buildCompound(cat, an), [cat, an]);
  const [nc, setNc] = useState(1);
  const [na, setNa] = useState(1);
  useEffect(() => {
    setNc(1);
    setNa(1);
  }, [cat.id, an.id]);

  const a = Math.abs(cat.charge);
  const bch = Math.abs(an.charge);
  const left = nc * a;
  const right = na * bch;
  const net = netCharge(cat, nc, an, na);
  const angle = Math.max(-16, Math.min(16, (right - left) * 4.2));
  const built = buildCompound(cat, an, nc, na);
  const balanced = net === 0;
  const minimal = balanced && nc === best.nc && na === best.na;
  const g = balanced ? gcd(nc, na) : 1;

  const L = 205;
  const PX = 290;
  const PY = 116;
  const rad = (angle * Math.PI) / 180;
  const lx = PX - L * Math.cos(rad);
  const ly = PY - L * Math.sin(rad);
  const rx = PX + L * Math.cos(rad);
  const ry = PY + L * Math.sin(rad);
  const PAN_DROP = 78;

  const verdict = minimal
    ? { tone: "ok" as const, icon: <CheckCircle2 size={20} />, text: `**متعادل وبأبسط نسبة.** هذه هي الصيغة الصحيحة: $ce:${built.ce}$ — ${built.name}.` }
    : balanced
    ? { tone: "info" as const, icon: <Info size={20} />, text: `المجموع صفر لكن النسبة ليست الأبسط: الأعداد $${nc}$ و$${na}$ لهما قاسم مشترك $${g}$. اقسمها فتصبح $${nc / g}$ و$${na / g}$ وهي الصيغة المعتمدة $ce:${best.ce}$.` }
    : { tone: "bad" as const, icon: <AlertTriangle size={20} />, text: `**غير متعادل:** الشحنات الموجبة $${left}$ والسالبة $${right}$، والصافي $${net > 0 ? "+" : ""}${net}$. الصيغة $ce:${built.ce}$ ليست صحيحة. ${left > right ? "أضف أيونات سالبة أو أنقص الموجبة." : "أضف أيونات موجبة أو أنقص السالبة."}` };

  return (
    <Lab title="ميزان التعادل الكهربائي: جرّب الأعداد بنفسك" hint="غيّر عدد الأيونات حتى يتوازن الميزان">
      <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <div className="overflow-hidden rounded-2xl bg-gradient-to-b from-white to-leaf-50 ring-1 ring-leaf-100">
          <svg viewBox="0 0 580 330" className="diagram w-full" role="img" aria-label="ميزان يوازن بين الشحنات الموجبة والسالبة">
            <defs>
              <radialGradient id="ball-pos" cx="0.35" cy="0.3" r="0.8">
                <stop offset="0" stopColor="#bfe3ef" />
                <stop offset="0.6" stopColor="#4fa3be" />
                <stop offset="1" stopColor="#256c85" />
              </radialGradient>
              <radialGradient id="ball-neg" cx="0.35" cy="0.3" r="0.8">
                <stop offset="0" stopColor="#f8cfc4" />
                <stop offset="0.6" stopColor="#e0836f" />
                <stop offset="1" stopColor="#a8483a" />
              </radialGradient>
              <linearGradient id="beam-g" x1="0" x2="1">
                <stop offset="0" stopColor="#4fa3be" />
                <stop offset="0.5" stopColor="#3a784e" />
                <stop offset="1" stopColor="#e0836f" />
              </linearGradient>
            </defs>
            {/* الحامل */}
            <path d={`M${PX} ${PY} L${PX - 46} 300 L${PX + 46} 300 Z`} fill="#c6e3cd" stroke="#6db07f" strokeWidth={2} strokeLinejoin="round" />
            <rect x={PX - 80} y={298} width={160} height={14} rx={7} fill="#6db07f" />
            {/* الذراع */}
            <g style={{ transform: `rotate(${angle}deg)`, transformOrigin: `${PX}px ${PY}px`, transition: "transform 1s cubic-bezier(.3,1.5,.5,1)" }}>
              <rect x={PX - L - 8} y={PY - 6} width={2 * L + 16} height={12} rx={6} fill="url(#beam-g)" />
            </g>
            <circle cx={PX} cy={PY} r={11} fill="#fff" stroke="#2f6141" strokeWidth={3} />
            {/* الكفّتان */}
            {[
              { x: lx, y: ly, n: nc, ch: cat.charge, tone: "pos" as const },
              { x: rx, y: ry, n: na, ch: an.charge, tone: "neg" as const },
            ].map((p, k) => (
              <g key={k} style={{ transform: `translate(${p.x}px, ${p.y}px)`, transition: "transform 1s cubic-bezier(.3,1.5,.5,1)" }}>
                <line x1={0} y1={0} x2={-62} y2={PAN_DROP} stroke="#8ea096" strokeWidth={2} />
                <line x1={0} y1={0} x2={62} y2={PAN_DROP} stroke="#8ea096" strokeWidth={2} />
                <path d={`M-72 ${PAN_DROP} Q0 ${PAN_DROP + 34} 72 ${PAN_DROP} Z`} fill="#e2f1e5" stroke="#6db07f" strokeWidth={2} />
                <g transform={`translate(0 ${PAN_DROP - 2})`}>
                  <Tokens n={p.n} charge={p.ch} tone={p.tone} />
                </g>
              </g>
            ))}
            {balanced && (
              <g className="pop-in" style={{ transformOrigin: `${PX}px 60px` }}>
                <rect x={PX - 66} y={30} width={132} height={32} rx={16} fill="#3a784e" />
                <text x={PX} y={46} textAnchor="middle" dominantBaseline="central" className="ar" fontSize="15" fontWeight={700} fill="#fff">
                  متوازن ✓
                </text>
              </g>
            )}
          </svg>
        </div>

        <div className="flex flex-col gap-3.5">
          <div className="grid gap-3 rounded-2xl bg-white p-4 ring-1 ring-leaf-100">
            <Counter tone="pos" min={1} max={8} value={nc} onChange={setNc} label={<span className="inline-flex items-center gap-2">عدد <C f={speciesCe(cat)} /></span>} />
            <Counter tone="neg" min={1} max={8} value={na} onChange={setNa} label={<span className="inline-flex items-center gap-2">عدد <C f={speciesCe(an)} /></span>} />
            <div className="flex flex-wrap gap-2">
              <button type="button" className="btn btn-soft" onClick={() => { setNc(best.nc); setNa(best.na); }}>اعرض الحل</button>
              <button type="button" className="btn btn-ghost" onClick={() => { setNc(1); setNa(1); }}>إعادة</button>
            </div>
          </div>
          <div className="rounded-2xl bg-white p-3 ring-1 ring-leaf-100">
            <div className="text-center text-[0.82rem] font-semibold text-muted">مجموع الشحنات</div>
            <MB t={`(${a > 0 ? "+" : ""}${a})\\times ${nc} + (-${bch})\\times ${na} = ${net > 0 ? "+" : ""}${net}`} />
          </div>
          <div className={cn("grid place-items-center rounded-2xl p-3 ring-1 transition", minimal ? "bg-leaf-100 ring-leaf-300" : "bg-white ring-leaf-100")}>
            <div className="text-[0.82rem] font-semibold text-muted">الصيغة المقروءة من الأعداد</div>
            <div key={built.ce} className="tex-lg pop-in text-leaf-950"><C f={built.ce} /></div>
          </div>
        </div>
      </div>

      <div
        key={`${nc}-${na}`}
        className={cn(
          "fade-up mt-4 flex items-start gap-3 rounded-2xl p-4 text-[1rem] leading-[1.95] ring-1",
          verdict.tone === "ok" && "bg-leaf-50 text-leaf-900 ring-leaf-300",
          verdict.tone === "info" && "bg-pos-50 text-pos-700 ring-pos-200",
          verdict.tone === "bad" && "bg-neg-50 text-neg-700 ring-neg-200"
        )}
        aria-live="polite"
      >
        <span className="mt-1 shrink-0">{verdict.icon}</span>
        <Rich>{verdict.text}</Rich>
      </div>
    </Lab>
  );
}

/* ---------------------------------------------------------------------------
   الصفحة
   ------------------------------------------------------------------------ */
export default function Builder() {
  const [catId, setCatId] = useState("Al");
  const [anId, setAnId] = useState("SO4");
  const [stage, setStage] = useState(1);

  const cat = sp(catId);
  const an = sp(anId);
  const b = useMemo(() => buildCompound(cat, an), [cat, an]);

  const set = (c: string, a: string) => {
    setCatId(c);
    setAnId(a);
    setStage(1);
  };
  const random = () => {
    const c = CATIONS[Math.floor(Math.random() * CATIONS.length)];
    const a = ANIONS[Math.floor(Math.random() * ANIONS.length)];
    set(c.id, a.id);
  };

  const wrongBracket = b.bracket ? `${b.cat.base}${b.nc > 1 ? b.nc : ""}${b.an.base}${b.na > 1 ? b.na : ""}` : "";

  const explain3 =
    b.g > 1
      ? `التبادل يعطي العددين $${b.crossCat}$ و$${b.crossAn}$ (الأول للموجب والثاني للسالب)، ولهما قاسم مشترك أكبر $${b.g}$، فنقسمهما عليه ونكتب أصغر نسبة صحيحة: $${b.nc}$ و$${b.na}$.`
      : `يصير تكافؤ **الموجب** ($${b.a}$) عدد الأيون **السالب**، ويصير تكافؤ **السالب** ($${b.b}$) عدد الأيون **الموجب**. فنحصل على $${b.nc}$ من الموجب و$${b.na}$ من السالب.`;

  return (
    <div className="space-y-9">
      <SectionTitle
        kicker="ص21–22 · كتابة الصيغة الكيميائية لبعض المركّبات"
        title="مختبر كتابة الصيغة"
        sub="اختر أيونًا موجبًا وآخر سالبًا، ثم اتبع مراحل الكتاب الأربع بالتبادل المتقاطع، ثم جرّب الميزان بنفسك."
        icon={<Wrench size={22} />}
      />

      <Lab title="المراحل الأربع: خطوة خطوة" hint="اختر الأيونين ثم تقدّم بين المراحل">
        <div className="mb-4 grid gap-4 rounded-2xl bg-white p-4 ring-1 ring-leaf-100 lg:grid-cols-2">
          <Picker title="الأيون الموجب (أول الصيغة)" list={CATIONS} value={catId} onPick={(id) => set(id, anId)} tone="pos" />
          <Picker title="الأيون السالب (آخر الصيغة)" list={ANIONS} value={anId} onPick={(id) => set(catId, id)} tone="neg" />
        </div>
        <div className="mb-5 flex flex-wrap items-center gap-2">
          <span className="text-[0.92rem] font-semibold text-leaf-800">أمثلة الكتاب:</span>
          {PRESETS.map((p) => {
            const on = catId === p.cat && anId === p.an;
            return (
              <button key={p.label} type="button" aria-pressed={on} onClick={() => set(p.cat, p.an)} className="chip">
                {p.label} <span className="text-[0.72rem] opacity-70">({p.page})</span>
              </button>
            );
          })}
          <button type="button" onClick={random} className="btn btn-soft"><Shuffle size={16} /> مركّب عشوائي</button>
        </div>

        {/* شريط المراحل */}
        <ol className="mb-4 grid gap-2 sm:grid-cols-4">
          {STAGES.map((s) => (
            <li key={s.n}>
              <button
                type="button"
                onClick={() => setStage(s.n)}
                aria-current={stage === s.n ? "step" : undefined}
                className={cn(
                  "flex h-full w-full items-start gap-2.5 rounded-2xl border-2 p-3 text-start transition",
                  stage === s.n ? "border-leaf-500 bg-leaf-100 shadow-soft" : stage > s.n ? "border-leaf-200 bg-leaf-50" : "border-leaf-100 bg-white hover:border-leaf-300"
                )}
              >
                <span className={cn("num grid h-7 w-7 shrink-0 place-items-center rounded-full text-[0.9rem] font-bold", stage >= s.n ? "bg-leaf-600 text-white" : "bg-leaf-100 text-leaf-700")}>{s.n}</span>
                <span className="text-[0.88rem] font-semibold leading-snug text-leaf-900">{s.t}</span>
              </button>
            </li>
          ))}
        </ol>

        <div className="rounded-2xl bg-gradient-to-b from-white to-leaf-50 p-3 ring-1 ring-leaf-100 sm:p-5">
          <CrossDiagram b={b} stage={stage} />

          <div className="mx-auto mt-2 max-w-3xl" aria-live="polite">
            {stage === 1 && (
              <p className="fade-up text-center text-[1.02rem] leading-[1.95]">
                <Rich>{`نكتب رمز **الموجب** أولًا ثم **السالب** (من اليسار إلى اليمين): $ce:${b.cat.base}$ و$ce:${b.an.base}$. ${b.an.kind === "radical" ? "الجذر يُكتب بصيغته كاملة بترتيب ذرّاته." : ""}`}</Rich>
              </p>
            )}
            {stage === 2 && (
              <div className="fade-up space-y-2 text-center">
                <p className="text-[1.02rem] leading-[1.95]"><Rich>{`نكتب التكافؤ من الجدول (ص20 للعناصر وص21 للجذور): تكافؤ $ce:${b.cat.base}$ هو $${b.a}$، وتكافؤ $ce:${b.an.base}$ هو $${b.b}$.`}</Rich></p>
                <MB t={`\\ce{${speciesCe(b.cat)}} \\;\\;\\text{(+${b.a})}\\qquad \\ce{${speciesCe(b.an)}} \\;\\;\\text{(-${b.b})}`} />
              </div>
            )}
            {stage === 3 && (
              <div className="fade-up space-y-3 text-center">
                <p className="text-[1.02rem] leading-[1.95]"><Rich>{explain3}</Rich></p>
                <div className="rounded-xl bg-white p-2 ring-1 ring-leaf-100">
                  <MB t={b.checkTex} />
                </div>
                <p className="text-[0.88rem] text-muted"><Rich>الأعداد في الصناديق المنقّطة هي عدد كل أيون بعد التبادل؛ والعدد $1$ لا يُكتب في الصيغة.</Rich></p>
              </div>
            )}
            {stage === 4 && (
              <div className="fade-up space-y-3">
                <div className="grid items-center gap-3 sm:grid-cols-[1fr_auto_1fr]">
                  <div className="grid place-items-center rounded-2xl bg-leaf-100 p-4 ring-1 ring-leaf-300">
                    <div className="mb-1 text-[0.82rem] font-semibold text-leaf-700">الصيغة المطلوبة</div>
                    <div className="tex-xl pop-in text-leaf-950"><C f={b.ce} /></div>
                  </div>
                  <span className="hidden text-center text-leaf-400 sm:block">⟵</span>
                  <div className="grid place-items-center rounded-2xl bg-white p-4 text-center ring-1 ring-leaf-100">
                    <div className="mb-1 text-[0.82rem] font-semibold text-muted">الاسم</div>
                    <div className="text-[1.2rem] font-bold text-leaf-900">{b.name}</div>
                  </div>
                </div>
                <div className="rounded-xl bg-white p-3 ring-1 ring-leaf-100">
                  <div className="mb-1 text-center text-[0.82rem] font-semibold text-muted">التحقّق من التعادل</div>
                  <MB t={b.checkTex} />
                  <div className="mt-1 flex flex-wrap items-center justify-center gap-3 text-[0.95rem]">
                    <span className="font-semibold text-leaf-800">عدد الذرّات:</span>
                    {orderedAtoms(b.atoms).map(([el, n]) => (
                      <span key={el} className="inline-flex items-center gap-1 rounded-lg bg-leaf-50 px-2 py-0.5 ring-1 ring-leaf-100"><C f={el} /> <M t={`\\times ${n}`} /></span>
                    ))}
                    <span className="text-muted">= <span className="num">{b.total}</span> ذرّة</span>
                  </div>
                </div>
                {b.water && (
                  <Callout tone="enrich" title="حالة خاصة">
                    <p><Rich>اتحاد $ce:H+$ مع $ce:OH-$ يعطي $ce:HOH$ التي تُكتب مختصرة $ce:H2O$: الماء.</Rich></p>
                  </Callout>
                )}
              </div>
            )}
          </div>

          <div className="mt-4 flex justify-center gap-2">
            <button type="button" className="btn btn-ghost" disabled={stage === 1} onClick={() => setStage((s) => s - 1)}><ChevronRight size={18} /> المرحلة السابقة</button>
            <button type="button" className="btn btn-primary" disabled={stage === 4} onClick={() => setStage((s) => s + 1)}>المرحلة التالية <ChevronLeft size={18} /></button>
          </div>
        </div>
      </Lab>

      <BalanceLab cat={cat} an={an} />

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="card p-5">
          <div className="mb-2 flex items-center gap-2"><Scale size={20} className="text-leaf-500" /><SubTitle>القوس: متى؟ ولماذا؟</SubTitle></div>
          {b.bracket ? (
            <div className="space-y-3">
              <p className="text-[1rem] leading-[1.95]"><Rich>{`في $ce:${b.ce}$ تكرّر الجذر أكثر من مرة، فوُضع بين قوسين ليضرب العدد بعد القوس **كل** ما بداخله.`}</Rich></p>
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="rounded-2xl bg-leaf-50 p-3 ring-1 ring-leaf-200">
                  <div className="mb-1 text-[0.82rem] font-bold text-leaf-700">الصحيحة</div>
                  <div className="tex-lg text-leaf-950"><C f={b.ce} /></div>
                </div>
                <div className="rounded-2xl bg-neg-50 p-3 ring-1 ring-neg-200">
                  <div className="mb-1 text-[0.82rem] font-bold text-neg-700">بلا قوس (خطأ)</div>
                  <div className="tex-lg text-neg-700"><C f={wrongBracket} /></div>
                </div>
              </div>
              <p className="text-[0.93rem] text-muted"><Rich>بلا قوس يلتصق العدد بآخر ذرّة في الجذر فقط، فتتغيّر النسبة وتصير الصيغة لمادة أخرى.</Rich></p>
            </div>
          ) : (
            <p className="text-[1rem] leading-[1.95]">
              <Rich>
                {b.an.kind === "radical" || b.cat.kind === "radical"
                  ? `في $ce:${b.ce}$ لا قوس لأن الجذر يظهر **مرة واحدة** فقط. القوس لا يُكتب إلا حين يتكرّر الجذر أكثر من مرة.`
                  : `في $ce:${b.ce}$ لا قوس لأنه لا يوجد جذر؛ الأيونان ذرّيان بسيطان. اختر مثلًا $ce:Ca^2+$ مع $ce:OH-$ لترى القوس.`}
              </Rich>
            </p>
          )}
        </div>

        <div className="space-y-4">
          <Callout tone="book" title="أستنتج: مراحل كتابة صيغة كيميائية (ص21)">
            <ol className="list-decimal space-y-1 ps-5">
              {STAGES.map((s) => <li key={s.n}>{s.t}.</li>)}
            </ol>
          </Callout>
          <Callout tone="warn" title="أخطاء شائعة تكشفها بالتحقّق">
            <ul className="list-disc space-y-1 ps-5">
              <li><Rich>عدم التبادل: $ce:AlO$ بدل $ce:Al2O3$.</Rich></li>
              <li><Rich>إسقاط القوس: $ce:Al2SO43$ بدل $ce:Al2(SO4)3$.</Rich></li>
              <li><Rich>أرقام زائدة مع تكافؤين متساويين: $ce:Ca2O2$ بدل $ce:CaO$.</Rich></li>
            </ul>
            <p className="text-[0.92rem]"><Rich>العلاج واحد: اضرب كل شحنة في عددها ثم اجمع، يجب أن يكون الناتج $0$.</Rich></p>
          </Callout>
        </div>
      </div>

      <div>
        <SubTitle>تحقّق من فهمك</SubTitle>
        <div className="grid gap-4 lg:grid-cols-2">
          <MiniQuiz
            id="bld-q1"
            q="ما صيغة كلوريد الزنك؟ (تكافؤ الزنك $2$ والكلور $1$)"
            options={["$ce:ZnCl$", "$ce:Zn2Cl$", "$ce:ZnCl2$", "$ce:Zn2Cl2$"]}
            answer={2}
            explain="بالتبادل: الزنك $2$ يصير عدد الكلور، والكلور $1$ يصير عدد الزنك. فنحصل على $ce:ZnCl2$، والتحقّق: $(+2)\times 1+(-1)\times 2=0$."
            hint="تكافؤ الزنك $2$ يلزمه أيونا كلوريد."
            source="مثال ص21"
          />
          <MiniQuiz
            id="bld-q2"
            q="لماذا تُكتب صيغة هيدروكسيد الكالسيوم بقوس $ce:Ca(OH)2$؟"
            options={["لأن الكالسيوم فلزّ", "لأن جذر $OH$ يتكرّر مرتين فيجب أن يضرب العدد $2$ الجذر كله", "لأن الهيدروجين $2$", "لأن الأكسجين لا يرتبط بدون قوس"]}
            answer={1}
            explain="كل أيون كالسيوم $2+$ يحتاج جذرين $OH^-$، والقوس يجعل العدد $2$ ينطبق على الأكسجين والهيدروجين معًا."
            hint="القوس يُستخدم عندما يتكرّر جذر."
          />
          <MiniQuiz
            id="bld-q3"
            q="لماذا لا نكتب أرقامًا في صيغة أكسيد الكالسيوم $ce:CaO$؟"
            options={["لأن التكافؤين متساويان ($2$ و$2$) فتكفي ذرّة من كلٍّ", "لأن الكالسيوم لا تكافؤ له", "لأن الأكسجين غازي", "لأن الصيغة لا تحتاج تعادلًا"]}
            answer={0}
            explain="الشحنتان $+2$ و$-2$ تتعادلان بأيون واحد من كلٍّ، فتبقى النسبة $1:1$ ولا تُكتب الأرقام. و$ce:Ca2O2$ تكرار للنسبة نفسها فلا تُعتمد."
            hint="قارن مقدار الشحنتين."
            source="تطبيق ص22"
          />
          <MiniQuiz
            id="bld-q4"
            q="كم ذرّة أكسجين في وحدة واحدة من $ce:Al2(SO4)3$؟"
            options={["$4$", "$7$", "$12$", "$3$"]}
            answer={2}
            explain="ثلاثة جذور كبريتات في كلٍّ منها $4$ أكسجين: $3\times 4=12$."
            hint="اضرب العدد خارج القوس في الرقم داخله."
          />
        </div>
      </div>

      <Callout tone="tip" title="ربط سريع بما سبق">
        <p>
          <Rich>
            انتبه إلى أن الشحنات التي استخرجناها هي نفسها من الدرس السابق: الفلزّات تفقد وتصير موجبة، واللافلزّات تكسب وتصير سالبة، والجذور تحمل شحنتها كاملة. لذلك فالصيغة الأيونية دائمًا
          </Rich>
        </p>
        <MB t="n_{+}\times q_{+} + n_{-}\times q_{-} = 0" />
      </Callout>
    </div>
  );
}
