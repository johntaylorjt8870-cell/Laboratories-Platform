import {
  ArrowRightLeft,
  Calculator,
  CircleDot,
  ClipboardCheck,
  Cog,
  Drill,
  Layers,
  ListChecks,
  Mountain,
  PersonStanding,
  Scale,
  ShipWheel,
  Triangle,
  Wrench,
  Zap,
} from "lucide-react";
import GoldenRule from "./GoldenRule";
import Hook from "./Hook";
import Human from "./Human";
import Incline from "./Incline";
import LeverLaw from "./LeverLaw";
import LeverTypes from "./LeverTypes";
import Machines from "./Machines";
import MechAdvantage from "./MechAdvantage";
import Pulleys from "./Pulleys";
import Quiz from "./Quiz";
import Screw from "./Screw";
import Summary from "./Summary";
import Wedge from "./Wedge";
import WheelAxle from "./WheelAxle";
import WorkPower from "./WorkPower";
import type { TabDef } from "./types";

export const TABS: TabDef[] = [
  { id: "hook", short: "انطلاقة", title: "غطاء عنيد… وأداة صغيرة", icon: Wrench, Component: Hook },
  { id: "machines", short: "الآلات البسيطة", title: "ما الآلة البسيطة؟", icon: Cog, Component: Machines },
  { id: "advantage", short: "الفائدة الآلية", title: "الجهد والمقاومة والفائدة الآلية", icon: Calculator, Component: MechAdvantage },
  { id: "incline", short: "المستوى المائل", title: "المستوى المائل", icon: Mountain, Component: Incline },
  { id: "wedge", short: "الإسفين", title: "الإسفين", icon: Triangle, Component: Wedge },
  { id: "pulleys", short: "البكرات", title: "البكرات", icon: CircleDot, Component: Pulleys },
  { id: "screw", short: "البرغي", title: "البرغي", icon: Drill, Component: Screw },
  { id: "levers", short: "أنواع الروافع", title: "الروافع وأنواعها", icon: Layers, Component: LeverTypes },
  { id: "lever-law", short: "قانون الرافعة", title: "قانون الرافعة والاتزان", icon: Scale, Component: LeverLaw },
  { id: "wheel", short: "العجلة والمحور", title: "العجلة والمحور", icon: ShipWheel, Component: WheelAxle },
  { id: "work-power", short: "العمل والاستطاعة", title: "الرفع بين العمل والاستطاعة", icon: Zap, Component: WorkPower },
  { id: "golden", short: "المقايضة الذهبية", title: "المقايضة الذهبية (إثراء)", icon: ArrowRightLeft, Component: GoldenRule },
  { id: "human", short: "جسمك والأهرامات", title: "الآلات في جسمك وفي الأهرامات", icon: PersonStanding, Component: Human },
  { id: "quiz", short: "اختبر نفسك", title: "اختبر نفسك", icon: ClipboardCheck, Component: Quiz },
  { id: "summary", short: "الملخّص", title: "الخريطة والملخّص", icon: ListChecks, Component: Summary },
];
