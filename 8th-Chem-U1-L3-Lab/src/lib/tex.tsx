import { Fragment, memo, useMemo, type ReactNode } from "react";
import katex from "katex";
import "katex/contrib/mhchem";
import { cn } from "@/utils/cn";

/* ----------------------------------------------------------------------------
   KaTeX: كل الرموز والأرقام والعبارات الرياضية تُعرض بخط KaTeX
   وبعزلٍ ثنائي الاتجاه (LTR داخل النص العربي RTL) حتى لا تنعكس القيم.
   ------------------------------------------------------------------------- */

const cache = new Map<string, string>();

export function renderTex(src: string, display = false): string {
  const key = (display ? "D:" : "I:") + src;
  const hit = cache.get(key);
  if (hit) return hit;
  let html: string;
  try {
    html = katex.renderToString(src, {
      throwOnError: false,
      displayMode: display,
      strict: "ignore",
      output: "html",
      trust: false,
    });
  } catch {
    html = src;
  }
  cache.set(key, html);
  return html;
}

/** عبارة KaTeX سطرية */
export const M = memo(function M({
  t,
  className,
}: {
  t: string;
  className?: string;
}) {
  const html = useMemo(() => renderTex(t), [t]);
  return (
    <span
      dir="ltr"
      className={cn("tex-inline", className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
});

/** صيغة كيميائية بترميز mhchem، مثل: Al2(SO4)3 أو Na^+ أو Ca^2+ */
export const C = memo(function C({
  f,
  className,
}: {
  f: string;
  className?: string;
}) {
  return <M t={`\\ce{${f}}`} className={className} />;
});

/** عبارة KaTeX في سطر مستقل (عرض كتلي) */
export const MB = memo(function MB({
  t,
  className,
}: {
  t: string;
  className?: string;
}) {
  const html = useMemo(() => renderTex(t, true), [t]);
  return (
    <div
      dir="ltr"
      className={cn("tex-block", className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
});

/** معادلة/صيغة كيميائية في سطر مستقل */
export const CB = memo(function CB({
  f,
  className,
}: {
  f: string;
  className?: string;
}) {
  return <MB t={`\\ce{${f}}`} className={className} />;
});

/* ----------------------------------------------------------------------------
   Rich: نص عربي مع عناصر مضمّنة
     $...$       ← عبارة KaTeX
     $ce:...$    ← صيغة كيميائية (mhchem)
     **...**     ← خط عريض
   وأي أرقام لاتينية في النص العادي تُعرض بخط KaTeX تلقائيًا.
   ------------------------------------------------------------------------- */

const TOKEN = /(\$[^$]+\$|\*\*[^*]+\*\*)/g;
const NUMBER = /(\d+(?:\.\d+)?(?:–\d+(?:\.\d+)?)*)/g;

function plain(text: string, keyBase: string): ReactNode[] {
  return text.split(NUMBER).map((part, i) =>
    i % 2 === 1 ? (
      <span key={`${keyBase}-n${i}`} className="num">
        {part}
      </span>
    ) : (
      <Fragment key={`${keyBase}-t${i}`}>{part}</Fragment>
    )
  );
}

export function renderRich(text: string, keyBase = "r"): ReactNode[] {
  return text.split(TOKEN).map((seg, i) => {
    if (!seg) return null;
    const key = `${keyBase}-${i}`;
    if (seg.startsWith("$") && seg.endsWith("$") && seg.length > 2) {
      const inner = seg.slice(1, -1);
      if (inner.startsWith("ce:")) return <C key={key} f={inner.slice(3)} />;
      return <M key={key} t={inner} />;
    }
    if (seg.startsWith("**") && seg.endsWith("**") && seg.length > 4) {
      return (
        <strong key={key} className="font-semibold text-leaf-900">
          {renderRich(seg.slice(2, -2), key)}
        </strong>
      );
    }
    return <Fragment key={key}>{plain(seg, key)}</Fragment>;
  });
}

export function Rich({ children }: { children: string }) {
  return <>{renderRich(children)}</>;
}

export function P({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  return (
    <p className={cn("text-[1.02rem] leading-[1.95] text-ink/90", className)}>
      {renderRich(children)}
    </p>
  );
}
