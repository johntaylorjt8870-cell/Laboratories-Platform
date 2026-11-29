import { useRef, useState } from "react";
import { Play, RotateCcw, Wind } from "lucide-react";
import { Btn, Slider } from "../../components/ui";
import { SvgDefs, Arrow, SvgMath, SvgTag, C } from "../../components/svgKit";
import { useFrame } from "../../lib/motion";

type P = { id: number; x: number; y: number; vx: number; life: number };
type Sim = { x: number; v: number; air: number; run: boolean; parts: P[] };

export default function Balloon() {
  const [level, setLevel] = useState(8);
  const [sim, setSim] = useState<Sim>({ x: 130, v: 0, air: 8, run: false, parts: [] });
  const idRef = useRef(0);

  useFrame((dt) => {
    setSim((p) => {
      if (!p.run) return p;
      let { x, v, air } = p;
      const thrust = air * 10;
      v += (thrust * 3.2 - v * 0.9) * dt;
      x += v * dt;
      if (x > 720) {
        x = 720;
        v = 0;
      }
      air = Math.max(0, air - dt * (0.9 + air * 0.12));
      let parts = p.parts
        .map((q) => ({ ...q, x: q.x + q.vx * dt, life: q.life - dt }))
        .filter((q) => q.life > 0);
      if (air > 0.05) {
        const n = Math.ceil(air / 3);
        const rx = 24 + air * 4.2;
        for (let i = 0; i < n; i++) {
          parts.push({
            id: idRef.current++,
            x: x - rx - 4,
            y: 150 + (Math.random() - 0.5) * 12,
            vx: -(160 + air * 28 + Math.random() * 60),
            life: 0.7 + Math.random() * 0.3,
          });
        }
      }
      if (parts.length > 70) parts = parts.slice(-70);
      return { ...p, x, v, air, parts };
    });
  });

  const thrust = sim.air * 10;
  const rx = 24 + sim.air * 4.2;
  const ry = 16 + sim.air * 3.2;
  const showForces = sim.run && sim.air > 0.4;

  return (
    <div className="space-y-4">
      <svg viewBox="0 0 800 290" className="w-full rounded-2xl border border-leaf-200 bg-white" style={{ direction: "ltr" }}>
        <SvgDefs />
        <defs>
          <radialGradient id="balloon" cx="0.35" cy="0.3" r="0.9">
            <stop offset="0" stopColor="#f5a3b0" />
            <stop offset="1" stopColor="#c9566b" />
          </radialGradient>
        </defs>
        <rect width="800" height="290" fill="url(#sky)" />
        <rect y="256" width="800" height="34" fill="url(#ground)" />
        {/* دعامتان والسلك */}
        <rect x="26" y="96" width="10" height="164" rx="4" fill="#8a6b45" />
        <rect x="764" y="96" width="10" height="164" rx="4" fill="#8a6b45" />
        <line x1="30" y1="104" x2="770" y2="104" stroke="#6b7d70" strokeWidth="3" />
        {/* جزيئات الهواء */}
        {sim.parts.map((q) => (
          <circle key={q.id} cx={q.x} cy={q.y} r={3 + q.life * 4} fill={C.f1} opacity={Math.min(0.75, q.life)} />
        ))}
        {/* البالون */}
        <g>
          <line x1={sim.x} y1="104" x2={sim.x} y2={150 - ry} stroke="#6b7d70" strokeWidth="3" />
          <rect x={sim.x - 12} y="98" width="24" height="12" rx="6" fill="#d98324" />
          <ellipse cx={sim.x} cy="150" rx={rx} ry={ry} fill="url(#balloon)" filter="url(#shadow)" />
          <ellipse cx={sim.x - rx * 0.3} cy={150 - ry * 0.35} rx={rx * 0.22} ry={ry * 0.16} fill="#fff" opacity="0.55" />
          <path d={`M${sim.x - rx},150 l-16,-7 v14 z`} fill="#c9566b" />
        </g>
        {showForces && (
          <g>
            <Arrow x={sim.x} y={150} len={thrust * 1.5 + 12} color={C.f2} thick={9} />
            <SvgMath x={sim.x + thrust * 1.5 + 24} y={150} anchor="start" tex="\vec{F}_{GB}" color={C.f2} bg="#fff" w={90} size={16} />
            <Arrow x={sim.x - rx - 22} y={200} len={-(thrust * 1.5 + 12)} color={C.f1} thick={9} />
            <SvgMath x={sim.x - rx - 22 - thrust * 1.5 - 24} y={200} anchor="end" tex="\vec{F}_{BG}" color={C.f1} bg="#fff" w={90} size={16} />
          </g>
        )}
        {!sim.run && <SvgTag x={400} y={44} text="انفخ البالون ثم اضغط «أفلت»" color="#2f5837" w={250} />}
        {showForces && <SvgTag x={400} y={44} text="البالون يدفع الهواء للخلف ← الهواء يدفع البالون للأمام" color="#2f5837" w={400} />}
      </svg>

      <div className="grid gap-3 md:grid-cols-2 items-center">
        <Slider label="كمية الهواء في البالون" value={level} min={2} max={10} step={1} unit="" color={C.rose} onChange={(v) => { setLevel(v); setSim({ x: 130, v: 0, air: v, run: false, parts: [] }); }} />
        <div className="flex flex-wrap gap-2">
          <Btn onClick={() => setSim({ x: 130, v: 0, air: level, run: true, parts: [] })}><Play size={16} /> أفلت البالون</Btn>
          <Btn variant="ghost" onClick={() => setSim({ x: 130, v: 0, air: level, run: false, parts: [] })}><RotateCcw size={16} /> إعادة</Btn>
        </div>
      </div>

      <div className="rounded-2xl bg-leaf-50 border border-leaf-200 p-4 flex gap-3 items-start">
        <Wind className="text-leaf-600 shrink-0 mt-1" />
        <div className="text-[0.95rem]">
          <b>الفعل:</b> البالون المضغوط يدفع الهواء إلى الخلف (<span className="text-f1 font-semibold">سهم أزرق على الهواء</span>).<br />
          <b>ردّ الفعل:</b> الهواء يدفع البالون إلى الأمام بقوة مساوية (<span className="text-f2 font-semibold">سهم برتقالي على البالون</span>).<br />
          (الرمز <span dir="ltr" className="font-bold">G</span> للهواء و <span dir="ltr" className="font-bold">B</span> للبالون، والرمزان يُقرآن «قوة الأول في الثاني».)<br />
          كلما زاد الهواء زادت القوتان فتزداد سرعة الانطلاق، وعندما يفرغ الهواء تزول القوتان.
        </div>
      </div>
    </div>
  );
}
