import { useEffect, useState } from "react";
import { Flag, Play, RotateCcw } from "lucide-react";
import { cn } from "@/utils/cn";
import { useAnimation } from "@/lib/hooks";
import { clamp, fmt, r, tex } from "@/lib/physics";
import { Cloud, Crate, Ground, SvgText } from "@/components/svgkit";
import { Btn, Callout, LabBox, LabSlider, M, MB, MiniCheck, N, RealLife, Seg, TabIntro } from "@/components/ui";

type Mode = "work" | "time" | "free";
type Lane = { F: number; d: number; t: number };

const COL1 = "#2e6c4e";
const COL2 = "#31718b";

const PRESET: Record<Mode, [Lane, Lane]> = {
  work: [
    { F: 200, d: 6, t: 5 },
    { F: 200, d: 6, t: 12 },
  ],
  time: [
    { F: 300, d: 6, t: 8 },
    { F: 120, d: 6, t: 8 },
  ],
  free: [
    { F: 250, d: 8, t: 10 },
    { F: 150, d: 6, t: 6 },
  ],
};

const niceMax = (x: number) => [100, 250, 500, 1000, 2500, 5000].find((n) => n >= x * 1.08) ?? 5000;

/* ───────── عدّاد الاستطاعة ───────── */
function Dial({ value, max, color, title }: { value: number; max: number; color: string; title: string }) {
  const frac = clamp(value / max, 0, 1);
  const ang = -90 + frac * 180;
  const cx = 110;
  const cy = 108;
  const R0 = 82;
  const pt = (f: number, rad: number) => {
    const a = Math.PI * (1 - f);
    return [cx + rad * Math.cos(a), cy - rad * Math.sin(a)];
  };
  const [x0, y0] = pt(0, R0);
  const [x1, y1] = pt(1, R0);
  const [xf, yf] = pt(frac, R0);
  return (
    <div className="rounded-2xl border border-forest-100 bg-white p-2">
      <div className="text-center text-sm font-bold" style={{ color }}>
        {title}
      </div>
      <svg viewBox="0 0 220 140" className="ltr mx-auto h-auto w-full max-w-[260px]" role="img" aria-label={`عدّاد الاستطاعة ${fmt(value, 0)} واط`}>
        <path d={`M${x0} ${y0} A${R0} ${R0} 0 0 1 ${x1} ${y1}`} fill="none" stroke="#dfeee5" strokeWidth={14} strokeLinecap="round" />
        {frac > 0.001 && <path d={`M${x0} ${y0} A${R0} ${R0} 0 0 1 ${xf} ${yf}`} fill="none" stroke={color} strokeWidth={14} strokeLinecap="round" style={{ transition: "all .6s ease" }} />}
        {Array.from({ length: 11 }).map((_, i) => {
          const [ax, ay] = pt(i / 10, R0 - 14);
          const [bx, by] = pt(i / 10, R0 - (i % 5 === 0 ? 26 : 20));
          return <line key={i} x1={ax} y1={ay} x2={bx} y2={by} stroke="#4d6a60" strokeWidth={i % 5 === 0 ? 2.2 : 1.2} />;
        })}
        <g style={{ transform: `rotate(${ang}deg)`, transformOrigin: `${cx}px ${cy}px`, transition: "transform .7s cubic-bezier(.3,1.4,.5,1)" }}>
          <polygon points={`${cx - 4},${cy} ${cx + 4},${cy} ${cx},${cy - 70}`} fill="#14302a" />
        </g>
        <circle cx={cx} cy={cy} r={9} fill="#14302a" />
        <circle cx={cx} cy={cy} r={3.5} fill="#fff" />
        <text x={cx - R0} y={cy + 22} textAnchor="middle" fontSize={12} className="kx" fill="#4d6a60">
          0
        </text>
        <text x={cx + R0} y={cy + 22} textAnchor="middle" fontSize={12} className="kx" fill="#4d6a60">
          {max}
        </text>
        <text x={cx} y={cy + 34} textAnchor="middle" fontSize={22} className="kx" fill="#14302a" fontWeight={700}>
          {fmt(value, 0)} W
        </text>
      </svg>
    </div>
  );
}

/* ───────── مشهد السباق ───────── */
function Race({ lanes, T, tScale }: { lanes: [Lane, Lane]; T: number; tScale: number }) {
  const GY = 336;
  const dMax = Math.max(lanes[0].d, lanes[1].d);
  const pxm = 250 / dMax;
  const xs = [585, 215]; // الأولى يميناً كما في ترتيب القراءة العربي
  const cols = [COL1, COL2];
  return (
    <svg viewBox="0 0 800 380" className="ltr h-auto w-full rounded-2xl" role="img" aria-label="سباق بين رافعتين ترفعان حمولتين إلى ارتفاعين محددين">
      <rect width="800" height="380" fill="url(#g-sky2)" />
      <Cloud x={90} y={60} s={0.9} />
      <Cloud x={420} y={44} s={0.7} o={0.8} />
      <Cloud x={720} y={80} s={0.9} o={0.85} />
      <Ground y={GY} depth={50} />
      {lanes.map((ln, i) => {
        const prog = clamp(T / ln.t, 0, 1);
        const h = ln.d * prog;
        const cx = xs[i];
        const w = 48 + ln.F * 0.09;
        const ch = 38 + ln.F * 0.06;
        const baseY = GY - h * pxm;
        const topY = baseY - ch;
        const tgt = GY - ln.d * pxm;
        const done = prog >= 1;
        return (
          <g key={i}>
            {/* الهيكل */}
            <rect x={cx - 112} y={34} width={10} height={GY - 34} fill="#e8b94a" opacity={0.9} />
            <rect x={cx + 102} y={34} width={10} height={GY - 34} fill="#e8b94a" opacity={0.9} />
            <rect x={cx - 118} y={28} width={236} height={14} rx={6} fill="#e8b94a" />
            <rect x={cx - 118} y={42} width={236} height={4} fill="#c8953c" />
            {/* الونش */}
            <rect x={cx - 34} y={46} width={68} height={34} rx={8} fill="url(#g-metal)" stroke="#6b7f86" strokeWidth={2.2} />
            <circle cx={cx} cy={63} r={11} fill="#fff" stroke={cols[i]} strokeWidth={3} />
            <g style={{ transform: `rotate(${prog * 360 * ln.d * 0.5}deg)`, transformOrigin: `${cx}px 63px` }}>
              <line x1={cx - 9} y1={63} x2={cx + 9} y2={63} stroke={cols[i]} strokeWidth={2.4} />
              <line x1={cx} y1={54} x2={cx} y2={72} stroke={cols[i]} strokeWidth={2.4} />
            </g>
            <circle cx={cx + 22} cy={56} r={3.4} fill={done ? "#3f8562" : "#d9604a"} />
            {/* الحبل */}
            <line x1={cx} y1={80} x2={cx} y2={topY - 16} stroke="#34505c" strokeWidth={2.6} />
            <path d={`M${cx} ${topY - 16} L${cx - w / 2 + 8} ${topY} M${cx} ${topY - 16} L${cx + w / 2 - 8} ${topY}`} stroke="#6b7f86" strokeWidth={2.2} fill="none" />
            {/* خط الهدف */}
            <line x1={cx - 100} y1={tgt} x2={cx + 100} y2={tgt} stroke="#cfa94f" strokeWidth={2} strokeDasharray="7 6" className="anim-dash" />
            <g transform={`translate(${cx + 56} ${tgt - 24})`}>
              <rect width={44} height={20} rx={10} fill="#f4ecd4" stroke="#dcc17a" />
              <text x={22} y={14.5} textAnchor="middle" fontSize={12.5} className="kx" fill="#5a4413" fontWeight={600}>
                {ln.d} m
              </text>
            </g>
            <Crate x={cx} y={baseY} w={w} h={ch} label={<>{ln.F}</>} labelSize={14} heavy={i === 1} />
            {/* بطاقة الحالة */}
            <g transform={`translate(${cx - 100} ${GY + 12})`}>
              <rect width={200} height={28} rx={14} fill="#fff" stroke={cols[i]} strokeWidth={2} />
              <text x={100} y={19} textAnchor="middle" fontSize={14} className="kx" fill={cols[i]} fontWeight={700}>
                W = {fmt(ln.F * h, 0)} J
              </text>
            </g>
            {done && (
              <g transform={`translate(${cx - 42} ${tgt - 56})`} className="anim-pop">
                <rect width={84} height={26} rx={13} fill={cols[i]} />
                <text x={42} y={18} textAnchor="middle" fontSize={13} fontWeight={700} fill="#fff" style={{ fontFamily: "'KaTeXNum','IBM Plex Sans Arabic',sans-serif" }}>
                  وصلت ✔
                </text>
              </g>
            )}
          </g>
        );
      })}
      {/* ساعة */}
      <g transform="translate(400 70)">
        <rect x={-62} y={-30} width={124} height={60} rx={18} fill="#14302a" stroke="#2e6c4e" strokeWidth={3} filter="url(#f-soft)" />
        <SvgText x={0} y={-10} size={11.5} fill="#93c2a6">
          الزمن المنقضي
        </SvgText>
        <text x={0} y={19} textAnchor="middle" fontSize={26} className="kx" fill="#f4ecd4" fontWeight={700}>
          {fmt(T, 1)} s
        </text>
      </g>
      {tScale > 1.05 && (
        <text x={400} y={118} textAnchor="middle" fontSize={11.5} fill="#4d6a60" style={{ fontFamily: "'KaTeXNum','IBM Plex Sans Arabic',sans-serif" }}>
          عرض مسرَّع ×{fmt(tScale, 1)}
        </text>
      )}
    </svg>
  );
}

/* ───────── منحنى العمل – الزمن ───────── */
function WTGraph({ lanes, T }: { lanes: [Lane, Lane]; T: number }) {
  const X0 = 56;
  const Y0 = 254;
  const tMax = Math.max(lanes[0].t, lanes[1].t) * 1.12;
  const Wmax = Math.max(lanes[0].F * lanes[0].d, lanes[1].F * lanes[1].d) * 1.12;
  const px = 310 / tMax;
  const py = 200 / Wmax;
  const cols = [COL1, COL2];
  const ticks = (max: number, n = 4) => Array.from({ length: n + 1 }, (_, i) => Math.round(((max / n) * i) / 10) * 10 || 0);
  return (
    <svg viewBox="0 0 400 300" className="ltr h-auto w-full rounded-2xl" role="img" aria-label="منحنى العمل مقابل الزمن: ميل الخط يمثل الاستطاعة">
      <rect width="400" height="300" fill="#fff" rx={16} />
      <rect x={X0} y={Y0 - 200} width={310} height={200} fill="url(#p-grid)" />
      <line x1={X0} y1={Y0} x2={X0 + 320} y2={Y0} stroke="#14302a" strokeWidth={2.2} />
      <line x1={X0} y1={Y0} x2={X0} y2={Y0 - 212} stroke="#14302a" strokeWidth={2.2} />
      {ticks(Wmax).map((v, i) => (
        <g key={i}>
          <line x1={X0 - 5} y1={Y0 - v * py} x2={X0} y2={Y0 - v * py} stroke="#14302a" strokeWidth={1.4} />
          <text x={X0 - 8} y={Y0 - v * py + 4} textAnchor="end" fontSize={11} className="kx" fill="#4d6a60">
            {v}
          </text>
        </g>
      ))}
      {ticks(tMax).map((v, i) => (
        <g key={i}>
          <line x1={X0 + v * px} y1={Y0} x2={X0 + v * px} y2={Y0 + 5} stroke="#14302a" strokeWidth={1.4} />
          <text x={X0 + v * px} y={Y0 + 19} textAnchor="middle" fontSize={11} className="kx" fill="#4d6a60">
            {v}
          </text>
        </g>
      ))}
      <text x={X0 + 318} y={Y0 + 36} textAnchor="end" fontSize={13} className="kx" fill="#14302a" fontWeight={600}>
        t (s)
      </text>
      <text x={X0 + 4} y={Y0 - 218} textAnchor="start" fontSize={13} className="kx" fill="#14302a" fontWeight={600}>
        W (J)
      </text>
      {lanes.map((ln, i) => {
        const W = ln.F * ln.d;
        const tt = Math.min(T, ln.t);
        return (
          <g key={i}>
            <line x1={X0} y1={Y0} x2={X0 + ln.t * px} y2={Y0 - W * py} stroke={cols[i]} strokeWidth={4} strokeLinecap="round" />
            <line x1={X0 + ln.t * px} y1={Y0 - W * py} x2={X0 + ln.t * px} y2={Y0} stroke={cols[i]} strokeWidth={1.6} strokeDasharray="4 4" opacity={0.6} />
            <line x1={X0} y1={Y0 - W * py} x2={X0 + ln.t * px} y2={Y0 - W * py} stroke={cols[i]} strokeWidth={1.6} strokeDasharray="4 4" opacity={0.6} />
            <circle cx={X0 + ln.t * px} cy={Y0 - W * py} r={5.5} fill="#fff" stroke={cols[i]} strokeWidth={3} />
            <circle cx={X0 + tt * px} cy={Y0 - ((W * tt) / ln.t) * py} r={7} fill={cols[i]} stroke="#fff" strokeWidth={2.4} />
            <text x={X0 + ln.t * px + 8} y={Y0 - W * py - 8} textAnchor="start" fontSize={13} className="kx" fill={cols[i]} fontWeight={700}>
              P{i + 1} = {fmt(W / ln.t, 0)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function PowerTab() {
  const [mode, setMode] = useState<Mode>("work");
  const [lanes, setLanes] = useState<[Lane, Lane]>(PRESET.work);
  const [T, setT] = useState(0);
  const [running, setRunning] = useState(false);

  const tEnd = Math.max(lanes[0].t, lanes[1].t);
  const tScale = Math.max(1, tEnd / 7);

  useAnimation(running, (dt) => {
    setT((v) => Math.min(tEnd, v + dt * tScale));
  });
  useEffect(() => {
    if (running && T >= tEnd) setRunning(false);
  }, [running, T, tEnd]);

  const edit = (next: [Lane, Lane]) => {
    setLanes(next);
    setT(0);
    setRunning(false);
  };
  const setLane = (i: 0 | 1, patch: Partial<Lane>) => {
    const n: [Lane, Lane] = [{ ...lanes[0] }, { ...lanes[1] }];
    n[i] = { ...n[i], ...patch };
    if (mode === "time" && patch.t !== undefined) n[1 - i].t = patch.t;
    edit(n);
  };
  const changeMode = (m: Mode) => {
    setMode(m);
    edit(PRESET[m]);
  };
  const start = () => {
    if (T >= tEnd) setT(0);
    setRunning(true);
  };

  const W = lanes.map((l) => l.F * l.d);
  const P = lanes.map((l, i) => W[i] / l.t);
  const dialMax = niceMax(Math.max(P[0], P[1]));
  const started = T > 0;
  const stronger = P[0] === P[1] ? -1 : P[0] > P[1] ? 0 : 1;
  const ratio = stronger === -1 ? 1 : Math.max(P[0], P[1]) / Math.min(P[0], P[1]);

  const reason =
    stronger === -1
      ? "الاستطاعتان متساويتان: كلتاهما تنجز العمل نفسه في الزمن نفسه."
      : mode === "work"
        ? `العمل متساوٍ لكن الرافعة ${stronger === 0 ? "الأولى" : "الثانية"} أنجزته في زمن أقصر، لذلك استطاعتها أكبر.`
        : mode === "time"
          ? `الزمن متساوٍ لكن الرافعة ${stronger === 0 ? "الأولى" : "الثانية"} أنجزت عملاً أكبر، لذلك استطاعتها أكبر.`
          : `الرافعة ${stronger === 0 ? "الأولى" : "الثانية"} تنجز عملاً أكبر في كل ثانية: استطاعتها أكبر.`;

  return (
    <div className="space-y-6">
      <TabIntro
        no={5}
        title="الاستطاعة: ليس المهم كم عملنا فقط… بل كم أسرعنا!"
        lead="إذا أنجز شخصان العمل نفسه، فالأسرع هو الأقوى استطاعة. **الاستطاعة هي مقدار العمل المنجز خلال وحدة الزمن**؛ تُقارن العمل بالزمن اللازم لإنجازه."
        formula={"P = \\dfrac{W}{t}"}
        chips={["$P$: الاستطاعة (W)", "$W$: العمل (J)", "$t$: الزمن (s)"]}
      />

      <LabBox title="سباق الرافعتين" hint="اختر نوع المقارنة، عدّل المعطيات ثم اضغط «انطلق». راقب الإبرة (الاستطاعة) وميل الخط في منحنى العمل – الزمن.">
        <div className="space-y-4">
          <Seg
            value={mode}
            onChange={changeMode}
            options={[
              { id: "work" as Mode, label: "عمل متساوٍ ⇠ زمنان مختلفان" },
              { id: "time" as Mode, label: "زمن متساوٍ ⇠ عملان مختلفان" },
              { id: "free" as Mode, label: "تجربة حرّة" },
            ]}
          />
          <Race lanes={lanes} T={T} tScale={tScale} />

          <div className="flex flex-wrap gap-2">
            <Btn onClick={start} disabled={running}>
              <Play className="h-4 w-4" /> انطلق
            </Btn>
            <Btn variant="ghost" onClick={() => (setRunning(false), setT(0))}>
              <RotateCcw className="h-4 w-4" /> إعادة
            </Btn>
            {started && T >= tEnd && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sand-100 px-3 text-sm font-bold text-[#5a4413]">
                <Flag className="h-4 w-4" /> انتهى السباق
              </span>
            )}
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {[0, 1].map((i) => {
              const ln = lanes[i];
              const col = i === 0 ? "forest" : "lake";
              return (
                <div key={i} className={cn("space-y-2 rounded-2xl border p-3", i === 0 ? "border-forest-200 bg-forest-50/50" : "border-lake-100 bg-lake-50/60")}>
                  <div className="flex items-center gap-2 font-bold" style={{ color: i === 0 ? COL1 : COL2 }}>
                    <span className="h-3.5 w-3.5 rounded-full" style={{ background: i === 0 ? COL1 : COL2 }} />
                    الرافعة {i === 0 ? "الأولى" : "الثانية"}
                  </div>
                  {mode === "work" ? (
                    <LabSlider label={<>الزمن <M>{`t_${i + 1}`}</M></>} value={ln.t} min={2} max={30} step={1} onChange={(v) => setLane(i as 0 | 1, { t: v })} tone={col} readout={<N>{ln.t} s</N>} />
                  ) : mode === "time" ? (
                    <>
                      <LabSlider label={<>القوة <M>{`F_${i + 1}`}</M></>} value={ln.F} min={50} max={400} step={10} onChange={(v) => setLane(i as 0 | 1, { F: v })} tone={col} readout={<N>{ln.F} N</N>} />
                      {i === 0 && <LabSlider label={<>الزمن المشترك <M>t</M></>} value={ln.t} min={2} max={30} step={1} onChange={(v) => setLane(0, { t: v })} tone="sand" readout={<N>{ln.t} s</N>} />}
                    </>
                  ) : (
                    <>
                      <LabSlider label={<>القوة <M>{`F_${i + 1}`}</M></>} value={ln.F} min={50} max={400} step={10} onChange={(v) => setLane(i as 0 | 1, { F: v })} tone={col} readout={<N>{ln.F} N</N>} />
                      <LabSlider label={<>الارتفاع <M>{`d_${i + 1}`}</M></>} value={ln.d} min={2} max={12} step={1} onChange={(v) => setLane(i as 0 | 1, { d: v })} tone="lake" readout={<N>{ln.d} m</N>} />
                      <LabSlider label={<>الزمن <M>{`t_${i + 1}`}</M></>} value={ln.t} min={2} max={30} step={1} onChange={(v) => setLane(i as 0 | 1, { t: v })} tone="sand" readout={<N>{ln.t} s</N>} />
                    </>
                  )}
                  <div className="rounded-xl bg-white p-1">
                    <MB small>{r`W_${i + 1} = F\,d = ${tex(ln.F)} \times ${tex(ln.d)} = ${tex(W[i])}\un{J}`}</MB>
                    <MB small>{r`P_${i + 1} = \dfrac{W_${i + 1}}{t_${i + 1}} = \dfrac{${tex(W[i])}}{${tex(ln.t)}} = ${tex(P[i], 1)}\un{W}`}</MB>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid gap-3 lg:grid-cols-[1fr_1fr_1.25fr]">
            <Dial value={started ? P[0] : 0} max={dialMax} color={COL1} title="استطاعة الرافعة الأولى" />
            <Dial value={started ? P[1] : 0} max={dialMax} color={COL2} title="استطاعة الرافعة الثانية" />
            <div className="overflow-hidden rounded-2xl border border-forest-100">
              <WTGraph lanes={lanes} T={T} />
            </div>
          </div>

          <Callout tone={stronger === -1 ? "lake" : "forest"} title={stronger === -1 ? "تعادل" : `الرافعة ${stronger === 0 ? "الأولى" : "الثانية"} أقوى استطاعة بمقدار ×${fmt(ratio, 2)}`}>
            {reason} <span className="text-forest-700">لاحظ أن الخط الأشدّ ميلاً في المنحنى يعني عملاً أكبر في كل ثانية، أي استطاعة أكبر.</span>
          </Callout>
        </div>
      </LabBox>

      <RealLife
        items={[
          { emoji: "🚰", title: "مضختا ماء", text: "مضختان تملآن الخزان نفسه (عمل متساوٍ): المضخة التي تنهي أسرع تملك استطاعة أكبر." },
          { emoji: "🚗", title: "السيارة على طريق صاعد", text: "عند الصعود تحتاج السيارة إلى استطاعة أكبر لتحافظ على حركتها؛ لذلك يزيد السائق ضغطه على دواسة الوقود." },
          { emoji: "🪜", title: "طالبان على الدرج", text: "كلاهما يصعد $12\\,\\text{m}$ بوزن $500\\,\\text{N}$: الأول في $40\\,\\text{s}$ والثاني في $60\\,\\text{s}$.", math: r`P_1 = \dfrac{6000}{40} = 150\un{W} \;>\; P_2 = \dfrac{6000}{60} = 100\un{W}` },
        ]}
      />

      <MiniCheck
        id="power"
        question="أنجزت آلة عملاً مقداره $600\,\text{J}$ في $10\,\text{s}$. ما استطاعتها؟"
        options={["$60\\,\\text{W}$", "$610\\,\\text{W}$", "$6000\\,\\text{W}$"]}
        correct={0}
        explain="$P=\dfrac{W}{t}=\dfrac{600}{10}=60\,\text{W}$؛ نقسم العمل على الزمن."
      />
    </div>
  );
}
