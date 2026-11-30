import katex from "katex";
import "katex/contrib/mhchem";
import { Fragment, type ReactNode } from "react";

const cache = new Map<string, string>();

function render(src: string, display: boolean) {
  const key = (display ? "d:" : "i:") + src;
  let html = cache.get(key);
  if (!html) {
    html = katex.renderToString(src, { throwOnError: false, displayMode: display, strict: "ignore", trust: false });
    cache.set(key, html);
  }
  return html;
}

/** عبارة KaTeX — معزولة LTR دائماً */
export function Tex({ c, d = false, className = "" }: { c: string; d?: boolean; className?: string }) {
  return <span dir="ltr" className={`${d ? "tex-block" : "tex"} ${className}`} dangerouslySetInnerHTML={{ __html: render(c, d) }} />;
}

/** صيغة كيميائية عبر mhchem */
export function F({ c, d = false, className = "" }: { c: string; d?: boolean; className?: string }) {
  return <Tex c={`\\ce{${c}}`} d={d} className={className} />;
}

const TOKEN = /(\$[^$]+\$|\[\[[^\]]+\]\]|\*\*[^*]+\*\*)/g;
const NUM = /(\d+(?:\.\d+)?)/g;

function plain(s: string, k: string): ReactNode[] {
  return s.split(NUM).map((p, i) => {
    if (!p) return null;
    return i % 2 === 1 ? <Tex key={k + i} c={p} /> : <Fragment key={k + i}>{p}</Fragment>;
  });
}

function parse(s: string, k = ""): ReactNode[] {
  return s.split(TOKEN).map((p, i) => {
    if (!p) return null;
    const key = `${k}${i}-`;
    if (p.startsWith("$") && p.endsWith("$") && p.length > 2) return <Tex key={key} c={p.slice(1, -1)} />;
    if (p.startsWith("[[")) return <Tex key={key} c={`\\ce{${p.slice(2, -2)}}`} />;
    if (p.startsWith("**") && p.endsWith("**")) return <strong key={key} className="font-bold text-g-900">{parse(p.slice(2, -2), key)}</strong>;
    return <Fragment key={key}>{plain(p, key)}</Fragment>;
  });
}

/**
 * نصّ غني: الأرقام تتحوّل تلقائياً إلى KaTeX،
 * $...$ رياضيات، [[...]] صيغة كيميائية، **...** خط عريض.
 */
export function R({ children }: { children: string }) {
  return <>{parse(children)}</>;
}
