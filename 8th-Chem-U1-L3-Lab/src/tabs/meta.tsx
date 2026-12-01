import type { ReactNode } from "react";
import {
  Compass,
  ScanSearch,
  Link2,
  Zap,
  Table2,
  Hexagon,
  Wrench,
  Tags,
  Trophy,
  Sparkles,
  ListChecks,
} from "lucide-react";

export type TabId =
  | "intro"
  | "read"
  | "covalent"
  | "ionic"
  | "valence"
  | "radicals"
  | "builder"
  | "naming"
  | "quiz"
  | "enrich"
  | "summary";

export type TabMeta = {
  id: TabId;
  label: string;
  short: string;
  desc: string;
  icon: ReactNode;
};

export const TABS: TabMeta[] = [
  { id: "intro", label: "مدخل الدرس", short: "المدخل", desc: "الأهداف والكلمات المفتاحية وسؤال جزيء الماء.", icon: <Compass size={18} /> },
  { id: "read", label: "قراءة الصيغة", short: "قراءة الصيغة", desc: "الرمز والأُسّ السفلي والمعامل والشحنة، والفرق بين الرمز والصيغة.", icon: <ScanSearch size={18} /> },
  { id: "covalent", label: "التكافؤ: الروابط المشتركة", short: "التكافؤ المشترك", desc: "نماذج $ce:CH4$ و$ce:NH3$ و$ce:H2O$: التكافؤ = عدد الروابط.", icon: <Link2 size={18} /> },
  { id: "ionic", label: "التكافؤ: المركّبات الأيونية", short: "التكافؤ الأيوني", desc: "انقل الإلكترونات واكتشف الأيونات والشحنات.", icon: <Zap size={18} /> },
  { id: "valence", label: "جدول التكافؤات", short: "جدول التكافؤ", desc: "عناصر الجدول الستة عشر وأسرار الفلزّين ثنائيّي التكافؤ.", icon: <Table2 size={18} /> },
  { id: "radicals", label: "الجذور الكيميائية", short: "الجذور", desc: "مجموعات ذرّية تتصرف كوحدة واحدة، وتأيّن الحموض والأسس.", icon: <Hexagon size={18} /> },
  { id: "builder", label: "مختبر كتابة الصيغة", short: "مختبر الصيغة", desc: "المراحل الأربع والتبادل بالأسهم وميزان التعادل الكهربائي.", icon: <Wrench size={18} /> },
  { id: "naming", label: "تسمية المركّبات", short: "التسمية", desc: "من الصيغة إلى الاسم، والرقم الروماني، والأسماء الشائعة.", icon: <Tags size={18} /> },
  { id: "quiz", label: "أختبر نفسي", short: "اختبر نفسي", desc: "أسئلة الكتاب الخمسة بتغذية راجعة، وتحدّي الصيغة.", icon: <Trophy size={18} /> },
  { id: "enrich", label: "إثراء وتوسّع", short: "إثراء", desc: "التاريخ، رياضيات التبادل، خريطة الأنماط، ومركّبات من حياتنا.", icon: <Sparkles size={18} /> },
  { id: "summary", label: "الخلاصة", short: "الخلاصة", desc: "تعلّمتُ: خريطة ذهنية وبطاقة مراجعة وشاراتك.", icon: <ListChecks size={18} /> },
];
