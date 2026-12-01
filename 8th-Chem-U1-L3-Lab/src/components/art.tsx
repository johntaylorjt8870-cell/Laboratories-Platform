import { ATOM_COLORS, atomColor } from "@/data/chem";
import { M } from "@/lib/tex";
import { cn } from "@/utils/cn";

/* ----------------------------------------------------------------------------
   رسوم SVG مشتركة: كرات الذرّات، الروابط، الجذور، ولوحة الغلاف
   ------------------------------------------------------------------------- */

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, t: number) => {
  const A = hex(a);
  const B = hex(b);
  return `#${A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join("")}`;
};

/** تعريفات التدرّج الكروي لكل العناصر — تُضمَّن مرة في كل SVG يستخدم الكرات */
export function BallDefs() {
  return (
    <defs>
      {Object.entries(ATOM_COLORS).map(([el, c]) => (
        <radialGradient key={el} id={`ball-${el}`} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor={mix(c.fill, "#ffffff", 0.55)} />
          <stop offset="0.55" stopColor={c.fill} />
          <stop offset="1" stopColor={mix(c.fill, c.stroke, 0.85)} />
        </radialGradient>
      ))}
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
      <filter id="soft-shadow" x="-30%" y="-30%" width="160%" height="170%">
        <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#1c3727" floodOpacity="0.22" />
      </filter>
    </defs>
  );
}

export function Ball({
  x,
  y,
  r,
  el,
  label,
  fillId,
  fs,
  shadow = true,
  className,
  style,
}: {
  x: number;
  y: number;
  r: number;
  el: string;
  label?: string;
  fillId?: string;
  fs?: number;
  shadow?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  const c = atomColor(el);
  return (
    <g className={className} style={style}>
      <circle
        cx={x}
        cy={y}
        r={r}
        fill={`url(#${fillId ?? `ball-${el}`})`}
        stroke={c.stroke}
        strokeWidth={1.4}
        filter={shadow ? "url(#soft-shadow)" : undefined}
      />
      <text
        x={x}
        y={y}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily="KaTeX_Main, serif"
        fontWeight={700}
        fontSize={fs ?? Math.max(10, r * 0.95)}
        fill={c.text}
      >
        {label ?? el}
      </text>
    </g>
  );
}

export function Bond({
  x1,
  y1,
  x2,
  y2,
  w = 6,
  color = "#9fb0a5",
  className,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  w?: number;
  color?: string;
  className?: string;
}) {
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke={color}
      strokeWidth={w}
      strokeLinecap="round"
      className={className}
    />
  );
}

/* ----------------------------------------------------------------------------
   هندسة الجذور الثمانية (نماذج كرة وعصا مبسّطة ثنائية الأبعاد)
   ------------------------------------------------------------------------- */
type Pt = { el: string; x: number; y: number; r: number };
type Geom = { atoms: Pt[]; bonds: Array<[number, number]> };

export const RADICAL_GEOM: Record<string, Geom> = {
  OH: {
    atoms: [
      { el: "O", x: -14, y: 0, r: 22 },
      { el: "H", x: 26, y: 0, r: 13 },
    ],
    bonds: [[0, 1]],
  },
  NH4: {
    atoms: [
      { el: "N", x: 0, y: 0, r: 20 },
      { el: "H", x: -36, y: -32, r: 12 },
      { el: "H", x: 36, y: -32, r: 12 },
      { el: "H", x: -36, y: 32, r: 12 },
      { el: "H", x: 36, y: 32, r: 12 },
    ],
    bonds: [[0, 1], [0, 2], [0, 3], [0, 4]],
  },
  NO3: {
    atoms: [
      { el: "N", x: 0, y: 0, r: 18 },
      { el: "O", x: 0, y: -44, r: 15 },
      { el: "O", x: -39, y: 22, r: 15 },
      { el: "O", x: 39, y: 22, r: 15 },
    ],
    bonds: [[0, 1], [0, 2], [0, 3]],
  },
  CO3: {
    atoms: [
      { el: "C", x: 0, y: 0, r: 18 },
      { el: "O", x: 0, y: -44, r: 15 },
      { el: "O", x: -39, y: 22, r: 15 },
      { el: "O", x: 39, y: 22, r: 15 },
    ],
    bonds: [[0, 1], [0, 2], [0, 3]],
  },
  SO4: {
    atoms: [
      { el: "S", x: 0, y: 0, r: 20 },
      { el: "O", x: 0, y: -46, r: 15 },
      { el: "O", x: 0, y: 46, r: 15 },
      { el: "O", x: -46, y: 0, r: 15 },
      { el: "O", x: 46, y: 0, r: 15 },
    ],
    bonds: [[0, 1], [0, 2], [0, 3], [0, 4]],
  },
  PO4: {
    atoms: [
      { el: "P", x: 0, y: 0, r: 20 },
      { el: "O", x: 0, y: -46, r: 15 },
      { el: "O", x: 0, y: 46, r: 15 },
      { el: "O", x: -46, y: 0, r: 15 },
      { el: "O", x: 46, y: 0, r: 15 },
    ],
    bonds: [[0, 1], [0, 2], [0, 3], [0, 4]],
  },
  HCOO: {
    atoms: [
      { el: "C", x: 0, y: 0, r: 17 },
      { el: "H", x: -38, y: 22, r: 11 },
      { el: "O", x: 0, y: -44, r: 15 },
      { el: "O", x: 40, y: 22, r: 15 },
    ],
    bonds: [[0, 1], [0, 2], [0, 3]],
  },
  CH3COO: {
    atoms: [
      { el: "C", x: -28, y: 0, r: 16 },
      { el: "H", x: -56, y: -28, r: 10 },
      { el: "H", x: -56, y: 28, r: 10 },
      { el: "H", x: -28, y: -44, r: 10 },
      { el: "C", x: 22, y: 0, r: 16 },
      { el: "O", x: 46, y: -32, r: 14 },
      { el: "O", x: 46, y: 32, r: 14 },
    ],
    bonds: [[0, 1], [0, 2], [0, 3], [0, 4], [4, 5], [4, 6]],
  },
};

export function RadicalSvg({
  id,
  chargeLabel,
  className,
  capsule = true,
  animate = true,
  x,
  y,
  width,
  height,
}: {
  id: string;
  chargeLabel: string;
  className?: string;
  capsule?: boolean;
  animate?: boolean;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
}) {
  const g = RADICAL_GEOM[id];
  const xs = g.atoms.flatMap((a) => [a.x - a.r, a.x + a.r]);
  const ys = g.atoms.flatMap((a) => [a.y - a.r, a.y + a.r]);
  const pad = 16;
  const minX = Math.min(...xs) - pad;
  const maxX = Math.max(...xs) + pad;
  const minY = Math.min(...ys) - pad;
  const maxY = Math.max(...ys) + pad;
  const vbX = minX - 6;
  const vbY = minY - 20;
  const w = maxX - minX + 12;
  const h = maxY - minY + 34;
  return (
    <svg
      viewBox={`${vbX} ${vbY} ${w} ${h}`}
      className={cn("diagram", className)}
      x={x}
      y={y}
      width={width}
      height={height}
      role="img"
      aria-label={`نموذج جذر ${id}`}
    >
      <BallDefs />
      {capsule && (
        <rect
          x={minX}
          y={minY}
          width={maxX - minX}
          height={maxY - minY}
          rx={Math.min(40, (maxY - minY) / 2)}
          fill="rgba(198,227,205,0.35)"
          stroke="#6db07f"
          strokeWidth={2}
          className={animate ? "dash-flow" : undefined}
          strokeDasharray="7 7"
        />
      )}
      {g.bonds.map(([a, b], i) => (
        <Bond key={i} x1={g.atoms[a].x} y1={g.atoms[a].y} x2={g.atoms[b].x} y2={g.atoms[b].y} w={6} />
      ))}
      {g.atoms.map((a, i) => (
        <Ball key={i} x={a.x} y={a.y} r={a.r} el={a.el} />
      ))}
      <g>
        <circle
          cx={maxX - 4}
          cy={minY + 4}
          r={15}
          fill={chargeLabel.includes("+") ? "#2f86a3" : "#cf6450"}
          stroke="#fff"
          strokeWidth={2}
        />
        <text
          x={maxX - 4}
          y={minY + 4}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily="KaTeX_Main, serif"
          fontWeight={700}
          fontSize={14}
          fill="#fff"
        >
          {chargeLabel}
        </text>
      </g>
    </svg>
  );
}

/* ----------------------------------------------------------------------------
   لوحة الغلاف: مشهد جزيئي حيّ + شارات KaTeX عائمة
   ------------------------------------------------------------------------- */
export function HeroArt() {
  return (
    <div className="relative mx-auto aspect-[1.28/1] w-full max-w-[520px]" aria-hidden>
      <svg viewBox="0 0 520 406" className="diagram absolute inset-0 h-full w-full">
        <BallDefs />
        <defs>
          <radialGradient id="hero-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.5" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="260" cy="203" r="190" fill="url(#hero-glow)" />
        <circle cx="260" cy="203" r="168" fill="none" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="1.5" strokeDasharray="3 9" />
        <g className="spin-slow" style={{ transformOrigin: "260px 203px", transformBox: "view-box" }}>
          <circle cx="260" cy="203" r="168" fill="none" />
          <circle cx="428" cy="203" r="7" fill="#dff1e3" />
          <circle cx="92" cy="203" r="5" fill="#e9d9ae" />
          <circle cx="260" cy="35" r="5" fill="#bfe3ef" />
        </g>

        {/* جزيء الماء */}
        <g className="floaty" style={{ transformBox: "fill-box" }}>
          <Bond x1={150} y1={118} x2={110} y2={160} w={9} color="#e8f3ea" />
          <Bond x1={150} y1={118} x2={196} y2={160} w={9} color="#e8f3ea" />
          <Ball x={150} y={118} r={36} el="O" fs={30} />
          <Ball x={108} y={162} r={22} el="H" fs={20} />
          <Ball x={198} y={162} r={22} el="H" fs={20} />
        </g>

        {/* زوج أيوني Na+ Cl- */}
        <g className="floaty2">
          <line x1="330" y1="108" x2="398" y2="138" stroke="#fff" strokeOpacity="0.7" strokeWidth="2.5" className="dash-flow" />
          <Ball x={322} y={104} r={26} el="Na" fillId="ball-pos" fs={20} />
          <Ball x={410} y={144} r={34} el="Cl" fillId="ball-neg" fs={26} />
        </g>

        {/* جذر الكبريتات */}
        <g transform="translate(-72 -22)"><g className="floaty" style={{ animationDelay: "-2.2s" }}>
          <rect x="190" y="252" width="186" height="116" rx="46" fill="rgba(255,255,255,0.14)" stroke="#e6f3e9" strokeWidth="2.5" strokeDasharray="7 7" className="dash-flow" />
          <Bond x1={283} y1={310} x2={283} y2={274} w={7} color="#e8f3ea" />
          <Bond x1={283} y1={310} x2={283} y2={346} w={7} color="#e8f3ea" />
          <Bond x1={283} y1={310} x2={243} y2={310} w={7} color="#e8f3ea" />
          <Bond x1={283} y1={310} x2={323} y2={310} w={7} color="#e8f3ea" />
          <Ball x={283} y={310} r={21} el="S" fs={19} />
          <Ball x={283} y={272} r={15} el="O" fs={14} />
          <Ball x={283} y={348} r={15} el="O" fs={14} />
          <Ball x={243} y={310} r={15} el="O" fs={14} />
          <Ball x={323} y={310} r={15} el="O" fs={14} />
        </g></g>
      </svg>

      {/* شارات KaTeX عائمة */}
      <div className="absolute left-[2%] top-[6%] floaty2 rounded-2xl bg-white/90 px-3 py-1.5 text-leaf-900 shadow-lg">
        <M t="\ce{H2O}" />
      </div>
      <div className="absolute right-[3%] top-[2%] floaty rounded-2xl bg-white/90 px-3 py-1.5 text-leaf-900 shadow-lg" style={{ animationDelay: "-1.5s" }}>
        <M t="\ce{NaCl}" />
      </div>
      <div className="absolute bottom-[3%] left-[8%] floaty rounded-2xl bg-white/90 px-3 py-1.5 text-leaf-900 shadow-lg" style={{ animationDelay: "-3s" }}>
        <M t="\ce{Al2(SO4)3}" />
      </div>
      <div className="absolute bottom-[0%] right-[2%] floaty2 rounded-2xl bg-sand-100/95 px-3 py-1.5 text-leaf-900 shadow-lg" style={{ animationDelay: "-4s" }}>
        <M t="(+3)\times 2+(-2)\times 3=0" />
      </div>
    </div>
  );
}
