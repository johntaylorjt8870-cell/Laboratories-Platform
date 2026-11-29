import type { ReactNode } from "react";

/** Shared gradients & filters. Include once inside each <svg>. */
export function Defs() {
  return (
    <defs>
      <linearGradient id="gGold" x1="0" x2="1">
        <stop offset="0" stopColor="#fff1b8" />
        <stop offset="0.3" stopColor="#e3b64a" />
        <stop offset="0.6" stopColor="#b7861e" />
        <stop offset="1" stopColor="#f3d27a" />
      </linearGradient>
      <linearGradient id="gGoldV" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff1b8" />
        <stop offset="0.5" stopColor="#d9a73a" />
        <stop offset="1" stopColor="#9a6f12" />
      </linearGradient>
      <linearGradient id="gCopper" x1="0" x2="1">
        <stop offset="0" stopColor="#f6b88a" />
        <stop offset="0.5" stopColor="#b45309" />
        <stop offset="1" stopColor="#f6b88a" />
      </linearGradient>
      <linearGradient id="gGlass" x1="0" x2="1">
        <stop offset="0" stopColor="#dbeafe" stopOpacity="0.85" />
        <stop offset="0.18" stopColor="#ffffff" stopOpacity="0.2" />
        <stop offset="0.5" stopColor="#eff6ff" stopOpacity="0.25" />
        <stop offset="0.85" stopColor="#ffffff" stopOpacity="0.15" />
        <stop offset="1" stopColor="#bfdbfe" stopOpacity="0.85" />
      </linearGradient>
      <linearGradient id="gWood" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#b07a45" />
        <stop offset="0.5" stopColor="#8b5a2b" />
        <stop offset="1" stopColor="#5e3a18" />
      </linearGradient>
      <linearGradient id="gPlastic" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#4b5563" />
        <stop offset="0.45" stopColor="#1f2937" />
        <stop offset="1" stopColor="#030712" />
      </linearGradient>
      <linearGradient id="gGlassRod" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#e0f2fe" />
        <stop offset="0.5" stopColor="#7dd3fc" />
        <stop offset="1" stopColor="#0284c7" />
      </linearGradient>
      <linearGradient id="gWool" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fde8c8" />
        <stop offset="1" stopColor="#d9a86c" />
      </linearGradient>
      <linearGradient id="gSilk" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fce7f3" />
        <stop offset="1" stopColor="#f472b6" />
      </linearGradient>
      <radialGradient id="gSteel" cx="35%" cy="30%" r="75%">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="0.5" stopColor="#cbd5e1" />
        <stop offset="1" stopColor="#64748b" />
      </radialGradient>
      <radialGradient id="gPos" cx="35%" cy="30%" r="75%">
        <stop offset="0" stopColor="#ffe3cf" />
        <stop offset="0.6" stopColor="#e0885a" />
        <stop offset="1" stopColor="#9a4a1f" />
      </radialGradient>
      <radialGradient id="gNeg" cx="35%" cy="30%" r="75%">
        <stop offset="0" stopColor="#dcf5e3" />
        <stop offset="0.6" stopColor="#4f9668" />
        <stop offset="1" stopColor="#1f4a30" />
      </radialGradient>
      <radialGradient id="gNeu" cx="35%" cy="30%" r="75%">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="0.6" stopColor="#cbd5e1" />
        <stop offset="1" stopColor="#64748b" />
      </radialGradient>
      <radialGradient id="gSkin" cx="40%" cy="30%" r="80%">
        <stop offset="0" stopColor="#fde7d0" />
        <stop offset="1" stopColor="#e0a378" />
      </radialGradient>
      <filter id="fShadow" x="-20%" y="-20%" width="140%" height="150%">
        <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#0f2118" floodOpacity="0.22" />
      </filter>
      <filter id="fSoft" x="-20%" y="-20%" width="140%" height="150%">
        <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#0f2118" floodOpacity="0.18" />
      </filter>
      <filter id="fGlow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="3" result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter id="fGlowStrong" x="-80%" y="-80%" width="260%" height="260%">
        <feGaussianBlur stdDeviation="6" result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="b" />
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <marker id="mArrowR" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto" markerUnits="userSpaceOnUse">
        <path d="M0,0 L10,5 L0,10 z" fill="#b91c1c" />
      </marker>
      <marker id="mArrowB" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto" markerUnits="userSpaceOnUse">
        <path d="M0,0 L10,5 L0,10 z" fill="#1d4ed8" />
      </marker>
      <marker id="mArrowG" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto" markerUnits="userSpaceOnUse">
        <path d="M0,0 L10,5 L0,10 z" fill="#356f4a" />
      </marker>
      <pattern id="pGrid" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M20 0 L0 0 0 20" fill="none" stroke="#98c6a6" strokeOpacity="0.25" strokeWidth="1" />
      </pattern>
    </defs>
  );
}

/** A small charge bead (+ / −) */
export function Charge({ x, y, sign, r = 7, opacity = 1 }: { x: number; y: number; sign: "+" | "-" | "0"; r?: number; opacity?: number }) {
  const fill = sign === "+" ? "url(#gPos)" : sign === "-" ? "url(#gNeg)" : "url(#gNeu)";
  return (
    <g opacity={opacity} style={{ transition: "all .4s" }}>
      <circle cx={x} cy={y} r={r} fill={fill} stroke="#0f2118" strokeWidth="0.6" />
      {sign !== "0" && (
        <g stroke="#fff" strokeWidth={Math.max(1.4, r * 0.22)} strokeLinecap="round">
          <line x1={x - r * 0.5} y1={y} x2={x + r * 0.5} y2={y} />
          {sign === "+" && <line x1={x} y1={y - r * 0.5} x2={x} y2={y + r * 0.5} />}
        </g>
      )}
    </g>
  );
}

/** Arabic label with rounded background */
export function Tag({ x, y, children, fill = "#1f3b2b", color = "#fff", size = 11, anchor = "middle" }: { x: number; y: number; children: ReactNode; fill?: string; color?: string; size?: number; anchor?: "start" | "middle" | "end" }) {
  const text = String(children);
  const w = text.length * size * 0.62 + 16;
  const x0 = anchor === "middle" ? x - w / 2 : anchor === "start" ? x : x - w;
  return (
    <g>
      <rect x={x0} y={y - size - 2} width={w} height={size + 10} rx={(size + 10) / 2} fill={fill} opacity="0.92" />
      <text x={anchor === "middle" ? x : anchor === "start" ? x + 8 : x - 8} y={y + 2} textAnchor={anchor} fontSize={size} fontWeight="600" fill={color} fontFamily="IBM Plex Sans Arabic" direction="rtl">
        {text}
      </text>
    </g>
  );
}

/** A horizontal force arrow with a thick body and clean head */
export function ArrowH({ x, y, length, color = "#b91c1c", width = 4 }: { x: number; y: number; length: number; color?: string; width?: number }) {
  const dir = Math.sign(length) || 1;
  const xe = x + length;
  const head = 12 * dir;
  return (
    <g>
      <line x1={x} y1={y} x2={xe - head * 0.6} y2={y} stroke={color} strokeWidth={width} strokeLinecap="round" />
      <polygon points={`${xe},${y} ${xe - head},${y - width * 1.8} ${xe - head},${y + width * 1.8}`} fill={color} />
    </g>
  );
}

/** Rod: plastic (dark) or glass (blue), optional charges along it */
export function Rod({ x, y, angle = -30, kind, sign, length = 150 }: { x: number; y: number; angle?: number; kind: "plastic" | "glass" | "neutral"; sign?: "+" | "-" | "0"; length?: number }) {
  const fill = kind === "plastic" ? "url(#gPlastic)" : kind === "glass" ? "url(#gGlassRod)" : "url(#gSteel)";
  const n = 6;
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`} filter="url(#fSoft)">
      <rect x={-length / 2} y="-9" width={length} height="18" rx="9" fill={fill} />
      <rect x={-length / 2 + 6} y="-6" width={length - 12} height="4" rx="2" fill="#fff" opacity={kind === "plastic" ? 0.12 : 0.5} />
      {sign && sign !== "0" &&
        Array.from({ length: n }).map((_, i) => <Charge key={i} x={-length / 2 + 18 + i * 13} y={0} sign={sign} r={5.5} />)}
    </g>
  );
}

/** Piece of cloth (wool/silk) */
export function Cloth({ x, y, kind, label }: { x: number; y: number; kind: "wool" | "silk"; label?: string }) {
  return (
    <g transform={`translate(${x} ${y})`} filter="url(#fSoft)">
      <path d="M-34 -16 q 12 -14 30 -8 q 18 -8 36 6 q 8 16 -4 28 q -16 10 -34 6 q -20 6 -30 -8 q -8 -14 2 -24z" fill={kind === "wool" ? "url(#gWool)" : "url(#gSilk)"} stroke={kind === "wool" ? "#b8824a" : "#be185d"} strokeWidth="1" />
      {kind === "wool" && [[-18, -4], [-4, 8], [10, -6], [20, 8], [-12, 12]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r="3" fill="none" stroke="#b8824a" strokeWidth="1" opacity="0.6" />)}
      {kind === "silk" && [[-20, 0], [0, 4], [18, -2]].map(([cx, cy], i) => <path key={i} d={`M${cx - 6} ${cy} q 6 -6 12 0`} fill="none" stroke="#fff" strokeWidth="1.2" opacity="0.8" />)}
      {label && (
        <text x="0" y="34" textAnchor="middle" fontSize="10" fill="#1f3b2b" fontFamily="IBM Plex Sans Arabic">
          {label}
        </text>
      )}
    </g>
  );
}

/** Hand pointing finger */
export function Finger({ x, y, rotate = 0 }: { x: number; y: number; rotate?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`} filter="url(#fSoft)">
      <path d="M0 0 q 0 -26 11 -26 q 11 0 11 26 v 26 q 14 -4 24 6 q 8 10 2 26 q -6 14 -24 16 h -24 q -14 -2 -14 -18 v -30 q 0 -10 14 -10z" fill="url(#gSkin)" stroke="#c9733f" strokeWidth="1" />
      <path d="M22 26 q 8 -6 14 2" fill="none" stroke="#c9733f" strokeWidth="1" opacity="0.6" />
    </g>
  );
}

/**
 * Parametric professional electroscope.
 * leaves: divergence angle per leaf (0..50). diskSign/leafSign: charge markers.
 */
export function Electroscope({
  x = 0,
  y = 0,
  scale = 1,
  leaves,
  diskSign = "0",
  leafSign = "0",
  intensity = 1,
  showLabels = false,
}: {
  x?: number;
  y?: number;
  scale?: number;
  leaves: number;
  diskSign?: "+" | "-" | "0";
  leafSign?: "+" | "-" | "0";
  intensity?: number;
  showLabels?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* base */}
      <rect x="-70" y="258" width="140" height="14" rx="5" fill="url(#gWood)" filter="url(#fSoft)" />
      {/* jar back */}
      <path d="M-72 118 h144 a10 10 0 0 1 10 10 v108 a28 28 0 0 1 -28 28 h-108 a28 28 0 0 1 -28 -28 v-108 a10 10 0 0 1 10 -10z" fill="#e8f3fb" opacity="0.55" />
      {/* stem */}
      <rect x="-4" y="92" width="8" height="120" rx="2" fill="url(#gGold)" stroke="#8a6414" strokeWidth="0.6" />
      {/* leaves */}
      <g transform="translate(0 212)">
        <g style={{ transition: "transform .45s cubic-bezier(.34,1.5,.64,1)", transform: `rotate(${-leaves}deg)` }}>
          <path d="M-5 0 h6 q2 0 2 2 v58 q-1 6 -5 6 q-4 0 -5 -6 v-58 q0 -2 2 -2z" fill="url(#gGoldV)" stroke="#8a6414" strokeWidth="0.6" />
          {leafSign !== "0" && [14, 30, 46].map((yy) => <Charge key={yy} x={-1.5} y={yy} sign={leafSign} r={4.2} opacity={intensity} />)}
        </g>
        <g style={{ transition: "transform .45s cubic-bezier(.34,1.5,.64,1)", transform: `rotate(${leaves}deg)` }}>
          <path d="M-1 0 h6 q2 0 2 2 v58 q-1 6 -5 6 q-4 0 -5 -6 v-58 q0 -2 2 -2z" fill="url(#gGoldV)" stroke="#8a6414" strokeWidth="0.6" />
          {leafSign !== "0" && [14, 30, 46].map((yy) => <Charge key={yy} x={1.5} y={yy} sign={leafSign} r={4.2} opacity={intensity} />)}
        </g>
      </g>
      {/* jar front (glass) */}
      <path d="M-72 118 h144 a10 10 0 0 1 10 10 v108 a28 28 0 0 1 -28 28 h-108 a28 28 0 0 1 -28 -28 v-108 a10 10 0 0 1 10 -10z" fill="url(#gGlass)" stroke="#93c5fd" strokeWidth="2" />
      <path d="M-60 135 v100" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity="0.45" />
      <path d="M-48 135 v60" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      {/* stopper */}
      <rect x="-24" y="98" width="48" height="24" rx="5" fill="#7c5a3a" stroke="#4a3419" />
      {/* disk */}
      <g filter="url(#fSoft)">
        <ellipse cx="0" cy="92" rx="52" ry="11" fill="url(#gGold)" stroke="#8a6414" strokeWidth="0.8" />
        <ellipse cx="0" cy="89" rx="40" ry="5" fill="#fff" opacity="0.35" />
      </g>
      {diskSign !== "0" && [-36, -18, 0, 18, 36].map((dx) => <Charge key={dx} x={dx} y={91} sign={diskSign} r={5} opacity={intensity} />)}
      {/* leaf angle arc */}
      {leaves > 2 && (
        <g>
          <path d={`M ${-Math.sin((leaves * Math.PI) / 180) * 40} ${212 + Math.cos((leaves * Math.PI) / 180) * 40} A 40 40 0 0 1 ${Math.sin((leaves * Math.PI) / 180) * 40} ${212 + Math.cos((leaves * Math.PI) / 180) * 40}`} fill="none" stroke="#c9733f" strokeWidth="1.2" strokeDasharray="3 3" />
          <text x="0" y="266" textAnchor="middle" fontSize="11" fontWeight="700" fill="#c9733f" style={{ direction: "ltr" }}>
            {Math.round(leaves * 2)}°
          </text>
        </g>
      )}
      {showLabels && (
        <g>
          <Tag x={92} y={88} anchor="start" size={10}>القرص الناقل</Tag>
          <Tag x={14} y={160} anchor="start" size={10}>الساق الناقلة</Tag>
          <Tag x={30} y={240} anchor="start" size={10}>وريقتان خفيفتان</Tag>
          <Tag x={-88} y={200} anchor="end" size={10}>وعاء زجاجي عازل</Tag>
        </g>
      )}
    </g>
  );
}
