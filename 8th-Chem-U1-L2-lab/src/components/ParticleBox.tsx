import { useEffect, useRef } from "react";

export type PMode = "lattice" | "ions" | "molecules" | "gas" | "metal";

interface P {
  x: number;
  y: number;
  vx: number;
  vy: number;
  q: number; // +1 / -1 / 0
  ph: number;
  hx: number; // موضع مرجعي
  hy: number;
  rot: number;
}

const CAT = "#d4812c";
const AN = "#357e9e";

interface Props {
  mode: PMode;
  field?: boolean;
  electrodes?: boolean;
  speed?: number; // 0.3 – 3
  height?: number;
  hit?: boolean;
  className?: string;
}

export function ParticleBox({ mode, field = false, electrodes = false, speed = 1, height = 220, className = "" }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const live = useRef({ field, speed, electrodes });
  live.current = { field, speed, electrodes };

  useEffect(() => {
    const cv = ref.current!;
    const ctx = cv.getContext("2d")!;
    let w = 0;
    let h = 0;
    let raf = 0;
    let parts: P[] = [];
    let last = performance.now();

    const init = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = cv.clientWidth;
      h = cv.clientHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      parts = [];
      const pad = electrodes ? 26 : 14;
      if (mode === "lattice") {
        const cols = Math.max(6, Math.floor((w - pad * 2) / 38));
        const rows = Math.max(4, Math.floor((h - pad * 2) / 34));
        const sx = (w - pad * 2) / (cols - 1);
        const sy = (h - pad * 2) / (rows - 1);
        for (let r = 0; r < rows; r++)
          for (let c = 0; c < cols; c++) {
            const x = pad + c * sx;
            const y = pad + r * sy;
            parts.push({ x, y, hx: x, hy: y, vx: 0, vy: 0, q: (r + c) % 2 === 0 ? 1 : -1, ph: Math.random() * 6.28, rot: 0 });
          }
      } else if (mode === "ions") {
        const n = Math.floor((w * h) / 2400);
        for (let i = 0; i < n; i++) {
          parts.push({ x: pad + Math.random() * (w - pad * 2), y: 12 + Math.random() * (h - 24), hx: 0, hy: 0, vx: (Math.random() - 0.5) * 40, vy: (Math.random() - 0.5) * 40, q: i % 2 === 0 ? 1 : -1, ph: 0, rot: 0 });
        }
      } else if (mode === "metal") {
        const cols = Math.max(6, Math.floor((w - 24) / 40));
        const rows = Math.max(3, Math.floor((h - 24) / 40));
        const sx = (w - 24) / (cols - 1);
        const sy = (h - 24) / (rows - 1);
        for (let r = 0; r < rows; r++)
          for (let c = 0; c < cols; c++) {
            const x = 12 + c * sx;
            const y = 12 + r * sy;
            parts.push({ x, y, hx: x, hy: y, vx: 0, vy: 0, q: 1, ph: Math.random() * 6.28, rot: 0 });
          }
        const ne = cols * rows * 1.5;
        for (let i = 0; i < ne; i++) {
          parts.push({ x: Math.random() * w, y: Math.random() * h, hx: 0, hy: 0, vx: (Math.random() - 0.5) * 120, vy: (Math.random() - 0.5) * 120, q: -1, ph: 0, rot: 0 });
        }
      } else {
        const n = mode === "gas" ? Math.floor((w * h) / 9000) + 4 : Math.floor((w * h) / 2800);
        const sp = mode === "gas" ? 90 : 26;
        for (let i = 0; i < n; i++) {
          const a = Math.random() * 6.28;
          parts.push({ x: 16 + Math.random() * (w - 32), y: 16 + Math.random() * (h - 32), hx: 0, hy: 0, vx: Math.cos(a) * sp * (0.5 + Math.random()), vy: Math.sin(a) * sp * (0.5 + Math.random()), q: 0, ph: 0, rot: Math.random() * 6.28 });
        }
      }
    };

    const ion = (x: number, y: number, q: number) => {
      const r = q > 0 ? 8.5 : 12;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 6.283);
      ctx.fillStyle = q > 0 ? CAT : AN;
      ctx.globalAlpha = 0.95;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = "rgba(255,255,255,.75)";
      ctx.stroke();
      ctx.fillStyle = "#fff";
      ctx.font = "700 12px KaTeX_Main, serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(q > 0 ? "+" : "\u2212", x, y + 0.5);
    };

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const { field: f, speed: sp, electrodes: el } = live.current;
      ctx.clearRect(0, 0, w, h);

      // خلفية
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#f7fbf8");
      g.addColorStop(1, "#eaf3ec");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      if (el) {
        ctx.fillStyle = "#3a4a42";
        ctx.fillRect(0, 0, 10, h);
        ctx.fillRect(w - 10, 0, 10, h);
        ctx.fillStyle = "#fff";
        ctx.font = "700 15px KaTeX_Main, serif";
        ctx.textAlign = "center";
        ctx.fillText("\u2212", 5, h / 2);
        ctx.fillText("+", w - 5, h / 2);
      }

      if (mode === "lattice") {
        const t = now / 1000;
        const amp = 1.2 * sp;
        // خطوط الشبكة
        ctx.strokeStyle = "rgba(77,148,104,.25)";
        ctx.lineWidth = 1;
        for (const p of parts) {
          p.x = p.hx + Math.sin(t * 6 * sp + p.ph) * amp;
          p.y = p.hy + Math.cos(t * 5 * sp + p.ph) * amp;
        }
        for (const p of parts) ion(p.x, p.y, p.q);
      } else if (mode === "metal") {
        const t = now / 1000;
        for (const p of parts) {
          if (p.q > 0) {
            p.x = p.hx + Math.sin(t * 3 + p.ph) * 0.9;
            p.y = p.hy + Math.cos(t * 3 + p.ph) * 0.9;
          } else {
            p.x += p.vx * dt * sp;
            p.y += p.vy * dt * sp;
            if (f) p.vx += 120 * dt;
            p.vx *= f ? 0.995 : 1;
            if (p.x < 4) (p.x = 4), (p.vx = Math.abs(p.vx));
            if (p.x > w - 4) (p.x = 4);
            if (p.y < 4 || p.y > h - 4) p.vy *= -1;
            const m = Math.hypot(p.vx, p.vy);
            if (m > 150) (p.vx *= 150 / m), (p.vy *= 150 / m);
          }
        }
        for (const p of parts) if (p.q > 0) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 10, 0, 6.283);
          ctx.fillStyle = CAT;
          ctx.fill();
          ctx.strokeStyle = "rgba(255,255,255,.8)";
          ctx.stroke();
          ctx.fillStyle = "#fff";
          ctx.font = "700 11px KaTeX_Main, serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText("+", p.x, p.y + 0.5);
        }
        for (const p of parts) if (p.q < 0) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 3.2, 0, 6.283);
          ctx.fillStyle = "#f0b429";
          ctx.shadowColor = "#f0b429";
          ctx.shadowBlur = 6;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      } else if (mode === "ions") {
        for (const p of parts) {
          p.vx += (Math.random() - 0.5) * 260 * dt;
          p.vy += (Math.random() - 0.5) * 260 * dt;
          if (f) p.vx += (p.q > 0 ? -1 : 1) * 190 * dt;
          const m = Math.hypot(p.vx, p.vy);
          const lim = 70 * sp + (f ? 40 : 0);
          if (m > lim) (p.vx *= lim / m), (p.vy *= lim / m);
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          const lo = el ? 22 : 12;
          if (p.x < lo) (p.x = lo), (p.vx = Math.abs(p.vx) * 0.6);
          if (p.x > w - lo) (p.x = w - lo), (p.vx = -Math.abs(p.vx) * 0.6);
          if (p.y < 12) (p.y = 12), (p.vy = Math.abs(p.vy));
          if (p.y > h - 12) (p.y = h - 12), (p.vy = -Math.abs(p.vy));
        }
        for (const p of parts) ion(p.x, p.y, p.q);
      } else {
        for (const p of parts) {
          p.x += p.vx * dt * sp;
          p.y += p.vy * dt * sp;
          p.rot += dt * (mode === "gas" ? 3 : 1);
          if (p.x < 14 || p.x > w - 14) (p.vx *= -1), (p.x = Math.max(14, Math.min(w - 14, p.x)));
          if (p.y < 14 || p.y > h - 14) (p.vy *= -1), (p.y = Math.max(14, Math.min(h - 14, p.y)));
        }
        for (const p of parts) {
          const dx = Math.cos(p.rot) * 8;
          const dy = Math.sin(p.rot) * 8;
          ctx.strokeStyle = "#5b7d6a";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(p.x - dx, p.y - dy);
          ctx.lineTo(p.x + dx, p.y + dy);
          ctx.stroke();
          for (const s of [-1, 1]) {
            ctx.beginPath();
            ctx.arc(p.x + s * dx, p.y + s * dy, 6.2, 0, 6.283);
            ctx.fillStyle = s < 0 ? "#6fb48b" : "#4d9468";
            ctx.fill();
            ctx.strokeStyle = "rgba(255,255,255,.8)";
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(step);
    };

    init();
    const ro = new ResizeObserver(init);
    ro.observe(cv);
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [mode, electrodes]);

  return <canvas ref={ref} dir="ltr" className={`w-full rounded-xl border border-g-200 block ${className}`} style={{ height }} aria-label="محاكاة الجسيمات" />;
}
