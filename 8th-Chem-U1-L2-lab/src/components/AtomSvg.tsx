import { useId } from "react";
import { shellsFor } from "../lib/chem";

export const shellR = (i: number) => 26 + 18 * i;

interface Props {
  z: number;
  /** عدد الإلكترونات (للأيونات) — الافتراضي = z */
  e?: number;
  size?: number;
  showVacancies?: boolean;
  valenceOnly?: boolean;
  spin?: boolean;
  /** أظهر مدارات الذرّة المتعادلة كأشباح عند فقد سوية */
  ghost?: boolean;
  className?: string;
}

export function AtomSvg({ z, e, size = 300, showVacancies = false, valenceOnly = false, spin = true, ghost = true, className = "" }: Props) {
  const uid = useId().replace(/:/g, "");
  const ne = e ?? z;
  const shells = shellsFor(ne);
  const neutral = shellsFor(z);
  const nShells = Math.max(shells.length, ghost ? neutral.length : 0, 1);
  const half = shellR(nShells - 1) + 14;
  const er = (6 * (2 * half)) / size;
  const lastIdx = shells.length - 1;

  return (
    <svg viewBox={`${-half} ${-half} ${half * 2} ${half * 2}`} width={size} height={size} className={className} role="img" aria-label="نموذج بور للذرّة">
      <defs>
        <radialGradient id={`nuc${uid}`} cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#5fae82" />
          <stop offset="60%" stopColor="#2e6f4a" />
          <stop offset="100%" stopColor="#1d3b2b" />
        </radialGradient>
        <radialGradient id={`val${uid}`} cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#ffe08a" />
          <stop offset="100%" stopColor="#e9a912" />
        </radialGradient>
        <radialGradient id={`inn${uid}`} cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#9fd2b5" />
          <stop offset="100%" stopColor="#3a7853" />
        </radialGradient>
        <filter id={`glow${uid}`} x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation={er * 0.55} result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* المدارات */}
      {Array.from({ length: nShells }).map((_, i) => {
        const has = i < shells.length;
        const isLast = i === lastIdx;
        const dim = valenceOnly && !isLast;
        return (
          <circle
            key={i}
            r={shellR(i)}
            fill="none"
            stroke={has ? (isLast ? "#e0a82a" : "#9cc5aa") : "#b9d3c1"}
            strokeWidth={isLast && has ? 1.4 : 1}
            strokeDasharray={has ? undefined : "3 4"}
            opacity={dim ? 0.25 : has ? 0.9 : 0.55}
          />
        );
      })}

      {/* الإلكترونات */}
      {shells.map((k, i) => {
        const isLast = i === lastIdx;
        const cap = i === 0 ? 2 : 8;
        const slots = isLast && showVacancies ? cap : k;
        const dim = valenceOnly && !isLast;
        const r = shellR(i);
        const dur = 26 + i * 12;
        const dir = i % 2 === 0 ? 1 : -1;
        const base = -90 + i * 17;
        return (
          <g key={i} opacity={dim ? 0.22 : 1}>
            {spin && <animateTransform attributeName="transform" type="rotate" from="0 0 0" to={`${360 * dir} 0 0`} dur={`${dur}s`} repeatCount="indefinite" />}
            {Array.from({ length: slots }).map((_, j) => {
              const a = ((base + (360 * j) / slots) * Math.PI) / 180;
              const x = r * Math.cos(a);
              const y = r * Math.sin(a);
              const filled = j < k;
              if (!filled) {
                return <circle key={j} cx={x} cy={y} r={er} fill="none" stroke="#e0a82a" strokeWidth={1} strokeDasharray="2 2" opacity={0.85} />;
              }
              return isLast ? (
                <circle key={j} cx={x} cy={y} r={er} fill={`url(#val${uid})`} stroke="#b4821a" strokeWidth={0.6} filter={`url(#glow${uid})`} />
              ) : (
                <circle key={j} cx={x} cy={y} r={er} fill={`url(#inn${uid})`} stroke="#2e5f43" strokeWidth={0.5} />
              );
            })}
          </g>
        );
      })}

      {/* النواة */}
      <circle r={17} fill={`url(#nuc${uid})`} stroke="#10241a" strokeWidth={0.8} />
      <text y={3.6} textAnchor="middle" className="kx" fill="#fff" fontSize={10.5} fontWeight={700}>
        {`+${z}`}
      </text>
    </svg>
  );
}
