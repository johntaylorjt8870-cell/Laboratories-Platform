import { ELEMENTS, lighten, darken, colorOf } from "@/data/elements";
import { SYMBOL_SET } from "@/data/periodic";

/** تدرّجات كروية لكل عنصر — تُعرَّف مرة واحدة ويُشار إليها بـ url(#ag-Sym) */
export function AtomDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        {ELEMENTS.map((e) => (
          <radialGradient key={e.sym} id={`ag-${e.sym}`} cx="36%" cy="30%" r="78%">
            <stop offset="0%" stopColor={lighten(e.color, 0.72)} />
            <stop offset="42%" stopColor={e.color} />
            <stop offset="100%" stopColor={darken(e.color, 0.38)} />
          </radialGradient>
        ))}
        <radialGradient id="ag-x" cx="36%" cy="30%" r="78%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor="#b6c4bb" />
          <stop offset="100%" stopColor="#5d7168" />
        </radialGradient>
        <filter id="soft-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3.5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
    </svg>
  );
}

export const gradId = (sym: string) => (SYMBOL_SET.has(sym) && colorOf(sym) !== "#9aa8a0" ? `url(#ag-${sym})` : "url(#ag-x)");

/** كرة ذرّة مسطّحة (SVG) بتدرّج كروي */
export function AtomBall({
  cx, cy, r, sym, label, className, style, stroke = "rgba(15,58,43,0.22)",
}: {
  cx: number; cy: number; r: number; sym: string; label?: string; className?: string; style?: React.CSSProperties; stroke?: string;
}) {
  const light = ["H", "He", "F", "Ag", "S", "Hg"].includes(sym);
  return (
    <g className={className} style={style}>
      <circle cx={cx} cy={cy} r={r} fill={gradId(sym)} stroke={stroke} strokeWidth={Math.max(0.6, r * 0.05)} />
      {label && (
        <text
          x={cx}
          y={cy}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={r * 0.95}
          fontWeight={700}
          fill={light ? "#17382c" : "#ffffff"}
          style={{ fontFamily: "KaTeX_Main, serif", pointerEvents: "none" }}
        >
          {label}
        </text>
      )}
    </g>
  );
}
