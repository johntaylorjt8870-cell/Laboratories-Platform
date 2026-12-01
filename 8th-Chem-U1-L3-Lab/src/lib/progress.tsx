import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

type State = {
  visited: string[];
  /** معرّف السؤال ← true إن أُجيب صحيحًا من المحاولة الأولى */
  answers: Record<string, boolean>;
};

type Ctx = State & {
  visit: (tab: string) => void;
  record: (id: string, firstTry: boolean) => void;
  reset: () => void;
  score: number;
  answered: number;
};

const KEY = "chem8-l3-lab-v1";
const empty: State = { visited: [], answers: {} };

const load = (): State => {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty;
    const p = JSON.parse(raw) as State;
    return { visited: p.visited ?? [], answers: p.answers ?? {} };
  } catch {
    return empty;
  }
};

const ProgressContext = createContext<Ctx | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* التخزين غير متاح */
    }
  }, [state]);

  const visit = useCallback((tab: string) => {
    setState((s) => (s.visited.includes(tab) ? s : { ...s, visited: [...s.visited, tab] }));
  }, []);

  const record = useCallback((id: string, firstTry: boolean) => {
    setState((s) => (id in s.answers ? s : { ...s, answers: { ...s.answers, [id]: firstTry } }));
  }, []);

  const reset = useCallback(() => setState(empty), []);

  const value = useMemo<Ctx>(() => {
    const vals = Object.values(state.answers);
    return {
      ...state,
      visit,
      record,
      reset,
      score: vals.filter(Boolean).length,
      answered: vals.length,
    };
  }, [state, visit, record, reset]);

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): Ctx {
  const c = useContext(ProgressContext);
  if (!c) throw new Error("ProgressProvider مفقود");
  return c;
}
