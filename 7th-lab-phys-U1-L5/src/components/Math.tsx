import { memo, useMemo, type ReactNode } from "react";
import katex from "katex";

/** تحويل صيغة TeX إلى HTML بواسطة KaTeX */
export function texHTML(tex: string, display = false): string {
  try {
    return katex.renderToString(tex, {
      throwOnError: false,
      displayMode: display,
      strict: false,
      output: "html",
      trust: false,
    });
  } catch {
    return tex;
  }
}

/** عبارة رياضية ضمن السطر — دائماً من اليسار إلى اليمين */
export const M = memo(function M({ t, className }: { t: string; className?: string }) {
  const html = useMemo(() => texHTML(t), [t]);
  return <span className={"m " + (className ?? "")} dir="ltr" dangerouslySetInnerHTML={{ __html: html }} />;
});

/** معادلة مستقلة في سطر خاص */
export const MB = memo(function MB({ t, className }: { t: string; className?: string }) {
  const html = useMemo(() => texHTML(t, true), [t]);
  return <div className={"mb " + (className ?? "")} dir="ltr" dangerouslySetInnerHTML={{ __html: html }} />;
});

const ROLE_CLASS: Record<string, string> = {
  e: "bg-effort-soft text-[#9a5d0e] ring-effort/30",
  r: "bg-resist-soft text-[#9c3a27] ring-resist/30",
  f: "bg-fulcrum-soft text-fulcrum ring-fulcrum/30",
  s: "bg-sky-soft text-[#27597a] ring-sky/30",
  g: "bg-moss-100 text-moss-800 ring-moss-400/40",
};

const TOKEN = /(\$[^$]+\$|\*\*[^*]+\*\*|\[\[[erfsg]:[^\]]+\]\])/g;

/**
 * نص غني: $...$ ← KaTeX ، **...** ← خط عريض ،
 * [[e:نص]] جهد ، [[r:نص]] مقاومة ، [[f:نص]] ارتكاز ، [[s:نص]] مسافة/ارتفاع ، [[g:نص]] مصطلح
 */
export function R({ children }: { children: string }): ReactNode {
  const parts = children.split(TOKEN).filter((p) => p !== "");
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("$") && p.endsWith("$") && p.length > 2) return <M key={i} t={p.slice(1, -1)} />;
        if (p.startsWith("**") && p.endsWith("**")) return <strong key={i} className="font-bold text-moss-900">{R({ children: p.slice(2, -2) })}</strong>;
        if (p.startsWith("[[")) {
          const k = p[2];
          const body = p.slice(4, -2);
          return (
            <span key={i} className={"mx-0.5 inline-block rounded-md px-1.5 py-0 font-semibold ring-1 ring-inset " + ROLE_CLASS[k]}>
              {R({ children: body })}
            </span>
          );
        }
        return <span key={i}>{p}</span>;
      })}
    </>
  );
}

/** عبارة رياضية داخل SVG عبر foreignObject */
export function SvgMath({
  x,
  y,
  tex,
  w = 120,
  h = 30,
  size = 16,
  color = "#17322a",
  anchor = "middle",
  bold = false,
}: {
  x: number;
  y: number;
  tex: string;
  w?: number;
  h?: number;
  size?: number;
  color?: string;
  anchor?: "start" | "middle" | "end";
  bold?: boolean;
}) {
  const html = useMemo(() => texHTML(tex), [tex]);
  const left = anchor === "middle" ? x - w / 2 : anchor === "start" ? x : x - w;
  const justify = anchor === "middle" ? "center" : anchor === "start" ? "flex-start" : "flex-end";
  return (
    <foreignObject x={left} y={y - h / 2} width={w} height={h} className="svgm">
      <div
        style={{ fontSize: size, color, justifyContent: justify, fontWeight: bold ? 700 : 400 }}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </foreignObject>
  );
}

/** تنسيق الأرقام: إزالة الأصفار الزائدة */
export function fmt(n: number, d = 2): string {
  if (!isFinite(n)) return "—";
  const s = n.toFixed(d);
  return s.includes(".") ? s.replace(/0+$/, "").replace(/\.$/, "") : s;
}

/** كمية مع وحدة بصيغة TeX */
export function qty(v: number, unit: string, d = 2): string {
  return `${fmt(v, d)}\\,\\mathrm{${unit}}`;
}
