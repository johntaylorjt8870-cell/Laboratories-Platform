import { SYMBOL_SET, SYMBOL_MAP } from "./periodic";

/* ------------------------------------------------------------------ */
/*  تحويل الصيغة النصّية (مثل H2SO4) إلى KaTeX                           */
/* ------------------------------------------------------------------ */

/** "H2SO4" → \mathrm{H_{2}SO_{4}} — الأعداد السفلية بعد الرمز مباشرةً */
export function chemTex(formula: string): string {
  let coef = "";
  let body = formula;
  const m = formula.match(/^(\d+)(.*)$/);
  if (m) {
    coef = m[1];
    body = m[2];
  }
  const t = body.replace(/(\d+)/g, "_{$1}");
  return `${coef}\\mathrm{${t}}`;
}

/* ------------------------------------------------------------------ */
/*  محلّل الصيغ                                                          */
/* ------------------------------------------------------------------ */

export type Node =
  | { kind: "el"; sym: string; n: number; explicit: boolean }
  | { kind: "group"; children: Node[]; n: number; explicit: boolean };

export interface Occurrence {
  sym: string;
  /** عدد الذرّات التي يمثّلها هذا الظهور بعد ضرب الأقواس */
  count: number;
}

export type ParseResult =
  | {
      ok: true;
      nodes: Node[];
      counts: Record<string, number>;
      order: string[];
      occurrences: Occurrence[];
      total: number;
      kinds: number;
    }
  | { ok: false; error: string };

const toLatinDigits = (s: string) =>
  s.replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/[₀-₉]/g, (d) => String("₀₁₂₃₄₅₆₇₈₉".indexOf(d)));

export function parseFormula(input: string): ParseResult {
  const s = toLatinDigits(input.replace(/\s+/g, ""));
  if (!s) return { ok: false, error: "اكتب صيغة كيميائية، مثل H2O أو CO2." };
  if (s.length > 40) return { ok: false, error: "الصيغة طويلة جداً." };
  let i = 0;

  const readNumber = (): { n: number; explicit: boolean } => {
    let d = "";
    while (i < s.length && /[0-9]/.test(s[i])) d += s[i++];
    return d ? { n: parseInt(d, 10), explicit: true } : { n: 1, explicit: false };
  };

  const parseSeq = (depth: number): Node[] | string => {
    const nodes: Node[] = [];
    while (i < s.length) {
      const ch = s[i];
      if (ch === "(") {
        i++;
        const inner = parseSeq(depth + 1);
        if (typeof inner === "string") return inner;
        if (s[i] !== ")") return "قوس مفتوح دون قوس إغلاق.";
        i++;
        const { n, explicit } = readNumber();
        if (inner.length === 0) return "قوسان فارغان.";
        nodes.push({ kind: "group", children: inner, n, explicit });
      } else if (ch === ")") {
        if (depth === 0) return "قوس إغلاق زائد.";
        return nodes;
      } else if (/[A-Z]/.test(ch)) {
        let sym = ch;
        i++;
        if (i < s.length && /[a-z]/.test(s[i])) {
          const two = ch + s[i];
          if (SYMBOL_SET.has(two)) {
            sym = two;
            i++;
          } else if (!SYMBOL_SET.has(ch)) {
            return `«${two}» ليس رمز عنصر.`;
          }
        }
        if (!SYMBOL_SET.has(sym)) return `«${sym}» ليس رمز عنصر.`;
        // حرف صغير زائد بعد رمز صحيح (مثل Hx)
        if (i < s.length && /[a-z]/.test(s[i])) return `الحرف «${s[i]}» بعد ${sym} لا يكوّن رمزاً صحيحاً — الحرف الثاني من الرمز يكون صغيراً وبعده عدد أو رمز جديد بحرف كبير.`;
        const { n, explicit } = readNumber();
        if (n === 0) return "العدد السفلي لا يمكن أن يكون صفراً.";
        nodes.push({ kind: "el", sym, n, explicit });
      } else if (/[a-z]/.test(ch)) {
        return `«${ch}» حرف صغير في موضع خاطئ — يبدأ كل رمز بحرف كبير.`;
      } else if (/[0-9]/.test(ch)) {
        return "العدد يأتي بعد الرمز مباشرةً (سفلياً) وليس في بداية الصيغة.";
      } else {
        return `الرمز «${ch}» غير مسموح في الصيغة.`;
      }
    }
    return nodes;
  };

  const res = parseSeq(0);
  if (typeof res === "string") return { ok: false, error: res };
  if (i < s.length) return { ok: false, error: "قوس إغلاق زائد." };

  const counts: Record<string, number> = {};
  const order: string[] = [];
  const occurrences: Occurrence[] = [];
  const walk = (nodes: Node[], mult: number) => {
    for (const nd of nodes) {
      if (nd.kind === "el") {
        const c = nd.n * mult;
        if (!(nd.sym in counts)) {
          counts[nd.sym] = 0;
          order.push(nd.sym);
        }
        counts[nd.sym] += c;
        occurrences.push({ sym: nd.sym, count: c });
      } else {
        walk(nd.children, mult * nd.n);
      }
    }
  };
  walk(res, 1);
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  return { ok: true, nodes: res, counts, order, occurrences, total, kinds: order.length };
}

/** صيغة KaTeX ملوّنة: لكل رمز لونه ولعدده السفلي اللون نفسه (يمكن تخفيت الرموز أو الأعداد) */
export function coloredTex(
  nodes: Node[],
  colorFor: (sym: string) => string,
  opts: { dimSubs?: boolean; dimSyms?: boolean } = {}
): string {
  const dim = "#b9c7bf";
  const go = (ns: Node[]): string =>
    ns
      .map((nd) => {
        if (nd.kind === "el") {
          const c = colorFor(nd.sym);
          const cs = opts.dimSyms ? dim : c;
          const cn = opts.dimSubs ? dim : c;
          const sub = nd.explicit ? `_{\\textcolor{${cn}}{${nd.n}}}` : "";
          return `\\textcolor{${cs}}{\\mathrm{${nd.sym}}}${sub}`;
        }
        const sub = nd.explicit ? `_{${nd.n}}` : "";
        return `\\mathrm{(}${go(nd.children)}\\mathrm{)}${sub}`;
      })
      .join("");
  return go(nodes);
}

export function nameOfSymbol(sym: string): string {
  return SYMBOL_MAP.get(sym)?.ar ?? sym;
}

/** مفتاح التركيب: "H2O1" مرتّباً أبجدياً — لمقارنة التراكيب بغضّ النظر عن الترتيب */
export function compositionKey(counts: Record<string, number>): string {
  return Object.keys(counts)
    .filter((k) => counts[k] > 0)
    .sort()
    .map((k) => `${k}${counts[k]}`)
    .join("");
}

/** الأعداد بالعربية الصحيحة للمذكّر/المؤنّث في الجمل: ذرّة / ذرّتان / ذرّات */
export function atomsWord(n: number): string {
  if (n === 1) return "ذرّة واحدة";
  if (n === 2) return "ذرّتان";
  if (n >= 3 && n <= 10) return `${n} ذرّات`;
  return `${n} ذرّة`;
}
