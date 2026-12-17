import type { ReactNode } from "react";
import { BookOpen, Sparkles, AlertTriangle, Lightbulb, ShieldAlert, CheckCircle2, XCircle, FlaskConical } from "lucide-react";
import { cn } from "@/utils/cn";

/** رأس كل تبويب */
export function TabHeader({
  icon, eyebrow, title, children, page,
}: { icon: ReactNode; eyebrow: string; title: string; children?: ReactNode; page?: string }) {
  return (
    <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start">
      <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-forest-500 to-forest-800 text-white shadow-[0_14px_26px_-12px_rgba(15,58,43,0.9)]">
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="eyebrow">{eyebrow}</span>
          {page && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sand px-3 py-1 text-xs font-bold text-[#7a5f1a]">
              <BookOpen size={13} /> الكتاب: ص <span className="num">{page}</span>
            </span>
          )}
        </div>
        <h2 className="h-section mt-2">{title}</h2>
        {children && <div className="prose-ar mt-1 max-w-3xl text-forest-800/90">{children}</div>}
      </div>
    </header>
  );
}

type CalloutKind = "info" | "enrich" | "warn" | "safety" | "tip" | "book" | "good" | "bad";
const CALLOUT: Record<CalloutKind, { cls: string; icon: ReactNode; label: string }> = {
  info: { cls: "border-sky/40 bg-sky/10 text-forest-900", icon: <Lightbulb size={18} className="text-[#2f8da0]" />, label: "تذكّر" },
  enrich: { cls: "border-plum/30 bg-plum/10 text-forest-900", icon: <Sparkles size={18} className="text-plum" />, label: "إثراء" },
  warn: { cls: "border-[#e5b84a]/50 bg-[#fbf1cf]/70 text-forest-900", icon: <AlertTriangle size={18} className="text-[#b8860b]" />, label: "انتبه" },
  safety: { cls: "border-clay/40 bg-clay/10 text-forest-900", icon: <ShieldAlert size={18} className="text-clay" />, label: "سلامة" },
  tip: { cls: "border-forest-300 bg-forest-100/70 text-forest-900", icon: <FlaskConical size={18} className="text-forest-600" />, label: "جرّب" },
  book: { cls: "border-sand-deep/60 bg-sand/70 text-forest-900", icon: <BookOpen size={18} className="text-[#7a5f1a]" />, label: "من الكتاب" },
  good: { cls: "border-forest-400 bg-forest-100 text-forest-900", icon: <CheckCircle2 size={18} className="text-forest-600" />, label: "أحسنت" },
  bad: { cls: "border-clay/50 bg-clay/10 text-forest-900", icon: <XCircle size={18} className="text-clay" />, label: "راجع" },
};

export function Callout({
  kind = "info", title, children, className,
}: { kind?: CalloutKind; title?: string; children: ReactNode; className?: string }) {
  const c = CALLOUT[kind];
  return (
    <div className={cn("flex gap-3 rounded-2xl border p-4", c.cls, className)}>
      <div className="mt-1 shrink-0">{c.icon}</div>
      <div className="min-w-0 flex-1 text-[15px] leading-8">
        <div className="mb-0.5 font-bold">{title ?? c.label}</div>
        <div className="[&_p]:my-1">{children}</div>
      </div>
    </div>
  );
}

export function SubTitle({ children, icon, className }: { children: ReactNode; icon?: ReactNode; className?: string }) {
  return (
    <h3 className={cn("mb-3 mt-1 flex items-center gap-2 text-xl font-bold text-forest-800", className)}>
      {icon && <span className="grid h-8 w-8 place-items-center rounded-lg bg-forest-100 text-forest-600">{icon}</span>}
      {children}
    </h3>
  );
}

export function Pill({ children, tone = "green", className }: { children: ReactNode; tone?: "green" | "sand" | "clay" | "sky" | "plum" | "gray"; className?: string }) {
  const tones = {
    green: "bg-forest-100 text-forest-700",
    sand: "bg-sand text-[#7a5f1a]",
    clay: "bg-clay/15 text-[#a04a28]",
    sky: "bg-sky/20 text-[#256b7a]",
    plum: "bg-plum/15 text-[#5b3fa8]",
    gray: "bg-slate-100 text-slate-600",
  };
  return <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold", tones[tone], className)}>{children}</span>;
}

/** شريط تبديل بين خيارات */
export function Segmented<T extends string>({
  value, onChange, options, className,
}: { value: T; onChange: (v: T) => void; options: { v: T; label: ReactNode }[]; className?: string }) {
  return (
    <div role="tablist" className={cn("inline-flex flex-wrap gap-1 rounded-2xl bg-forest-100/80 p-1", className)}>
      {options.map((o) => (
        <button
          key={o.v}
          role="tab"
          aria-selected={value === o.v}
          onClick={() => onChange(o.v)}
          className={cn(
            "cursor-pointer rounded-xl px-4 py-1.5 text-sm font-bold transition",
            value === o.v ? "bg-white text-forest-800 shadow-sm" : "text-forest-700/80 hover:bg-white/60"
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/** شارة نتيجة صح/خطأ */
export function Verdict({ ok, children }: { ok: boolean; children: ReactNode }) {
  return (
    <div className={cn("fade-in flex items-start gap-2 rounded-xl px-3 py-2 text-[15px] leading-7", ok ? "bg-forest-100 text-forest-800" : "bg-clay/12 text-[#8a3d1f]")}>
      {ok ? <CheckCircle2 size={18} className="mt-1.5 shrink-0" /> : <XCircle size={18} className="mt-1.5 shrink-0" />}
      <div>{children}</div>
    </div>
  );
}
