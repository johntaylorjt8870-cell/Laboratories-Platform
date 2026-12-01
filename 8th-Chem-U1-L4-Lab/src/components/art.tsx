import type { ReactNode } from "react";

/* ============================================================
   ألوان الذرّات (نموذج كرات) — هادئة ومتناسقة مع الواجهة
   ============================================================ */
export const ATOMS: Record<string, { light: string; dark: string; text: string; r: number }> = {
  H: { light: "#ffffff", dark: "#cfd9d3", text: "#2c3f37", r: 11 },
  C: { light: "#7a8a83", dark: "#27312d", text: "#ffffff", r: 17 },
  N: { light: "#9cb8f4", dark: "#3d63b8", text: "#ffffff", r: 16 },
  O: { light: "#f8998d", dark: "#cf3f31", text: "#ffffff", r: 16 },
  Mg: { light: "#c4e8bd", dark: "#5ea66a", text: "#16351f", r: 19 },
  S: { light: "#fcebA0", dark: "#d9a914", text: "#4a3606", r: 19 },
  Fe: { light: "#e8b08a", dark: "#9a5a30", text: "#ffffff", r: 19 },
  Zn: { light: "#c7d0e0", dark: "#6b7b94", text: "#ffffff", r: 19 },
  Ca: { light: "#dccff4", dark: "#8a73c4", text: "#ffffff", r: 20 },
  Cl: { light: "#c0eba8", dark: "#5fb845", text: "#16351f", r: 18 },
  Na: { light: "#bfe9f0", dark: "#3a9bb0", text: "#0f3340", r: 19 },
  Al: { light: "#e8ecee", dark: "#8a98a1", text: "#1f2d33", r: 19 },
};

/** يُوضع مرة واحدة في الصفحة: تدرجات وفلاتر مشتركة. */
export function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="ring-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5cae7f" />
          <stop offset="1" stopColor="#246142" />
        </linearGradient>
        <linearGradient id="wa-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#62f28f" />
          <stop offset="1" stopColor="#1aae51" />
        </linearGradient>
        {Object.entries(ATOMS).map(([k, a]) => (
          <radialGradient key={k} id={`atom-${k}`} cx="0.35" cy="0.3" r="0.85">
            <stop offset="0" stopColor={a.light} />
            <stop offset="1" stopColor={a.dark} />
          </radialGradient>
        ))}
        <linearGradient id="glass-g" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="0.5" stopColor="#dff2f6" stopOpacity="0.35" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.7" />
        </linearGradient>
        <linearGradient id="liquid-green" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8ede9f" />
          <stop offset="1" stopColor="#2f9a63" />
        </linearGradient>
        <linearGradient id="flame-blue-g" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#3b6fe0" />
          <stop offset="0.55" stopColor="#6fb1ff" />
          <stop offset="1" stopColor="#d8efff" />
        </linearGradient>
        <linearGradient id="flame-yellow-g" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#f59a1a" />
          <stop offset="0.5" stopColor="#ffc531" />
          <stop offset="1" stopColor="#fff0a8" />
        </linearGradient>
        <linearGradient id="flame-orange-g" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#ee6a1c" />
          <stop offset="0.5" stopColor="#ff9c2a" />
          <stop offset="1" stopColor="#ffe28a" />
        </linearGradient>
        <radialGradient id="glow-white" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="0.35" stopColor="#fffbe0" stopOpacity="0.85" />
          <stop offset="1" stopColor="#fff6c0" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="glow-warm" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffd36b" stopOpacity="0.7" />
          <stop offset="1" stopColor="#ffd36b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="metal-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2f4f3" />
          <stop offset="0.5" stopColor="#b9c3be" />
          <stop offset="1" stopColor="#8e9a95" />
        </linearGradient>
        <linearGradient id="ceramic-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffdf8" />
          <stop offset="1" stopColor="#e3dcc9" />
        </linearGradient>
        <linearGradient id="bench-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9c9a3" />
          <stop offset="1" stopColor="#b9a67c" />
        </linearGradient>
        <filter id="blur-3" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <filter id="blur-6" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <filter id="blur-12" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
      </defs>
    </svg>
  );
}

/** كرة ذرّة مع رمزها. */
export function AtomBall({
  x,
  y,
  el,
  r,
  label = true,
  className,
  style,
}: {
  x: number;
  y: number;
  el: keyof typeof ATOMS | string;
  r?: number;
  label?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  const a = ATOMS[el] ?? ATOMS.C;
  const rr = r ?? a.r;
  return (
    <g className={className} style={style}>
      <circle cx={x} cy={y + rr * 0.9} r={rr * 0.85} fill="#0d2418" opacity="0.08" />
      <circle cx={x} cy={y} r={rr} fill={`url(#atom-${el})`} stroke="rgba(13,36,24,0.18)" strokeWidth="1" />
      <ellipse cx={x - rr * 0.3} cy={y - rr * 0.38} rx={rr * 0.3} ry={rr * 0.18} fill="#fff" opacity="0.5" />
      {label && (
        <text
          x={x}
          y={y + rr * 0.32}
          textAnchor="middle"
          fontSize={Math.max(10, rr * 0.82)}
          fontWeight="700"
          fill={a.text}
          direction="ltr"
        >
          {el}
        </text>
      )}
    </g>
  );
}

/** رابطة بين نقطتين. */
export function Bond({ x1, y1, x2, y2, order = 1, opacity = 1 }: { x1: number; y1: number; x2: number; y2: number; order?: 1 | 2 | 3; opacity?: number }) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = (-dy / len) * 4;
  const ny = (dx / len) * 4;
  const lines = order === 1 ? [0] : order === 2 ? [-1, 1] : [-1.6, 0, 1.6];
  return (
    <g opacity={opacity}>
      {lines.map((k, i) => (
        <line
          key={i}
          x1={x1 + nx * k}
          y1={y1 + ny * k}
          x2={x2 + nx * k}
          y2={y2 + ny * k}
          stroke="#55655e"
          strokeWidth={order === 1 ? 5 : 3}
          strokeLinecap="round"
        />
      ))}
    </g>
  );
}

/** لسان لهب (أصل الرسم عند القاعدة ويمتد للأعلى). */
export function FlameShape({
  x,
  y,
  scale = 1,
  fill = "url(#flame-yellow-g)",
  inner = true,
  flicker = true,
  glow = true,
  glowColor = "url(#glow-warm)",
}: {
  x: number;
  y: number;
  scale?: number;
  fill?: string;
  inner?: boolean;
  flicker?: boolean;
  glow?: boolean;
  glowColor?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {glow && <ellipse cx="0" cy="-34" rx="58" ry="62" fill={glowColor} className="animate-glow" />}
      <g className={flicker ? "animate-flicker origin-bottom-center" : ""}>
        <path d="M0 0C-17 -8 -21 -30 -13 -48C-9 -58 -3 -66 0 -82C5 -66 10 -58 14 -48C22 -30 17 -8 0 0Z" fill={fill} />
        {inner && (
          <path
            d="M0 -2C-9 -7 -11 -19 -7 -29C-4 -35 -1 -40 0 -48C3 -40 6 -35 8 -29C11 -19 8 -7 0 -2Z"
            fill="#fffbe6"
            opacity="0.85"
          />
        )}
      </g>
    </g>
  );
}

/** فقاعات صاعدة. */
export function Bubbles({
  x,
  y,
  width,
  count = 8,
  color = "#ffffff",
  maxR = 5,
  opacity = 0.9,
  duration = 2.4,
}: {
  x: number;
  y: number;
  width: number;
  count?: number;
  color?: string;
  maxR?: number;
  opacity?: number;
  duration?: number;
}) {
  return (
    <g>
      {Array.from({ length: count }).map((_, i) => {
        const px = x + ((i * 53 + 17) % 100) / 100 * width;
        const r = 1.8 + (((i * 37) % 10) / 10) * (maxR - 1.8);
        return (
          <circle
            key={i}
            cx={px}
            cy={y}
            r={r}
            fill={color}
            fillOpacity={opacity}
            stroke="rgba(255,255,255,0.8)"
            strokeWidth="0.8"
            className="animate-rise origin-center-fill"
            style={{ animationDelay: `${(i * 0.37) % duration}s`, animationDuration: `${duration + (i % 3) * 0.5}s` }}
          />
        );
      })}
    </g>
  );
}

/** بطاقة لوحة رسم (إطار موحّد للرسوم). */
export function Stage({
  children,
  viewBox,
  className = "",
  label,
}: {
  children: ReactNode;
  viewBox: string;
  className?: string;
  label: string;
}) {
  return (
    <div className={`overflow-hidden rounded-3xl border border-leaf-200 bg-gradient-to-b from-white to-leaf-50 shadow-inner ${className}`}>
      <svg viewBox={viewBox} className="block h-auto w-full" role="img" aria-label={label}>
        {children}
      </svg>
    </div>
  );
}

/* ============================================================
   رسم الهيرو: دورق يغلي بفقاعات وذرّات تدور
   ============================================================ */
export function HeroArt() {
  return (
    <svg viewBox="0 0 420 340" className="h-auto w-full" role="img" aria-label="دورق مخبري فيه سائل أخضر وفقاعات وذرّات تدور حوله">
      <defs>
        <clipPath id="hero-flask-clip">
          <path d="M184 62h52v58l58 120c8 22-2 30-18 30H144c-16 0-26-8-18-30l58-120z" />
        </clipPath>
        <radialGradient id="hero-bg" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.28" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="210" cy="170" r="165" fill="url(#hero-bg)" />
      <g className="animate-spin-slow" style={{ transformOrigin: "210px 170px" }}>
        <ellipse cx="210" cy="170" rx="178" ry="62" fill="none" stroke="#ffffff" strokeOpacity="0.22" strokeDasharray="3 7" transform="rotate(-24 210 170)" />
        <ellipse cx="210" cy="170" rx="150" ry="52" fill="none" stroke="#ffffff" strokeOpacity="0.2" strokeDasharray="2 8" transform="rotate(32 210 170)" />
      </g>
      {/* ذرّات عائمة */}
      <g className="animate-floaty">
        <AtomBall x={70} y={96} el="Mg" r={24} />
      </g>
      <g className="animate-floaty" style={{ animationDelay: "-1.6s" }}>
        <AtomBall x={352} y={84} el="O" r={20} />
      </g>
      <g className="animate-floaty" style={{ animationDelay: "-3s" }}>
        <AtomBall x={364} y={240} el="C" r={21} />
      </g>
      <g className="animate-floaty" style={{ animationDelay: "-2.2s" }}>
        <AtomBall x={58} y={246} el="H" r={15} />
        <AtomBall x={86} y={262} el="H" r={15} />
        <AtomBall x={54} y={274} el="O" r={18} />
      </g>
      {/* الدورق */}
      <g>
        <ellipse cx="210" cy="296" rx="112" ry="12" fill="#0d2418" opacity="0.22" />
        <path d="M184 62h52v58l58 120c8 22-2 30-18 30H144c-16 0-26-8-18-30l58-120z" fill="url(#glass-g)" stroke="#e9f6ee" strokeWidth="3" />
        <g clipPath="url(#hero-flask-clip)">
          <g className="animate-sway">
            <path d="M100 196q27-14 55 0t55 0 55 0 55 0V300H100z" fill="url(#liquid-green)" />
          </g>
          <path d="M100 206q27-12 55 0t55 0 55 0 55 0" fill="none" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="2" />
          <Bubbles x={150} y={270} width={120} count={14} maxR={6} duration={3} />
          <ellipse cx="170" cy="236" rx="8" ry="40" fill="#ffffff" opacity="0.18" transform="rotate(14 170 236)" />
        </g>
        <rect x="176" y="52" width="68" height="14" rx="7" fill="#f4fbf6" stroke="#e1f2e8" strokeWidth="2" />
        <path d="M192 76v40" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="4" strokeLinecap="round" />
        {/* بخار */}
        <g fill="#ffffff" opacity="0.85">
          <circle cx="204" cy="40" r="6" className="animate-smoke origin-center-fill" />
          <circle cx="218" cy="42" r="5" className="animate-smoke origin-center-fill" style={{ animationDelay: "-1.2s" }} />
          <circle cx="211" cy="44" r="4" className="animate-smoke origin-center-fill" style={{ animationDelay: "-2.2s" }} />
        </g>
      </g>
      {/* جزيئات */}
      <g className="animate-floaty" style={{ animationDelay: "-0.8s" }}>
        <Bond x1={300} y1={146} x2={330} y2={146} order={2} />
        <Bond x1={270} y1={146} x2={300} y2={146} order={2} />
        <AtomBall x={270} y={146} el="O" r={13} />
        <AtomBall x={300} y={146} el="C" r={15} />
        <AtomBall x={330} y={146} el="O" r={13} />
      </g>
    </svg>
  );
}
