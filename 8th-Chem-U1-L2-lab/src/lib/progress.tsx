import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

interface Store {
  done: Record<string, number>;
  visited: string[];
}

interface Ctx {
  points: number;
  doneCount: number;
  visited: string[];
  award: (id: string, pts?: number) => boolean;
  has: (id: string) => boolean;
  visit: (tab: string) => void;
  reset: () => void;
}

const KEY = "chem-g8-l2-progress-v1";
const C = createContext<Ctx | null>(null);

function load(): Store {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as Store;
  } catch {
    /* ignore */
  }
  return { done: {}, visited: [] };
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [s, setS] = useState<Store>(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(s));
    } catch {
      /* ignore */
    }
  }, [s]);

  const award = useCallback((id: string, pts = 10) => {
    let fresh = false;
    setS((p) => {
      if (p.done[id] !== undefined) return p;
      fresh = true;
      return { ...p, done: { ...p.done, [id]: pts } };
    });
    return fresh;
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      points: Object.values(s.done).reduce((a, b) => a + b, 0),
      doneCount: Object.keys(s.done).length,
      visited: s.visited,
      award,
      has: (id) => s.done[id] !== undefined,
      visit: (tab) => setS((p) => (p.visited.includes(tab) ? p : { ...p, visited: [...p.visited, tab] })),
      reset: () => setS({ done: {}, visited: [] }),
    }),
    [s, award],
  );

  return <C.Provider value={value}>{children}</C.Provider>;
}

export function useProgress() {
  const v = useContext(C);
  if (!v) throw new Error("ProgressProvider missing");
  return v;
}
