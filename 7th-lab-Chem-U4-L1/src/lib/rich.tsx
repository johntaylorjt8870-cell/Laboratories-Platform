import katex from "katex";
import { Fragment, useMemo, type ReactNode } from "react";

/**
 * قواعد العرض في المنصة:
 *  - كل رمز أو عدد أو عبارة رياضية تُعرض بخط KaTeX.
 *  - كل عبارة رياضية تُعزل بالاتجاه LTR (من اليسار إلى اليمين) داخل النص العربي RTL.
 *  - النص العربي لا يدخل داخل KaTeX أبداً؛ تُوضَع التسميات العربية خارج العبارة.
 */

const cache = new Map<string, string>();

function renderTex(src: string, display: boolean): string {
  const key = (display ? "d:" : "i:") + src;
  const hit = cache.get(key);
  if (hit) return hit;
  let html: string;
  try {
    html = katex.renderToString(src, {
      displayMode: display,
      throwOnError: false,
      strict: false,
      output: "html",
    });
  } catch {
    html = src;
  }
  cache.set(key, html);
  return html;
}

export function Tex({
  children,
  display = false,
  className = "",
}: {
  children: string;
  display?: boolean;
  className?: string;
}) {
  const html = useMemo(() => renderTex(children, display), [children, display]);
  return (
    <span
      dir="ltr"
      className={`tex ${display ? "tex-display" : ""} ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/** عدد منفرد بخط KaTeX (معزول LTR). */
export function Num({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`kx-num ${className}`}>{children}</span>;
}

// عدد، أو مدى (123–130)، أو كسر (1/100000): يُعزل كلّه كوحدة LTR واحدة
const NUM_RE = /(\d+(?:\.\d+)?(?:(?:\s*–\s*|\/)\d+(?:\.\d+)?)*)/g;

function nums(s: string): ReactNode[] {
  return s.split(NUM_RE).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="kx-num">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

function plain(s: string): ReactNode[] {
  return s
    .split(/(\*\*[^*]+\*\*|==[^=]+==)/g)
    .filter((t) => t !== "")
    .map((t, i) => {
      if (t.startsWith("**") && t.endsWith("**")) {
        return (
          <strong key={i} className="font-semibold text-leaf-800">
            {nums(t.slice(2, -2))}
          </strong>
        );
      }
      if (t.startsWith("==") && t.endsWith("==")) {
        return (
          <mark key={i} className="hl">
            {nums(t.slice(2, -2))}
          </mark>
        );
      }
      return <Fragment key={i}>{nums(t)}</Fragment>;
    });
}

/**
 * يحوّل نصاً عربياً يحتوي على:
 *  - $...$   عبارة KaTeX مضمّنة
 *  - **نص**  تغليظ
 *  - ==نص==  تمييز
 *  - أي عدد  يُعرض تلقائياً بخط KaTeX
 */
export function rich(text: string): ReactNode {
  return text.split(/(\$[^$]+\$)/g).map((part, i) => {
    if (part.length > 2 && part.startsWith("$") && part.endsWith("$")) {
      return <Tex key={i}>{part.slice(1, -1)}</Tex>;
    }
    return <Fragment key={i}>{plain(part)}</Fragment>;
  });
}

export function R({ children }: { children: string }) {
  return <>{rich(children)}</>;
}

/** رمز الذرّة بصيغة KaTeX: العدد الكلي أعلى اليسار، والعدد الذري أسفله. */
export function symTex(a: number | string, z: number | string, sym: string): string {
  return `{}^{${a}}_{${z}}\\mathrm{${sym}}`;
}

/** تحويل الأرقام الهندية إلى لاتينية لاستقبال الإدخال بأي نمط. */
export function normDigits(s: string): string {
  return s
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .trim();
}

export function parseIntSafe(s: string): number | null {
  const n = normDigits(s);
  if (!/^\d+$/.test(n)) return null;
  return parseInt(n, 10);
}
