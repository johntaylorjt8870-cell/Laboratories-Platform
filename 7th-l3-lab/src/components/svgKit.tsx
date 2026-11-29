import type { ReactNode } from "react";
import { katexHtml } from "./Math";
import { useCruise } from "../lib/motion";

export const C = {
  f1: "#2f7fb0",
  f2: "#d98324",
  res: "#8a4fa0",
  rose: "#c9566b",
  leaf: "#4e8a50",
  leafDark: "#2f5837",
  ink: "#1f2f24",
  teal: "#1f8a8a",
};

/** تعريفات مشتركة (تدرجات وظلال) */
export function SvgDefs() {
  return (
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#dff0e4" />
        <stop offset="1" stopColor="#fbf6e6" />
      </linearGradient>
      <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8fbf7f" />
        <stop offset="0.12" stopColor="#b79c6a" />
        <stop offset="1" stopColor="#8d7547" />
      </linearGradient>
      <linearGradient id="crate" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#6aa46a" />
        <stop offset="1" stopColor="#3b6f40" />
      </linearGradient>
      <linearGradient id="hill1" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#bcdcc0" />
        <stop offset="1" stopColor="#d9ebd6" />
      </linearGradient>
      <radialGradient id="sun" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#fff3b8" stopOpacity="1" />
        <stop offset="0.45" stopColor="#ffe9a0" stopOpacity="0.55" />
        <stop offset="1" stopColor="#ffe9a0" stopOpacity="0" />
      </radialGradient>
      <filter id="shadow" x="-20%" y="-20%" width="140%" height="160%">
        <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#1b3120" floodOpacity="0.28" />
      </filter>
      <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="8" stroke="#8a4fa0" strokeWidth="2" opacity="0.45" />
      </pattern>
      <pattern id="hatchRose" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="8" stroke="#c9566b" strokeWidth="2.4" opacity="0.55" />
      </pattern>
    </defs>
  );
}

/** تسمية رياضية (KaTeX) داخل SVG */
export function SvgMath({
  x,
  y,
  tex,
  w = 130,
  h = 32,
  anchor = "middle",
  color = C.ink,
  size = 17,
  bg,
}: {
  x: number;
  y: number;
  tex: string;
  w?: number;
  h?: number;
  anchor?: "start" | "middle" | "end";
  color?: string;
  size?: number;
  bg?: string;
}) {
  const left = anchor === "middle" ? x - w / 2 : anchor === "start" ? x : x - w;
  const justify = anchor === "middle" ? "center" : anchor === "start" ? "flex-start" : "flex-end";
  return (
    <foreignObject x={left} y={y - h / 2} width={w} height={h} style={{ overflow: "visible" }}>
      <div
        dir="ltr"
        style={{ display: "flex", alignItems: "center", justifyContent: justify, height: "100%", color, fontSize: size }}
      >
        <span
          style={{
            background: bg,
            borderRadius: 8,
            padding: bg ? "1px 7px" : 0,
            whiteSpace: "nowrap",
            unicodeBidi: "isolate",
          }}
          dangerouslySetInnerHTML={{ __html: katexHtml(tex) }}
        />
      </div>
    </foreignObject>
  );
}

/** وسم نصي عربي على شكل حبة */
export function SvgTag({
  x,
  y,
  text,
  color = C.leafDark,
  fill = "#ffffff",
  size = 14,
  w,
}: {
  x: number;
  y: number;
  text: string;
  color?: string;
  fill?: string;
  size?: number;
  w?: number;
}) {
  const width = w ?? text.length * (size * 0.62) + 24;
  return (
    <g>
      <rect x={x - width / 2} y={y - size * 1.05} width={width} height={size * 2.1} rx={size * 1.05} fill={fill} stroke={color} strokeWidth="1.5" opacity="0.96" />
      <text x={x} y={y + size * 0.36} textAnchor="middle" fontSize={size} fontWeight="600" fill={color} direction="rtl">
        {text}
      </text>
    </g>
  );
}

/** سهم قوة: يبدأ من نقطة التأثير (x,y) وطوله len (موجب = يمين) */
export function Arrow({
  x,
  y,
  len,
  color,
  thick = 9,
  halo = true,
  dashed = false,
}: {
  x: number;
  y: number;
  len: number;
  color: string;
  thick?: number;
  halo?: boolean;
  dashed?: boolean;
}) {
  const L = Math.abs(len);
  if (L < 3) return <circle cx={x} cy={y} r={thick * 0.7} fill={color} />;
  const d = Math.sign(len);
  const head = Math.min(26, L * 0.6);
  const hw = thick * 0.95 + 5;
  const bodyEnd = x + d * (L - head + 3);
  const tip = `${x + d * L},${y} ${x + d * (L - head)},${y - hw} ${x + d * (L - head)},${y + hw}`;
  return (
    <g>
      {halo && (
        <>
          <line x1={x} y1={y} x2={bodyEnd} y2={y} stroke="#fff" strokeWidth={thick + 6} strokeLinecap="round" />
          <polygon points={tip} fill="#fff" stroke="#fff" strokeWidth="6" strokeLinejoin="round" />
        </>
      )}
      <line
        x1={x}
        y1={y}
        x2={bodyEnd}
        y2={y}
        stroke={color}
        strokeWidth={thick}
        strokeLinecap="round"
        strokeDasharray={dashed ? "10 7" : undefined}
      />
      <polygon points={tip} fill={color} stroke={color} strokeWidth="2" strokeLinejoin="round" />
      <circle cx={x} cy={y} r={thick * 0.62} fill={color} stroke="#fff" strokeWidth="2" />
    </g>
  );
}

function Layer({ off, speed, period, children }: { off: number; speed: number; period: number; children: ReactNode }) {
  const t = (((-(off * speed)) % period) + period) % period;
  return (
    <g>
      <g transform={`translate(${t - period} 0)`}>{children}</g>
      <g transform={`translate(${t} 0)`}>{children}</g>
    </g>
  );
}

function Tree({ x, s = 1 }: { x: number; s?: number }) {
  return (
    <g transform={`translate(${x} 249) scale(${s})`}>
      <rect x="-5" y="-48" width="10" height="48" rx="3" fill="#8a6b45" />
      <circle cx="0" cy="-66" r="27" fill="#6aa46a" />
      <circle cx="-16" cy="-52" r="18" fill="#5c9760" />
      <circle cx="17" cy="-54" r="19" fill="#78b074" />
    </g>
  );
}

/** الجسم (عربة) مع عجلات تدور بحسب الإزاحة */
export function Trolley({ cx = 400, off = 0, tilt = 0 }: { cx?: number; off?: number; tilt?: number }) {
  const ang = (off / 15) * (180 / Math.PI);
  const wheel = (x: number) => (
    <g transform={`translate(${x} 235)`}>
      <circle r="16" fill="#2b3a2f" />
      <circle r="9" fill="#e7efe4" />
      <g transform={`rotate(${ang})`}>
        <line x1="-9" y1="0" x2="9" y2="0" stroke="#2f5837" strokeWidth="2.5" />
        <line x1="0" y1="-9" x2="0" y2="9" stroke="#2f5837" strokeWidth="2.5" />
      </g>
      <circle r="2.8" fill="#2f5837" />
    </g>
  );
  return (
    <g transform={`rotate(${tilt} ${cx} 235)`}>
      <ellipse cx={cx} cy="251" rx="82" ry="6" fill="#1b3120" opacity="0.2" />
      <g filter="url(#shadow)">
        <rect x={cx - 72} y="166" width="144" height="62" rx="12" fill="url(#crate)" />
      </g>
      <rect x={cx - 72} y="166" width="144" height="12" rx="6" fill="#86bb85" opacity="0.8" />
      <line x1={cx - 72} y1="198" x2={cx + 72} y2="198" stroke="#2f5837" strokeWidth="1.5" opacity="0.5" />
      <line x1={cx - 36} y1="178" x2={cx - 36} y2="228" stroke="#2f5837" strokeWidth="1.5" opacity="0.35" />
      <line x1={cx + 36} y1="178" x2={cx + 36} y2="228" stroke="#2f5837" strokeWidth="1.5" opacity="0.35" />
      {wheel(cx - 44)}
      {wheel(cx + 44)}
    </g>
  );
}

/** مشهد متحرك بطبقات متفاوتة السرعة (Parallax) */
export function MotionStage({
  vTarget,
  children,
  tilt = 0,
  showTrolley = true,
}: {
  vTarget: number;
  children?: ReactNode;
  tilt?: number;
  showTrolley?: boolean;
}) {
  const { off } = useCruise(vTarget);
  return (
    <svg viewBox="0 0 800 340" className="w-full rounded-2xl border border-leaf-200 bg-white" style={{ direction: "ltr" }}>
      <SvgDefs />
      <rect width="800" height="340" fill="url(#sky)" />
      <circle cx="660" cy="62" r="70" fill="url(#sun)" />
      <circle cx="660" cy="62" r="22" fill="#ffe08a" />
      <Layer off={off} speed={0.05} period={800}>
        <g fill="#fff" opacity="0.85">
          <g transform="translate(120 60)"><ellipse cx="0" cy="0" rx="42" ry="13" /><ellipse cx="22" cy="-10" rx="26" ry="14" /><ellipse cx="-20" cy="-6" rx="22" ry="11" /></g>
          <g transform="translate(470 92)"><ellipse cx="0" cy="0" rx="36" ry="11" /><ellipse cx="18" cy="-9" rx="22" ry="12" /></g>
          <g transform="translate(730 40)"><ellipse cx="0" cy="0" rx="30" ry="9" /><ellipse cx="12" cy="-7" rx="18" ry="10" /></g>
        </g>
      </Layer>
      <Layer off={off} speed={0.16} period={800}>
        <path d="M0,249 L0,196 C90,150 190,160 290,192 S470,228 580,184 S740,160 800,196 L800,249 Z" fill="url(#hill1)" />
      </Layer>
      <Layer off={off} speed={0.42} period={800}>
        <Tree x={90} s={0.9} />
        <Tree x={330} s={1.1} />
        <Tree x={560} s={0.8} />
        <Tree x={730} s={1} />
      </Layer>
      <rect x="0" y="249" width="800" height="91" fill="url(#ground)" />
      <rect x="0" y="249" width="800" height="5" fill="#6aa46a" opacity="0.9" />
      <Layer off={off} speed={1} period={100}>
        <g fill="#6f5b36" opacity="0.5">
          <ellipse cx="18" cy="278" rx="9" ry="3" />
          <ellipse cx="64" cy="300" rx="14" ry="4" />
          <rect x="40" y="266" width="22" height="3" rx="1.5" />
          <rect x="0" y="318" width="30" height="3" rx="1.5" />
          <rect x="70" y="284" width="16" height="3" rx="1.5" />
        </g>
      </Layer>
      {showTrolley && <Trolley off={off} tilt={tilt} />}
      {children}
    </svg>
  );
}

/** شخص مبسّط يشدّ حبلاً. dir=1 يواجه اليمين، dir=-1 يواجه اليسار */
export function Person({
  x,
  y,
  dir,
  lean = 0,
  shirt,
  skin = "#e8b98f",
  hair = "#3b2a1e",
  scale = 1,
}: {
  x: number;
  y: number;
  dir: 1 | -1;
  lean?: number;
  shirt: string;
  skin?: string;
  hair?: string;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${dir * scale} ${scale}) rotate(${-lean})`}>
      <path d="M0,-44 Q-12,-22 -22,-1" stroke="#33493a" strokeWidth="10" strokeLinecap="round" fill="none" />
      <path d="M2,-44 Q14,-24 12,-2" stroke="#3f5a46" strokeWidth="10" strokeLinecap="round" fill="none" />
      <ellipse cx="-25" cy="1" rx="9" ry="4" fill="#222" />
      <ellipse cx="16" cy="1" rx="9" ry="4" fill="#222" />
      <line x1="0" y1="-44" x2="4" y2="-90" stroke={shirt} strokeWidth="22" strokeLinecap="round" />
      <line x1="4" y1="-84" x2="40" y2="-72" stroke={shirt} strokeWidth="9" strokeLinecap="round" />
      <circle cx="42" cy="-71" r="5.5" fill={skin} />
      <circle cx="7" cy="-111" r="12" fill={skin} />
      <path d="M-5,-113 Q-2,-127 10,-122 Q19,-119 19,-111 Q10,-118 -5,-113Z" fill={hair} />
      <circle cx="12" cy="-110" r="1.6" fill="#222" />
    </g>
  );
}

/** نابض (ربيعة) أفقي: يمتدّ من x1 إلى x2 بعدد ملفات coils */
export function SpringCoil({ x1, x2, y, coils = 9, color = "#6b7d70", amp = 11 }: { x1: number; x2: number; y: number; coils?: number; color?: string; amp?: number }) {
  const n = coils * 2;
  const step = (x2 - x1) / n;
  let d = `M${x1},${y}`;
  for (let i = 0; i < n; i++) {
    const px = x1 + step * (i + 0.5);
    const py = y + (i % 2 === 0 ? -amp : amp);
    d += ` L${px},${py}`;
  }
  d += ` L${x2},${y}`;
  return <path d={d} fill="none" stroke={color} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />;
}

/** كفّ يد تشدّ (دائرة جلدية وأصابع مبسّطة) */
export function Hand({ x, y, dir, color = "#e8b98f" }: { x: number; y: number; dir: 1 | -1; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${dir} 1)`}>
      <rect x="-4" y="-9" width="30" height="18" rx="8" fill={color} stroke="#c99a70" strokeWidth="1.5" />
      <rect x="-18" y="-6" width="18" height="12" rx="5" fill="#f4f8f2" stroke="#c7dfc2" />
    </g>
  );
}
