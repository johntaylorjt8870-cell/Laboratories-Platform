import { useMemo } from "react";
import { MODELS, type Model3 } from "@/data/geometry";
import { EL, isLight, colorOf } from "@/data/elements";
import { gradId } from "@/components/ui/AtomDefs";

function project(model: Model3, ax = 0.42, ay = -0.55) {
  const n = model.atoms.length;
  const c = [0, 0, 0];
  model.atoms.forEach((a) => { c[0] += a.p[0] / n; c[1] += a.p[1] / n; c[2] += a.p[2] / n; });
  const cy = Math.cos(ay), sy = Math.sin(ay), cx = Math.cos(ax), sx = Math.sin(ax);
  const pts = model.atoms.map((a) => {
    const x = a.p[0] - c[0], y = a.p[1] - c[1], z = a.p[2] - c[2];
    const x1 = x * cy + z * sy, z1 = -x * sy + z * cy;
    return { x: x1, y: -(y * cx - z1 * sx), z: y * sx + z1 * cx, s: a.s, r: a.r ?? EL.get(a.s)?.rBall ?? 0.55 };
  });
  let R = 0.4;
  pts.forEach((p) => { R = Math.max(R, Math.hypot(p.x, p.y) + p.r); });
  return { pts, R };
}

/** نموذج جزيء مسطّح صغير للاستعمال في الرسوم والبطاقات */
export function MiniMol({
  modelKey, syms, size = 72, labels = false, className,
}: { modelKey?: string; syms?: string[]; size?: number; labels?: boolean; className?: string }) {
  const model: Model3 = useMemo(() => {
    if (modelKey && MODELS[modelKey]) return MODELS[modelKey];
    const list = syms && syms.length ? syms : ["X"];
    // صف أفقي من الكرات المتلامسة
    const rr = list.map((s) => EL.get(s)?.rBall ?? 0.55);
    let x = 0;
    const atoms = list.map((s, i) => {
      const p = x + rr[i];
      x += rr[i] * 2 + 0.05;
      return { s, p: [p, 0, 0] as [number, number, number] };
    });
    return { atoms, bonds: [] };
  }, [modelKey, syms]);

  const { pts, R } = useMemo(() => project(model), [model]);
  const k = 36 / R;
  const bonds = model.bonds;
  const order = pts.map((p, i) => ({ i, z: p.z })).sort((a, b) => a.z - b.z);

  return (
    <svg viewBox="-40 -40 80 80" width={size} height={size} className={className} role="img" aria-hidden="true" direction="ltr">
      {bonds.map(([a, b, o], i) => (
        <line key={i} x1={pts[a].x * k} y1={pts[a].y * k} x2={pts[b].x * k} y2={pts[b].y * k} stroke="#4c6b5c" strokeOpacity={o === 0.5 ? 0.3 : 0.75} strokeWidth={o >= 2 ? 3.4 : 2.4} strokeLinecap="round" />
      ))}
      {order.map(({ i }) => {
        const p = pts[i];
        const r = Math.max(5, p.r * k);
        return (
          <g key={i}>
            <circle cx={p.x * k} cy={p.y * k} r={r} fill={gradId(p.s)} stroke="rgba(15,58,43,0.3)" strokeWidth="0.8" />
            {labels && r > 8 && (
              <text x={p.x * k} y={p.y * k + 0.5} textAnchor="middle" dominantBaseline="central" fontSize={r * 0.95} fontWeight="700" fill={isLight(colorOf(p.s)) ? "#17382c" : "#fff"} style={{ fontFamily: "KaTeX_Main, serif" }}>
                {p.s}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
