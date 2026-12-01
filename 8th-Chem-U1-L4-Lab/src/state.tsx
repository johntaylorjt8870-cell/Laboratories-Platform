import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { Chem } from "@/components/ui";
import {
  Atom,
  ClipboardCheck,
  Compass,
  Eye,
  Flame,
  FlaskConical,
  Fuel,
  HeartPulse,
  PenLine,
  Scale,
  Sparkles,
  Tags,
  TestTube,
  Trophy,
  ArrowRightLeft,
  type LucideIcon,
} from "lucide-react";

export type TabId =
  | "home"
  | "scenes"
  | "definition"
  | "magnesium"
  | "sorting"
  | "equations"
  | "combustion"
  | "burner"
  | "types"
  | "gas"
  | "co"
  | "co2"
  | "names"
  | "quiz"
  | "summary";

export interface TabMeta {
  id: TabId;
  label: ReactNode;
  title: string;
  icon: LucideIcon;
  group: number;
}

export const GROUPS = [
  { id: 0, name: "ابدأ", dot: "bg-leaf-500" },
  { id: 1, name: "فهم التفاعل", dot: "bg-lagoon-500" },
  { id: 2, name: "الاحتراق", dot: "bg-sun-500" },
  { id: 3, name: "الغاز والسلامة", dot: "bg-clay-400" },
  { id: 4, name: "التسمية والتقويم", dot: "bg-leaf-700" },
];

export const TABS: TabMeta[] = [
  { id: "home", label: "انطلاق", title: "خريطة الدرس", icon: Compass, group: 0 },
  { id: "scenes", label: "ألاحظ وأجيب", title: "ثلاثة مشاهد مخبرية", icon: Eye, group: 1 },
  { id: "definition", label: "التفاعل الكيميائي", title: "ما التفاعل الكيميائي ودلائله؟", icon: Atom, group: 1 },
  { id: "magnesium", label: "احتراق المغنزيوم", title: "تجربة احتراق شريط المغنزيوم", icon: Sparkles, group: 1 },
  { id: "sorting", label: "المتفاعلات والنواتج", title: "فرز المواد والشروط والأدوات", icon: ArrowRightLeft, group: 1 },
  { id: "equations", label: "المعادلة اللفظية", title: "كتابة المعادلة الكيميائية اللفظية", icon: PenLine, group: 1 },
  { id: "combustion", label: "الاحتراق", title: "ما الاحتراق؟", icon: Flame, group: 2 },
  { id: "burner", label: "موقد بنزن", title: "مختبر موقد بنزن", icon: FlaskConical, group: 2 },
  { id: "types", label: "التام وغير التام", title: "نوعا الاحتراق", icon: Scale, group: 2 },
  { id: "gas", label: "الغاز المنزلي", title: "الغاز المنزلي واختبار التسرب", icon: Fuel, group: 3 },
  { id: "co", label: <>غاز <Chem f="CO" /></>, title: "أحادي أكسيد الكربون والمدافئ", icon: HeartPulse, group: 3 },
  { id: "co2", label: <>كشف <Chem f="CO2" /></>, title: "الكشف عن ثنائي أكسيد الكربون", icon: TestTube, group: 3 },
  { id: "names", label: "الأسماء والصيغ", title: "مصنع أسماء المركّبات وصيغها", icon: Tags, group: 4 },
  { id: "quiz", label: "أختبر نفسي", title: "اختبر نفسك", icon: ClipboardCheck, group: 4 },
  { id: "summary", label: "تعلّمت", title: "الخلاصة والإنجاز", icon: Trophy, group: 4 },
];

type Flag = number | boolean | string;

interface LabCtx {
  tab: TabId;
  go: (t: TabId) => void;
  visited: TabId[];
  flags: Record<string, Flag>;
  setFlag: (k: string, v: Flag) => void;
  resetProgress: () => void;
}

const Ctx = createContext<LabCtx | null>(null);
const KEY = "chem-g8-u1-l4-lab-v1";

function load(): { visited?: TabId[]; flags?: Record<string, Flag> } {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}

const isTab = (s: string): s is TabId => TABS.some((t) => t.id === s);

export function LabProvider({ children }: { children: ReactNode }) {
  const initial = useMemo(load, []);
  const fromHash = () => {
    const h = window.location.hash.replace("#", "");
    return isTab(h) ? h : "home";
  };
  const [tab, setTab] = useState<TabId>(fromHash);
  const [visited, setVisited] = useState<TabId[]>(initial.visited ?? []);
  const [flags, setFlags] = useState<Record<string, Flag>>(initial.flags ?? {});

  useEffect(() => {
    setVisited((v) => (v.includes(tab) ? v : [...v, tab]));
  }, [tab]);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ visited, flags }));
    } catch {
      /* التخزين غير متاح */
    }
  }, [visited, flags]);

  useEffect(() => {
    const onHash = () => setTab(fromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const go = useCallback((t: TabId) => {
    setTab(t);
    try {
      window.history.replaceState(null, "", `#${t}`);
    } catch {
      /* ignore */
    }
  }, []);

  const setFlag = useCallback((k: string, v: Flag) => setFlags((f) => (f[k] === v ? f : { ...f, [k]: v })), []);
  const resetProgress = useCallback(() => {
    setVisited([tab]);
    setFlags({});
  }, [tab]);

  const value = useMemo(
    () => ({ tab, go, visited, flags, setFlag, resetProgress }),
    [tab, go, visited, flags, setFlag, resetProgress],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLab() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useLab must be used inside LabProvider");
  return c;
}

