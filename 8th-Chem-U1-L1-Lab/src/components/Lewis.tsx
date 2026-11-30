import { useId } from 'react'

export type Sides = [number, number, number, number] // top, right, bottom, left

export const SIDE_NAMES = ['أعلى', 'يمين', 'أسفل', 'يسار']

/** Dot slots: two per side */
const slot = (side: number, k: number, half: number) => {
  const off = k === 0 ? -7 : 7
  const d = half
  switch (side) {
    case 0:
      return { x: off, y: -d }
    case 1:
      return { x: d, y: off }
    case 2:
      return { x: off, y: d }
    default:
      return { x: -d, y: off }
  }
}

/** Reference arrangement obeying the lesson's rule: one dot per side first, then pair up. */
export function referenceSides(v: number): Sides {
  const s: Sides = [0, 0, 0, 0]
  if (v === 2) return [2, 0, 0, 0] // He / helium-type pair; Be, Ca accept both
  let left = v
  for (let i = 0; left > 0 && i < 4; i++) {
    s[i] = 1
    left--
  }
  for (let i = 0; left > 0 && i < 4; i++) {
    s[i] = 2
    left--
  }
  return s
}

export function validSides(s: Sides, v: number): boolean {
  const sum = s[0] + s[1] + s[2] + s[3]
  if (sum !== v) return false
  if (s.some((x) => x > 2)) return false
  if (v === 2) return true // two singles or one pair
  if (v <= 4) return Math.max(...s) <= 1
  return Math.min(...s) >= 1
}

interface Props {
  symbol: string
  sides: Sides
  size?: number
  bracketCharge?: string
  onSlotClick?: (side: number) => void
  clickable?: boolean
  color?: string
  /** pulse the sides which can accept more */
  highlight?: boolean[]
}

export function LewisAtom({ symbol, sides, size = 150, bracketCharge, onSlotClick, clickable, color = '#3b82b8', highlight }: Props) {
  const uid = useId().replace(/:/g, '')
  const half = symbol.length > 1 ? 31 : 27
  return (
    <svg viewBox={bracketCharge !== undefined ? "-62 -60 142 120" : "-60 -60 120 120"} width={bracketCharge !== undefined ? size * 1.18 : size} height={size} role="img" aria-label={`تمثيل لويس للعنصر ${symbol}`}>
      <defs>
        <radialGradient id={`ld-${uid}`} cx="35%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#d6ecfb" />
          <stop offset="60%" stopColor={color} />
          <stop offset="100%" stopColor="#25577f" />
        </radialGradient>
      </defs>
      {bracketCharge !== undefined && (
        <g stroke="#305c42" strokeWidth={2.2} fill="none" strokeLinecap="round">
          <path d="M -44 -48 H -52 V 48 H -44" />
          <path d="M 44 -48 H 52 V 48 H 44" />
        </g>
      )}
      <text
        x={0}
        y={9}
        textAnchor="middle"
        fontSize={symbol.length > 1 ? 26 : 30}
        fill="#1f3b2c"
        style={{ fontFamily: 'KaTeX_Main, "Times New Roman", serif' }}
      >
        {symbol}
      </text>
      {bracketCharge !== undefined && bracketCharge !== '' && (
        <text
          x={58}
          y={-38}
          textAnchor="start"
          fontSize={16}
          fill="#1f3b2c"
          style={{ fontFamily: 'KaTeX_Main, "Times New Roman", serif' }}
        >
          {bracketCharge}
        </text>
      )}
      {[0, 1, 2, 3].map((side) => {
        const cnt = sides[side]
        return (
          <g key={side}>
            {clickable && (
              <g onClick={() => onSlotClick?.(side)} style={{ cursor: 'pointer' }}>
                <rect
                  x={(side === 1 ? half : side === 3 ? -half : 0) - (side % 2 === 0 ? 17 : 11)}
                  y={(side === 0 ? -half : side === 2 ? half : 0) - (side % 2 === 0 ? 11 : 17)}
                  width={side % 2 === 0 ? 34 : 22}
                  height={side % 2 === 0 ? 22 : 34}
                  rx={9}
                  fill={highlight?.[side] ? 'rgba(111,171,130,0.25)' : 'rgba(199,224,205,0.35)'}
                  stroke="#9dc8a8"
                  strokeDasharray="3 3"
                />
              </g>
            )}
            {[0, 1].map((k) =>
              k < cnt ? (
                <circle
                  key={k}
                  cx={slot(side, k, half).x}
                  cy={slot(side, k, half).y}
                  r={4.4}
                  fill={`url(#ld-${uid})`}
                  stroke="#25577f"
                  strokeWidth={0.6}
                  pointerEvents="none"
                />
              ) : null,
            )}
          </g>
        )
      })}
    </svg>
  )
}
