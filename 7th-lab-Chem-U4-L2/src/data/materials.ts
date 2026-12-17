import { chemTex, compositionKey } from "./chem";

export type Kind = "element" | "compound";
export type Structure =
  | "atom" // ذرّات منفردة (الهيليوم)
  | "molecule" // جزيئات
  | "ionic" // شبكة أيونية
  | "metal" // فلز: ذرّات متماثلة مترابطة
  | "network"; // كربون: شبكة من ذرّات الكربون

export interface Material {
  id: string;
  name: string;
  /** صيغة نصّية بسيطة مثل H2SO4 */
  formula: string;
  kind: Kind;
  structure: Structure;
  composition: Record<string, number>;
  /** مفتاح النموذج الثلاثي الأبعاد إن وُجد */
  model?: string;
  desc: string;
  page?: number;
  /** تحليل كيميائي مبسّط (للمركّبات) */
  decomposes?: { tex: string; note: string; products: { sym: string; n: number }[]; productsLabel: string };
}

export const MATERIALS: Material[] = [
  // ---------------- عناصر ----------------
  { id: "helium", name: "الهيليوم", formula: "He", kind: "element", structure: "atom", composition: { He: 1 }, model: "He",
    desc: "يوجد على هيئة ذرّات منفردة؛ يسمّيه الكتاب «جزيئاً أحادي الذرّة».", page: 135 },
  { id: "hydrogen", name: "الهيدروجين", formula: "H2", kind: "element", structure: "molecule", composition: { H: 2 }, model: "H2",
    desc: "جزيء من ذرّتي هيدروجين، وهو أخفّ الغازات." },
  { id: "oxygen", name: "الأكسجين", formula: "O2", kind: "element", structure: "molecule", composition: { O: 2 }, model: "O2",
    desc: "جزيء من ذرّتي أكسجين، يلزم للتنفّس والاحتراق.", page: 135 },
  { id: "ozone", name: "الأوزون", formula: "O3", kind: "element", structure: "molecule", composition: { O: 3 }, model: "O3",
    desc: "ثلاث ذرّات أكسجين: صورة أخرى لعنصر الأكسجين، وليس مركّباً. يمتصّ جزءاً كبيراً من الأشعة فوق البنفسجية في الستراتوسفير.", page: 135 },
  { id: "nitrogen", name: "النتروجين", formula: "N2", kind: "element", structure: "molecule", composition: { N: 2 }, model: "N2",
    desc: "جزيء ثنائي الذرّة، يشكّل معظم الهواء الجوّي.", page: 140 },
  { id: "fluorine", name: "الفلور", formula: "F2", kind: "element", structure: "molecule", composition: { F: 2 }, model: "F2",
    desc: "جزيء ثنائي الذرّة لغاز شديد النشاط.", page: 140 },
  { id: "chlorine", name: "الكلور", formula: "Cl2", kind: "element", structure: "molecule", composition: { Cl: 2 }, model: "Cl2",
    desc: "يتكوّن جزيئه من ذرّتي كلور.", page: 135 },
  { id: "bromine", name: "البروم", formula: "Br2", kind: "element", structure: "molecule", composition: { Br: 2 }, model: "Br2",
    desc: "جزيء ثنائي الذرّة لسائل أحمر بنّي.", page: 140 },
  { id: "sulfur", name: "الكبريت", formula: "S8", kind: "element", structure: "molecule", composition: { S: 8 }, model: "S8",
    desc: "في النموذج الممثَّل بهذه الصيغة يحتوي الجزيء ثماني ذرّات كبريت على هيئة حلقة متعرّجة.", page: 135 },
  { id: "silver", name: "الفضة", formula: "Ag", kind: "element", structure: "metal", composition: { Ag: 1 },
    desc: "فلز كلّ ذرّاته من النوع نفسه، لذا يكفي رمز واحد للتعبير عنه.", page: 140 },
  { id: "copper", name: "النحاس", formula: "Cu", kind: "element", structure: "metal", composition: { Cu: 1 },
    desc: "فلز موصل للكهرباء؛ ذرّاته كلّها ذرّات نحاس.", page: 133 },
  { id: "carbon", name: "الكربون", formula: "C", kind: "element", structure: "network", composition: { C: 1 },
    desc: "عنصر ذرّاته كلّها كربون، ويكتب بالرمز C.", page: 133 },

  // ---------------- مركّبات ----------------
  { id: "water", name: "الماء", formula: "H2O", kind: "compound", structure: "molecule", composition: { H: 2, O: 1 }, model: "H2O",
    desc: "ذرّتا هيدروجين وذرّة أكسجين متّحدة كيميائياً.", page: 134,
    decomposes: { tex: "2\\mathrm{H_2O}\\;\\longrightarrow\\;2\\mathrm{H_2}+\\mathrm{O_2}", note: "بالتحليل الكهربائي (جهاز فولطا)", products: [{ sym: "H", n: 2 }, { sym: "O", n: 1 }], productsLabel: "هيدروجين + أكسجين" } },
  { id: "co2", name: "ثنائي أكسيد الكربون", formula: "CO2", kind: "compound", structure: "molecule", composition: { C: 1, O: 2 }, model: "CO2",
    desc: "ذرّة كربون بين ذرّتي أكسجين.", page: 134 },
  { id: "co", name: "أحادي أكسيد الكربون", formula: "CO", kind: "compound", structure: "molecule", composition: { C: 1, O: 1 }, model: "CO",
    desc: "غاز سام ينتج عن الاحتراق غير الكامل." },
  { id: "ammonia", name: "النشادر (الأمونيا)", formula: "NH3", kind: "compound", structure: "molecule", composition: { N: 1, H: 3 }, model: "NH3",
    desc: "ذرّة نتروجين وثلاث ذرّات هيدروجين.", page: 137 },
  { id: "so2", name: "ثنائي أكسيد الكبريت", formula: "SO2", kind: "compound", structure: "molecule", composition: { S: 1, O: 2 }, model: "SO2",
    desc: "ذرّة كبريت وذرّتا أكسجين.", page: 137 },
  { id: "methane", name: "الميتان", formula: "CH4", kind: "compound", structure: "molecule", composition: { C: 1, H: 4 }, model: "CH4",
    desc: "ذرّة كربون وأربع ذرّات هيدروجين.", page: 137 },
  { id: "ethanol", name: "الإيثانول", formula: "C2H5OH", kind: "compound", structure: "molecule", composition: { C: 2, H: 6, O: 1 }, model: "C2H5OH",
    desc: "الهيدروجين يظهر مرّتين في الصيغة: خمس ذرّات في الجزء الأول وواحدة في مجموعة OH، فالمجموع ست.", page: 136 },
  { id: "sulfuric", name: "حمض الكبريت", formula: "H2SO4", kind: "compound", structure: "molecule", composition: { H: 2, S: 1, O: 4 }, model: "H2SO4",
    desc: "هيدروجين 2، كبريت 1، أكسجين 4.", page: 139 },
  { id: "nitric", name: "حمض النتريك", formula: "HNO3", kind: "compound", structure: "molecule", composition: { H: 1, N: 1, O: 3 }, model: "HNO3",
    desc: "يحتوي ثلاثة أنواع من الذرّات: الهيدروجين والنتروجين والأكسجين.", page: 140 },
  { id: "butane", name: "البوتان", formula: "C4H10", kind: "compound", structure: "molecule", composition: { C: 4, H: 10 }, model: "C4H10",
    desc: "كربون 4 وهيدروجين 10؛ غاز يُستعمل وقوداً.", page: 139 },
  { id: "glucose", name: "سكر العنب (الغلوكوز)", formula: "C6H12O6", kind: "compound", structure: "molecule", composition: { C: 6, H: 12, O: 6 },
    desc: "كربون 6 وهيدروجين 12 وأكسجين 6.", page: 139 },
  { id: "cao", name: "أكسيد الكالسيوم", formula: "CaO", kind: "compound", structure: "ionic", composition: { Ca: 1, O: 1 },
    desc: "مركّب من الكالسيوم والأكسجين (الكلس الحيّ).", page: 140 },
  { id: "caco3", name: "كربونات الكالسيوم", formula: "CaCO3", kind: "compound", structure: "ionic", composition: { Ca: 1, C: 1, O: 3 },
    desc: "مادة الحجر الكلسي والرخام وقشر البيض.", page: 139,
    decomposes: { tex: "\\mathrm{CaCO_3}\\;\\longrightarrow\\;\\mathrm{CaO}+\\mathrm{CO_2}", note: "بالتسخين الشديد", products: [{ sym: "Ca", n: 1 }, { sym: "C", n: 1 }, { sym: "O", n: 3 }], productsLabel: "أكسيد الكالسيوم + ثنائي أكسيد الكربون" } },
  { id: "nacl", name: "كلوريد الصوديوم (ملح الطعام)", formula: "NaCl", kind: "compound", structure: "ionic", composition: { Na: 1, Cl: 1 },
    desc: "شبكة أيونية؛ تبيّن الصيغة أبسط نسبة بين الصوديوم والكلور (1 : 1).", page: 134,
    decomposes: { tex: "2\\mathrm{NaCl}\\;\\longrightarrow\\;2\\mathrm{Na}+\\mathrm{Cl_2}", note: "بالتحليل الكهربائي للملح المصهور", products: [{ sym: "Na", n: 1 }, { sym: "Cl", n: 1 }], productsLabel: "صوديوم + كلور" } },
];

export const MAT = new Map(MATERIALS.map((m) => [m.id, m]));
export const MAT_BY_KEY = new Map<string, Material>();
for (const m of MATERIALS) {
  if (m.structure === "metal" || m.structure === "network") continue;
  MAT_BY_KEY.set(compositionKey(m.composition), m);
}

export const matTex = (m: Material) => chemTex(m.formula);
export const kindsOf = (m: Material) => Object.keys(m.composition).length;
export const atomsIn = (m: Material) => Object.values(m.composition).reduce((a, b) => a + b, 0);

export const STRUCTURE_LABEL: Record<Structure, string> = {
  atom: "ذرّات منفردة (جزيء أحادي الذرّة)",
  molecule: "جزيئات",
  ionic: "شبكة أيونية",
  metal: "ذرّات فلز متماثلة",
  network: "ذرّات كربون متماثلة",
};
