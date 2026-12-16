export interface Elem {
  z: number;
  sym: string;
  name: string;
  /** العدد الكلي المعتمد في هذا الدرس (كما في الكتاب أو الأكثر شيوعاً). */
  a: number;
  /** هل العنصر مذكور في أمثلة الكتاب وتمارينه؟ */
  book?: boolean;
}

export const ELEMENTS: Elem[] = [
  { z: 1, sym: "H", name: "الهيدروجين", a: 1, book: true },
  { z: 2, sym: "He", name: "الهيليوم", a: 4 },
  { z: 3, sym: "Li", name: "الليثيوم", a: 7, book: true },
  { z: 4, sym: "Be", name: "البيريليوم", a: 9 },
  { z: 5, sym: "B", name: "البورون", a: 11 },
  { z: 6, sym: "C", name: "الكربون", a: 12, book: true },
  { z: 7, sym: "N", name: "الآزوت (النيتروجين)", a: 14, book: true },
  { z: 8, sym: "O", name: "الأكسجين", a: 16 },
  { z: 9, sym: "F", name: "الفلور", a: 19 },
  { z: 10, sym: "Ne", name: "النيون", a: 20 },
  { z: 11, sym: "Na", name: "الصوديوم", a: 23, book: true },
  { z: 12, sym: "Mg", name: "المغنيزيوم", a: 24 },
  { z: 13, sym: "Al", name: "الألمنيوم", a: 27, book: true },
  { z: 14, sym: "Si", name: "السيليكون", a: 28 },
  { z: 15, sym: "P", name: "الفوسفور", a: 31 },
  { z: 16, sym: "S", name: "الكبريت", a: 32, book: true },
  { z: 17, sym: "Cl", name: "الكلور", a: 37, book: true },
  { z: 18, sym: "Ar", name: "الأرغون", a: 40 },
  { z: 19, sym: "K", name: "البوتاسيوم", a: 39, book: true },
  { z: 20, sym: "Ca", name: "الكالسيوم", a: 40 },
  { z: 21, sym: "Sc", name: "السكانديوم", a: 45 },
  { z: 22, sym: "Ti", name: "التيتانيوم", a: 48 },
  { z: 23, sym: "V", name: "الفاناديوم", a: 51 },
  { z: 24, sym: "Cr", name: "الكروم", a: 52 },
  { z: 25, sym: "Mn", name: "المنغنيز", a: 55 },
  { z: 26, sym: "Fe", name: "الحديد", a: 56, book: true },
  { z: 27, sym: "Co", name: "الكوبالت", a: 59 },
  { z: 28, sym: "Ni", name: "النيكل", a: 58 },
  { z: 29, sym: "Cu", name: "النحاس", a: 63 },
  { z: 30, sym: "Zn", name: "الزنك", a: 64 },
];

export const MAX_Z = ELEMENTS.length;

export function elemByZ(z: number): Elem {
  return ELEMENTS[Math.min(Math.max(z, 1), MAX_Z) - 1];
}

export function elemBySym(sym: string): Elem | undefined {
  return ELEMENTS.find((e) => e.sym === sym);
}

/** عناصر الكتاب (للاختيار السريع). */
export const BOOK_PRESETS = ["H", "Li", "C", "N", "Na", "Al", "S", "Cl", "K", "Fe"].map((s) => elemBySym(s)!);

export type Particle = "proton" | "neutron" | "electron";
export type Focus = Particle | "nucleus" | "space" | null;

export const PARTICLE_META: Record<
  Particle,
  { name: string; plural: string; sign: string; color: string; soft: string; text: string; charge: string }
> = {
  proton: {
    name: "بروتون",
    plural: "البروتونات",
    sign: "+",
    color: "#e0604e",
    soft: "#fdeeea",
    text: "#a5361f",
    charge: "موجبة",
  },
  neutron: {
    name: "نيوترون",
    plural: "النيوترونات",
    sign: "0",
    color: "#7f8f88",
    soft: "#f0f3f2",
    text: "#46564f",
    charge: "معتدلة",
  },
  electron: {
    name: "إلكترون",
    plural: "الإلكترونات",
    sign: "−",
    color: "#3a84c6",
    soft: "#eaf3fb",
    text: "#1f5a90",
    charge: "سالبة",
  },
};
