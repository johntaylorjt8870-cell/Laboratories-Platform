import { useState } from "react";
import { CheckCircle2, Dices, Lock, RotateCcw, Scale, Zap } from "lucide-react";
import { cn } from "@/utils/cn";
import { Eq, type EqPart } from "@/components/AtomSymbol";
import { Btn, Callout, Panel, QuickCheckSet, Reveal, Stepper, TabIntro, Toggle, type MCQ } from "@/components/ui";
import { R } from "@/lib/rich";
import type { TabProps } from "./types";

function Items({ count, sign, color }: { count: number; sign: "+" | "−"; color: string }) {
  return (
    <>
      {Array.from({ length: Math.min(count, 15) }).map((_, i) => {
        const col = i % 5;
        const row = Math.floor(i / 5);
        const x = (col - 2) * 25;
        const y = 86 - row * 25;
        return (
          <g key={i} className="pop-in" style={{ transformOrigin: `${x}px ${y}px` }}>
            <circle cx={x} cy={y} r="11" fill={color} stroke="rgba(0,0,0,.25)" />
            <rect x={x - 5} y={y - 1} width="10" height="2" rx="1" fill="#fff" />
            {sign === "+" && <rect x={x - 1} y={y - 5} width="2" height="10" rx="1" fill="#fff" />}
          </g>
        );
      })}
    </>
  );
}

function Balance({ p, e }: { p: number; e: number }) {
  const diff = p - e;
  const theta = Math.max(-16, Math.min(16, -diff * 4));
  const ease = "transform .9s cubic-bezier(.34,1.56,.64,1)";
  return (
    <svg viewBox="0 0 520 330" className="h-auto w-full" role="img" aria-label="ميزان الشحنات">
      <rect x="0" y="0" width="520" height="330" rx="26" fill="#f6faf6" />
      {/* القاعدة */}
      <path d="M260 120 L 232 300 L 288 300 Z" fill="#cfe3d5" stroke="#9cc7a8" strokeWidth="2" />
      <rect x="196" y="298" width="128" height="16" rx="8" fill="#9cc7a8" />
      {/* العارضة */}
      <g style={{ transform: `rotate(${theta}deg)`, transformOrigin: "260px 110px", transition: ease }}>
        <rect x="100" y="104" width="320" height="12" rx="6" fill="#2d5b42" />
        {[
          { cx: 110, kind: "+" as const },
          { cx: 410, kind: "−" as const },
        ].map((h) => (
          <g key={h.cx} style={{ transform: `rotate(${-theta}deg)`, transformOrigin: `${h.cx}px 110px`, transition: ease }}>
            <g transform={`translate(${h.cx} 110)`}>
              <line x1="0" y1="0" x2="-62" y2="100" stroke="#6a7a73" strokeWidth="2" />
              <line x1="0" y1="0" x2="62" y2="100" stroke="#6a7a73" strokeWidth="2" />
              <path d="M-72 98 Q 0 140 72 98 Z" fill={h.kind === "+" ? "#fbdcd5" : "#d5e6f6"} stroke={h.kind === "+" ? "#e0604e" : "#3a84c6"} strokeWidth="2.5" />
              <Items count={h.kind === "+" ? p : e} sign={h.kind} color={h.kind === "+" ? "#e0604e" : "#3a84c6"} />
            </g>
          </g>
        ))}
        <circle cx="260" cy="110" r="11" fill="#fff" stroke="#2d5b42" strokeWidth="4" />
      </g>
      <g fontSize="14" fontWeight="600" textAnchor="middle">
        <text x="110" y="314" fill="#a5361f">البروتونات (موجبة)</text>
        <text x="410" y="314" fill="#1f5a90">الإلكترونات (سالبة)</text>
      </g>
    </svg>
  );
}

const CHECKS: MCQ[] = [
  {
    q: "ذرّة فيها 8 بروتونات و8 نيوترونات و8 إلكترونات. ما شحنتها الكلية؟",
    options: ["موجبة", "سالبة", "متعادلة"],
    correct: 2,
    explain: "عدد الإلكترونات يساوي عدد البروتونات، فتتعادل الشحنتان: $(+1)\\times8+(-1)\\times8=0$.",
  },
  {
    q: "لماذا لا تؤثّر النيوترونات في ميل الميزان؟",
    options: ["لأن عددها قليل دائماً.", "لأنها معتدلة الشحنة، فشحنتها صفر.", "لأنها خارج الذرّة."],
    correct: 1,
    explain: "النيوترونات معتدلة الشحنة؛ لا تضيف شيئاً إلى الكفّة الموجبة ولا إلى السالبة.",
  },
  {
    q: "في ذرّة متعادلة فيها 11 بروتوناً، كم عدد الإلكترونات؟",
    options: ["11", "12", "22"],
    correct: 0,
    explain: "في الذرّة المتعادلة: عدد الإلكترونات = عدد البروتونات = العدد الذري.",
  },
];

export default function ChargeTab(_props: TabProps) {
  const [p, setP] = useState(6);
  const [n, setN] = useState(6);
  const [e, setE] = useState(6);
  const [linked, setLinked] = useState(true);
  const [target, setTarget] = useState<number | null>(null);

  const setProtons = (v: number) => {
    setP(v);
    if (linked) setE(v);
  };
  const q = p - e;
  const neutral = q === 0;

  const startChallenge = () => {
    const tp = 3 + Math.floor(Math.random() * 7);
    setLinked(false);
    setP(tp);
    setN(2 + Math.floor(Math.random() * 8));
    setE(0);
    setTarget(tp);
  };
  const reset = () => {
    setLinked(true);
    setP(6);
    setN(6);
    setE(6);
    setTarget(null);
  };
  const solved = target !== null && e === p;

  const sgn = (v: number) => (v > 0 ? `+${v}` : v < 0 ? `-${Math.abs(v)}` : "0");
  const parts: EqPart[] = [
    { tex: `(+1)\\times ${p}`, label: "شحنة البروتونات", tone: "proton" },
    { op: "+" },
    { tex: `0\\times ${n}`, label: "شحنة النيوترونات", tone: "neutron" },
    { op: "+" },
    { tex: `(-1)\\times ${e}`, label: "شحنة الإلكترونات", tone: "electron" },
    { op: "=" },
    { tex: sgn(q), label: "الشحنة الكلية", tone: neutral ? "leaf" : "gold" },
  ];

  return (
    <div className="space-y-6">
      <TabIntro
        icon={Scale}
        step="الفكرة 3"
        title="لماذا تكون الذرّة متعادلة؟"
        page="124"
        enrich
        lead="نواة الذرّة موجبة، والإلكترونات سالبة… فكيف تبدو الذرّة في النهاية متعادلة كهربائياً؟ ضع الشحنات على الميزان بنفسك واكتشف السرّ."
      />

      <div className="grid gap-5 lg:grid-cols-[1.15fr_1fr]">
        <Panel title="ميزان الشحنات" icon={Zap}>
          <Balance p={p} e={e} />

          <div
            className={cn(
              "mt-3 flex items-center gap-3 rounded-2xl px-4 py-3 text-[15px] font-semibold transition",
              neutral ? "bg-leaf-100 text-leaf-900" : "bg-gold-50 text-[#5a4410]",
            )}
          >
            {neutral ? <CheckCircle2 className="text-leaf-600" /> : <Scale className="text-gold-500" />}
            {neutral ? (
              <span>الميزان متوازن: الذرّة متعادلة كهربائياً ✔</span>
            ) : (
              <span>
                الميزان مائل نحو الجانب {q > 0 ? "الموجب" : "السالب"}، والفرق <span className="kx">{Math.abs(q)}</span>. الذرّات التي ندرسها دائماً متعادلة.
              </span>
            )}
          </div>

          <div className="mt-4 rounded-2xl bg-leaf-50/70 p-3 ring-1 ring-leaf-200">
            <Eq parts={parts} />
          </div>

          <div className="mt-3 flex items-center gap-2 rounded-2xl bg-slate-50 px-3 py-2 text-sm text-slate-600">
            <span className="flex gap-1">
              {Array.from({ length: Math.min(n, 12) }).map((_, i) => (
                <span key={i} className="kx grid h-5 w-5 place-items-center rounded-full bg-slate-500 text-[11px] text-white">
                  0
                </span>
              ))}
            </span>
            <span className="ms-auto font-medium">النيوترونات: خارج الميزان — شحنتها صفر</span>
          </div>
        </Panel>

        <div className="space-y-4">
          <Panel title="تحكّم بالجسيمات">
            <div className="grid gap-3">
              <Stepper label="البروتونات (+)" tone="proton" value={p} min={1} max={12} onChange={setProtons} />
              <Stepper label="النيوترونات (0)" tone="neutron" value={n} min={0} max={12} onChange={setN} />
              <Stepper
                label="الإلكترونات (−)"
                tone="electron"
                value={e}
                min={0}
                max={12}
                onChange={setE}
                locked={linked}
                hint={linked ? "مربوطة تلقائياً بعدد البروتونات (ذرّة متعادلة)." : undefined}
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Toggle
                checked={linked}
                onChange={(v) => {
                  setLinked(v);
                  setTarget(null);
                  if (v) setE(p);
                }}
              >
                {linked ? <Lock size={14} className="inline" /> : null} اربط الإلكترونات بالبروتونات
              </Toggle>
              <Btn variant="ghost" size="sm" onClick={reset} className="ms-auto">
                <RotateCcw size={15} /> إعادة
              </Btn>
            </div>
          </Panel>

          <Panel title="تحدّي «وازن الذرّة»" icon={Dices}>
            {target === null ? (
              <>
                <p className="mb-3 text-[15px] leading-8">سنضع لك بروتونات وسنُفرغ كفّة الإلكترونات. أضف الإلكترونات حتى يتعادل الميزان!</p>
                <Btn variant="gold" onClick={startChallenge}>
                  <Dices size={17} /> ابدأ التحدّي
                </Btn>
              </>
            ) : solved ? (
              <div className="pop-in rounded-2xl bg-leaf-100 p-4 text-leaf-900">
                <b>أحسنت! 🎉</b> احتجت <span className="kx">{e}</span> إلكتروناً، وهو عدد البروتونات نفسه. هذه هي القاعدة: <b>عدد الإلكترونات = عدد البروتونات</b> في الذرّة المتعادلة.
                <div className="mt-3">
                  <Btn size="sm" onClick={startChallenge}>
                    تحدٍّ جديد
                  </Btn>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl bg-gold-50 p-4 text-[15px] leading-8 text-[#5a4410]">
                في الكفّة الموجبة <b className="kx">{p}</b> بروتوناً. أضف إلكترونات من عدّاد «الإلكترونات» حتى يتوازن الميزان…
                <span className="mt-1 block text-sm opacity-80">لقد أضفت حتى الآن: <span className="kx font-semibold">{e}</span></span>
              </div>
            )}
          </Panel>
        </div>
      </div>

      <Panel title="الفكرة في أربع خطوات" icon={Zap}>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { t: "النواة موجبة", d: "فيها بروتونات موجبة ونيوترونات معتدلة، فمجموع شحنتها موجب.", c: "bg-coral-50 text-coral-600" },
            { t: "الإلكترونات سالبة", d: "شحنة كل إلكترون سالبة، ومقدارها يساوي شحنة البروتون.", c: "bg-sky-50 text-sky-600" },
            { t: "العددان متساويان", d: "في الذرّة المتعادلة عدد الإلكترونات = عدد البروتونات.", c: "bg-gold-50 text-gold-700" },
            { t: "المجموع صفر", d: "الشحنة السالبة تعادل الموجبة، فتظهر الذرّة متعادلة كهربائياً.", c: "bg-leaf-100 text-leaf-800" },
          ].map((s, i) => (
            <div key={i} className={cn("rounded-2xl p-4", s.c)}>
              <div className="kx mb-1 grid h-8 w-8 place-items-center rounded-full bg-white/80 text-sm font-semibold">{i + 1}</div>
              <div className="font-bold">{s.t}</div>
              <p className="mt-1 text-[14px] leading-7 text-leaf-950/85">{s.d}</p>
            </div>
          ))}
        </div>
      </Panel>

      <Callout kind="book" page="124">
        <R>لماذا تكون الذرّة متعادلة كهربائياً مع أنّ في نواتها شحنة موجبة؟ لأن عدد الإلكترونات في الذرّة المتعادلة يساوي عدد البروتونات، فتُعادل الشحنة السالبة للإلكترونات الشحنة الموجبة للبروتونات.</R>
      </Callout>

      <Reveal kind="enrich" title="✨ إثراء: من أين تأتي الكهرباء الساكنة عندما ندلك بالوناً بالشعر؟">
        <p>
          الذرّات في البالون وفي الشعر متعادلة في الأصل. عند الدلك تنتقل <b>بعض الإلكترونات</b> من جسم إلى آخر، فيصير في أحدهما فائض من الشحنة السالبة وفي الآخر نقص منها، فيتجاذبان. أي أن الظواهر الكهربائية التي نراها يومياً سببها <b>حركة الإلكترونات</b> لا حركة النوى.
        </p>
      </Reveal>

      <QuickCheckSet items={CHECKS} />
    </div>
  );
}
