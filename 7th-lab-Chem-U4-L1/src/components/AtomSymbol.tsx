import { cn } from "@/utils/cn";
import { R, Tex } from "@/lib/rich";

type Hi = "A" | "Z" | "X" | null;

const SIZES = {
  sm: { sym: "text-4xl", num: "text-lg", box: "px-2.5 py-1.5 gap-1.5", h: "h-16" },
  md: { sym: "text-6xl", num: "text-2xl", box: "px-3.5 py-2 gap-2", h: "h-24" },
  lg: { sym: "text-8xl", num: "text-4xl", box: "px-5 py-3 gap-3", h: "h-36" },
} as const;

/** التمثيل الرمزي للذرّة: العدد الكلي A أعلى الرمز، والعدد الذري Z أسفله. */
export function AtomSymbol({
  a,
  z,
  sym,
  size = "md",
  hi = null,
  className,
}: {
  a: number | string;
  z: number | string;
  sym: string;
  size?: keyof typeof SIZES;
  hi?: Hi;
  className?: string;
}) {
  const s = SIZES[size];
  const dim = (k: Exclude<Hi, null>) => (hi && hi !== k ? "opacity-25" : "opacity-100");
  return (
    <div
      dir="ltr"
      className={cn(
        "kx inline-flex items-stretch rounded-3xl border-2 border-leaf-300 bg-gradient-to-br from-white to-leaf-50 shadow-inner",
        s.box,
        className,
      )}
    >
      <div className={cn("flex flex-col justify-between", s.h)}>
        <span
          className={cn(
            "rounded-lg px-1 text-center font-medium leading-none text-leaf-700 transition",
            s.num,
            dim("A"),
            hi === "A" && "bg-leaf-100 ring-2 ring-leaf-400",
          )}
        >
          {a}
        </span>
        <span
          className={cn(
            "rounded-lg px-1 text-center font-medium leading-none text-coral-500 transition",
            s.num,
            dim("Z"),
            hi === "Z" && "bg-coral-50 ring-2 ring-coral-400",
          )}
        >
          {z}
        </span>
      </div>
      <span
        className={cn(
          "flex items-center rounded-xl px-1 font-medium leading-none text-leaf-950 transition",
          s.sym,
          dim("X"),
          hi === "X" && "bg-gold-50 ring-2 ring-gold-300",
        )}
      >
        {sym}
      </span>
    </div>
  );
}

/** عدّاد جسيمات صغير مع لون الجسيم. */
export function CountPill({
  kind,
  value,
  label,
}: {
  kind: "proton" | "neutron" | "electron";
  value: number | string;
  label: string;
}) {
  const map = {
    proton: "bg-coral-50 text-coral-600 border-coral-400/40",
    neutron: "bg-slate-50 text-slate-600 border-slate-400/40",
    electron: "bg-sky-50 text-sky-600 border-sky-400/40",
  };
  const dot = {
    proton: "bg-coral-500",
    neutron: "bg-slate-500",
    electron: "bg-sky-500",
  };
  return (
    <div className={cn("flex items-center gap-2.5 rounded-2xl border px-3 py-2", map[kind])}>
      <span className={cn("h-3.5 w-3.5 rounded-full", dot[kind])} />
      <span className="text-sm font-medium">{label}</span>
      <span className="kx mr-auto text-2xl font-medium tabular-nums">{value}</span>
    </div>
  );
}

export type EqPart =
  | { tex: string; label?: string; tone?: "proton" | "neutron" | "electron" | "leaf" | "gold" | "plain" }
  | { op: string };

const EQ_TONE = {
  proton: "bg-coral-50 text-coral-600 border-coral-400/50",
  neutron: "bg-slate-50 text-slate-600 border-slate-400/50",
  electron: "bg-sky-50 text-sky-600 border-sky-400/50",
  leaf: "bg-leaf-100 text-leaf-800 border-leaf-300",
  gold: "bg-gold-50 text-gold-700 border-gold-300",
  plain: "bg-white text-leaf-950 border-leaf-200",
};

/**
 * معادلة مكتوبة من اليسار إلى اليمين: كل حدّ بخط KaTeX وتحته تسميته العربية.
 * (لا نكتب العربية داخل KaTeX حفاظاً على سلامة الاتجاهين).
 */
export function Eq({ parts, className }: { parts: EqPart[]; className?: string }) {
  return (
    <div dir="ltr" className={cn("flex flex-wrap items-start justify-center gap-x-2.5 gap-y-3", className)}>
      {parts.map((p, i) =>
        "op" in p ? (
          <span key={i} className="pt-2.5 text-xl text-leaf-700">
            <Tex>{p.op}</Tex>
          </span>
        ) : (
          <div key={i} className="flex flex-col items-center gap-1">
            <span className={cn("min-w-12 rounded-2xl border px-3.5 py-1.5 text-center text-xl", EQ_TONE[p.tone ?? "plain"])}>
              <Tex>{p.tex}</Tex>
            </span>
            {p.label && (
              <span dir="rtl" className="max-w-24 text-center text-[11.5px] font-medium leading-4 text-leaf-800/80">
                <R>{p.label}</R>
              </span>
            )}
          </div>
        ),
      )}
    </div>
  );
}
