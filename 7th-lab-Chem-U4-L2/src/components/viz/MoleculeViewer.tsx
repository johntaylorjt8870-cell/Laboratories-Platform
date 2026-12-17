import { useEffect, useMemo, useRef, useState } from "react";
import type { Model3, V3 } from "@/data/geometry";
import { EL, colorOf, mix, isLight } from "@/data/elements";
import { gradId } from "@/components/ui/AtomDefs";
import { cn } from "@/utils/cn";

interface Props {
  model: Model3;
  mode?: "ball" | "space";
  labels?: boolean;
  auto?: boolean;
  className?: string;
  /** يُستدعى عند أول تفاعل (سحب) */
  onInteract?: () => void;
  ariaLabel?: string;
  /** إخفاء الظل والمنصّة */
  flat?: boolean;
}

const W = 420;
const H = 300;

function rotate(p: V3, ax: number, ay: number): V3 {
  const cy = Math.cos(ay), sy = Math.sin(ay);
  const x1 = p[0] * cy + p[2] * sy;
  const z1 = -p[0] * sy + p[2] * cy;
  const cx = Math.cos(ax), sx = Math.sin(ax);
  return [x1, p[1] * cx - z1 * sx, p[1] * sx + z1 * cx];
}

export function MoleculeViewer({ model, mode = "ball", labels = true, auto = true, className, onInteract, ariaLabel, flat }: Props) {
  const [rot, setRot] = useState({ ax: 0.38, ay: -0.55 });
  const [dragging, setDragging] = useState(false);
  const [picked, setPicked] = useState<number | null>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const interacted = useRef(false);

  // إعادة ضبط الاختيار عند تغيّر النموذج
  useEffect(() => setPicked(null), [model]);

  // تدوير تلقائي
  useEffect(() => {
    if (!auto || dragging) return;
    let raf = 0;
    let prev = performance.now();
    const tick = (t: number) => {
      const dt = Math.min(48, t - prev);
      prev = t;
      setRot((r) => ({ ax: r.ax, ay: r.ay + dt * 0.00055 }));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [auto, dragging]);

  const geo = useMemo(() => {
    const n = model.atoms.length;
    const c: V3 = [0, 0, 0];
    model.atoms.forEach((a) => { c[0] += a.p[0] / n; c[1] += a.p[1] / n; c[2] += a.p[2] / n; });
    const radiusOf = (i: number) => {
      const a = model.atoms[i];
      const e = EL.get(a.s);
      if (mode === "space") return a.r ? a.r * 1.75 : e?.rVdw ?? 1.6;
      return a.r ?? e?.rBall ?? 0.55;
    };
    const centered = model.atoms.map((a) => [a.p[0] - c[0], a.p[1] - c[1], a.p[2] - c[2]] as V3);
    let R = 0.5;
    centered.forEach((p, i) => { R = Math.max(R, Math.hypot(p[0], p[1], p[2]) + radiusOf(i)); });
    const scale = Math.min(128 / R, mode === "space" ? 62 : 74);
    return { centered, R, scale, radiusOf };
  }, [model, mode]);

  const { centered, R, scale, radiusOf } = geo;
  const D = Math.max(R * 5, 9);

  const items = useMemo(() => {
    const rp = centered.map((p) => rotate(p, rot.ax, rot.ay));
    const f = rp.map((p) => D / (D - p[2]));
    const sx = rp.map((p, i) => W / 2 + p[0] * f[i] * scale);
    const sy = rp.map((p, i) => H / 2 - 6 - p[1] * f[i] * scale);
    const list: { t: "a" | "b"; z: number; i: number }[] = [];
    rp.forEach((p, i) => list.push({ t: "a", z: p[2], i }));
    if (mode === "ball") model.bonds.forEach((b, i) => list.push({ t: "b", z: (rp[b[0]][2] + rp[b[1]][2]) / 2, i }));
    list.sort((a, b) => a.z - b.z);
    return { rp, f, sx, sy, list };
  }, [centered, rot, scale, D, mode, model.bonds]);

  const onDown = (e: React.PointerEvent) => {
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
    last.current = { x: e.clientX, y: e.clientY };
    setDragging(true);
    if (!interacted.current) { interacted.current = true; onInteract?.(); }
  };
  const onMove = (e: React.PointerEvent) => {
    if (!last.current) return;
    const dx = e.clientX - last.current.x;
    const dy = e.clientY - last.current.y;
    last.current = { x: e.clientX, y: e.clientY };
    setRot((r) => ({ ax: r.ax + dy * 0.011, ay: r.ay + dx * 0.011 }));
  };
  const onUp = () => { last.current = null; setDragging(false); };
  const onKey = (e: React.KeyboardEvent) => {
    const k = e.key;
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(k)) return;
    e.preventDefault();
    setRot((r) => ({
      ax: r.ax + (k === "ArrowUp" ? -0.2 : k === "ArrowDown" ? 0.2 : 0),
      ay: r.ay + (k === "ArrowLeft" ? -0.2 : k === "ArrowRight" ? 0.2 : 0),
    }));
    if (!interacted.current) { interacted.current = true; onInteract?.(); }
  };

  const bondEl = (bi: number) => {
    const [a, b, order] = model.bonds[bi];
    const cxa = items.sx[a], cya = items.sy[a], cxb = items.sx[b], cyb = items.sy[b];
    const clen = Math.hypot(cxb - cxa, cyb - cya);
    if (clen < 0.5) return null;
    // تقصير الرابطة لتبدأ من سطح الكرة فلا تغطّي رمز الذرّة
    const ra = radiusOf(a) * items.f[a] * scale;
    const rb = radiusOf(b) * items.f[b] * scale;
    const fac = Math.max(0.3, Math.min(order === 0.5 ? 0.9 : 0.8, (clen - 6) / (ra + rb)));
    const ux = (cxb - cxa) / clen, uy = (cyb - cya) / clen;
    const xa = cxa + ux * ra * fac, ya = cya + uy * ra * fac, xb = cxb - ux * rb * fac, yb = cyb - uy * rb * fac;
    const dx = xb - xa, dy = yb - ya;
    const len = Math.hypot(dx, dy);
    if (len < 0.5) return null;
    const avgF = (items.f[a] + items.f[b]) / 2;
    const nx = -dy / len, ny = dx / len;
    const ca = mix(colorOf(model.atoms[a].s), "#7f978a", 0.55);
    const cb = mix(colorOf(model.atoms[b].s), "#7f978a", 0.55);
    if (order === 0.5) {
      return <line key={`b${bi}`} x1={xa} y1={ya} x2={xb} y2={yb} stroke="#7f978a" strokeOpacity={0.45} strokeWidth={Math.max(0.8, 0.05 * scale * avgF)} />;
    }
    const base = 0.17 * scale * avgF;
    const d = 0.2 * scale * avgF;
    const offs = order === 1 ? [0] : order === 3 ? [-d * 1.1, 0, d * 1.1] : [-d / 2, d / 2];
    const w = order === 1 ? base : order === 3 ? base * 0.5 : base * 0.62;
    const mx = (xa + xb) / 2, my = (ya + yb) / 2;
    return (
      <g key={`b${bi}`} strokeLinecap="round">
        {offs.map((o, k) => {
          const ox = nx * o, oy = ny * o;
          const dashed = order === 1.5 && k === 1;
          const dash = dashed ? `${w * 1.6} ${w * 1.4}` : undefined;
          return (
            <g key={k}>
              <line x1={xa + ox} y1={ya + oy} x2={xb + ox} y2={yb + oy} stroke="#2c4a3c" strokeOpacity={0.35} strokeWidth={w + 1.8} strokeDasharray={dash} />
              <line x1={xa + ox} y1={ya + oy} x2={mx + ox} y2={my + oy} stroke={ca} strokeWidth={w} strokeDasharray={dash} />
              <line x1={mx + ox} y1={my + oy} x2={xb + ox} y2={yb + oy} stroke={cb} strokeWidth={w} strokeDasharray={dash} />
            </g>
          );
        })}
      </g>
    );
  };

  const pickedAtom = picked !== null ? model.atoms[picked] : null;

  return (
    <div
      className={cn(
        "relative select-none overflow-hidden rounded-3xl border border-forest-100 bg-[radial-gradient(ellipse_at_50%_35%,#ffffff_0%,#eaf6ef_55%,#d6ebde_100%)]",
        className
      )}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className={cn("block h-auto w-full touch-none", dragging ? "cursor-grabbing" : "cursor-grab")}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onKeyDown={onKey}
        tabIndex={0}
        role="img"
        aria-label={ariaLabel ?? "نموذج ثلاثي الأبعاد قابل للتدوير بالسحب أو بالأسهم"}
        direction="ltr"
      >
        {!flat && (
          <g>
            <ellipse cx={W / 2} cy={H - 30} rx={Math.min(R * scale * 0.95 + 20, 170)} ry={13} fill="#0f3a2b" opacity={0.13} filter="url(#soft-blur)" />
            <ellipse cx={W / 2} cy={H - 30} rx={Math.min(R * scale * 1.05 + 40, 190)} ry={20} fill="none" stroke="#5fb78f" strokeOpacity={0.28} strokeDasharray="3 7" />
          </g>
        )}
        {items.list.map((it) => {
          if (it.t === "b") return bondEl(it.i);
          const i = it.i;
          const a = model.atoms[i];
          const r = radiusOf(i) * items.f[i] * scale;
          const light = isLight(colorOf(a.s));
          const label = labels ? a.label ?? a.s : null;
          const sel = picked === i;
          return (
            <g
              key={`a${i}`}
              onPointerEnter={() => setPicked(i)}
              onClick={() => setPicked(i)}
              style={{ cursor: "pointer" }}
            >
              {sel && <circle cx={items.sx[i]} cy={items.sy[i]} r={r + 5} fill="none" stroke="#2fa577" strokeWidth={2.4} strokeDasharray="5 4" />}
              <circle cx={items.sx[i]} cy={items.sy[i]} r={r} fill={gradId(a.s)} stroke="rgba(15,58,43,0.28)" strokeWidth={Math.max(0.6, r * 0.04)} />
              {label && r > 7 && (
                <text
                  x={items.sx[i]}
                  y={items.sy[i] + 0.5}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize={Math.min(r * (a.label ? 1.1 : 0.9), 30)}
                  fontWeight={700}
                  fill={light ? "#17382c" : "#ffffff"}
                  style={{ fontFamily: "KaTeX_Main, serif", pointerEvents: "none" }}
                >
                  {label}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <div className="pointer-events-none absolute inset-x-0 bottom-2 flex justify-center">
        {pickedAtom && (
          <span className="fade-in rounded-full bg-forest-900/85 px-3 py-1 text-xs font-bold text-white shadow">
            {EL.get(pickedAtom.s)?.ar ?? pickedAtom.s} — <span className="num">{pickedAtom.s}</span>
          </span>
        )}
      </div>
    </div>
  );
}
