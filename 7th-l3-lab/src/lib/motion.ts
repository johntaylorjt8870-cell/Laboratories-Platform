import { useEffect, useRef, useState } from "react";

/** حركة سلسة نحو سرعة هدف: تُرجع الإزاحة التراكمية والسرعة الحالية */
export function useCruise(target: number, tau = 0.55) {
  const [s, setS] = useState({ off: 0, v: 0 });
  const tRef = useRef(target);
  useEffect(() => {
    tRef.current = target;
  }, [target]);
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let off = 0;
    let v = 0;
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      v += (tRef.current - v) * (1 - Math.exp(-dt / tau));
      if (Math.abs(v) < 0.05 && tRef.current === 0) v = 0;
      off += v * dt;
      setS({ off, v });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [tau]);
  return s;
}

/** مؤقّت إطارات عام: يستدعي cb(dt) كل إطار */
export function useFrame(cb: (dt: number, t: number) => void, active = true) {
  const ref = useRef(cb);
  useEffect(() => {
    ref.current = cb;
  });
  useEffect(() => {
    if (!active) return;
    let raf = 0;
    let last = performance.now();
    let t = 0;
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      t += dt;
      ref.current(dt, t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [active]);
}

export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
