import { useCallback, useEffect, useRef, useState } from "react";

export const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** مشغّل رسوم متحركة زمنياً: يعطي تقدماً p بين 0 و1 */
export function usePlayer(durationMs: number, loop = false) {
  const [p, setP] = useState(0);
  const [playing, setPlaying] = useState(false);
  const pRef = useRef(0);
  const raf = useRef(0);
  const last = useRef(0);
  const dur = useRef(durationMs);
  dur.current = durationMs;

  const stop = useCallback(() => {
    cancelAnimationFrame(raf.current);
    setPlaying(false);
  }, []);

  const step = useCallback(
    (t: number) => {
      const dt = Math.min(64, t - last.current);
      last.current = t;
      let np = pRef.current + dt / dur.current;
      if (np >= 1) {
        if (loop) {
          np = np % 1;
        } else {
          pRef.current = 1;
          setP(1);
          setPlaying(false);
          return;
        }
      }
      pRef.current = np;
      setP(np);
      raf.current = requestAnimationFrame(step);
    },
    [loop],
  );

  const play = useCallback(() => {
    if (pRef.current >= 1) {
      pRef.current = 0;
      setP(0);
    }
    setPlaying(true);
    last.current = performance.now();
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(step);
  }, [step]);

  const reset = useCallback(() => {
    cancelAnimationFrame(raf.current);
    pRef.current = 0;
    setP(0);
    setPlaying(false);
  }, []);

  const seek = useCallback(
    (v: number) => {
      cancelAnimationFrame(raf.current);
      const c = clamp(v, 0, 1);
      pRef.current = c;
      setP(c);
      setPlaying(false);
    },
    [],
  );

  const toggle = useCallback(() => {
    if (playing) stop();
    else play();
  }, [playing, play, stop]);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  return { p, playing, play, pause: stop, reset, seek, toggle };
}

/** حالة محفوظة في المتصفح */
export function useStored<T>(key: string, initial: T) {
  const [v, setV] = useState<T>(() => {
    try {
      const s = localStorage.getItem(key);
      return s ? (JSON.parse(s) as T) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(v));
    } catch {
      /* تجاهل */
    }
  }, [key, v]);
  return [v, setV] as const;
}

/** قيمة تتبع هدفاً بنابض مخمَّد (لحركة الميزان الواقعية) */
export function useSpring(target: number, k = 0.07, damping = 0.86) {
  const [val, setVal] = useState(target);
  const st = useRef({ x: target, v: 0, t: target });
  st.current.t = target;
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const s = st.current;
      s.v = (s.v + (s.t - s.x) * k) * damping;
      s.x += s.v;
      if (Math.abs(s.v) < 0.004 && Math.abs(s.t - s.x) < 0.004) {
        s.x = s.t;
        s.v = 0;
        setVal(s.x);
        return;
      }
      setVal(s.x);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, k, damping]);
  return val;
}
