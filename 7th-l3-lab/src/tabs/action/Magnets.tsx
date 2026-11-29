import { useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { Btn, Slider } from "../../components/ui";
import { M } from "../../components/Math";
import { SvgDefs, Arrow, SvgMath, SvgTag, C } from "../../components/svgKit";
import { useFrame } from "../../lib/motion";

type Mode = "repel" | "attract";
type Sim = { xa: number; xb: number; va: number; vb: number; run: boolean; active: boolean };

const initial = (mode: Mode): Sim => {
  const gap = mode === "repel" ? 60 : 240;
  return { xa: 400 - (gap / 2 + 50), xb: 400 + (gap / 2 + 50), va: 0, vb: 0, run: false, active: false };
};

const COL_A = C.f1;
const COL_B = C.f2;

function Cart({ x, color, poleOut, mass, side, off }: { x: number; color: string; poleOut: "N" | "S"; mass: number; side: "L" | "R"; off: number }) {
  const ground = 236;
  const ang = (off / 11) * (180 / Math.PI);
  const mx = side === "L" ? x + 22 : x - 50;
  const pole = poleOut;
  return (
    <g>
      <ellipse cx={x} cy={ground + 12} rx="58" ry="5" fill="#1b3120" opacity="0.18" />
      {/* حمولة تمثّل الكتلة */}
      {Array.from({ length: mass }).map((_, k) => (
        <g key={k}>
          <rect x={x - 22} y={158 - (k + 1) * 22} width="44" height="21" rx="4" fill={color} opacity={0.35 + 0.65 * ((k + 1) / mass)} stroke="#fff" strokeWidth="1.5" />
        </g>
      ))}
      <g filter="url(#shadow)">
        <rect x={x - 50} y="158" width="100" height="50" rx="10" fill={color} />
      </g>
      <rect x={x - 50} y="158" width="100" height="10" rx="5" fill="#fff" opacity="0.28" />
      {/* مغناطيس */}
      <rect x={mx} y="172" width="28" height="26" rx="5" fill={pole === "N" ? "#d9534f" : "#3b7fd1"} stroke="#fff" strokeWidth="2" />
      <text x={mx + 14} y="191" textAnchor="middle" fontSize="16" fontWeight="700" fill="#fff" style={{ fontFamily: "'IBM Plex Sans Arabic', sans-serif" }}>
        {pole}
      </text>
      {[-30, 30].map((dx) => (
        <g key={dx} transform={`translate(${x + dx} ${ground - 18})`}>
          <circle r="12" fill="#2b3a2f" />
          <circle r="6" fill="#e7efe4" />
          <g transform={`rotate(${ang})`}>
            <line x1="-6" y1="0" x2="6" y2="0" stroke="#2b3a2f" strokeWidth="2" />
          </g>
        </g>
      ))}
    </g>
  );
}

export default function Magnets() {
  const [mode, setMode] = useState<Mode>("repel");
  const [F, setF] = useState(40);
  const [mA, setMA] = useState(1);
  const [mB, setMB] = useState(1);
  const [sim, setSim] = useState<Sim>(initial("repel"));

  useFrame((dt) => {
    setSim((p) => {
      if (!p.run) return p;
      let { xa, xb, va, vb } = p;
      const gap = xb - xa - 100;
      let active = false;
      const acc = 5;
      if (mode === "repel" && gap < 320) {
        va -= (F / mA) * acc * dt;
        vb += (F / mB) * acc * dt;
        active = true;
      } else if (mode === "attract" && gap > 0) {
        va += (F / mA) * acc * dt;
        vb -= (F / mB) * acc * dt;
        active = true;
      }
      const fr = Math.exp(-0.9 * dt);
      va *= fr;
      vb *= fr;
      xa += va * dt;
      xb += vb * dt;
      if (mode === "attract" && xb - xa - 100 <= 0) {
        const v = (mA * va + mB * vb) / (mA + mB);
        va = vb = v;
        const mid = (xa * mA + xb * mB) / (mA + mB);
        xa = mid - 50;
        xb = mid + 50;
        active = false;
      }
      if (xa < 62) { xa = 62; va = 0; }
      if (xb > 738) { xb = 738; vb = 0; }
      if (xa > 738 - 100) { xa = 638; va = 0; }
      if (xb < 162) { xb = 162; vb = 0; }
      return { ...p, xa, xb, va, vb, active };
    });
  });

  const reset = (m: Mode = mode) => setSim(initial(m));
  const dist = Math.abs(sim.xa - initial(mode).xa);
  const distB = Math.abs(sim.xb - initial(mode).xb);
  const dirA = mode === "repel" ? -1 : 1;
  const len = F * 1.3;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <Btn variant="soft" active={mode === "repel"} onClick={() => { setMode("repel"); reset("repel"); }}>تنافر (قطبان متشابهان)</Btn>
        <Btn variant="soft" active={mode === "attract"} onClick={() => { setMode("attract"); reset("attract"); }}>تجاذب (قطبان مختلفان)</Btn>
      </div>
      <svg viewBox="0 0 800 290" className="w-full rounded-2xl border border-leaf-200 bg-white" style={{ direction: "ltr" }}>
        <SvgDefs />
        <rect width="800" height="290" fill="url(#sky)" />
        <rect y="248" width="800" height="42" fill="url(#ground)" />
        <rect y="248" width="800" height="4" fill="#6aa46a" />
        <Cart x={sim.xa} color={COL_A} poleOut="N" mass={mA} side="L" off={sim.xa} />
        <Cart x={sim.xb} color={COL_B} poleOut={mode === "repel" ? "N" : "S"} mass={mB} side="R" off={sim.xb} />
        {sim.active && (
          <g>
            <Arrow x={sim.xa} y={183} len={dirA * len} color={COL_A} thick={9} />
            <Arrow x={sim.xb} y={183} len={-dirA * len} color={COL_B} thick={9} />
            <SvgMath x={sim.xa + dirA * (len + 12)} y={183} anchor={dirA < 0 ? "end" : "start"} tex={`\\vec{F}_{BA}=${F}\\,\\mathrm{N}`} color={COL_A} bg="#fff" w={150} size={15} />
            <SvgMath x={sim.xb - dirA * (len + 12)} y={183} anchor={dirA < 0 ? "start" : "end"} tex={`\\vec{F}_{AB}=${F}\\,\\mathrm{N}`} color={COL_B} bg="#fff" w={150} size={15} />
          </g>
        )}
        {!sim.run && <SvgTag x={400} y={36} text="اضغط «أطلق» لتشاهد القوتين" color="#2f5837" w={230} />}
        {sim.run && !sim.active && <SvgTag x={400} y={36} text="انتهى تأثير القوتين — تنزلق العربتان حتى تتوقفا" color="#2f5837" w={330} />}
      </svg>

      <div className="grid gap-3 md:grid-cols-3">
        <Slider label="شدّة القوة المغناطيسية" tex="F" value={F} min={20} max={80} step={10} onChange={(v) => { setF(v); reset(); }} color="#8a4fa0" />
        <Slider label="كتلة العربة A" value={mA} min={1} max={4} step={1} onChange={(v) => { setMA(v); reset(); }} color={COL_A} unit="kg" />
        <Slider label="كتلة العربة B" value={mB} min={1} max={4} step={1} onChange={(v) => { setMB(v); reset(); }} color={COL_B} unit="kg" />
      </div>
      <div className="flex flex-wrap gap-2">
        <Btn onClick={() => setSim({ ...initial(mode), run: true })}><Play size={16} /> أطلق</Btn>
        <Btn variant="ghost" onClick={() => reset()}><RotateCcw size={16} /> إعادة</Btn>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-2xl bg-leaf-50 border border-leaf-200 p-4 text-[0.95rem] space-y-1">
          <div className="font-bold text-leaf-800">القاعدة</div>
          <div>قوة A في B: <M tex="\vec{F}_{AB}" /> ، وقوة B في A: <M tex="\vec{F}_{BA}" /></div>
          <div className="text-lg"><M tex={`|\\vec{F}_{AB}| = |\\vec{F}_{BA}| = ${F}\\,\\mathrm{N}`} /></div>
          <div className="text-sm text-leaf-600">لون كل سهم = لون العربة التي <b>تتأثر</b> به. القوتان على جسمين مختلفين فلا تُلغي إحداهما الأخرى!</div>
        </div>
        <div className="rounded-2xl bg-sand-50 border border-sand-200 p-4 text-[0.95rem] space-y-1">
          <div className="font-bold text-leaf-800">لاحظ</div>
          <div>القوتان متساويتان دائماً، لكن العربة الأخفّ تتحرك أكثر.</div>
          <div className="text-sm">إزاحة A: <M tex={`${Math.round(dist / 4)}`} /> وحدة · إزاحة B: <M tex={`${Math.round(distB / 4)}`} /> وحدة</div>
          <div className="text-xs text-leaf-600">جرّب جعل كتلة A تساوي <M tex="1\,\mathrm{kg}" /> وكتلة B تساوي <M tex="4\,\mathrm{kg}" />.</div>
        </div>
      </div>
    </div>
  );
}
