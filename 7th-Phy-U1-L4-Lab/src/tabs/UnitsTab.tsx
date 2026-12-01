import { useState } from "react";
import { Building2, History, Play, RotateCcw, Zap } from "lucide-react";
import { cn } from "@/utils/cn";
import { useAnimation } from "@/lib/hooks";
import { clamp, fmt, G, HP_W, parseNum, r, tex } from "@/lib/physics";
import { Ground, Worker } from "@/components/svgkit";
import { Btn, Callout, LabBox, LabSlider, M, MB, MiniCheck, N, Panel, R, RealLife, SectionTitle, Stat, TabIntro } from "@/components/ui";

type U = "W" | "kW" | "HP";
const FACT: Record<U, number> = { W: 1, kW: 1000, HP: HP_W };

/* ───────── صف الأحصنة ───────── */
function Horses({ hp }: { hp: number }) {
  const cap = 8;
  const full = Math.floor(Math.min(hp, cap));
  const frac = hp >= cap ? 0 : hp - Math.floor(hp);
  const extra = hp > cap ? hp - cap : 0;
  return (
    <div dir="ltr" className="flex min-h-14 flex-wrap items-center gap-1.5">
      {Array.from({ length: full }).map((_, i) => (
        <span key={i} className="anim-pop text-4xl leading-none" style={{ animationDelay: `${i * 40}ms` }}>
          🐎
        </span>
      ))}
      {frac > 0.01 && (
        <span className="relative inline-block text-4xl leading-none">
          <span className="opacity-15 grayscale">🐎</span>
          <span className="absolute inset-0 overflow-hidden" style={{ width: `${Math.max(8, frac * 100)}%` }}>
            🐎
          </span>
        </span>
      )}
      {extra > 0 && (
        <span className="kx rounded-full bg-forest-100 px-2.5 py-0.5 text-sm font-bold text-forest-800">+ {fmt(extra, 1)}</span>
      )}
    </div>
  );
}

function Converter() {
  const [watts, setWatts] = useState(1500);
  const [edit, setEdit] = useState<{ u: U; raw: string } | null>(null);
  const [last, setLast] = useState<U>("HP");
  const val = (u: U) => watts / FACT[u];
  const shown = (u: U) => (edit?.u === u ? edit.raw : fmt(val(u), 4));
  const onChange = (u: U, raw: string) => {
    setEdit({ u, raw });
    const n = parseNum(raw);
    if (n !== null && n >= 0 && n < 1e9) {
      setWatts(n * FACT[u]);
      setLast(u);
    }
  };
  const hp = watts / HP_W;
  const kw = watts / 1000;
  const eq =
    last === "HP"
      ? r`${tex(hp, 4)}\un{HP} = ${tex(hp, 4)} \times 750 = ${tex(watts, 2)}\un{W}`
      : last === "kW"
        ? r`${tex(kw, 4)}\un{kW} = ${tex(kw, 4)} \times 1000 = ${tex(watts, 2)}\un{W}`
        : r`${tex(watts, 2)}\un{W} = \dfrac{${tex(watts, 2)}}{750} = ${tex(hp, 4)}\un{HP}`;
  const chips: { t: string; w: number }[] = [
    { t: "💡 مصباح 100 W", w: 100 },
    { t: "🐎 حصان واحد", w: 750 },
    { t: "⚡ 1 kW", w: 1000 },
    { t: "🚗 سيارة 60 HP", w: 45000 },
  ];
  return (
    <LabBox title="محوّل الاستطاعة: واط ⇄ كيلوواط ⇄ حصان بخاري" hint="اكتب القيمة في أي حقل فتتحدّث الحقول الأخرى. العلاقة التي يعتمدها الكتاب: حصان بخاري واحد = 750 واط.">
      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-3">
          {(["W", "kW", "HP"] as U[]).map((u) => (
            <label key={u} className={cn("block rounded-2xl border bg-white p-3 transition focus-within:border-forest-500 focus-within:ring-2 focus-within:ring-forest-200", last === u ? "border-forest-400" : "border-forest-100")}>
              <span className="mb-1 flex items-center justify-between text-sm font-bold text-forest-900">
                {u === "W" ? "واط" : u === "kW" ? "كيلوواط" : "حصان بخاري"}
                <M>{`\\text{${u}}`}</M>
              </span>
              <input
                inputMode="decimal"
                dir="ltr"
                value={shown(u)}
                onChange={(e) => onChange(u, e.target.value)}
                onBlur={() => setEdit(null)}
                className="kx w-full rounded-xl bg-forest-50 px-3 py-2 text-start text-2xl font-semibold text-forest-950 outline-none"
                aria-label={u}
              />
            </label>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {chips.map((c) => (
            <Btn key={c.t} variant="soft" onClick={() => (setWatts(c.w), setEdit(null))} className="!min-h-9 !px-3 text-[13px]">
              {c.t}
            </Btn>
          ))}
        </div>
        <div className="grid gap-3 md:grid-cols-[1fr_1.1fr]">
          <div className="rounded-2xl border border-forest-200 bg-white p-2">
            <MB>{eq}</MB>
            <div className="mt-1 rounded-xl bg-sand-50 px-3 py-2 text-center text-[14px] text-[#5a4413]">
              تذكّر: <M>{r`1\,\text{W} = 1\,\dfrac{\text{J}}{\text{s}}`}</M> أي جول واحد في كل ثانية.
            </div>
          </div>
          <div className="rounded-2xl border border-forest-200 bg-gradient-to-br from-white to-sand-50 p-3">
            <div className="mb-1 flex items-center justify-between text-sm font-bold text-forest-900">
              <span>كم حصاناً بخارياً؟</span>
              <N>{fmt(hp, 3)} HP</N>
            </div>
            <Horses hp={hp} />
          </div>
        </div>
      </div>
    </LabBox>
  );
}

/* ───────── أجهزة ───────── */
const DEVICES = [
  { emoji: "💡", name: "مصباح LED", w: 9 },
  { emoji: "📱", name: "شاحن هاتف سريع", w: 18 },
  { emoji: "💻", name: "حاسوب محمول", w: 60 },
  { emoji: "🧍", name: "إنسان يصعد الدرج (الكتاب)", w: 75 },
  { emoji: "📺", name: "تلفاز", w: 100 },
  { emoji: "🧊", name: "ثلاجة", w: 150 },
  { emoji: "🧺", name: "غسالة", w: 500 },
  { emoji: "🧹", name: "مكنسة كهربائية", w: 1200 },
  { emoji: "☕", name: "غلاية ماء", w: 2000 },
  { emoji: "🚗", name: "سيارة صغيرة (60 HP)", w: 45000 },
];

function Devices() {
  const [sel, setSel] = useState(3);
  const pct = (w: number) => ((Math.log10(w) - 0.6) / (4.8 - 0.6)) * 100;
  const d = DEVICES[sel];
  return (
    <Panel>
      <SectionTitle icon={<Zap className="h-5 w-5" />} sub="كلما زادت الاستطاعة زاد العمل المنجز في الثانية الواحدة (مقياس لوغاريتمي).">
        سُلّم استطاعات من حولنا
      </SectionTitle>
      <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <ul className="space-y-2">
          {DEVICES.map((x, i) => (
            <li key={x.name}>
              <button type="button" onClick={() => setSel(i)} aria-pressed={sel === i} className={cn("w-full cursor-pointer rounded-2xl border p-2.5 text-start transition", sel === i ? "border-forest-500 bg-forest-50" : "border-forest-100 bg-white hover:bg-forest-50/60")}>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-xl ring-1 ring-forest-100">{x.emoji}</span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[14.5px] font-semibold text-forest-950"><R t={x.name} /></div>
                    <div dir="ltr" className="mt-1 h-2.5 overflow-hidden rounded-full bg-forest-100">
                      <div className="h-full rounded-full bg-gradient-to-r from-sand-300 to-forest-600" style={{ width: `${Math.max(3, pct(x.w))}%` }} />
                    </div>
                  </div>
                  <span className="kx w-24 shrink-0 text-end text-[15px] font-bold text-forest-800">{x.w >= 10000 ? fmt(x.w / 1000, 0) + " kW" : x.w + " W"}</span>
                </div>
              </button>
            </li>
          ))}
        </ul>
        <div className="space-y-3 rounded-2xl border border-sand-200 bg-sand-50 p-4">
          <div className="flex items-center gap-3">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-3xl ring-1 ring-sand-200">{d.emoji}</span>
            <div className="font-bold leading-7 text-[#5a4413]"><R t={d.name} /></div>
          </div>
          <MB small>{r`P = ${tex(d.w)}\un{W} = ${tex(d.w)}\,\dfrac{\text{J}}{\text{s}}`}</MB>
          <MB small>{r`P = \dfrac{${tex(d.w)}}{750} = ${tex(d.w / HP_W, 3)}\un{HP}`}</MB>
          <p className="text-[14.5px] leading-7 text-[#5a4413]">
            ينجز هذا الجهاز (أو الشخص) <N>{fmt(d.w, 0)}</N> جولاً في كل ثانية، أي ما يعادل <N>{fmt(d.w / 10, 1)}</N> مصباحاً من فئة <N>10 W</N>.
          </p>
        </div>
      </div>
    </Panel>
  );
}

/* ───────── آلة جيمس واط ───────── */
function SteamEngine() {
  const [t, setT] = useState(0);
  useAnimation(true, (dt) => setT((v) => v + dt));
  const a = t * 3.2;
  const Cx = 350;
  const Cy = 150;
  const rr = 30;
  const L = 92;
  const pin: [number, number] = [Cx + rr * Math.cos(a), Cy + rr * Math.sin(a)];
  const xc = pin[0] - Math.sqrt(L * L - (rr * Math.sin(a)) ** 2);
  const xh = xc - 62;
  return (
    <svg viewBox="0 0 440 240" className="ltr h-auto w-full rounded-2xl" role="img" aria-label="رسم متحرك لآلة بخارية: غلاية وأسطوانة ومكبس وعجلة تدور">
      <rect width="440" height="240" fill="url(#g-sky2)" />
      <Ground y={206} depth={34} />
      {/* غلاية */}
      <rect x={66} y={50} width={26} height={74} rx={4} fill="#6b7f86" />
      <rect x={60} y={44} width={38} height={10} rx={3} fill="#46565c" />
      <rect x={18} y={118} width={132} height={84} rx={36} fill="#c98b6a" stroke="#8d5a42" strokeWidth={3} />
      {[48, 84, 120].map((x) => (
        <line key={x} x1={x} y1={120} x2={x} y2={200} stroke="#8d5a42" strokeWidth={2.2} opacity={0.7} />
      ))}
      <rect x={30} y={170} width={30} height={14} rx={4} fill="#ffb347" />
      {/* دخان البخار */}
      {[0, 1, 2].map((i) => {
        const ph = (t * 0.45 + i / 3) % 1;
        return <circle key={i} cx={79 + Math.sin(ph * 6 + i) * 8 + ph * 18} cy={40 - ph * 36} r={7 + ph * 12} fill="#fff" opacity={(1 - ph) * 0.85} />;
      })}
      {/* أنبوب */}
      <path d="M120 118 V96 H196 V138" fill="none" stroke="#6b7f86" strokeWidth={9} strokeLinejoin="round" />
      {/* أسطوانة */}
      <rect x={150} y={138} width={102} height={34} rx={7} fill="url(#g-metal)" stroke="#6b7f86" strokeWidth={3} />
      <rect x={xh} y={141} width={14} height={28} rx={3} fill="#46565c" />
      <line x1={xh + 14} y1={155} x2={xc} y2={155} stroke="#6b7f86" strokeWidth={6} />
      <rect x={xc - 8} y={148} width={16} height={14} rx={3} fill="#34505c" />
      {/* ذراع التوصيل */}
      <line x1={xc} y1={155} x2={pin[0]} y2={pin[1]} stroke="#98702a" strokeWidth={7} strokeLinecap="round" />
      {/* دولاب */}
      <g transform={`translate(${Cx} ${Cy}) rotate(${(a * 180) / Math.PI})`}>
        <circle r={62} fill="none" stroke="#34505c" strokeWidth={9} />
        <circle r={62} fill="none" stroke="#fff" strokeWidth={2} opacity={0.25} />
        {[0, 60, 120, 180, 240, 300].map((d) => (
          <line key={d} x1={0} y1={0} x2={0} y2={-58} stroke="#6b7f86" strokeWidth={6} transform={`rotate(${d})`} strokeLinecap="round" />
        ))}
        <circle r={12} fill="#34505c" />
      </g>
      <circle cx={pin[0]} cy={pin[1]} r={6.5} fill="#e8b94a" stroke="#98702a" strokeWidth={2.4} />
      <rect x={Cx - 8} y={Cy + 62} width={16} height={46} fill="#6b7f86" />
      <rect x={Cx - 40} y={Cy + 100} width={80} height={10} rx={4} fill="#46565c" />
    </svg>
  );
}

/* ───────── حاسبة الصعود ───────── */
function ClimbCalc() {
  const [m, setM] = useState(45);
  const [floors, setFloors] = useState(4);
  const [tt, setTt] = useState(60);
  const [T, setT] = useState(0);
  const [run, setRun] = useState(false);
  const scale = Math.max(1, tt / 7);
  useAnimation(run, (dt) => {
    setT((v) => {
      const n = Math.min(tt, v + dt * scale);
      if (n >= tt) setRun(false);
      return n;
    });
  });
  const F = m * G;
  const d = floors * 3;
  const W = F * d;
  const P = W / tt;
  const prog = clamp(T / tt, 0, 1);
  const reset = (fn: () => void) => {
    fn();
    setT(0);
    setRun(false);
  };

  /* المبنى */
  const bx = 150;
  const bw = 190;
  const bottom = 250;
  const bh = 220;
  const fh = bh / floors;
  const fi = Math.min(floors - 1, Math.floor(prog * floors));
  const ff = prog * floors - fi;
  const goingRight = fi % 2 === 0;
  const wx = goingRight ? bx + 22 + ff * (bw - 60) : bx + bw - 38 - ff * (bw - 60);
  const wy = bottom - (fi + ff) * fh;
  const ws = clamp(fh / 135, 0.2, 0.34);
  return (
    <LabBox title="ما استطاعتك أنت؟ اصعد المبنى واحسبها" hint="اضبط وزنك وعدد الطوابق والزمن (ارتفاع الطابق 3 m كما في الكتاب)، ثم شاهد الصعود وحساب الاستطاعة.">
      <div className="grid gap-4 lg:grid-cols-[1fr_1.1fr]">
        <div className="overflow-hidden rounded-2xl border border-forest-100">
          <svg viewBox="0 0 400 300" className="ltr h-auto w-full" role="img" aria-label="مبنى متعدد الطوابق وشخص يصعد الدرج">
            <rect width="400" height="300" fill="url(#g-sky2)" />
            <circle cx={60} cy={60} r={30} fill="url(#g-sun)" />
            <rect x={bx} y={bottom - bh} width={bw} height={bh} rx={8} fill="#f5f3ea" stroke="#98a8a1" strokeWidth={3} />
            {Array.from({ length: floors }).map((_, i) => (
              <g key={i}>
                <line x1={bx} y1={bottom - i * fh} x2={bx + bw} y2={bottom - i * fh} stroke="#98a8a1" strokeWidth={3} />
                <rect x={bx + (i % 2 === 0 ? bw - 54 : 14)} y={bottom - i * fh - fh + 8} width={40} height={Math.min(30, fh - 18)} rx={4} fill="url(#g-glass)" stroke="#6b7f86" strokeWidth={1.6} />
                <text x={bx - 12} y={bottom - i * fh - fh / 2 + 4} textAnchor="end" fontSize={12} className="kx" fill="#4d6a60">
                  {i + 1}
                </text>
              </g>
            ))}
            <Ground y={bottom} depth={50} />
            <line x1={bx + bw + 14} y1={bottom} x2={bx + bw + 14} y2={bottom - bh} stroke="#2e6c4e" strokeWidth={2.4} />
            <polygon points={`${bx + bw + 14},${bottom - bh - 4} ${bx + bw + 9},${bottom - bh + 8} ${bx + bw + 19},${bottom - bh + 8}`} fill="#2e6c4e" />
            <text x={bx + bw + 24} y={bottom - bh / 2 + 4} fontSize={14} className="kx" fill="#2e6c4e" fontWeight={700}>
              {d} m
            </text>
            <Worker x={wx} y={wy} s={ws} lean={0.3} flip={!goingRight} phase={run ? T * 9 : undefined} helmet={false} bag />
          </svg>
        </div>
        <div className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            <LabSlider label="كتلتك m" value={m} min={20} max={90} step={1} onChange={(v) => reset(() => setM(v))} tone="forest" readout={<N>{m} kg</N>} />
            <LabSlider label="الطوابق" value={floors} min={1} max={8} step={1} onChange={(v) => reset(() => setFloors(v))} tone="lake" readout={<N>{floors}</N>} />
            <LabSlider label="الزمن t" value={tt} min={10} max={180} step={5} onChange={(v) => reset(() => setTt(v))} tone="sand" readout={<N>{tt} s</N>} />
          </div>
          <div className="flex flex-wrap gap-2">
            <Btn onClick={() => (T >= tt && setT(0), setRun(true))} disabled={run}>
              <Play className="h-4 w-4" /> اصعد
            </Btn>
            <Btn variant="ghost" onClick={() => (setRun(false), setT(0))}>
              <RotateCcw className="h-4 w-4" />
            </Btn>
            <Btn variant="sand" onClick={() => reset(() => (setM(75), setFloors(4), setTt(120)))}>
              <Building2 className="h-4 w-4" /> مسألة الكتاب (750 N)
            </Btn>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <Stat label="الزمن" tone="mist">
              {fmt(T, 1)}<small className="text-sm"> s</small>
            </Stat>
            <Stat label="العمل حتى الآن" tone="forest">
              {fmt(F * d * prog, 0)}<small className="text-sm"> J</small>
            </Stat>
            <Stat label="استطاعتك" tone="coral">
              {fmt(P, 1)}<small className="text-sm"> W</small>
            </Stat>
          </div>
          <div className="rounded-2xl border border-forest-200 bg-white p-2">
            <MB small>{r`F = m\,g = ${m} \times ${G} = ${tex(F)}\un{N}`}</MB>
            <MB small>{r`W = F\,d = ${tex(F)} \times ${d} = ${tex(W)}\un{J}`}</MB>
            <MB small>{r`P = \dfrac{W}{t} = \dfrac{${tex(W)}}{${tt}} = ${tex(P, 1)}\un{W} = ${tex(P / HP_W, 3)}\un{HP}`}</MB>
          </div>
          <Callout tone="sand" title="مقارنة">
            استطاعتك <N>{fmt(P, 0)} W</N> {P >= 100 ? "أكبر من مصباح 100 واط!" : `تساوي نحو ${fmt(P / 10, 1)} مصباحاً من فئة 10 واط.`} وبالحصان: <N>{fmt(P / HP_W, 3)} HP</N>.
          </Callout>
        </div>
      </div>
    </LabBox>
  );
}

export default function UnitsTab() {
  return (
    <div className="space-y-6">
      <TabIntro
        no={6}
        title="الواط والحصان البخاري: وحدات الاستطاعة"
        lead="الواط هو استطاعة آلة تنجز **جولاً واحداً خلال ثانية واحدة**. وهناك وحدة تاريخية أكبر هي الحصان البخاري، والعلاقة التي يعتمدها الكتاب: $1\,\text{HP}=750\,\text{W}$."
        formula={"1\\,\\text{W} = 1\\,\\dfrac{\\text{J}}{\\text{s}}"}
        chips={["$1\\,\\text{kW}=1000\\,\\text{W}$", "$1\\,\\text{HP}=750\\,\\text{W}$"]}
      />

      <Converter />
      <Devices />

      <Panel className="bg-gradient-to-br from-white to-forest-50">
        <SectionTitle icon={<History className="h-5 w-5" />} sub="إثراء من الكتاب (ص 48)">
          جيمس واط (1736 – 1819) والآلة البخارية
        </SectionTitle>
        <div className="grid items-center gap-5 lg:grid-cols-[1.1fr_1fr]">
          <div className="overflow-hidden rounded-2xl border border-forest-100 shadow-sm">
            <SteamEngine />
          </div>
          <ul className="space-y-3 text-[15px] leading-8 text-forest-900">
            <li>🏴 كان <b>جيمس واط</b> مخترعاً اسكتلندياً، طوّر المحرك البخاري القديم وأدخل عليه تحسينات جعلته أكثر فاعلية.</li>
            <li>🏭 أسهم عمله في <b>الثورة الصناعية</b> في بريطانيا.</li>
            <li>🐎 ارتبطت تسمية <b>الحصان البخاري</b> بتقدير استطاعة المحركات البخارية، وما زالت تُستخدم لوصف استطاعة السيارات والمضخات والمحركات.</li>
            <li className="rounded-xl bg-sand-100 px-3 py-1 text-[14px] text-[#5a4413]">تكريماً له سُمّيت وحدة الاستطاعة <b>الواط</b>.</li>
          </ul>
        </div>
      </Panel>

      <ClimbCalc />

      <RealLife
        items={[
          { emoji: "🚗", title: "قوة السيارة بالحصان", text: "سيارة مكتوب عليها $100\\,\\text{HP}$ تعادل استطاعتها $75000\\,\\text{W}=75\\,\\text{kW}$.", math: r`100 \times 750 = 75000\un{W}` },
          { emoji: "🚰", title: "مضخة ماء منزلية", text: "مضخة بحجم $\\frac{1}{2}\\,\\text{HP}$ تقدّم تقريباً $375\\,\\text{W}$ على المضخّ.", math: r`\dfrac{1}{2} \times 750 = 375\un{W}` },
          { emoji: "🏃", title: "الرياضيون", text: "قد يبلغ العدّاء السريع استطاعة لحظية تفوق الحصان البخاري الواحد لثوانٍ قصيرة." },
        ]}
      />

      <MiniCheck
        id="units"
        question="مضخة استطاعتها $1500\,\text{W}$. كم حصاناً بخارياً تساوي؟ (علماً أن $1\,\text{HP}=750\,\text{W}$)"
        options={["$0.5\\,\\text{HP}$", "$2\\,\\text{HP}$", "$20\\,\\text{HP}$", "$1125000\\,\\text{HP}$"]}
        correct={1}
        explain="$\dfrac{1500}{750}=2\,\text{HP}$؛ نقسم الواط على $750$ لنحصل على الحصان البخاري."
      />
    </div>
  );
}
