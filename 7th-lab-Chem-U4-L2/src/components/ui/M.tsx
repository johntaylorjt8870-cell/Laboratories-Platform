import { useMemo, type ReactNode } from "react";
import katex from "katex";
import { cn } from "@/utils/cn";
import { chemTex } from "@/data/chem";

const cache = new Map<string, string>();

export function renderTex(t: string, display = false): string {
  const key = (display ? "D:" : "I:") + t;
  const hit = cache.get(key);
  if (hit) return hit;
  let html: string;
  try {
    html = katex.renderToString(t, { throwOnError: false, displayMode: display, output: "html", strict: "ignore" });
  } catch {
    html = t;
  }
  cache.set(key, html);
  return html;
}

interface MProps {
  /** تعبير KaTeX */
  t: string;
  /** عرض مستقل في سطر خاص */
  block?: boolean;
  size?: "md" | "big" | "huge";
  className?: string;
  title?: string;
}

/** عبارة رياضية — تُعرض دائماً من اليسار إلى اليمين داخل نص عربي */
export function M({ t, block = false, size = "md", className, title }: MProps) {
  const html = useMemo(() => renderTex(t, block), [t, block]);
  return (
    <span
      dir="ltr"
      role="math"
      aria-label={title ?? t.replace(/\\mathrm|\\textcolor\{[^}]*\}|[{}\\]/g, "")}
      className={cn(block ? "m-block" : "m-inline", size === "big" && "m-big", size === "huge" && "m-huge", className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/** صيغة كيميائية من نص بسيط: <F f="H2SO4" /> */
export function F({ f, block, size, className }: { f: string; block?: boolean; size?: MProps["size"]; className?: string }) {
  return <M t={chemTex(f)} block={block} size={size} className={className} title={f} />;
}

/** نص لاتيني/إنكليزي قصير داخل جملة عربية */
export function Ltr({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <bdi dir="ltr" className={cn("ltr font-math", className)}>
      {children}
    </bdi>
  );
}

/** عملية حسابية تُكتب من اليسار إلى اليمين: 2 + 1 = 3 */
export function Calc({ children, className }: { children: string; className?: string }) {
  return <M t={children} className={className} />;
}
