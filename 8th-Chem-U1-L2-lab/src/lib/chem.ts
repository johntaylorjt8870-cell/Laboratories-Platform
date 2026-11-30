export type Kind = "metal" | "nonmetal" | "noble" | "metalloid";

export interface El {
  z: number;
  sym: string;
  ar: string;
  a: number; // العدد الكتلي للنظير الشائع
  kind: Kind;
  en?: number; // السالبية الكهربائية (بولينغ) — للإثراء
}

export const ELEMENTS: El[] = [
  { z: 1, sym: "H", ar: "هيدروجين", a: 1, kind: "nonmetal", en: 2.2 },
  { z: 2, sym: "He", ar: "هيليوم", a: 4, kind: "noble" },
  { z: 3, sym: "Li", ar: "ليثيوم", a: 7, kind: "metal", en: 0.98 },
  { z: 4, sym: "Be", ar: "بيريليوم", a: 9, kind: "metal", en: 1.57 },
  { z: 5, sym: "B", ar: "بورون", a: 11, kind: "metalloid", en: 2.04 },
  { z: 6, sym: "C", ar: "كربون", a: 12, kind: "nonmetal", en: 2.55 },
  { z: 7, sym: "N", ar: "نيتروجين", a: 14, kind: "nonmetal", en: 3.04 },
  { z: 8, sym: "O", ar: "أكسجين", a: 16, kind: "nonmetal", en: 3.44 },
  { z: 9, sym: "F", ar: "فلور", a: 19, kind: "nonmetal", en: 3.98 },
  { z: 10, sym: "Ne", ar: "نيون", a: 20, kind: "noble" },
  { z: 11, sym: "Na", ar: "صوديوم", a: 23, kind: "metal", en: 0.93 },
  { z: 12, sym: "Mg", ar: "مغنزيوم", a: 24, kind: "metal", en: 1.31 },
  { z: 13, sym: "Al", ar: "ألمنيوم", a: 27, kind: "metal", en: 1.61 },
  { z: 14, sym: "Si", ar: "سيليكون", a: 28, kind: "metalloid", en: 1.9 },
  { z: 15, sym: "P", ar: "فوسفور", a: 31, kind: "nonmetal", en: 2.19 },
  { z: 16, sym: "S", ar: "كبريت", a: 32, kind: "nonmetal", en: 2.58 },
  { z: 17, sym: "Cl", ar: "كلور", a: 35, kind: "nonmetal", en: 3.16 },
  { z: 18, sym: "Ar", ar: "أرغون", a: 40, kind: "noble" },
  { z: 19, sym: "K", ar: "بوتاسيوم", a: 39, kind: "metal", en: 0.82 },
  { z: 20, sym: "Ca", ar: "كالسيوم", a: 40, kind: "metal", en: 1.0 },
];

export const bySym = (s: string) => ELEMENTS.find((e) => e.sym === s)!;
export const byZ = (z: number) => ELEMENTS.find((e) => e.z === z)!;

/** التوزيع الإلكتروني على السويات (حتى Z = 20): 2-8-8-2 */
export function shellsFor(electrons: number): number[] {
  const caps = [2, 8, 8, 8];
  const out: number[] = [];
  let left = electrons;
  for (const c of caps) {
    if (left <= 0) break;
    const t = Math.min(c, left);
    out.push(t);
    left -= t;
  }
  return out;
}

export const valenceOf = (e: El) => {
  const s = shellsFor(e.z);
  return s[s.length - 1];
};

/** هدف الاستقرار: 2 للسوية الأولى (H وHe) و8 لغيرها */
export const targetOf = (e: El) => (e.z <= 2 ? 2 : 8);

export const kindAr: Record<Kind, string> = {
  metal: "فلزّ",
  nonmetal: "لافلزّ",
  noble: "غاز نبيل",
  metalloid: "شبه فلزّ",
};

export const kindColor: Record<Kind, { bg: string; fg: string; ring: string }> = {
  metal: { bg: "#f7e3c8", fg: "#8a4f12", ring: "#e0a766" },
  nonmetal: { bg: "#d7ecdf", fg: "#1f5a3a", ring: "#77b08a" },
  noble: { bg: "#dcdff2", fg: "#3a3f7a", ring: "#9aa1d6" },
  metalloid: { bg: "#e9e4cf", fg: "#6a5f1f", ring: "#c9bc75" },
};

/** تنسيق التوزيع الإلكتروني بصيغة KaTeX: 2-8-1 */
export const cfgTex = (shells: number[]) => shells.map((n) => String(n)).join("\\text{-}");

/** صيغة أيون بـ mhchem */
export function ionTex(sym: string, q: number) {
  if (q === 0) return `\\ce{${sym}}`;
  const m = Math.abs(q);
  const sign = q > 0 ? "+" : "-";
  return m === 1 ? `\\ce{${sym}^${sign}}` : `\\ce{${sym}^${m}${sign}}`;
}

export const chargeTex = (q: number) => (q > 0 ? `+${q}` : q < 0 ? `-${Math.abs(q)}` : "0");

export const nobleFor = (electrons: number) =>
  electrons === 2 ? { sym: "He", ar: "الهيليوم" } : electrons === 10 ? { sym: "Ne", ar: "النيون" } : electrons === 18 ? { sym: "Ar", ar: "الأرغون" } : null;

export const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
export const lcm = (a: number, b: number) => (a * b) / gcd(a, b);

/** سلوك الذرّة المتوقّع كفلزّ يفقد */
export const lossOf = (e: El) => (e.kind === "metal" ? valenceOf(e) : 0);
/** الاكتساب اللازم للّافلزّ */
export const gainOf = (e: El) => (e.kind === "nonmetal" ? targetOf(e) - valenceOf(e) : 0);

/* ------------------------------------------------------------------ */
/* جزيئات تمثيل لويس                                                    */
/* ------------------------------------------------------------------ */
export interface MolAtom {
  sym: string;
  x: number;
  y: number;
  /** موضع الذرّة وهي منفصلة (المرحلة 0) */
  sx: number;
  sy: number;
  /** زوايا الأزواج غير المشتركة (بالدرجات، y للأسفل) */
  lone: number[];
}
export interface MolBond {
  a: number;
  b: number;
  order: 1 | 2 | 3;
}
export interface Molecule {
  id: string;
  tex: string;
  name: string;
  atoms: MolAtom[];
  bonds: MolBond[];
  state: string;
  note: string;
}

const deg = (a: number) => (a * Math.PI) / 180;
const polar = (cx: number, cy: number, r: number, a: number) => ({
  x: cx + r * Math.cos(deg(a)),
  y: cy + r * Math.sin(deg(a)),
});

function radial(cx: number, cy: number, bondLen: number, sepFactor: number, angles: number[]) {
  return angles.map((a) => {
    const p = polar(cx, cy, bondLen, a);
    const s = polar(cx, cy, bondLen * sepFactor, a);
    return { x: p.x, y: p.y, sx: s.x, sy: s.y };
  });
}

const CX = 210;
const CY = 140;
const BL = 62;

const diatomic = (id: string, tex: string, name: string, a: string, b: string, order: 1 | 2 | 3, la: number[], lb: number[], state: string, note: string): Molecule => ({
  id,
  tex,
  name,
  atoms: [
    { sym: a, x: CX - BL / 2, y: CY, sx: 62, sy: CY, lone: la },
    { sym: b, x: CX + BL / 2, y: CY, sx: 358, sy: CY, lone: lb },
  ],
  bonds: [{ a: 0, b: 1, order }],
  state,
  note,
});

const o1 = radial(CX, 100, BL, 2.0, [52, 128]);
const n1 = radial(CX, 96, BL, 1.9, [38, 90, 142]);
const c1 = radial(CX, CY, BL, 1.9, [0, 90, 180, 270]);

export const MOLECULES: Molecule[] = [
  diatomic("h2", "\\ce{H2}", "جزيء الهيدروجين", "H", "H", 1, [], [], "غاز", "كلتا الذرّتين تكتمل سويتها الأولى بإلكترونين (قاعدة الثنائي)، فلا أزواج غير مشتركة."),
  diatomic("f2", "\\ce{F2}", "جزيء الفلور", "F", "F", 1, [-90, 90, 180], [-90, 90, 0], "غاز", "الفلور ينقصه إلكترون واحد فقط: زوج مشترك واحد وثلاثة أزواج غير مشتركة لكل ذرّة."),
  diatomic("cl2", "\\ce{Cl2}", "جزيء الكلور", "Cl", "Cl", 1, [-90, 90, 180], [-90, 90, 0], "غاز", "سؤال الكتاب ص17: السطح 7 لكل ذرّة، ينقصها إلكترون واحد، فيتكوّن زوج مشترك واحد."),
  diatomic("o2", "\\ce{O2}", "جزيء الأكسجين", "O", "O", 2, [-130, 130], [-50, 50], "غاز", "ينقص كل ذرّة إلكترونان فتتكوّن رابطة مضاعفة (زوجان مشتركان)."),
  diatomic("n2", "\\ce{N2}", "جزيء النيتروجين", "N", "N", 3, [180], [0], "غاز", "ينقص كل ذرّة ثلاثة إلكترونات فتتكوّن رابطة ثلاثية (ثلاثة أزواج مشتركة)."),
  diatomic("hcl", "\\ce{HCl}", "كلوريد الهيدروجين", "H", "Cl", 1, [], [-90, 90, 0], "غاز", "مثال محلول من الكتاب: H يكتفي بزوج مشترك واحد، وCl يحتفظ بثلاثة أزواج غير مشتركة."),
  {
    id: "h2o",
    tex: "\\ce{H2O}",
    name: "جزيء الماء",
    atoms: [
      { sym: "O", x: CX, y: 100, sx: CX, sy: 100, lone: [-135, -45] },
      { sym: "H", x: o1[0].x, y: o1[0].y, sx: o1[0].sx, sy: o1[0].sy, lone: [] },
      { sym: "H", x: o1[1].x, y: o1[1].y, sx: o1[1].sx, sy: o1[1].sy, lone: [] },
    ],
    bonds: [
      { a: 0, b: 1, order: 1 },
      { a: 0, b: 2, order: 1 },
    ],
    state: "سائل",
    note: "الأكسجين يشارك بإلكترونين (زوجان مشتركان مع ذرّتي H) ويحتفظ بزوجين غير مشتركين.",
  },
  {
    id: "nh3",
    tex: "\\ce{NH3}",
    name: "النشادر (الأمونيا)",
    atoms: [
      { sym: "N", x: CX, y: 96, sx: CX, sy: 96, lone: [-90] },
      { sym: "H", x: n1[0].x, y: n1[0].y, sx: n1[0].sx, sy: n1[0].sy, lone: [] },
      { sym: "H", x: n1[1].x, y: n1[1].y, sx: n1[1].sx, sy: n1[1].sy, lone: [] },
      { sym: "H", x: n1[2].x, y: n1[2].y, sx: n1[2].sx, sy: n1[2].sy, lone: [] },
    ],
    bonds: [
      { a: 0, b: 1, order: 1 },
      { a: 0, b: 2, order: 1 },
      { a: 0, b: 3, order: 1 },
    ],
    state: "غاز",
    note: "قضيّة البحث ص16: النيتروجين (سطحه 5) يشارك بثلاثة إلكترونات ويبقى له زوج غير مشترك.",
  },
  {
    id: "ch4",
    tex: "\\ce{CH4}",
    name: "غاز الميتان",
    atoms: [
      { sym: "C", x: CX, y: CY, sx: CX, sy: CY, lone: [] },
      { sym: "H", x: c1[0].x, y: c1[0].y, sx: c1[0].sx, sy: c1[0].sy, lone: [] },
      { sym: "H", x: c1[1].x, y: c1[1].y, sx: c1[1].sx, sy: c1[1].sy, lone: [] },
      { sym: "H", x: c1[2].x, y: c1[2].y, sx: c1[2].sx, sy: c1[2].sy, lone: [] },
      { sym: "H", x: c1[3].x, y: c1[3].y, sx: c1[3].sx, sy: c1[3].sy, lone: [] },
    ],
    bonds: [
      { a: 0, b: 1, order: 1 },
      { a: 0, b: 2, order: 1 },
      { a: 0, b: 3, order: 1 },
      { a: 0, b: 4, order: 1 },
    ],
    state: "غاز",
    note: "الكربون (سطحه 4) يشارك بأربعة إلكترونات: أربعة أزواج مشتركة ولا زوج حرّ.",
  },
];

export const molById = (id: string) => MOLECULES.find((m) => m.id === id)!;

/** ألوان CPK هادئة للتمثيل الكروي */
export const cpk: Record<string, string> = {
  H: "#f1f5f2",
  C: "#59615c",
  N: "#4f7fc4",
  O: "#d65f52",
  F: "#7ec88f",
  Cl: "#4aa86a",
};
export const cpkText: Record<string, string> = { H: "#1d3b2b", C: "#fff", N: "#fff", O: "#fff", F: "#12331f", Cl: "#fff" };
export { polar, deg };

/* ------------------------------------------------------------------ */
/* مركّبات أيونية للمشهد التفاعلي                                        */
/* ------------------------------------------------------------------ */
export interface IonicSpec {
  id: string;
  tex: string;
  name: string;
  donors: { sym: string; x: number; y: number }[];
  acceptors: { sym: string; x: number; y: number }[];
  transfers: { d: number; a: number }[];
  ratioText: string;
}

export const IONICS: IonicSpec[] = [
  {
    id: "nacl",
    tex: "\\ce{NaCl}",
    name: "كلوريد الصوديوم",
    donors: [{ sym: "Na", x: 150, y: 165 }],
    acceptors: [{ sym: "Cl", x: 450, y: 165 }],
    transfers: [{ d: 0, a: 0 }],
    ratioText: "ذرّة Na تفقد إلكتروناً واحداً، وذرّة Cl تحتاج إلكتروناً واحداً، فالنسبة $1:1$.",
  },
  {
    id: "mgo",
    tex: "\\ce{MgO}",
    name: "أكسيد المغنزيوم",
    donors: [{ sym: "Mg", x: 150, y: 165 }],
    acceptors: [{ sym: "O", x: 450, y: 165 }],
    transfers: [
      { d: 0, a: 0 },
      { d: 0, a: 0 },
    ],
    ratioText: "ذرّة Mg تفقد إلكترونين، وذرّة O تحتاج إلكترونين، فالنسبة $1:1$.",
  },
  {
    id: "cao",
    tex: "\\ce{CaO}",
    name: "أكسيد الكالسيوم",
    donors: [{ sym: "Ca", x: 150, y: 165 }],
    acceptors: [{ sym: "O", x: 450, y: 165 }],
    transfers: [
      { d: 0, a: 0 },
      { d: 0, a: 0 },
    ],
    ratioText: "ذرّة Ca (سطحها 2) تفقد إلكترونين لذرّة O، فالنسبة $1:1$.",
  },
  {
    id: "mgcl2",
    tex: "\\ce{MgCl2}",
    name: "كلوريد المغنزيوم",
    donors: [{ sym: "Mg", x: 300, y: 165 }],
    acceptors: [
      { sym: "Cl", x: 85, y: 165 },
      { sym: "Cl", x: 515, y: 165 },
    ],
    transfers: [
      { d: 0, a: 0 },
      { d: 0, a: 1 },
    ],
    ratioText: "Mg يفقد إلكترونين، وكل Cl يحتاج إلكتروناً واحداً، فنحتاج ذرّتي كلور: النسبة $1:2$.",
  },
  {
    id: "na2o",
    tex: "\\ce{Na2O}",
    name: "أكسيد الصوديوم",
    donors: [
      { sym: "Na", x: 90, y: 165 },
      { sym: "Na", x: 510, y: 165 },
    ],
    acceptors: [{ sym: "O", x: 300, y: 165 }],
    transfers: [
      { d: 0, a: 0 },
      { d: 1, a: 0 },
    ],
    ratioText: "O يحتاج إلكترونين، وكل Na يعطي إلكتروناً واحداً، فنحتاج ذرّتي صوديوم: النسبة $2:1$.",
  },
];
