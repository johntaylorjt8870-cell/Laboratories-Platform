import { useMemo } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";

/**
 * M — عارض صيغ رياضية KaTeX
 * يعرض الصيغة دائماً ضمن سياق LTR حتى داخل الصفحة العربية (RTL).
 */
/*
 * حماية من ازدواج الشرطة المائلة: بعض مسارات البناء تُضاعف "\" داخل
 * السلاسل المزدوجة الاقتباس، فيفسّرها KaTeX كسطر جديد + نص حرفي.
 * نطبّع هنا كل "\\" إلى "\" — دون كتابة أي شرطة مائلة حرفية في هذا الملف
 * حتى لا تتأثر هي نفسها بأي تمرير تهريب.
 */
const BS = String.fromCharCode(92);
const normalize = (t: string) => t.split(BS + BS).join(BS);

export function M({
  tex,
  block = false,
  className = "",
}: {
  tex: string;
  block?: boolean;
  className?: string;
}) {
  const html = useMemo(() => {
    const clean = normalize(tex);
    try {
      return katex.renderToString(clean, {
        displayMode: block,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return clean;
    }
  }, [tex, block]);

  if (block) {
    return (
      <div
        dir="ltr"
        className={`math-block text-forest-900 ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }
  return (
    <span
      dir="ltr"
      className={`math-inline whitespace-nowrap ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/** رقم أو عبارة لاتينية داخل نص عربي — تحافظ على اتجاه LTR */
export function L({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <bdi dir="ltr" className={`font-mono ${className}`}>
      {children}
    </bdi>
  );
}
