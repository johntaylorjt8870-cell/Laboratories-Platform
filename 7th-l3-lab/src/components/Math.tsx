import katex from "katex";
import { useMemo } from "react";

/** صيغة رياضية ضمن السطر — تُعرض دائماً من اليسار إلى اليمين (LTR) */
export function M({ tex, className = "" }: { tex: string; className?: string }) {
  const html = useMemo(
    () => katex.renderToString(tex, { throwOnError: false, output: "html", strict: "ignore" }),
    [tex]
  );
  return <span dir="ltr" className={`math ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}

/** صيغة رياضية في سطر مستقل ومتوسّطة */
export function MB({ tex, className = "" }: { tex: string; className?: string }) {
  const html = useMemo(
    () =>
      katex.renderToString(tex, {
        throwOnError: false,
        displayMode: true,
        output: "html",
        strict: "ignore",
      }),
    [tex]
  );
  return <div dir="ltr" className={`math-block ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}

/** قيمة عددية مع وحدتها: 30 N */
export function Q({ v, u = "N", className = "" }: { v: number | string; u?: string; className?: string }) {
  return <M className={className} tex={`${v}\\,\\mathrm{${u}}`} />;
}

/** نص KaTeX خام (لاستخدامه داخل SVG) */
export function katexHtml(tex: string) {
  return katex.renderToString(tex, { throwOnError: false, output: "html", strict: "ignore" });
}
