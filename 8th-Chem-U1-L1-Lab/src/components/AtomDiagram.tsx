import { useId, useMemo } from 'react'
import { SHELL_NAMES } from '@/lib/chem'

interface Props {
  shells: number[]
  protons?: number
  neutrons?: number
  /** Show individual p/n particles in the nucleus; otherwise a glowing nucleus with +Z */
  showParticles?: boolean
  chargeLabel?: string
  size?: number
  animate?: boolean
  showShellNames?: boolean
  highlightLast?: boolean
  /** show dashed ghost slots of capacity on each shell */
  emptyShells?: number
  className?: string
}

const CX = 150
const CY = 150
export const orbitR = (i: number, total: number) => {
  const t = Math.max(total, 3)
  const first = 56
  const step = (138 - first) / (t - 1)
  return first + i * Math.min(step, 30)
}

export function AtomDiagram({
  shells,
  protons = 0,
  neutrons = 0,
  showParticles = true,
  chargeLabel,
  size = 320,
  animate = true,
  showShellNames = true,
  highlightLast = false,
  emptyShells = 0,
  className = '',
}: Props) {
  const uid = useId().replace(/:/g, '')
  const count = protons + neutrons
  const nucR = showParticles ? 15 + Math.sqrt(Math.max(count, 1)) * 3.6 : 22
  const total = Math.max(shells.length, emptyShells, 3)

  const particles = useMemo(() => {
    if (!showParticles || count === 0) return []
    const c = nucR / Math.sqrt(count + 1)
    const list: { x: number; y: number; p: boolean; r: number }[] = []
    for (let k = 0; k < count; k++) {
      const rad = c * Math.sqrt(k + 0.5) * 1.02
      const ang = k * 2.399963
      const isP = Math.floor(((k + 1) * protons) / count) > Math.floor((k * protons) / count)
      list.push({ x: CX + rad * Math.cos(ang), y: CY + rad * Math.sin(ang), p: isP, r: Math.max(2.6, c * 0.82) })
    }
    // draw order: shuffle-ish for depth look
    return list
  }, [count, protons, nucR, showParticles])

  const orbitCount = Math.max(shells.length, emptyShells)
  const orbits = Array.from({ length: orbitCount }, (_, i) => i)

  return (
    <svg viewBox="0 0 300 300" width={size} height={size} className={className} role="img" aria-label="نموذج بور للذرة">
      <defs>
        <radialGradient id={`e-${uid}`} cx="35%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#d6ecfb" />
          <stop offset="55%" stopColor="#4f9bd0" />
          <stop offset="100%" stopColor="#2b6a9b" />
        </radialGradient>
        <radialGradient id={`p-${uid}`} cx="35%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#ffd9cf" />
          <stop offset="60%" stopColor="#e2674c" />
          <stop offset="100%" stopColor="#b2412b" />
        </radialGradient>
        <radialGradient id={`n-${uid}`} cx="35%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#f1f4f7" />
          <stop offset="60%" stopColor="#97a4b0" />
          <stop offset="100%" stopColor="#6c7a87" />
        </radialGradient>
        <radialGradient id={`nuc-${uid}`} cx="40%" cy="40%" r="70%">
          <stop offset="0%" stopColor="#ffe3d9" />
          <stop offset="50%" stopColor="#e97a5f" />
          <stop offset="100%" stopColor="#b6452f" />
        </radialGradient>
        <radialGradient id={`halo-${uid}`}>
          <stop offset="0%" stopColor="#e97a5f" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#e97a5f" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx={CX} cy={CY} r={nucR + 22} fill={`url(#halo-${uid})`} />

      {orbits.map((i) => {
        const rr = orbitR(i, total)
        const isLast = highlightLast && i === shells.length - 1
        return (
          <g key={`o-${i}`}>
            <circle
              cx={CX}
              cy={CY}
              r={rr}
              fill={isLast ? 'rgba(111,171,130,0.10)' : 'none'}
              stroke={isLast ? '#3a7350' : '#9dc8a8'}
              strokeWidth={isLast ? 1.8 : 1.2}
              strokeDasharray={shells[i] ? undefined : '3 5'}
            />
            {showShellNames && (
              <g>
                <rect x={CX - 12} y={CY - rr - 8} width={24} height={16} rx={8} fill="#f3f8f4" stroke="#c7e0cd" />
                <text
                  x={CX}
                  y={CY - rr + 4}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="600"
                  fill="#305c42"
                  style={{ fontFamily: 'KaTeX_Main, serif' }}
                >
                  {SHELL_NAMES[i]}
                </text>
              </g>
            )}
          </g>
        )
      })}

      {shells.map((count, i) => {
        if (!count) return null
        const rr = orbitR(i, total)
        const dur = 14 + i * 7
        const dir = i % 2 === 0 ? 'spin-cw' : 'spin-ccw'
        return (
          <g
            key={`el-${i}`}
            style={
              animate
                ? { transformOrigin: `${CX}px ${CY}px`, animation: `${dir} ${dur}s linear infinite` }
                : undefined
            }
          >
            {Array.from({ length: count }, (_, k) => {
              const ang = (k / count) * Math.PI * 2 - Math.PI / 2 + i * 0.45
              const x = CX + rr * Math.cos(ang)
              const y = CY + rr * Math.sin(ang)
              return (
                <g key={k}>
                  <circle cx={x} cy={y} r={8.5} fill="#4f9bd0" opacity={0.18} />
                  <circle cx={x} cy={y} r={5.6} fill={`url(#e-${uid})`} stroke="#25577f" strokeWidth={0.6} />
                </g>
              )
            })}
          </g>
        )
      })}

      {showParticles && count > 0 ? (
        <g>
          <circle cx={CX} cy={CY} r={nucR + 3} fill="#fff" opacity={0.55} />
          {particles.map((pt, i) => (
            <circle
              key={i}
              cx={pt.x}
              cy={pt.y}
              r={pt.r}
              fill={pt.p ? `url(#p-${uid})` : `url(#n-${uid})`}
              stroke={pt.p ? '#8f3321' : '#566370'}
              strokeWidth={0.5}
            />
          ))}
        </g>
      ) : (
        <g>
          <circle cx={CX} cy={CY} r={nucR} fill={`url(#nuc-${uid})`} stroke="#8f3321" strokeWidth={1} />
          <text
            x={CX}
            y={CY + 5}
            textAnchor="middle"
            fontSize="15"
            fontWeight="700"
            fill="white"
            style={{ fontFamily: 'KaTeX_Main, serif' }}
          >
            {protons > 0 ? `+${protons}` : '+'}
          </text>
        </g>
      )}

      {chargeLabel && (
        <g>
          <rect x={236} y={12} width={52} height={26} rx={13} fill="white" stroke="#9dc8a8" />
          <text
            x={262}
            y={30}
            textAnchor="middle"
            fontSize="15"
            fontWeight="700"
            fill="#305c42"
            style={{ fontFamily: 'KaTeX_Main, serif' }}
          >
            {chargeLabel}
          </text>
        </g>
      )}
    </svg>
  )
}

export function Legend({ items }: { items?: ('p' | 'n' | 'e')[] }) {
  const all = items ?? ['p', 'n', 'e']
  const meta = {
    p: { c: '#e2674c', t: 'بروتون (+)' },
    n: { c: '#97a4b0', t: 'نيوترون (0)' },
    e: { c: '#4f9bd0', t: 'إلكترون (−)' },
  } as const
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-leaf-800">
      {all.map((k) => (
        <span key={k} className="inline-flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded-full ring-1 ring-black/10" style={{ background: meta[k].c }} />
          {meta[k].t}
        </span>
      ))}
    </div>
  )
}
