import { useId, useMemo } from "react";
import type { Focus } from "@/data/elements";
import { cn } from "@/utils/cn";

/** توزيع إلكترونات مبسّط للرسم فقط (صحيح حتى Z=20، تقريبي بعد ذلك). */
export function shellsFor(e: number): number[] {
  const caps = e <= 20 ? [2, 8, 8, 2] : [2, 8, 18, 32];
  const out: number[] = [];
  let left = e;
  for (const c of caps) {
    if (left <= 0) break;
    const t = Math.min(c, left);
    out.push(t);
    left -= t;
  }
  return out;
}

export interface NucleonPt {
  x: number;
  y: number;
  proton: boolean;
}

export function nucleusLayout(p: number, n: number) {
  const t = Math.max(1, p + n);
  const rn = Math.min(15, Math.max(4, 56 / (1.9 * Math.sqrt(t))));
  const c = rn * 1.9;
  const pts: NucleonPt[] = [];
  for (let i = 0; i < t; i++) {
    const r = c * Math.sqrt(i);
    const th = i * 2.399963;
    const isP = Math.floor(((i + 1) * p) / t) > Math.floor((i * p) / t);
    pts.push({ x: r * Math.cos(th), y: r * Math.sin(th), proton: isP });
  }
  const R = pts.reduce((m, q) => Math.max(m, Math.hypot(q.x, q.y)), 0) + rn;
  return { pts, rn, R };
}

interface Props {
  protons: number;
  neutrons: number;
  electrons?: number;
  animate?: boolean;
  focus?: Focus;
  showVoid?: boolean;
  labels?: boolean;
  mode?: "full" | "nucleus";
  speed?: number;
  className?: string;
  onPick?: (k: Exclude<Focus, null>) => void;
}

export default function AtomViz({
  protons,
  neutrons,
  electrons,
  animate = true,
  focus = null,
  showVoid = false,
  labels = false,
  mode = "full",
  speed = 1,
  className,
  onPick,
}: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const e = electrons ?? protons;
  const { pts, rn, R } = useMemo(() => nucleusLayout(protons, neutrons), [protons, neutrons]);
  const shells = useMemo(() => shellsFor(e), [e]);

  const base = Math.max(R + 30, 72);
  const S = shells.length;
  const step = S > 1 ? Math.min(40, (186 - base) / (S - 1)) : 0;

  const vb = mode === "nucleus" ? R + 18 : 200;
  const viewBox = mode === "nucleus" ? `${200 - vb} ${200 - vb} ${vb * 2} ${vb * 2}` : "0 0 400 400";

  const vis = (k: "proton" | "neutron" | "electron") => {
    if (!focus) return 1;
    if (focus === "space") return 0.3;
    if (focus === "nucleus") return k === "electron" ? 0.18 : 1;
    return focus === k ? 1 : 0.16;
  };
  const glow = (k: "proton" | "neutron" | "electron") =>
    focus === k
      ? `drop-shadow(0 0 7px ${k === "proton" ? "#e0604e" : k === "neutron" ? "#7f8f88" : "#3a84c6"})`
      : focus === "nucleus" && k !== "electron"
        ? "drop-shadow(0 0 5px #e0604e88)"
        : undefined;

  const pick = (k: Exclude<Focus, null>) => (onPick ? () => onPick(k) : undefined);
  const cur = onPick ? "cursor-pointer" : "";
  const play = animate ? "running" : "paused";

  return (
    <svg
      viewBox={viewBox}
      className={cn("h-auto w-full select-none", className)}
      role="img"
      aria-label={`نموذج ذرّة: ${protons} بروتونات و${neutrons} نيوترونات و${e} إلكترونات`}
    >
      <defs>
        <radialGradient id={`${uid}p`} cx=".35" cy=".3" r=".85">
          <stop offset="0" stopColor="#ffc2b6" />
          <stop offset=".5" stopColor="#e0604e" />
          <stop offset="1" stopColor="#a9382a" />
        </radialGradient>
        <radialGradient id={`${uid}n`} cx=".35" cy=".3" r=".85">
          <stop offset="0" stopColor="#eef3f1" />
          <stop offset=".5" stopColor="#92a39b" />
          <stop offset="1" stopColor="#5a6c64" />
        </radialGradient>
        <radialGradient id={`${uid}e`} cx=".35" cy=".3" r=".85">
          <stop offset="0" stopColor="#cfe8ff" />
          <stop offset=".5" stopColor="#3a84c6" />
          <stop offset="1" stopColor="#1d5286" />
        </radialGradient>
        <radialGradient id={`${uid}h`}>
          <stop offset="0" stopColor="#e0604e" stopOpacity=".34" />
          <stop offset=".7" stopColor="#e0604e" stopOpacity=".1" />
          <stop offset="1" stopColor="#e0604e" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}v`}>
          <stop offset="0" stopColor="#5b9bd5" stopOpacity="0" />
          <stop offset=".55" stopColor="#5b9bd5" stopOpacity=".06" />
          <stop offset="1" stopColor="#5b9bd5" stopOpacity=".24" />
        </radialGradient>
      </defs>

      {/* الفراغ حول النواة */}
      {mode === "full" && (
        <g
          className={cur}
          onClick={pick("space")}
          style={{ opacity: focus && focus !== "space" ? 0.55 : 1, transition: "opacity .3s" }}
        >
          <circle
            cx="200"
            cy="200"
            r="192"
            fill={showVoid || focus === "space" ? `url(#${uid}v)` : "transparent"}
            stroke={showVoid || focus === "space" ? "#5b9bd5" : "#9cc7a8"}
            strokeOpacity={showVoid || focus === "space" ? 0.7 : 0.45}
            strokeDasharray="5 7"
            strokeWidth="1.6"
            className={showVoid || focus === "space" ? "dash-flow" : ""}
          />
        </g>
      )}

      {/* المدارات والإلكترونات */}
      {mode === "full" &&
        shells.map((cnt, k) => {
          const r = base + k * step;
          const dur = (9 + k * 5) / speed;
          return (
            <g
              key={k}
              className="orbit"
              style={
                {
                  "--dur": `${dur}s`,
                  transformOrigin: "200px 200px",
                  animationDirection: k % 2 ? "reverse" : "normal",
                  animationPlayState: play,
                  opacity: vis("electron"),
                  transition: "opacity .3s",
                  filter: glow("electron"),
                } as React.CSSProperties
              }
            >
              <circle cx="200" cy="200" r={r} fill="none" stroke="#9cc7a8" strokeOpacity=".7" strokeWidth="1.2" strokeDasharray="2 5" />
              {Array.from({ length: cnt }).map((_, j) => {
                const a = (2 * Math.PI * j) / cnt + k * 0.7;
                const ex = 200 + r * Math.cos(a);
                const ey = 200 + r * Math.sin(a);
                return (
                  <g
                    key={j}
                    className={cn("counter-orbit", cur)}
                    onClick={pick("electron")}
                    style={
                      {
                        "--dur": `${dur}s`,
                        animationDirection: k % 2 ? "normal" : "reverse",
                        animationPlayState: play,
                      } as React.CSSProperties
                    }
                  >
                    <circle cx={ex} cy={ey} r="9.5" fill={`url(#${uid}e)`} stroke="#1d5286" strokeWidth=".8" />
                    <rect x={ex - 4} y={ey - 0.9} width="8" height="1.8" rx=".9" fill="#fff" />
                  </g>
                );
              })}
            </g>
          );
        })}

      {/* النواة */}
      <g onClick={pick("nucleus")} className={cur}>
        <circle cx="200" cy="200" r={R + 14} fill={`url(#${uid}h)`} style={{ opacity: focus === "nucleus" ? 1 : 0.85 }} />
      </g>
      <g transform="translate(200 200)">
        {pts.map((q, i) => {
          const k = q.proton ? "proton" : "neutron";
          return (
            <g
              key={i}
              className={cn("nucleon", cur)}
              onClick={(ev) => {
                ev.stopPropagation();
                onPick?.(k);
              }}
              style={{
                animationDelay: `${-((i * 0.37) % 2.4)}s`,
                animationPlayState: play,
                opacity: vis(k),
                transition: "opacity .3s",
                filter: glow(k),
              }}
            >
              <circle cx={q.x} cy={q.y} r={rn} fill={`url(#${uid}${q.proton ? "p" : "n"})`} stroke={q.proton ? "#8e2c20" : "#4c5d55"} strokeWidth={rn > 7 ? 0.9 : 0.5} strokeOpacity=".7" />
              {q.proton && rn >= 6.5 && (
                <>
                  <rect x={q.x - rn * 0.42} y={q.y - rn * 0.07} width={rn * 0.84} height={rn * 0.14} rx={rn * 0.07} fill="#fff" />
                  <rect x={q.x - rn * 0.07} y={q.y - rn * 0.42} width={rn * 0.14} height={rn * 0.84} rx={rn * 0.07} fill="#fff" />
                </>
              )}
            </g>
          );
        })}
      </g>

      {/* بطاقات التسمية */}
      {labels && mode === "full" && (
        <g fontSize="13" fontWeight="600">
          <Callout x={62} y={34} w={96} text="النواة (+)" color="#a5361f" bg="#fdeeea" tx={200 - R * 0.62} ty={200 - R * 0.62} />
          <Callout x={338} y={34} w={112} text="إلكترون (−)" color="#1f5a90" bg="#eaf3fb" tx={200 + base * 0.7} ty={200 - base * 0.7} />
          <Callout x={200} y={382} w={196} text="فراغ يشكّل معظم الحجم" color="#2d5b42" bg="#e2efe5" tx={200} ty={200 + base + step * (S - 1) + 12} />
        </g>
      )}
    </svg>
  );
}

function Callout({
  x,
  y,
  w,
  text,
  color,
  bg,
  tx,
  ty,
}: {
  x: number;
  y: number;
  w: number;
  text: string;
  color: string;
  bg: string;
  tx: number;
  ty: number;
}) {
  return (
    <g>
      <line x1={x} y1={y + 12} x2={tx} y2={ty} stroke={color} strokeWidth="1.4" strokeOpacity=".7" />
      <circle cx={tx} cy={ty} r="3.4" fill={color} />
      <rect x={x - w / 2} y={y - 13} width={w} height="26" rx="13" fill={bg} stroke={color} strokeOpacity=".5" />
      <text x={x} y={y + 5} textAnchor="middle" fill={color}>
        {text}
      </text>
    </g>
  );
}
