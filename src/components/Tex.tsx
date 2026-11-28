import katex from "katex";

type TexProps = {
  tex: string;
  display?: boolean;
  className?: string;
};

/** عبارة رياضية/كيميائية بخط KaTeX، معزولة دائماً LTR داخل النص العربي. */
export function Tex({ tex, display = false, className = "" }: TexProps) {
  const html = katex.renderToString(tex, {
    displayMode: display,
    throwOnError: false,
    strict: "ignore",
  });
  return (
    <bdi
      dir="ltr"
      className={`math-ltr ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/** رقم بخط KaTeX (LTR). */
export function Num({
  value,
  className = "",
}: {
  value: number | string;
  className?: string;
}) {
  return <Tex tex={String(value)} className={className} />;
}
