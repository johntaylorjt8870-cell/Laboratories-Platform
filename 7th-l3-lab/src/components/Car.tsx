import { SvgDefs } from "./svgKit";

/** سيارة تقف على الأرض عند y=ground ويمكن أن تدور عجلاتها */
export function Car({ x, ground = 249, off = 0, color = "#c9566b" }: { x: number; ground?: number; off?: number; color?: string }) {
  const ang = (off / 22) * (180 / Math.PI);
  const wheel = (cx: number) => (
    <g transform={`translate(${cx} 0)`}>
      <circle r="22" fill="#2b3a2f" />
      <circle r="12" fill="#dfe8dd" />
      <g transform={`rotate(${ang})`}>
        <line x1="-12" y1="0" x2="12" y2="0" stroke="#4b5d51" strokeWidth="3" />
        <line x1="0" y1="-12" x2="0" y2="12" stroke="#4b5d51" strokeWidth="3" />
      </g>
      <circle r="3.5" fill="#4b5d51" />
    </g>
  );
  return (
    <g transform={`translate(${x} ${ground - 22})`}>
      <ellipse cx="113" cy="22" rx="120" ry="7" fill="#1b3120" opacity="0.2" />
      <g filter="url(#shadow)">
        <path d="M0,0 L0,-30 Q2,-44 18,-46 L50,-50 Q66,-76 96,-78 L150,-78 Q178,-74 192,-48 L210,-44 Q226,-38 226,-18 L226,0 Z" fill={color} />
      </g>
      <path d="M62,-52 Q72,-68 94,-68 L116,-68 L116,-50Z" fill="#dff0f4" />
      <path d="M126,-68 L150,-68 Q166,-64 176,-50 L126,-50Z" fill="#dff0f4" />
      <rect x="208" y="-32" width="18" height="8" rx="4" fill="#ffe08a" />
      <rect x="0" y="-26" width="8" height="8" rx="3" fill="#f27c7c" />
      {wheel(52)}
      {wheel(178)}
    </g>
  );
}

export { SvgDefs };
