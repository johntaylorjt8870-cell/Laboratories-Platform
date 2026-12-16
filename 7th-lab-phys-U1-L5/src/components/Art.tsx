/** عناصر رسم مشتركة: ترس، بكرة، سهم قوة … */

function polar(cx: number, cy: number, r: number, a: number) {
  return `${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`;
}

export function gearPath(cx: number, cy: number, rOut: number, rRoot: number, teeth: number) {
  const step = (Math.PI * 2) / teeth;
  const pts: string[] = [];
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    pts.push(polar(cx, cy, rRoot, a - step * 0.3));
    pts.push(polar(cx, cy, rOut, a - step * 0.17));
    pts.push(polar(cx, cy, rOut, a + step * 0.17));
    pts.push(polar(cx, cy, rRoot, a + step * 0.3));
  }
  return "M" + pts.join("L") + "Z";
}

export function Gear({
  cx,
  cy,
  rOut,
  teeth,
  fill = "#fff",
  opacity = 1,
  duration = 12,
  reverse = false,
  phase = 0,
  hole = true,
}: {
  cx: number;
  cy: number;
  rOut: number;
  teeth: number;
  fill?: string;
  opacity?: number;
  duration?: number;
  reverse?: boolean;
  phase?: number;
  hole?: boolean;
}) {
  const rRoot = rOut * 0.83;
  return (
    <g transform={`rotate(${phase} ${cx} ${cy})`} opacity={opacity}>
      <g
        style={{
          transformOrigin: `${cx}px ${cy}px`,
          animation: `spin-slow ${duration}s linear infinite ${reverse ? "reverse" : "normal"}`,
        }}
      >
        <path d={gearPath(cx, cy, rOut, rRoot, teeth)} fill={fill} />
        {hole && (
          <>
            <circle cx={cx} cy={cy} r={rRoot * 0.62} fill="none" stroke="rgba(16,38,28,.35)" strokeWidth={rOut * 0.07} />
            <circle cx={cx} cy={cy} r={rRoot * 0.22} fill="rgba(16,38,28,.45)" />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <line
                key={i}
                x1={cx + rRoot * 0.22 * Math.cos((i * Math.PI) / 3)}
                y1={cy + rRoot * 0.22 * Math.sin((i * Math.PI) / 3)}
                x2={cx + rRoot * 0.62 * Math.cos((i * Math.PI) / 3)}
                y2={cy + rRoot * 0.62 * Math.sin((i * Math.PI) / 3)}
                stroke="rgba(16,38,28,.3)"
                strokeWidth={rOut * 0.06}
              />
            ))}
          </>
        )}
      </g>
    </g>
  );
}

/** تعريفات مشتركة: رؤوس الأسهم والتدرجات */
export function Defs() {
  return (
    <defs>
      {(
        [
          ["effort", "#d98a2b"],
          ["resist", "#c4553f"],
          ["fulcrum", "#1f6b66"],
          ["sky", "#3b7ea6"],
          ["ink", "#17322a"],
        ] as const
      ).map(([n, c]) => (
        <marker key={n} id={`ah-${n}`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 Z" fill={c} />
        </marker>
      ))}
      <linearGradient id="g-wood" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#d9b27a" />
        <stop offset="1" stopColor="#b98a52" />
      </linearGradient>
      <linearGradient id="g-metal" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#e7edea" />
        <stop offset="1" stopColor="#a9b6b0" />
      </linearGradient>
      <linearGradient id="g-metal-d" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8fa39a" />
        <stop offset="1" stopColor="#5d726a" />
      </linearGradient>
      <linearGradient id="g-resist" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#d9705a" />
        <stop offset="1" stopColor="#b04733" />
      </linearGradient>
      <linearGradient id="g-effort" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#efa94b" />
        <stop offset="1" stopColor="#cf7f1f" />
      </linearGradient>
      <linearGradient id="g-moss" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#6fae8a" />
        <stop offset="1" stopColor="#3b7859" />
      </linearGradient>
      <linearGradient id="g-ground" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#cfe3d4" />
        <stop offset="1" stopColor="#a6cdb2" />
      </linearGradient>
      <filter id="soft-shadow" x="-20%" y="-20%" width="140%" height="150%">
        <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#10261c" floodOpacity="0.22" />
      </filter>
      <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="8" height="8" fill="#e6f1e9" />
        <line x1="0" y1="0" x2="0" y2="8" stroke="#a6cdb2" strokeWidth="3" />
      </pattern>
      <pattern id="grain" width="10" height="6" patternUnits="userSpaceOnUse">
        <path d="M0 3 Q2.500 1 5 3 T10 3" fill="none" stroke="#a87b45" strokeWidth="0.7" opacity=".55" />
      </pattern>
    </defs>
  );
}

/** سهم قوة مع تسمية TeX اختيارية يُرسم من (x1,y1) إلى (x2,y2) */
export function Arrow({
  x1,
  y1,
  x2,
  y2,
  color = "ink",
  width = 4,
  dashed = false,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: "effort" | "resist" | "fulcrum" | "sky" | "ink";
  width?: number;
  dashed?: boolean;
}) {
  const col = { effort: "#d98a2b", resist: "#c4553f", fulcrum: "#1f6b66", sky: "#3b7ea6", ink: "#17322a" }[color];
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke={col}
      strokeWidth={width}
      strokeLinecap="round"
      strokeDasharray={dashed ? "6 5" : undefined}
      markerEnd={`url(#ah-${color})`}
    />
  );
}

/** بكرة مرسومة (قرص + مجرى + محور) */
export function PulleyWheel({ cx, cy, r, spin = 0 }: { cx: number; cy: number; r: number; spin?: number }) {
  return (
    <g filter="url(#soft-shadow)">
      <circle cx={cx} cy={cy} r={r} fill="url(#g-metal)" stroke="#6d817a" strokeWidth="2" />
      <circle cx={cx} cy={cy} r={r * 0.78} fill="none" stroke="#7f938b" strokeWidth="1.5" />
      <g transform={`rotate(${spin} ${cx} ${cy})`}>
        {[0, 60, 120].map((a) => (
          <line
            key={a}
            x1={cx + r * 0.2 * Math.cos((a * Math.PI) / 180)}
            y1={cy + r * 0.2 * Math.sin((a * Math.PI) / 180)}
            x2={cx - r * 0.2 * Math.cos((a * Math.PI) / 180)}
            y2={cy - r * 0.2 * Math.sin((a * Math.PI) / 180)}
            stroke="#5d726a"
            strokeWidth="1"
            opacity="0"
          />
        ))}
        {[0, 72, 144, 216, 288].map((a) => (
          <line
            key={a}
            x1={cx}
            y1={cy}
            x2={cx + r * 0.74 * Math.cos((a * Math.PI) / 180)}
            y2={cy + r * 0.74 * Math.sin((a * Math.PI) / 180)}
            stroke="#8fa39a"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        ))}
      </g>
      <circle cx={cx} cy={cy} r={Math.max(3, r * 0.17)} fill="#2f5f48" stroke="#fff" strokeWidth="1.5" />
    </g>
  );
}

/** صندوق حمل بمقبض */
export function Crate({ x, y, w, h, label, fill = "url(#g-resist)" }: { x: number; y: number; w: number; h: number; label?: string; fill?: string }) {
  return (
    <g filter="url(#soft-shadow)">
      <rect x={x} y={y} width={w} height={h} rx="7" fill={fill} stroke="#7a2a1b" strokeWidth="2" />
      <rect x={x + 6} y={y + 6} width={w - 12} height={h - 12} rx="4" fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="1.5" strokeDasharray="5 4" />
      <line x1={x} y1={y + h / 2} x2={x + w} y2={y + h / 2} stroke="rgba(0,0,0,.14)" strokeWidth="2" />
      {label && (
        <text x={x + w / 2} y={y + h / 2 + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff">
          {label}
        </text>
      )}
    </g>
  );
}

/** يد تسحب/تدفع — رسم مبسط لقبضة */
export function Hand({ x, y, color = "#e8b98f" }: { x: number; y: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx="0" cy="0" r="9" fill={color} stroke="#a8733f" strokeWidth="1.5" />
      <path d="M-5 -2 q5 -6 10 0" fill="none" stroke="#a8733f" strokeWidth="1.2" />
      <path d="M-5 2 q5 -4 10 0" fill="none" stroke="#a8733f" strokeWidth="1.2" />
    </g>
  );
}
