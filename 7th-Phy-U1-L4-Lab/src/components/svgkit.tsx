import type { ReactNode } from "react";

/** تعريفات مشتركة (تدرجات/أنماط) — تُرسم مرة واحدة في الصفحة وتُستعمل من كل المشاهد */
export function GlobalDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden focusable="false">
      <defs>
        <linearGradient id="g-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dff0e6" />
          <stop offset="1" stopColor="#fbf8ef" />
        </linearGradient>
        <linearGradient id="g-sky2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e8f3ee" />
          <stop offset="1" stopColor="#f6f3e6" />
        </linearGradient>
        <linearGradient id="g-grass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#86bb9b" />
          <stop offset="1" stopColor="#5fa07e" />
        </linearGradient>
        <linearGradient id="g-soil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d6c49c" />
          <stop offset="1" stopColor="#b9a47a" />
        </linearGradient>
        <linearGradient id="g-crate" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ebc577" />
          <stop offset="1" stopColor="#c8953c" />
        </linearGradient>
        <linearGradient id="g-crate-heavy" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8aa1a8" />
          <stop offset="1" stopColor="#566b73" />
        </linearGradient>
        <linearGradient id="g-metal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e6ede9" />
          <stop offset="1" stopColor="#a9b8b0" />
        </linearGradient>
        <linearGradient id="g-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#58a47e" />
          <stop offset="1" stopColor="#2e6c4e" />
        </linearGradient>
        <linearGradient id="g-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e2f2f8" />
          <stop offset="1" stopColor="#8bbed2" />
        </linearGradient>
        <linearGradient id="g-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a9d6e6" />
          <stop offset="1" stopColor="#5fa6c2" />
        </linearGradient>
        <radialGradient id="g-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff3c4" />
          <stop offset="0.55" stopColor="#f6dd92" />
          <stop offset="1" stopColor="#f6dd92" stopOpacity="0" />
        </radialGradient>
        <pattern id="p-hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="10" stroke="#8f7c52" strokeWidth="1.4" opacity="0.35" />
        </pattern>
        <pattern id="p-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="#2e6c4e" strokeWidth="0.6" opacity="0.18" />
        </pattern>
        <filter id="f-soft" x="-20%" y="-20%" width="140%" height="160%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#0d211a" floodOpacity="0.22" />
        </filter>
        <filter id="f-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>
    </svg>
  );
}

/* ───────────── نص داخل SVG ───────────── */
export function SvgText({
  x,
  y,
  children,
  size = 14,
  fill = "#14302a",
  weight = 600,
  anchor = "middle",
  math,
  opacity,
  rotate,
}: {
  x: number;
  y: number;
  children: ReactNode;
  size?: number;
  fill?: string;
  weight?: number;
  anchor?: "start" | "middle" | "end";
  math?: boolean;
  opacity?: number;
  rotate?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontSize={size}
      fontWeight={weight}
      fill={fill}
      opacity={opacity}
      className={math ? "kx" : undefined}
      transform={rotate ? `rotate(${rotate} ${x} ${y})` : undefined}
      style={math ? undefined : { fontFamily: "'KaTeXNum','IBM Plex Sans Arabic',sans-serif" }}
    >
      {children}
    </text>
  );
}

/** متغير فيزيائي مائل بخط KaTeX مع رمز سفلي اختياري (F₁) */
export function SvgVar({
  x,
  y,
  v,
  sub,
  size = 20,
  fill = "#14302a",
  anchor = "middle",
}: {
  x: number;
  y: number;
  v: string;
  sub?: string;
  size?: number;
  fill?: string;
  anchor?: "start" | "middle" | "end";
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fill={fill} className="kx-i" direction="ltr">
      {v}
      {sub && (
        <tspan dy={size * 0.22} fontSize={size * 0.64} fontStyle="normal" className="kx">
          {sub}
        </tspan>
      )}
    </text>
  );
}

/* ───────────── سهم قوة / متجه ───────────── */
export function Arrow({
  x1,
  y1,
  x2,
  y2,
  color = "#2e6c4e",
  w = 4,
  head = 13,
  dashed,
  opacity = 1,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  w?: number;
  head?: number;
  dashed?: boolean;
  opacity?: number;
}) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 2) return null;
  const ux = dx / len;
  const uy = dy / len;
  const h = Math.min(head, len * 0.7);
  const bx = x2 - ux * h;
  const by = y2 - uy * h;
  const hw = h * 0.52;
  return (
    <g opacity={opacity}>
      <line x1={x1} y1={y1} x2={bx} y2={by} stroke={color} strokeWidth={w} strokeLinecap="round" strokeDasharray={dashed ? "7 6" : undefined} className={dashed ? "anim-dash" : undefined} />
      <polygon points={`${x2},${y2} ${bx - uy * hw},${by + ux * hw} ${bx + uy * hw},${by - ux * hw}`} fill={color} />
    </g>
  );
}

/* ───────────── خط بعد (dimension) ───────────── */
export function Dim({ x1, x2, y, color = "#2e6c4e", children, size = 15 }: { x1: number; x2: number; y: number; color?: string; children?: ReactNode; size?: number }) {
  if (Math.abs(x2 - x1) < 6) return null;
  const dir = Math.sign(x2 - x1);
  return (
    <g>
      <line x1={x1} y1={y - 8} x2={x1} y2={y + 8} stroke={color} strokeWidth={2} strokeLinecap="round" />
      <line x1={x2} y1={y - 8} x2={x2} y2={y + 8} stroke={color} strokeWidth={2} strokeLinecap="round" />
      <line x1={x1 + dir * 2} y1={y} x2={x2 - dir * 2} y2={y} stroke={color} strokeWidth={2} />
      <polygon points={`${x2},${y} ${x2 - dir * 9},${y - 4.5} ${x2 - dir * 9},${y + 4.5}`} fill={color} />
      <polygon points={`${x1},${y} ${x1 + dir * 9},${y - 4.5} ${x1 + dir * 9},${y + 4.5}`} fill={color} />
      {children && (
        <g>
          <rect x={(x1 + x2) / 2 - 38} y={y - 31} width={76} height={22} rx={11} fill="#fff" stroke={color} strokeWidth={1.4} />
          <text x={(x1 + x2) / 2} y={y - 15.5} textAnchor="middle" fontSize={size} fill={color} className="kx" fontWeight={600}>
            {children}
          </text>
        </g>
      )}
    </g>
  );
}

/* ───────────── أرض ───────────── */
export function Ground({ y, x0 = 0, x1 = 800, depth = 60 }: { y: number; x0?: number; x1?: number; depth?: number }) {
  const w = x1 - x0;
  return (
    <g>
      <rect x={x0} y={y} width={w} height={depth} fill="url(#g-soil)" />
      <rect x={x0} y={y} width={w} height={depth} fill="url(#p-hatch)" />
      <rect x={x0} y={y - 5} width={w} height={11} rx={5} fill="url(#g-grass)" />
      <rect x={x0} y={y - 5} width={w} height={3} rx={1.5} fill="#fff" opacity={0.28} />
    </g>
  );
}

/* ───────────── مسطرة أمتار ───────────── */
export function Ruler({ x0, y, px, max, step = 1, fill = "#4d6a60", labelEvery = 1 }: { x0: number; y: number; px: number; max: number; step?: number; fill?: string; labelEvery?: number }) {
  const ticks: ReactNode[] = [];
  for (let v = 0, i = 0; v <= max + 1e-9; v += step, i++) {
    const x = x0 + v * px;
    const major = i % labelEvery === 0;
    ticks.push(
      <g key={v}>
        <line x1={x} y1={y} x2={x} y2={y + (major ? 9 : 5)} stroke={fill} strokeWidth={major ? 1.6 : 1} opacity={0.8} />
        {major && (
          <text x={x} y={y + 22} textAnchor="middle" fontSize={11.5} fill={fill} className="kx">
            {v}
          </text>
        )}
      </g>,
    );
  }
  return (
    <g>
      <line x1={x0} y1={y} x2={x0 + max * px} y2={y} stroke={fill} strokeWidth={1.6} opacity={0.8} />
      {ticks}
    </g>
  );
}

/* ───────────── صندوق ───────────── */
export function Crate({
  x,
  y,
  w = 70,
  h = 56,
  heavy,
  label,
  labelSize = 20,
}: {
  x: number; // منتصف القاعدة
  y: number; // خط القاعدة
  w?: number;
  h?: number;
  heavy?: boolean;
  label?: ReactNode;
  labelSize?: number;
}) {
  const fill = heavy ? "url(#g-crate-heavy)" : "url(#g-crate)";
  const edge = heavy ? "#3d4f56" : "#98702a";
  return (
    <g transform={`translate(${x - w / 2} ${y - h})`} filter="url(#f-soft)">
      <rect width={w} height={h} rx={7} fill={fill} stroke={edge} strokeWidth={2.2} />
      <rect x={6} y={6} width={w - 12} height={h - 12} rx={4} fill="none" stroke={edge} strokeWidth={1.6} opacity={0.55} />
      <line x1={6} y1={6} x2={w - 6} y2={h - 6} stroke={edge} strokeWidth={1.6} opacity={0.4} />
      <line x1={w - 6} y1={6} x2={6} y2={h - 6} stroke={edge} strokeWidth={1.6} opacity={0.4} />
      {label && (
        <g>
          <rect x={w / 2 - 22} y={h / 2 - 15} width={44} height={30} rx={8} fill="#fff" opacity={0.92} />
          <text x={w / 2} y={h / 2 + labelSize * 0.34} textAnchor="middle" fontSize={labelSize} fill="#14302a" className="kx" fontWeight={700}>
            {label}
          </text>
        </g>
      )}
    </g>
  );
}

/* ───────────── شخصية عامل ───────────── */
const SKIN = "#f0c7a0";
const HAIR = "#3b2a20";
const SHIRT = "#2e6c4e";
const SHIRT_D = "#245640";
const PANTS = "#34505c";
const PANTS_D = "#27404a";
const SHOE = "#1f2d33";

export function Worker({
  x,
  y,
  s = 1,
  flip,
  lean = 0,
  hand,
  phase,
  helmet = true,
  bag,
}: {
  x: number;
  y: number;
  s?: number;
  flip?: boolean;
  lean?: number; // 0..1 ميل إلى الأمام
  hand?: [number, number]; // موضع اليدين نسبة إلى القدمين (الاتجاه إلى الأمام موجب)
  phase?: number; // طور المشي
  helmet?: boolean;
  bag?: boolean;
}) {
  const H: [number, number] = [0, -52];
  const S: [number, number] = [lean * 24, -94 + lean * 5];
  const head: [number, number] = [S[0] + 4 + lean * 5, S[1] - 17];
  const hnd: [number, number] = hand ?? [S[0] + 7, -56];
  const hnd2: [number, number] = [hnd[0] - 3, hnd[1] + 3];
  const sw = phase === undefined ? 0 : Math.sin(phase) * 16;
  const lift = phase === undefined ? 0 : Math.max(0, Math.cos(phase)) * 5;
  const lift2 = phase === undefined ? 0 : Math.max(0, -Math.cos(phase)) * 5;
  const ff: [number, number] = [8 + sw + lean * 4, -lift];
  const bf: [number, number] = [-8 - sw - lean * 30, -lift2];
  const knee = (a: [number, number], b: [number, number], k = 7): [number, number] => [(a[0] + b[0]) / 2 + k, (a[1] + b[1]) / 2];
  const arm = (to: [number, number]) => {
    const mx = (S[0] + to[0]) / 2;
    const my = (S[1] + to[1]) / 2 + 9;
    return `M${S[0]} ${S[1]} Q${mx} ${my} ${to[0]} ${to[1]}`;
  };
  const k1 = knee(H, ff, 6);
  const k2 = knee(H, bf, 8);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx={lean * 10} cy={1} rx={30} ry={4.5} fill="#0d211a" opacity={0.16} />
      {/* الذراع البعيدة */}
      <path d={arm(hnd2)} fill="none" stroke={SHIRT_D} strokeWidth={9} />
      <circle cx={hnd2[0]} cy={hnd2[1]} r={4.8} fill={SKIN} />
      {/* الساق الخلفية */}
      <path d={`M${H[0]} ${H[1]} L${k2[0]} ${k2[1]} L${bf[0]} ${bf[1]}`} fill="none" stroke={PANTS_D} strokeWidth={12} />
      <ellipse cx={bf[0] + 5} cy={bf[1] - 1} rx={9} ry={4.5} fill={SHOE} />
      {/* الساق الأمامية */}
      <path d={`M${H[0]} ${H[1]} L${k1[0]} ${k1[1]} L${ff[0]} ${ff[1]}`} fill="none" stroke={PANTS} strokeWidth={12} />
      <ellipse cx={ff[0] + 5} cy={ff[1] - 1} rx={9} ry={4.5} fill={SHOE} />
      {/* الجذع */}
      <path d={`M${H[0]} ${H[1]} L${S[0]} ${S[1]}`} fill="none" stroke={SHIRT} strokeWidth={25} />
      {bag && <rect x={S[0] - 20} y={S[1] + 4} width={11} height={30} rx={5} fill="#d9604a" />}
      {/* العنق والرأس */}
      <path d={`M${S[0]} ${S[1] - 6} L${head[0]} ${head[1] + 7}`} stroke={SKIN} strokeWidth={8} fill="none" />
      <circle cx={head[0]} cy={head[1]} r={11.5} fill={SKIN} />
      <path d={`M${head[0] - 11.5} ${head[1] - 1} A11.5 11.5 0 0 1 ${head[0] + 11} ${head[1] - 3} Q${head[0]} ${head[1] - 9} ${head[0] - 11.5} ${head[1] - 1}Z`} fill={helmet ? "#e8b94a" : HAIR} />
      {helmet && <rect x={head[0] - 13} y={head[1] - 5.5} width={26} height={4} rx={2} fill="#c8953c" />}
      <circle cx={head[0] + 5} cy={head[1] + 1} r={1.5} fill="#2a1d15" />
      {/* الذراع القريبة */}
      <path d={arm(hnd)} fill="none" stroke={SHIRT} strokeWidth={9.5} />
      <circle cx={hnd[0]} cy={hnd[1]} r={5} fill={SKIN} />
    </g>
  );
}

/* ───────────── سيارة جانبية (تتجه إلى اليمين) ───────────── */
export function CarSide({ x, y, s = 1, wheel = 0, body = "url(#g-body)" }: { x: number; y: number; s?: number; wheel?: number; body?: string }) {
  const Wheel = ({ cx }: { cx: number }) => (
    <g transform={`translate(${cx} -15)`}>
      <circle r={19} fill="#1f2d33" />
      <g transform={`rotate(${wheel})`}>
        <circle r={11} fill="#cfd9d4" />
        {[0, 72, 144, 216, 288].map((a) => (
          <line key={a} x1={0} y1={0} x2={0} y2={-10} stroke="#7d908a" strokeWidth={3} transform={`rotate(${a})`} />
        ))}
        <circle r={3.2} fill="#7d908a" />
      </g>
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#f-soft)">
      <ellipse cx={0} cy={1} rx={100} ry={5} fill="#0d211a" opacity={0.18} />
      <path
        d="M-92 -20 L-92 -38 Q-90 -44 -78 -46 L-52 -48 Q-42 -68 -22 -70 L28 -70 Q46 -68 56 -50 L82 -45 Q96 -42 97 -30 L97 -20 Z"
        fill={body}
        stroke="#1c4634"
        strokeWidth={2.2}
      />
      <path d="M-42 -50 Q-34 -64 -20 -64 L-2 -64 L-2 -50 Z" fill="url(#g-glass)" stroke="#1c4634" strokeWidth={1.6} />
      <path d="M6 -64 L26 -64 Q38 -62 46 -50 L6 -50 Z" fill="url(#g-glass)" stroke="#1c4634" strokeWidth={1.6} />
      <line x1={2} y1={-62} x2={2} y2={-22} stroke="#1c4634" strokeWidth={1.4} opacity={0.5} />
      <rect x={90} y={-38} width={8} height={7} rx={3} fill="#ffe08a" />
      <rect x={-94} y={-38} width={6} height={8} rx={3} fill="#e86a52" />
      <rect x={-8} y={-38} width={12} height={3} rx={1.5} fill="#1c4634" opacity={0.6} />
      <circle cx={-56} cy={-15} r={23} fill="#1c4634" opacity={0.85} />
      <circle cx={56} cy={-15} r={23} fill="#1c4634" opacity={0.85} />
      <Wheel cx={-56} />
      <Wheel cx={56} />
    </g>
  );
}

/* ───────────── مساعد: غيمة صغيرة ───────────── */
export function Cloud({ x, y, s = 1, o = 0.9 }: { x: number; y: number; s?: number; o?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} fill="#fff">
      <ellipse cx={0} cy={0} rx={30} ry={12} />
      <ellipse cx={-16} cy={-7} rx={16} ry={11} />
      <ellipse cx={8} cy={-11} rx={19} ry={13} />
    </g>
  );
}
