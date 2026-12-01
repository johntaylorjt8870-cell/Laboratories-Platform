import { useState, type CSSProperties, type ReactNode } from "react";
import { AlertTriangle, Check, FlaskConical, Info, Lightbulb, RotateCcw, Sparkles, X } from "lucide-react";
import { cn } from "@/utils/cn";
import { useProgress } from "@/lib/progress";
import { M, MB, N, R, rich } from "./math";

/* ───────────────── ألوان مشتركة ───────────────── */
export type Tone = "forest" | "sand" | "coral" | "lake" | "mist";

export const toneVar: Record<Tone, string> = {
  forest: "var(--color-forest-500)",
  sand: "var(--color-sand-400)",
  coral: "var(--color-coral-500)",
  lake: "var(--color-lake-500)",
  mist: "var(--color-mist-500)",
};

const toneSoft: Record<Tone, string> = {
  forest: "bg-forest-50 border-forest-200 text-forest-900",
  sand: "bg-sand-50 border-sand-200 text-[#5a4413]",
  coral: "bg-coral-50 border-coral-100 text-coral-700",
  lake: "bg-lake-50 border-lake-100 text-lake-700",
  mist: "bg-mist-100 border-mist-300 text-mist-700",
};

/* ───────────────── بطاقة عامة ───────────────── */
export function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <section className={cn("paper rounded-3xl border border-forest-200/80 p-4 shadow-[0_18px_40px_-28px_rgba(26,57,43,0.45)] sm:p-6", className)}>
      {children}
    </section>
  );
}

export function SectionTitle({ icon, children, sub, className }: { icon?: ReactNode; children: ReactNode; sub?: ReactNode; className?: string }) {
  return (
    <div className={cn("mb-4 flex items-start gap-3", className)}>
      {icon && <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-forest-100 text-forest-700">{icon}</span>}
      <div>
        <h3 className="text-lg font-bold leading-snug text-forest-900 sm:text-xl">{rich(children)}</h3>
        {sub && <p className="mt-0.5 text-sm leading-7 text-muted">{rich(sub)}</p>}
      </div>
    </div>
  );
}

/* ───────────────── حاوية المختبر ───────────────── */
export function LabBox({ title, hint, children, actions }: { title: ReactNode; hint?: ReactNode; children: ReactNode; actions?: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-forest-300/70 bg-white shadow-[0_24px_50px_-30px_rgba(26,57,43,0.6)]">
      <div className="relative flex flex-wrap items-center gap-3 bg-gradient-to-l from-forest-800 via-forest-700 to-forest-600 px-4 py-3 text-white sm:px-6">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25">
          <FlaskConical className="h-5 w-5" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <div className="text-[11px] font-semibold tracking-wide text-forest-200">مختبر تفاعلي</div>
          <h3 className="truncate text-base font-bold sm:text-lg">{rich(title)}</h3>
        </div>
        {actions}
      </div>
      {hint && <div className="border-b border-forest-100 bg-forest-50/80 px-4 py-2.5 text-sm leading-7 text-forest-800 sm:px-6">{rich(hint)}</div>}
      <div className="p-3 sm:p-5">{children}</div>
    </div>
  );
}

/* ───────────────── أزرار ───────────────── */
type BtnVariant = "primary" | "soft" | "ghost" | "danger" | "sand";
export function Btn({
  children,
  onClick,
  variant = "primary",
  className,
  disabled,
  type = "button",
  pressed,
  title,
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: BtnVariant;
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit";
  pressed?: boolean;
  title?: string;
}) {
  const v: Record<BtnVariant, string> = {
    primary: "bg-forest-600 text-white shadow-[0_8px_18px_-8px_rgba(46,108,78,0.9)] hover:bg-forest-700 active:translate-y-px",
    soft: "bg-forest-100 text-forest-800 hover:bg-forest-200",
    ghost: "border border-forest-200 bg-white text-forest-800 hover:bg-forest-50",
    danger: "bg-coral-500 text-white hover:bg-coral-600",
    sand: "bg-sand-100 text-[#5a4413] border border-sand-200 hover:bg-sand-200",
  };
  return (
    <button
      type={type}
      title={title}
      aria-pressed={pressed}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-2xl px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50",
        v[variant],
        pressed && "ring-2 ring-forest-500 ring-offset-2",
        className,
      )}
    >
      {rich(children)}
    </button>
  );
}

/* ───────────────── منزلق ───────────────── */
export function LabSlider({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  readout,
  tone = "forest",
  disabled,
  ticks,
}: {
  label: ReactNode;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
  readout: ReactNode;
  tone?: Tone;
  disabled?: boolean;
  ticks?: [ReactNode, ReactNode];
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <label className={cn("block rounded-2xl border border-forest-100 bg-white px-4 py-3", disabled && "opacity-60")}>
      <div className="mb-0.5 flex items-center justify-between gap-3">
        <span className="text-sm font-semibold text-forest-900">{rich(label)}</span>
        <span className="rounded-xl bg-forest-50 px-3 py-0.5 text-base font-semibold text-forest-900 ring-1 ring-forest-100">{readout}</span>
      </div>
      <input
        type="range"
        className="lab-range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ "--pct": `${pct}%`, "--c": toneVar[tone] } as CSSProperties}
      />
      <div dir="ltr" className="flex justify-between text-[11px] leading-none text-muted">
        <span className="kx">{ticks ? ticks[0] : min}</span>
        <span className="kx">{ticks ? ticks[1] : max}</span>
      </div>
    </label>
  );
}

/* ───────────────── مبدّل خيارات ───────────────── */
export function Seg<T extends string | number>({
  options,
  value,
  onChange,
  className,
  size = "md",
}: {
  options: { id: T; label: ReactNode; icon?: ReactNode }[];
  value: T;
  onChange: (v: T) => void;
  className?: string;
  size?: "sm" | "md";
}) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)} role="group">
      {options.map((o) => {
        const on = o.id === value;
        return (
          <button
            key={String(o.id)}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(o.id)}
            className={cn(
              "inline-flex cursor-pointer items-center gap-2 rounded-2xl border font-semibold transition",
              size === "sm" ? "min-h-9 px-3 text-[13px]" : "min-h-11 px-4 text-sm",
              on ? "border-forest-600 bg-forest-600 text-white shadow-[0_8px_16px_-10px_rgba(46,108,78,1)]" : "border-forest-200 bg-white text-forest-800 hover:bg-forest-50",
            )}
          >
            {o.icon}
            {rich(o.label)}
          </button>
        );
      })}
    </div>
  );
}

/* ───────────────── تنبيهات ───────────────── */
export function Callout({
  tone = "forest",
  title,
  children,
  icon,
  className,
}: {
  tone?: "forest" | "sand" | "coral" | "lake";
  title?: ReactNode;
  children: ReactNode;
  icon?: "info" | "warn" | "idea" | "ok" | "none";
  className?: string;
}) {
  const ic = icon ?? (tone === "sand" ? "idea" : tone === "coral" ? "warn" : tone === "lake" ? "info" : "ok");
  const Icon = ic === "warn" ? AlertTriangle : ic === "idea" ? Lightbulb : ic === "info" ? Info : ic === "ok" ? Sparkles : null;
  return (
    <div className={cn("flex gap-3 rounded-2xl border px-4 py-3 text-[15px] leading-8", toneSoft[tone], className)}>
      {Icon && <Icon className="mt-1.5 h-5 w-5 shrink-0 opacity-80" aria-hidden />}
      <div className="min-w-0">
        {title && <div className="font-bold">{rich(title)}</div>}
        <div>{rich(children)}</div>
      </div>
    </div>
  );
}

/* ───────────────── أمثلة من الحياة ───────────────── */
export type LifeItem = { emoji: string; title: string; text: string; math?: string; tone?: Tone };

export function RealLife({ items, title = "من الحياة اليومية" }: { items: LifeItem[]; title?: string }) {
  return (
    <div>
      <div className="mb-3 flex items-center gap-2 text-sm font-bold text-forest-800">
        <span className="h-px flex-1 bg-gradient-to-l from-forest-300 to-transparent" />
        <span className="rounded-full bg-sand-100 px-3 py-1 text-[#5a4413] ring-1 ring-sand-200">🌍 {title}</span>
        <span className="h-px flex-1 bg-gradient-to-r from-forest-300 to-transparent" />
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it) => (
          <article key={it.title} className="group relative overflow-hidden rounded-2xl border border-forest-100 bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-[0_16px_30px_-22px_rgba(26,57,43,0.7)]">
            <div className="absolute -start-6 -top-6 h-20 w-20 rounded-full bg-forest-100/70 transition group-hover:scale-125" />
            <div className="relative flex items-start gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-forest-50 text-2xl ring-1 ring-forest-100">{it.emoji}</span>
              <div className="min-w-0">
                <h4 className="font-bold leading-snug text-forest-900">{it.title}</h4>
                <p className="mt-1 text-[14px] leading-7 text-muted">
                  <R t={it.text} />
                </p>
                {it.math && <MB small className="mt-1 rounded-xl bg-forest-50 px-2">{it.math}</MB>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

/* ───────────────── مقدّمة التبويب ───────────────── */
export function TabIntro({ no, title, lead, formula, chips }: { no: number; title: string; lead: string; formula?: string; chips?: string[] }) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-forest-200 bg-gradient-to-br from-white via-forest-50 to-forest-100 p-5 sm:p-7">
      <div aria-hidden className="pointer-events-none absolute -end-16 -top-20 h-64 w-64 rounded-full border-[28px] border-forest-200/40" />
      <div aria-hidden className="pointer-events-none absolute -bottom-16 start-1/3 h-40 w-40 rounded-full bg-sand-200/30 blur-xl" />
      <div className="relative grid items-center gap-5 md:grid-cols-[1fr_auto]">
        <div>
          <div className="mb-1 inline-flex items-center gap-2 rounded-full bg-forest-600 px-3 py-0.5 text-xs font-bold text-white">
            الفكرة <span className="kx">{no}</span>
          </div>
          <h2 className="text-2xl font-bold leading-tight text-forest-950 sm:text-3xl">{title}</h2>
          <p className="mt-2 max-w-2xl text-[15.5px] leading-8 text-forest-900/85">
            <R t={lead} />
          </p>
          {chips && (
            <div className="mt-3 flex flex-wrap gap-2">
              {chips.map((c) => (
                <span key={c} className="rounded-full border border-forest-200 bg-white px-3 py-0.5 text-[13px] font-semibold text-forest-700">
                  <R t={c} />
                </span>
              ))}
            </div>
          )}
        </div>
        {formula && (
          <div className="rounded-2xl border border-forest-200 bg-white px-6 py-3 shadow-[0_14px_28px_-20px_rgba(26,57,43,0.7)]">
            <MB>{formula}</MB>
          </div>
        )}
      </div>
    </div>
  );
}

/* ───────────────── قيمة مقروءة ───────────────── */
export function Stat({ label, children, tone = "forest", big }: { label: ReactNode; children: ReactNode; tone?: Tone; big?: boolean }) {
  return (
    <div className={cn("rounded-2xl border px-4 py-3", toneSoft[tone])}>
      <div className="text-[13px] font-semibold opacity-80">{rich(label)}</div>
      <div className={cn("kx font-semibold leading-tight", big ? "text-3xl" : "text-2xl")}>{children}</div>
    </div>
  );
}

/* ───────────────── سؤال تحقق سريع ───────────────── */
export function MiniCheck({
  id,
  question,
  options,
  correct,
  explain,
}: {
  id: string;
  question: string;
  options: string[];
  correct: number;
  explain: string;
}) {
  const { complete, done } = useProgress();
  const [picked, setPicked] = useState<number | null>(null);
  const ok = picked === correct;
  const pass = (i: number) => {
    setPicked(i);
    if (i === correct) complete(id);
  };
  return (
    <div className="rounded-3xl border-2 border-dashed border-forest-300 bg-white/80 p-4 sm:p-6">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-sand-100 px-3 py-0.5 text-xs font-bold text-[#5a4413] ring-1 ring-sand-200">🎯 تحقّق سريع</span>
        {done.includes(id) && (
          <span className="inline-flex items-center gap-1 rounded-full bg-forest-600 px-3 py-0.5 text-xs font-bold text-white">
            <Check className="h-3.5 w-3.5" /> أتقنت هذه الفكرة
          </span>
        )}
      </div>
      <p className="mb-3 text-[16px] font-semibold leading-8 text-forest-950">
        <R t={question} />
      </p>
      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((o, i) => {
          const chosen = picked === i;
          const state = picked === null ? "idle" : i === correct && (chosen || ok) ? "right" : chosen ? "wrong" : "idle";
          return (
            <button
              key={i}
              type="button"
              onClick={() => pass(i)}
              className={cn(
                "flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl border px-4 py-2 text-start text-[15px] font-medium transition",
                state === "idle" && "border-forest-200 bg-white hover:border-forest-400 hover:bg-forest-50",
                state === "right" && "border-forest-500 bg-forest-100 text-forest-900",
                state === "wrong" && "border-coral-300 bg-coral-50 text-coral-700",
              )}
            >
              <span
                className={cn(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                  state === "right" ? "bg-forest-600 text-white" : state === "wrong" ? "bg-coral-500 text-white" : "bg-forest-100 text-forest-700",
                )}
              >
                {state === "right" ? <Check className="h-4 w-4" /> : state === "wrong" ? <X className="h-4 w-4" /> : "أبجد"[i]}
              </span>
              <span className="min-w-0">
                <R t={o} />
              </span>
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div className={cn("anim-rise mt-3 rounded-2xl px-4 py-3 text-[15px] leading-8", ok ? "bg-forest-100 text-forest-900" : "bg-coral-50 text-coral-700")}>
          <b>{ok ? "أحسنت! " : "حاول مرة أخرى. "}</b>
          <R t={explain} />
          {!ok && (
            <button type="button" className="ms-3 inline-flex cursor-pointer items-center gap-1 text-sm font-bold underline" onClick={() => setPicked(null)}>
              <RotateCcw className="h-3.5 w-3.5" /> أعد المحاولة
            </button>
          )}
        </div>
      )}
    </div>
  );
}

/* ───────────────── سطر خطوة حل ───────────────── */
export function StepRow({ n, label, math }: { n: number; label: ReactNode; math?: string }) {
  return (
    <li className="flex gap-3">
      <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-forest-600 text-xs font-bold text-white">
        <span className="kx">{n}</span>
      </span>
      <div className="min-w-0 flex-1">
        <div className="text-[15px] leading-8 text-forest-900">{rich(label)}</div>
        {math && <MB small className="rounded-xl bg-forest-50/80 px-2">{math}</MB>}
      </div>
    </li>
  );
}

/* ───────────────── مؤشر الإشارة (موجب / سالب / معدوم) ───────────────── */
export type Sign = "pos" | "neg" | "zero";
export function SignBadge({ sign, className }: { sign: Sign; className?: string }) {
  const map = {
    pos: { t: "عمل موجب", c: "bg-forest-600 text-white", s: "+" },
    neg: { t: "عمل سالب", c: "bg-coral-500 text-white", s: "−" },
    zero: { t: "عمل معدوم", c: "bg-mist-500 text-white", s: "0" },
  }[sign];
  return (
    <span className={cn("inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-bold", map.c, className)}>
      <span className="kx flex h-5 w-5 items-center justify-center rounded-full bg-white/25 text-sm leading-none">{map.s}</span>
      {map.t}
    </span>
  );
}

export { M, MB, N, R };
