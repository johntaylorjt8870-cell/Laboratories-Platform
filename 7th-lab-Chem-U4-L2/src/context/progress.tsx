import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

const KEY = "elements-compounds-lab-progress-v1";

export interface Task {
  id: string;
  tab: string;
  label: string;
}

/** المهام التفاعلية التي تُحتسب في شريط التقدّم */
export const TASKS: Task[] = [
  { id: "letters", tab: "intro", label: "كوّن كلمات من الحروف" },
  { id: "workshop", tab: "intro", label: "ابنِ جزيء الماء في الورشة" },
  { id: "sugar", tab: "experiments", label: "سخّن السكر حتى يسودّ" },
  { id: "electro", tab: "experiments", label: "حلّل الماء كهربائياً واختبر الغازين" },
  { id: "zoom", tab: "element", label: "قرّب العدسة حتى ترى الذرّات" },
  { id: "molecules", tab: "molecule", label: "أدر ثلاثة جزيئات أو أكثر" },
  { id: "analyzer", tab: "compound", label: "حلّل مادة مركّبة وجرّب عنصراً" },
  { id: "sorting", tab: "compound", label: "صنّف المواد كلّها تصنيفاً صحيحاً" },
  { id: "symbols", tab: "symbols", label: "أجب 5 أسئلة رموز متتالية" },
  { id: "decoder", tab: "formulas", label: "فكّك ثلاث صيغ" },
  { id: "builder", tab: "formulas", label: "اكتب صيغة من عدد الذرّات" },
  { id: "bookapps", tab: "book", label: "أكمل جدول الصفحة 139" },
  { id: "combustion", tab: "gases", label: "غيّر كمية الأكسجين في الاحتراق" },
  { id: "safety", tab: "gases", label: "اجعل الغرفة آمنة من CO" },
  { id: "myths", tab: "review", label: "فنّد الأخطاء الشائعة" },
  { id: "quiz", tab: "quiz", label: "أنهِ اختبار نفسك" },
];

interface Ctx {
  done: Set<string>;
  mark: (id: string) => void;
  reset: () => void;
}
const ProgressCtx = createContext<Ctx>({ done: new Set(), mark: () => {}, reset: () => {} });

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [done, setDone] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(KEY);
      return new Set<string>(raw ? (JSON.parse(raw) as string[]) : []);
    } catch {
      return new Set<string>();
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify([...done]));
    } catch {
      /* التخزين غير متاح */
    }
  }, [done]);

  const mark = useCallback((id: string) => {
    setDone((prev) => {
      if (prev.has(id)) return prev;
      const n = new Set(prev);
      n.add(id);
      return n;
    });
  }, []);
  const reset = useCallback(() => setDone(new Set()), []);
  const value = useMemo(() => ({ done, mark, reset }), [done, mark, reset]);
  return <ProgressCtx.Provider value={value}>{children}</ProgressCtx.Provider>;
}

export const useProgress = () => useContext(ProgressCtx);
