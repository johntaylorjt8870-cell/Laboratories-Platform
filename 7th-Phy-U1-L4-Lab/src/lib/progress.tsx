import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

const KEY = "work-power-lab-progress-v1";

type Ctx = {
  done: string[];
  complete: (id: string) => void;
  reset: () => void;
};

const ProgressCtx = createContext<Ctx>({ done: [], complete: () => {}, reset: () => {} });

function load(): string[] {
  try {
    const raw = localStorage.getItem(KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [done, setDone] = useState<string[]>(load);

  const complete = useCallback((id: string) => {
    setDone((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        /* التخزين غير متاح — نتجاهل */
      }
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    setDone([]);
    try {
      localStorage.removeItem(KEY);
    } catch {
      /* لا شيء */
    }
  }, []);

  const value = useMemo(() => ({ done, complete, reset }), [done, complete, reset]);
  return <ProgressCtx.Provider value={value}>{children}</ProgressCtx.Provider>;
}

export const useProgress = () => useContext(ProgressCtx);
