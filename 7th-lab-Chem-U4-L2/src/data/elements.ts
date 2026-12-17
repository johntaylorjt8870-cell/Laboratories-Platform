import { SYMBOL_MAP } from "./periodic";

/** عناصر الدرس: الألوان والأحجام تمثيلية وليست الألوان أو الأحجام الحقيقية للذرّات */
export interface ElementVis {
  sym: string;
  ar: string;
  en: string;
  z: number;
  color: string;
  /** نصف قطر الكرة في نموذج الكرات والعصي (وحدات تمثيلية) */
  rBall: number;
  /** نصف قطر فان دير فالس — للنموذج الممتلئ */
  rVdw: number;
  fact: string;
  /** الاسم الوارد في جدول الكتاب (الصفحة 136) */
  bookName?: string;
  /** أصل الرمز: لاتيني أم من الاسم الإنكليزي */
  origin?: "latin" | "english";
}

const raw: Omit<ElementVis, "z">[] = [
  { sym: "H", ar: "هيدروجين", en: "Hydrogen", color: "#f1f5ef", rBall: 0.3, rVdw: 1.2, bookName: "Hydrogen", origin: "english",
    fact: "أخفّ العناصر وأكثرها وفرة في الكون، ويدخل في تركيب الماء." },
  { sym: "He", ar: "هيليوم", en: "Helium", color: "#9fd8e6", rBall: 0.5, rVdw: 1.4,
    fact: "غاز خامل أخفّ من الهواء يوجد على هيئة ذرّات منفردة، ويُملأ به البالون." },
  { sym: "B", ar: "بورون", en: "Boron", color: "#e0a98e", rBall: 0.6, rVdw: 1.92, bookName: "Boron", origin: "english",
    fact: "يدخل في صناعة الزجاج المقاوم للحرارة (بيركس)." },
  { sym: "C", ar: "كربون", en: "Carbon", color: "#4a5750", rBall: 0.52, rVdw: 1.7, bookName: "Carbon", origin: "english",
    fact: "أساس المركّبات العضوية، ويوجد في الطبيعة على هيئة ألماس وغرافيت." },
  { sym: "N", ar: "نتروجين", en: "Nitrogen", color: "#3f78d8", rBall: 0.5, rVdw: 1.55, bookName: "Nitrogen", origin: "english",
    fact: "يشكّل نحو أربعة أخماس الهواء الجوّي تقريباً (78%)." },
  { sym: "O", ar: "أكسجين", en: "Oxygen", color: "#e4584d", rBall: 0.48, rVdw: 1.52, bookName: "Oxygen", origin: "english",
    fact: "يشكّل نحو خُمس حجم الهواء، ويلزم للتنفّس وللاحتراق." },
  { sym: "F", ar: "فلور", en: "Fluorine", color: "#9bdc8f", rBall: 0.45, rVdw: 1.47,
    fact: "من أنشط اللافلزات، وتدخل مركّباته (الفلوريدات) في معاجين الأسنان." },
  { sym: "Na", ar: "صوديوم", en: "Sodium", color: "#9b7bdc", rBall: 0.75, rVdw: 2.27, bookName: "Natrium", origin: "latin",
    fact: "فلز ليّن فضّي يتفاعل بعنف مع الماء، ويدخل مع الكلور في ملح الطعام." },
  { sym: "P", ar: "فسفور", en: "Phosphorus", color: "#f0953a", rBall: 0.68, rVdw: 1.8, bookName: "Phosphorus", origin: "english",
    fact: "ضروري لبناء العظام والأسنان ولنموّ النبات (على هيئة مركّبات)." },
  { sym: "S", ar: "كبريت", en: "Sulfur", color: "#f0cf3f", rBall: 0.68, rVdw: 1.8,
    fact: "مادة صفراء صلبة توجد قرب البراكين، ويُصنع منها حمض الكبريت." },
  { sym: "Cl", ar: "كلور", en: "Chlorine", color: "#35b56b", rBall: 0.66, rVdw: 1.75,
    fact: "غاز أخضر مصفرّ سام، وتُعقَّم بمركّباته مياه الشرب والمسابح." },
  { sym: "K", ar: "بوتاسيوم", en: "Potassium", color: "#b06ad0", rBall: 0.95, rVdw: 2.75, bookName: "Kalium", origin: "latin",
    fact: "ضروري للنبات وللجسم. وتعود كلمة Kalium وكلمة alkali إلى الكلمة العربية «القِلي»." },
  { sym: "Ca", ar: "كالسيوم", en: "Calcium", color: "#7fb04a", rBall: 0.85, rVdw: 2.31,
    fact: "يدخل في تركيب العظام والأسنان وقشرة البيض والحجر الكلسي." },
  { sym: "Fe", ar: "حديد", en: "Iron", color: "#a8643a", rBall: 0.65, rVdw: 2.0, bookName: "Ferrum", origin: "latin",
    fact: "أكثر الفلزات استعمالاً في الصناعة، ويصدأ في الهواء الرطب." },
  { sym: "Cu", ar: "نحاس", en: "Copper", color: "#d58043", rBall: 0.62, rVdw: 1.4, bookName: "Cuprum", origin: "latin",
    fact: "موصل جيد للكهرباء فتُصنع منه الأسلاك. واسمه Cuprum مشتق من جزيرة قبرص." },
  { sym: "Br", ar: "بروم", en: "Bromine", color: "#a8402c", rBall: 0.75, rVdw: 1.85,
    fact: "لافلز سائل أحمر بنّي عند درجة حرارة الغرفة، بخاره سام." },
  { sym: "Ag", ar: "فضة", en: "Silver", color: "#c3ccd0", rBall: 0.66, rVdw: 1.72, bookName: "Argentum", origin: "latin",
    fact: "أفضل موصل للكهرباء بين العناصر كلّها." },
  { sym: "I", ar: "يود", en: "Iodine", color: "#6e3ea0", rBall: 0.85, rVdw: 1.98, bookName: "Iodine", origin: "english",
    fact: "تُطهَّر بمحلوله الجروح، وله بخار بنفسجي (من اليونانية ioeides: بنفسجي)." },
  { sym: "Au", ar: "ذهب", en: "Gold", color: "#e3b93a", rBall: 0.64, rVdw: 1.66, bookName: "Aurum", origin: "latin",
    fact: "فلز ثمين لا يصدأ، لذلك يحتفظ ببريقه آلاف السنين." },
  { sym: "Hg", ar: "زئبق", en: "Mercury", color: "#9aa8b0", rBall: 0.66, rVdw: 1.55, bookName: "Hydrargyrum", origin: "latin",
    fact: "فلز سائل في درجة حرارة الغرفة، واسمه Hydrargyrum يعني «الفضة السائلة». وهو سام." },
  { sym: "Pb", ar: "رصاص", en: "Lead", color: "#6d7380", rBall: 0.7, rVdw: 2.02, bookName: "Plumbum", origin: "latin",
    fact: "فلز ثقيل ليّن وسام؛ ومن اسمه Plumbum جاءت كلمة plumber (السمّاك)." },
  { sym: "U", ar: "يورانيوم", en: "Uranium", color: "#59a86b", rBall: 0.75, rVdw: 1.86, bookName: "Uranium", origin: "english",
    fact: "عنصر مشعّ ثقيل يُستعمل وقوداً في بعض المفاعلات النووية، سُمّي نسبةً إلى كوكب أورانوس." },
];

export const ELEMENTS: ElementVis[] = raw.map((e) => ({ ...e, z: SYMBOL_MAP.get(e.sym)!.z }));
export const EL = new Map<string, ElementVis>(ELEMENTS.map((e) => [e.sym, e]));

/** جدول الكتاب (الصفحة 136): ستة عشر عنصراً */
export const BOOK_TABLE: ElementVis[] = [
  "Na", "K", "Cu", "Fe", "Au", "Ag", "Hg", "Pb", "H", "B", "O", "P", "C", "I", "U", "N",
].map((s) => EL.get(s)!);

/* ---------- أدوات الألوان ---------- */
function hexToRgb(h: string): [number, number, number] {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function rgbToHex(r: number, g: number, b: number) {
  const c = (v: number) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0");
  return `#${c(r)}${c(g)}${c(b)}`;
}
export function mix(hex: string, withHex: string, t: number): string {
  const a = hexToRgb(hex);
  const b = hexToRgb(withHex);
  return rgbToHex(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t);
}
export const lighten = (hex: string, t: number) => mix(hex, "#ffffff", t);
export const darken = (hex: string, t: number) => mix(hex, "#0a1f17", t);

/** لون الذرّة مع احتياطي لأي عنصر خارج قائمة الدرس */
export function colorOf(sym: string): string {
  return EL.get(sym)?.color ?? "#9aa8a0";
}
/** هل اللون فاتح (لاختيار لون النص عليه) */
export function isLight(hex: string): boolean {
  const [r, g, b] = hexToRgb(hex);
  return r * 0.299 + g * 0.587 + b * 0.114 > 160;
}

/** لون الحبر لرموز الذرّات في النصوص: يُغمَّق إذا كان لون الذرّة فاتحاً (كالهيدروجين) */
export function inkOf(sym: string): string {
  const c = colorOf(sym);
  return isLight(c) ? darken(c, 0.5) : c;
}
