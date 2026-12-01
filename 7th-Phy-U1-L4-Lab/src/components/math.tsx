import { Children, Fragment, memo, type ReactNode } from "react";
import katex from "katex";
import { cn } from "@/utils/cn";

/**
 * KaTeX — الرياضيات تُعرض دائماً من اليسار إلى اليمين (dir="ltr" + unicode-bidi: isolate)
 * حتى داخل الفقرات العربية، فلا تنقلب الأرقام ولا الرموز ولا العمليات.
 */
const MACROS: Record<string, string> = {
  "\\un": "\\,\\text{#1}", // قيمة + وحدة:  5\un{N}
  "\\cdt": "\\!\\cdot\\!",
};

const cache = new Map<string, string>();

function render(src: string, display: boolean): string {
  const key = (display ? "D|" : "I|") + src;
  const hit = cache.get(key);
  if (hit) return hit;
  const html = katex.renderToString(src, {
    throwOnError: false,
    displayMode: display,
    strict: "ignore",
    macros: { ...MACROS },
    output: "htmlAndMathml",
  });
  cache.set(key, html);
  return html;
}

/** معادلة ضمن السطر */
export const M = memo(function M({ children, className }: { children: string; className?: string }) {
  return <span dir="ltr" className={cn("math-inline", className)} dangerouslySetInnerHTML={{ __html: render(children, false) }} />;
});

/** معادلة في سطر مستقل (مركزية، من اليسار إلى اليمين) */
export const MB = memo(function MB({ children, className, small }: { children: string; className?: string; small?: boolean }) {
  return <div dir="ltr" className={cn("math-block", small && "sm", className)} dangerouslySetInnerHTML={{ __html: render(children, true) }} />;
});

/**
 * عزل مقاطع الأرقام واللاتينية داخل النص العربي كمقاطع LTR مستقلة:
 * فبدونه تتحول الأرقام بعد الحرف العربي إلى «أرقام عربية» في خوارزمية الاتجاهات
 * فيُعكس ترتيب «20 g» ليصبح «g 20». هنا تبقى القيمة والوحدة والعمليات من اليسار إلى اليمين.
 */
const TOK = "(?:[A-Za-z0-9°%/·^_+×=<>\\u2212]|[.,](?=\\d))+";
const LTR_RUN = new RegExp(`(${TOK}(?:\\s+${TOK})*)`, "g");

export function ltr(s: string): ReactNode[] {
  return s.split(LTR_RUN).map((p, i) =>
    i % 2 === 1 ? (
      <span key={i} className="ltr-run">
        {p}
      </span>
    ) : (
      <Fragment key={i}>{p}</Fragment>
    ),
  );
}

/** نص عربي يحوي معادلات بين علامتي $ ... $ ونصاً عريضاً بين ** ** */
export const R = memo(function R({ t }: { t: string }) {
  const parts = t.split("$");
  return (
    <>
      {parts.map((p, i) =>
        i % 2 === 1 ? (
          <M key={i}>{p}</M>
        ) : (
          <Fragment key={i}>
            {p.split("**").map((q, j) => (j % 2 === 1 ? <b key={j}>{ltr(q)}</b> : <Fragment key={j}>{ltr(q)}</Fragment>))}
          </Fragment>
        ),
      )}
    </>
  );
});

/** يمرّر أي نص عادي داخل العقدة عبر عزل الأرقام (للأطفال والعناوين) */
export function rich(node: ReactNode): ReactNode {
  return Children.map(node, (c) => (typeof c === "string" ? <R t={c} /> : c));
}

/** قيمة سريعة التحديث بخط KaTeX (للأرقام التي تتغير كل إطار) */
export function N({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn("kx", className)}>{children}</span>;
}
