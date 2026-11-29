import { useState } from "react";
import { Hand as HandIcon, RotateCcw } from "lucide-react";
import { Btn, Slider } from "../../components/ui";
import { M } from "../../components/Math";
import { SvgDefs, Arrow, SvgMath, SvgTag, Person, C } from "../../components/svgKit";
import { useFrame } from "../../lib/motion";

type Sim = { xa: number; xb: number; va: number; vb: number; push: number; flash: number; maxA: number; maxB: number };
const START: Sim = { xa: 358, xb: 442, va: 0, vb: 0, push: 0, flash: 0, maxA: 0, maxB: 0 };

export default function Skaters() {
  const [F, setF] = useState(60);
  const [mA, setMA] = useState(40);
  const [mB, setMB] = useState(80);
  const [sim, setSim] = useState<Sim>(START);

  useFrame((dt) => {
    setSim((p) => {
      let { xa, xb, va, vb, push, flash, maxA, maxB } = p;
      if (push > 0) {
        const k = 330;
        va -= (F / mA) * k * dt;
        vb += (F / mB) * k * dt;
        push -= dt;
      }
      flash = Math.max(0, flash - dt);
      const fr = Math.exp(-0.12 * dt);
      va *= fr;
      vb *= fr;
      xa += va * dt;
      xb += vb * dt;
      if (xa < 50) { xa = 50; va = 0; }
      if (xb > 750) { xb = 750; vb = 0; }
      maxA = Math.max(maxA, Math.abs(va));
      maxB = Math.max(maxB, Math.abs(vb));
      return { xa, xb, va, vb, push, flash, maxA, maxB };
    });
  });

  const scaleOf = (m: number) => 0.62 + m / 230;
  const sA = scaleOf(mA);
  const sB = scaleOf(mB);
  const g = 252;
  const showArrows = sim.flash > 0;
  const lighterIsA = mA < mB;
  const done = sim.maxA > 0 || sim.maxB > 0;

  return (
    <div className="space-y-4">
      <svg viewBox="0 0 800 300" className="w-full rounded-2xl border border-leaf-200 bg-white" style={{ direction: "ltr" }}>
        <SvgDefs />
        <defs>
          <linearGradient id="ice" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e9f6fb" />
            <stop offset="1" stopColor="#bfe0ee" />
          </linearGradient>
        </defs>
        <rect width="800" height="300" fill="url(#sky)" />
        <rect y={g - 6} width="800" height="60" fill="url(#ice)" />
        <path d={`M0,${g + 12} Q200,${g + 4} 400,${g + 14} T800,${g + 10}`} stroke="#fff" strokeWidth="3" fill="none" opacity="0.8" />
        <ellipse cx={sim.xa} cy={g + 3} rx={30 * sA} ry="4" fill="#1b3120" opacity="0.15" />
        <ellipse cx={sim.xb} cy={g + 3} rx={30 * sB} ry="4" fill="#1b3120" opacity="0.15" />
        <Person x={sim.xa} y={g} dir={1} lean={sim.push > 0 ? 5 : 0} shirt={C.f1} scale={sA} />
        <Person x={sim.xb} y={g} dir={-1} lean={sim.push > 0 ? 5 : 0} shirt={C.f2} skin="#c68a63" hair="#222" scale={sB} />
        <SvgMath x={sim.xa - 10} y={g + 30} tex={`${mA}\\,\\mathrm{kg}`} color={C.f1} size={15} w={90} />
        <SvgMath x={sim.xb + 10} y={g + 30} tex={`${mB}\\,\\mathrm{kg}`} color={C.f2} size={15} w={90} />
        {showArrows && (
          <g>
            <Arrow x={(sim.xa + sim.xb) / 2} y={g - 150} len={-F * 1.1} color={C.f1} thick={9} />
            <Arrow x={(sim.xa + sim.xb) / 2} y={g - 150} len={F * 1.1} color={C.f2} thick={9} />
            <SvgMath x={(sim.xa + sim.xb) / 2 - F * 1.1 - 8} y={g - 150} anchor="end" tex={`\\vec{F}_{BA}=${F}\\,\\mathrm{N}`} color={C.f1} bg="#fff" w={150} size={15} />
            <SvgMath x={(sim.xa + sim.xb) / 2 + F * 1.1 + 8} y={g - 150} anchor="start" tex={`\\vec{F}_{AB}=${F}\\,\\mathrm{N}`} color={C.f2} bg="#fff" w={150} size={15} />
          </g>
        )}
        {!done && <SvgTag x={400} y={36} text="المتزلجان على جليد أملس — اضغط «ادفع»" color="#2f5837" w={330} />}
        {done && (
          <g>
            <rect x="40" y="18" width={sim.maxA * 0.6} height="12" rx="6" fill={C.f1} />
            <rect x={760 - sim.maxB * 0.6} y="18" width={sim.maxB * 0.6} height="12" rx="6" fill={C.f2} />
            <SvgTag x={140} y={52} text="أعلى سرعة للأول" color={C.f1} w={140} size={12} />
            <SvgTag x={660} y={52} text="أعلى سرعة للثاني" color={C.f2} w={140} size={12} />
          </g>
        )}
      </svg>

      <div className="grid gap-3 md:grid-cols-3">
        <Slider label="قوة الدفع" tex="F" value={F} min={20} max={100} step={10} onChange={(v) => { setF(v); setSim(START); }} color="#8a4fa0" />
        <Slider label="كتلة المتزلج A" value={mA} min={30} max={90} step={10} onChange={(v) => { setMA(v); setSim(START); }} color={C.f1} unit="kg" />
        <Slider label="كتلة المتزلج B" value={mB} min={30} max={90} step={10} onChange={(v) => { setMB(v); setSim(START); }} color={C.f2} unit="kg" />
      </div>
      <div className="flex gap-2 flex-wrap">
        <Btn onClick={() => setSim({ ...START, push: 0.3, flash: 1.4 })}><HandIcon size={16} /> ادفع!</Btn>
        <Btn variant="ghost" onClick={() => setSim(START)}><RotateCcw size={16} /> إعادة</Btn>
      </div>
      <div className="rounded-2xl bg-leaf-50 border border-leaf-200 p-4 text-[0.95rem]">
        عندما يدفع A المتزلج B بقوة <M tex={`${F}\\,\\mathrm{N}`} />، يدفع B المتزلج A بقوة <b>مساوية</b> <M tex={`${F}\\,\\mathrm{N}`} /> وعكسها في الجهة، فيتحركان معاً في جهتين متعاكستين.
        {mA === mB ? " كتلتاهما متساويتان، لذا تتساوى حركتاهما." : ` المتزلج الأخفّ (${lighterIsA ? "A" : "B"}) ينطلق أسرع لأن القوة نفسها تحرّك الكتلة الأصغر أكثر.`}
      </div>
    </div>
  );
}
