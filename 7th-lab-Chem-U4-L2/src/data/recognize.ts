import { MATERIALS, MAT_BY_KEY, type Material } from "./materials";
import { compositionKey, chemTex } from "./chem";

export interface Recognition {
  exact: Material | null;
  multiples: { m: Material; k: number }[];
}

/** التعرّف على المادة من أعداد الذرّات: تطابق تام أو مضاعفات صحيحة لمادة معروفة */
export function recognize(counts: Record<string, number>): Recognition {
  const clean: Record<string, number> = {};
  Object.entries(counts).forEach(([k, v]) => {
    if (v > 0) clean[k] = v;
  });
  const exact = MAT_BY_KEY.get(compositionKey(clean)) ?? null;
  const multiples: { m: Material; k: number }[] = [];
  const keys = Object.keys(clean);
  if (keys.length) {
    for (const m of MATERIALS) {
      const mk = Object.keys(m.composition);
      if (mk.length !== keys.length) continue;
      if (!mk.every((s) => s in clean)) continue;
      const k = clean[mk[0]] / m.composition[mk[0]];
      if (!Number.isInteger(k) || k < 2) continue;
      if (mk.every((s) => clean[s] === k * m.composition[s])) multiples.push({ m, k });
    }
  }
  return { exact, multiples };
}

/** ترتيب هيل: الكربون ثم الهيدروجين ثم الباقي أبجدياً */
export function hillFormula(counts: Record<string, number>): string {
  const syms = Object.keys(counts).filter((s) => counts[s] > 0);
  const hasC = syms.includes("C");
  const first = hasC ? ["C", "H"].filter((s) => syms.includes(s)) : [];
  const rest = syms.filter((s) => !first.includes(s)).sort();
  return [...first, ...rest].map((s) => `${s}${counts[s] > 1 ? counts[s] : ""}`).join("");
}

export const texOfCounts = (counts: Record<string, number>) => chemTex(hillFormula(counts));
