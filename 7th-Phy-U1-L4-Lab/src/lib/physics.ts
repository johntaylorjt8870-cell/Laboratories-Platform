/** ثوابت ودوال مساعدة للمختبر — الحسابات كلها من اليسار إلى اليمين */

export const G = 10; // m·s⁻² كما في الكتاب
export const HP_W = 750; // 1 HP = 750 W (علاقة الكتاب)

export const work = (F: number, d: number) => F * d;
export const power = (W: number, t: number) => (t > 0 ? W / t : 0);

/** وسم String.raw لكتابة صيغ TeX دون مضاعفة الشرطات المائلة */
export const r = String.raw;

/** تنسيق رقم: فاصلة عشرية نقطة، إشارة ناقص رياضية، بلا فواصل آلاف (كما في الكتاب) */
export function fmt(n: number, max = 2): string {
  if (!Number.isFinite(n)) return "—";
  const f = 10 ** max;
  const v = Math.round((n + Number.EPSILON * Math.sign(n)) * f) / f;
  const s = v.toLocaleString("en-US", { maximumFractionDigits: max, useGrouping: false });
  return s.replace("-", "\u2212");
}

/** تنسيق رقم داخل TeX (إشارة ناقص عادية) */
export function tex(n: number, max = 2): string {
  return fmt(n, max).replace("\u2212", "-");
}

/** تحليل رقم مكتوب من الطالب: يقبل الأرقام العربية الهندية والفاصلة العشرية */
export function parseNum(input: string): number | null {
  const map: Record<string, string> = {
    "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4", "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9",
    "۰": "0", "۱": "1", "۲": "2", "۳": "3", "۴": "4", "۵": "5", "۶": "6", "۷": "7", "۸": "8", "۹": "9",
    "٫": ".", "،": ".", ",": ".", "−": "-", "–": "-",
  };
  const s = input
    .trim()
    .split("")
    .map((c) => map[c] ?? c)
    .join("")
    .replace(/\s+/g, "");
  if (!/^-?\d*\.?\d+$/.test(s)) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

export function nearly(a: number, b: number, rel = 0.01): boolean {
  if (b === 0) return Math.abs(a) < 1e-9;
  return Math.abs(a - b) / Math.abs(b) <= rel;
}

export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}
export function randInt(lo: number, hi: number, step = 1): number {
  const n = Math.floor((hi - lo) / step) + 1;
  return lo + Math.floor(Math.random() * n) * step;
}
export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
