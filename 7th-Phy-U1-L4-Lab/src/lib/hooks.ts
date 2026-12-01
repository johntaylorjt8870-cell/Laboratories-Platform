import { useEffect, useRef } from "react";

/** حلقة حركة: تستدعي step(dt بالثواني) في كل إطار ما دام active صحيحاً */
export function useAnimation(active: boolean, step: (dt: number) => void) {
  const ref = useRef(step);
  useEffect(() => {
    ref.current = step;
  });
  useEffect(() => {
    if (!active) return;
    let id = 0;
    let last = performance.now();
    const loop = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      ref.current(dt);
      id = requestAnimationFrame(loop);
    };
    id = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(id);
  }, [active]);
}
