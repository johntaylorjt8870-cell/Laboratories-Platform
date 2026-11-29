import { useMemo } from "react";
import katex from "katex";

type Props = {
  tex: string;
  display?: boolean;
  className?: string;
};

/** Renders a LaTeX expression with KaTeX inside an LTR-isolated island. */
export function M({ tex, display = false, className = "" }: Props) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(tex, {
        displayMode: display,
        throwOnError: false,
        strict: "ignore",
        trust: true,
      });
    } catch {
      return tex;
    }
  }, [tex, display]);

  if (display) {
    return (
      <div
        dir="ltr"
        className={`math-ltr w-full overflow-x-auto ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }
  return (
    <span
      dir="ltr"
      className={`math-ltr inline-block align-middle ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/** Number / unit island (LTR), e.g. <Num>36 N</Num> */
export function Num({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <bdi dir="ltr" className={`num font-medium ${className}`}>
      {children}
    </bdi>
  );
}

/** Formats a number in scientific LaTeX, e.g. 3.2e-7 → 3.2\times10^{-7} */
export function sci(value: number, digits = 2): string {
  if (value === 0) return "0";
  const exp = Math.floor(Math.log10(Math.abs(value)));
  const mant = value / Math.pow(10, exp);
  const m = parseFloat(mant.toFixed(digits));
  if (exp === 0) return `${m}`;
  if (Math.abs(m) === 1) return `${m < 0 ? "-" : ""}10^{${exp}}`;
  return `${m}\\times10^{${exp}}`;
}

/** Formats a number compactly (plain) */
export function fmt(value: number, digits = 2): string {
  if (!Number.isFinite(value)) return "—";
  const abs = Math.abs(value);
  if (abs !== 0 && (abs < 0.001 || abs >= 1e6)) return value.toExponential(digits);
  return parseFloat(value.toFixed(digits)).toString();
}
