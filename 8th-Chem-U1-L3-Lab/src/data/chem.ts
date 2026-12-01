/* ============================================================================
   بيانات الدرس الثالث — صيغة المركّبات الكيميائية (الكتاب ص18–23)
   + منطق بناء الصيغة والتسمية (مُستخدم في كل المختبرات).
   كل الحسابات هنا تُجرى من اليسار إلى اليمين.
   ========================================================================= */

export type Species = {
  id: string;
  /** صيغة mhchem بدون شحنة، مثل Na أو SO4 */
  base: string;
  /** الشحنة المُوقَّعة: +2 أو -1 ... */
  charge: number;
  /** اسم عربي: للأيون السالب جذر الاسم (كلوريد)، وللموجب الاسم المعرّف (الصوديوم) */
  ar: string;
  kind: "element" | "radical";
  atoms: Record<string, number>;
  /** رقم روماني للفلز ذي التكافؤين (يظهر في الاسم) */
  roman?: string;
  /** هل للفلز أكثر من تكافؤ؟ */
  multi?: boolean;
  /** اسم العنصر/الجذر المفرد (للعرض) */
  label: string;
};

export const chargeCe = (charge: number): string => {
  const m = Math.abs(charge);
  const s = charge > 0 ? "+" : "-";
  return m === 1 ? s : `${m}${s}`;
};

export const speciesCe = (s: Species): string => `${s.base}^${chargeCe(s.charge)}`;

export const chargeTex = (charge: number): string => {
  const m = Math.abs(charge);
  return `${m === 1 ? "" : m}${charge > 0 ? "+" : "-"}`;
};

/* ---------------------------- الأيونات الموجبة ---------------------------- */
export const CATIONS: Species[] = [
  { id: "H", base: "H", charge: 1, ar: "الهيدروجين", kind: "element", atoms: { H: 1 }, label: "هيدروجين" },
  { id: "Na", base: "Na", charge: 1, ar: "الصوديوم", kind: "element", atoms: { Na: 1 }, label: "صوديوم" },
  { id: "K", base: "K", charge: 1, ar: "البوتاسيوم", kind: "element", atoms: { K: 1 }, label: "بوتاسيوم" },
  { id: "Ag", base: "Ag", charge: 1, ar: "الفضة", kind: "element", atoms: { Ag: 1 }, label: "فضة" },
  { id: "NH4", base: "NH4", charge: 1, ar: "الأمونيوم", kind: "radical", atoms: { N: 1, H: 4 }, label: "أمونيوم" },
  { id: "Mg", base: "Mg", charge: 2, ar: "المغنزيوم", kind: "element", atoms: { Mg: 1 }, label: "مغنزيوم" },
  { id: "Ca", base: "Ca", charge: 2, ar: "الكالسيوم", kind: "element", atoms: { Ca: 1 }, label: "كالسيوم" },
  { id: "Zn", base: "Zn", charge: 2, ar: "الزنك", kind: "element", atoms: { Zn: 1 }, label: "زنك" },
  { id: "Cu2", base: "Cu", charge: 2, ar: "النحاس", roman: "II", multi: true, kind: "element", atoms: { Cu: 1 }, label: "نحاس II" },
  { id: "Fe2", base: "Fe", charge: 2, ar: "الحديد", roman: "II", multi: true, kind: "element", atoms: { Fe: 1 }, label: "حديد II" },
  { id: "Al", base: "Al", charge: 3, ar: "الألمنيوم", kind: "element", atoms: { Al: 1 }, label: "ألمنيوم" },
  { id: "Fe3", base: "Fe", charge: 3, ar: "الحديد", roman: "III", multi: true, kind: "element", atoms: { Fe: 1 }, label: "حديد III" },
  { id: "Cu1", base: "Cu", charge: 1, ar: "النحاس", roman: "I", multi: true, kind: "element", atoms: { Cu: 1 }, label: "نحاس I" },
];

/* ---------------------------- الأيونات السالبة ---------------------------- */
export const ANIONS: Species[] = [
  { id: "Cl", base: "Cl", charge: -1, ar: "كلوريد", kind: "element", atoms: { Cl: 1 }, label: "كلور" },
  { id: "Br", base: "Br", charge: -1, ar: "بروميد", kind: "element", atoms: { Br: 1 }, label: "بروم" },
  { id: "OH", base: "OH", charge: -1, ar: "هيدروكسيد", kind: "radical", atoms: { O: 1, H: 1 }, label: "هيدروكسيل" },
  { id: "NO3", base: "NO3", charge: -1, ar: "نترات", kind: "radical", atoms: { N: 1, O: 3 }, label: "نترات" },
  { id: "HCOO", base: "HCOO", charge: -1, ar: "فورمات", kind: "radical", atoms: { H: 1, C: 1, O: 2 }, label: "فورمات" },
  { id: "CH3COO", base: "CH3COO", charge: -1, ar: "خَلّات", kind: "radical", atoms: { C: 2, H: 3, O: 2 }, label: "خلّات" },
  { id: "O", base: "O", charge: -2, ar: "أكسيد", kind: "element", atoms: { O: 1 }, label: "أكسجين" },
  { id: "S", base: "S", charge: -2, ar: "كبريتيد", kind: "element", atoms: { S: 1 }, label: "كبريت" },
  { id: "SO4", base: "SO4", charge: -2, ar: "كبريتات", kind: "radical", atoms: { S: 1, O: 4 }, label: "كبريتات" },
  { id: "CO3", base: "CO3", charge: -2, ar: "كربونات", kind: "radical", atoms: { C: 1, O: 3 }, label: "كربونات" },
  { id: "PO4", base: "PO4", charge: -3, ar: "فوسفات", kind: "radical", atoms: { P: 1, O: 4 }, label: "فوسفات" },
];

export const sp = (id: string): Species => {
  const f = [...CATIONS, ...ANIONS].find((s) => s.id === id);
  if (!f) throw new Error(`species ${id}`);
  return f;
};

/* ------------------------------ جدول ص20 ------------------------------ */
export type ElementRow = {
  key: string;
  sym: string; // رمز mhchem للعرض
  ar: string;
  valence: number;
  sign: 1 | -1;
  roman?: string;
  type: "metal" | "nonmetal";
  /** توزيع إلكتروني بسيط (للعناصر الرئيسية فقط) */
  shells?: number[];
  Z: number;
  speciesId: string;
};

export const ELEMENT_TABLE: ElementRow[] = [
  { key: "Na", sym: "Na", ar: "الصوديوم", valence: 1, sign: 1, type: "metal", Z: 11, shells: [2, 8, 1], speciesId: "Na" },
  { key: "H", sym: "H", ar: "الهيدروجين", valence: 1, sign: 1, type: "nonmetal", Z: 1, shells: [1], speciesId: "H" },
  { key: "Br", sym: "Br", ar: "البروم", valence: 1, sign: -1, type: "nonmetal", Z: 35, speciesId: "Br" },
  { key: "K", sym: "K", ar: "البوتاسيوم", valence: 1, sign: 1, type: "metal", Z: 19, shells: [2, 8, 8, 1], speciesId: "K" },
  { key: "Cl", sym: "Cl", ar: "الكلور", valence: 1, sign: -1, type: "nonmetal", Z: 17, shells: [2, 8, 7], speciesId: "Cl" },
  { key: "Ag", sym: "Ag", ar: "الفضة", valence: 1, sign: 1, type: "metal", Z: 47, speciesId: "Ag" },
  { key: "S", sym: "S", ar: "الكبريت", valence: 2, sign: -1, type: "nonmetal", Z: 16, shells: [2, 8, 6], speciesId: "S" },
  { key: "Mg", sym: "Mg", ar: "المغنزيوم", valence: 2, sign: 1, type: "metal", Z: 12, shells: [2, 8, 2], speciesId: "Mg" },
  { key: "Ca", sym: "Ca", ar: "الكالسيوم", valence: 2, sign: 1, type: "metal", Z: 20, shells: [2, 8, 8, 2], speciesId: "Ca" },
  { key: "O", sym: "O", ar: "الأكسجين", valence: 2, sign: -1, type: "nonmetal", Z: 8, shells: [2, 6], speciesId: "O" },
  { key: "Zn", sym: "Zn", ar: "الزنك", valence: 2, sign: 1, type: "metal", Z: 30, speciesId: "Zn" },
  { key: "Al", sym: "Al", ar: "الألمنيوم", valence: 3, sign: 1, type: "metal", Z: 13, shells: [2, 8, 3], speciesId: "Al" },
  { key: "Fe3", sym: "Fe", ar: "الحديد", valence: 3, sign: 1, roman: "III", type: "metal", Z: 26, speciesId: "Fe3" },
  { key: "Fe2", sym: "Fe", ar: "الحديد", valence: 2, sign: 1, roman: "II", type: "metal", Z: 26, speciesId: "Fe2" },
  { key: "Cu2", sym: "Cu", ar: "النحاس", valence: 2, sign: 1, roman: "II", type: "metal", Z: 29, speciesId: "Cu2" },
  { key: "Cu1", sym: "Cu", ar: "النحاس", valence: 1, sign: 1, roman: "I", type: "metal", Z: 29, speciesId: "Cu1" },
];

/* ------------------------------ جدول الجذور ص21 ------------------------------ */
export const RADICAL_TABLE = [
  { id: "NO3", ar: "جذور النترات", ce: "NO3^-", valence: 1 },
  { id: "HCOO", ar: "جذور الفورمات", ce: "HCOO^-", valence: 1 },
  { id: "SO4", ar: "جذور الكبريتات", ce: "SO4^2-", valence: 2 },
  { id: "CH3COO", ar: "جذور الخلّات", ce: "CH3COO^-", valence: 1 },
  { id: "CO3", ar: "جذور الكربونات", ce: "CO3^2-", valence: 2 },
  { id: "OH", ar: "جذور الهيدروكسيل", ce: "OH^-", valence: 1 },
  { id: "PO4", ar: "جذور الفوسفات", ce: "PO4^3-", valence: 3 },
  { id: "NH4", ar: "جذور الأمونيوم", ce: "NH4^+", valence: 1 },
];

/* --------------------------- بناء الصيغة الكيميائية --------------------------- */
export const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
export const lcm = (a: number, b: number): number => (a * b) / gcd(a, b);

export const partCe = (s: Species, n: number): string => {
  if (n <= 1) return s.base;
  if (s.kind === "radical") return `(${s.base})${n}`;
  return `${s.base}${n}`;
};

export type Built = {
  cat: Species;
  an: Species;
  a: number; // |شحنة الموجب|
  b: number; // |شحنة السالب|
  crossCat: number; // عدد الموجب بعد التبادل (قبل التبسيط)
  crossAn: number; // عدد السالب بعد التبادل (قبل التبسيط)
  g: number;
  nc: number; // بعد التبسيط
  na: number;
  ce: string;
  atoms: Record<string, number>;
  total: number;
  bracket: boolean;
  water: boolean;
  checkTex: string;
  name: string;
};

export const sumAtoms = (cat: Species, nc: number, an: Species, na: number): Record<string, number> => {
  const out: Record<string, number> = {};
  for (const [k, v] of Object.entries(cat.atoms)) out[k] = (out[k] ?? 0) + v * nc;
  for (const [k, v] of Object.entries(an.atoms)) out[k] = (out[k] ?? 0) + v * na;
  return out;
};

export const ACID_NAMES: Record<string, string> = {
  NO3: "حمض النتريك",
  SO4: "حمض الكبريت",
  PO4: "حمض الفوسفور",
  CO3: "حمض الكربون",
  Cl: "حمض كلور الماء",
  Br: "حمض بروم الماء",
  HCOO: "حمض النمل (الفورميك)",
  CH3COO: "حمض الخل (الخلّيك)",
  S: "كبريتيد الهيدروجين",
};

export const compoundName = (cat: Species, an: Species): string => {
  if (cat.id === "H" && an.id === "OH") return "الماء";
  const metal = cat.ar + (cat.roman ? ` ${cat.roman}` : "");
  return `${an.ar} ${metal}`;
};

export const buildCompound = (cat: Species, an: Species, nc?: number, na?: number): Built => {
  const a = Math.abs(cat.charge);
  const b = Math.abs(an.charge);
  const g = gcd(a, b);
  const crossCat = b;
  const crossAn = a;
  const bestNc = b / g;
  const bestNa = a / g;
  const ncF = nc ?? bestNc;
  const naF = na ?? bestNa;
  const water = cat.id === "H" && an.id === "OH";
  const ce = water ? "H2O" : `${partCe(cat, ncF)}${partCe(an, naF)}`;
  const atoms = sumAtoms(cat, ncF, an, naF);
  const total = Object.values(atoms).reduce((x, y) => x + y, 0);
  return {
    cat,
    an,
    a,
    b,
    crossCat,
    crossAn,
    g,
    nc: ncF,
    na: naF,
    ce,
    atoms,
    total,
    bracket: (ncF > 1 && cat.kind === "radical") || (naF > 1 && an.kind === "radical"),
    water,
    checkTex: `(+${a})\\times ${ncF} + (-${b})\\times ${naF} = ${a * ncF - b * naF}`,
    name: compoundName(cat, an),
  };
};

/** صافي الشحنة لعدّين مختارين */
export const netCharge = (cat: Species, nc: number, an: Species, na: number): number =>
  cat.charge * nc + an.charge * na;

/** ترتيب العناصر عند عرض عدّ الذرّات */
export const ELEMENT_ORDER = ["Na", "K", "Ag", "Mg", "Ca", "Zn", "Cu", "Fe", "Al", "N", "C", "S", "P", "Cl", "Br", "O", "H"];

export const orderedAtoms = (atoms: Record<string, number>): Array<[string, number]> =>
  Object.entries(atoms).sort(
    (x, y) =>
      (ELEMENT_ORDER.indexOf(x[0]) === -1 ? 99 : ELEMENT_ORDER.indexOf(x[0])) -
      (ELEMENT_ORDER.indexOf(y[0]) === -1 ? 99 : ELEMENT_ORDER.indexOf(y[0]))
  );

/** ألوان العناصر (هادئة، قريبة من CPK) */
export const ATOM_COLORS: Record<string, { fill: string; stroke: string; text: string }> = {
  H: { fill: "#f4f7f4", stroke: "#a9b8ad", text: "#37483d" },
  C: { fill: "#5d6b63", stroke: "#3d4943", text: "#ffffff" },
  N: { fill: "#5b8bd0", stroke: "#3c68a8", text: "#ffffff" },
  O: { fill: "#dd7866", stroke: "#b85644", text: "#ffffff" },
  S: { fill: "#e3c25a", stroke: "#b8982f", text: "#4a3a08" },
  P: { fill: "#eaa65a", stroke: "#c07f31", text: "#4a2c05" },
  Cl: { fill: "#63b878", stroke: "#3f9455", text: "#ffffff" },
  Na: { fill: "#9a7ccc", stroke: "#7658ad", text: "#ffffff" },
  Ca: { fill: "#8bb7a3", stroke: "#5f917c", text: "#ffffff" },
  Mg: { fill: "#7fb2c4", stroke: "#528a9e", text: "#ffffff" },
  Al: { fill: "#b3bcc4", stroke: "#8a949d", text: "#2f3a42" },
  K: { fill: "#b08bc4", stroke: "#8a62a3", text: "#ffffff" },
  Zn: { fill: "#9fb0b8", stroke: "#74878f", text: "#1f2b30" },
  Fe: { fill: "#c68c6a", stroke: "#9c6745", text: "#ffffff" },
  Cu: { fill: "#d29a6b", stroke: "#a97245", text: "#ffffff" },
  Ag: { fill: "#c9d0d4", stroke: "#98a2a8", text: "#2f3a42" },
  Br: { fill: "#b9695b", stroke: "#8d473b", text: "#ffffff" },
};
export const atomColor = (el: string) =>
  ATOM_COLORS[el] ?? { fill: "#cfd8d2", stroke: "#8ea096", text: "#27342c" };

/** تحويل صيغة بسيطة إلى TeX بخط Roman لعرض أجزاء ملوّنة */
export const sub = (n: number) => (n > 1 ? `_{${n}}` : "");
