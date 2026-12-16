import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import {
  AlertTriangle,
  BookOpen,
  Check,
  ChevronDown,
  Lightbulb,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  X,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/utils/cn";
import { M, MB, R } from "./Math";

/* ───────────── بطاقة ───────────── */
export function Card({
  children,
  className,
  tone = "white",
}: {
  children: ReactNode;
  className?: string;
  tone?: "white" | "soft" | "dark" | "sand";
}) {
  const tones = {
    white: "bg-white/90 border-moss-200/80",
    soft: "bg-moss-50/90 border-moss-200",
    dark: "bg-moss-900 text-moss-50 border-moss-800",
    sand: "bg-sand-50 border-sand-200",
  };
  return (
    <section className={cn("rounded-3xl border p-5 shadow-[0_8px_30px_-12px_rgba(30,59,46,0.18)] backdrop-blur sm:p-7", tones[tone], className)}>
      {children}
    </section>
  );
}

export function H3({ children, icon: Icon, className }: { children: ReactNode; icon?: LucideIcon; className?: string }) {
  return (
    <h3 className={cn("mb-3 flex items-center gap-2.5 text-xl font-bold text-moss-900 sm:text-[1.35rem]", className)}>
      {Icon && (
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-moss-100 text-moss-700">
          <Icon size={19} strokeWidth={2.2} />
        </span>
      )}
      {typeof children === "string" ? <R>{children}</R> : children}
    </h3>
  );
}

export function P({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("my-3 text-[1.02rem] leading-8 text-moss-900/90", className)}>
      {typeof children === "string" ? <R>{children}</R> : children}
    </p>
  );
}

/* ───────────── رأس الفكرة ───────────── */
export function SectionHead({
  no,
  total,
  icon: Icon,
  title,
  lead,
  goals,
}: {
  no: number;
  total: number;
  icon: LucideIcon;
  title: string;
  lead: string;
  goals?: string[];
}) {
  return (
    <header className="relative overflow-hidden rounded-3xl bg-gradient-to-l from-moss-800 via-moss-700 to-moss-600 p-6 text-white shadow-lg shadow-moss-900/15 sm:p-8">
      <svg className="pointer-events-none absolute -left-10 -top-10 h-64 w-64 opacity-[0.12]" viewBox="0 0 100 100" aria-hidden>
        <circle cx="50" cy="50" r="46" fill="none" stroke="#fff" strokeWidth="1.5" strokeDasharray="3 4" />
        <circle cx="50" cy="50" r="32" fill="none" stroke="#fff" strokeWidth="1.5" />
        <circle cx="50" cy="50" r="10" fill="#fff" />
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={i} x1="50" y1="50" x2={50 + 46 * Math.cos((i * Math.PI) / 4)} y2={50 + 46 * Math.sin((i * Math.PI) / 4)} stroke="#fff" strokeWidth="1.5" />
        ))}
      </svg>
      <div className="relative flex flex-wrap items-start gap-5">
        <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/30 backdrop-blur">
          <Icon size={32} strokeWidth={1.8} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-center gap-2 text-sm font-medium text-moss-100">
            <span className="rounded-full bg-white/15 px-3 py-0.5">
              الفكرة <M t={String(no)} /> من <M t={String(total)} />
            </span>
          </div>
          <h2 className="text-2xl font-bold leading-snug sm:text-[2rem]">{title}</h2>
          <p className="mt-2 max-w-3xl text-[1.02rem] leading-8 text-moss-50/95 [&_strong]:text-white">
            <R>{lead}</R>
          </p>
          {goals && (
            <ul className="mt-4 flex flex-wrap gap-2">
              {goals.map((g) => (
                <li key={g} className="flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1 text-sm text-moss-50 ring-1 ring-white/20">
                  <Check size={14} className="text-sand-300" /> <R>{g}</R>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </header>
  );
}

/* ───────────── تنبيهات ───────────── */
const CALLOUT = {
  tip: { icon: Lightbulb, title: "فكرة", cls: "border-moss-300 bg-moss-50 text-moss-900", chip: "bg-moss-600 text-white" },
  warn: { icon: AlertTriangle, title: "انتبه", cls: "border-effort/50 bg-effort-soft/70 text-[#6b410a]", chip: "bg-effort text-white" },
  mistake: { icon: X, title: "خطأ شائع", cls: "border-resist/40 bg-resist-soft/70 text-[#6e2617]", chip: "bg-resist text-white" },
  book: { icon: BookOpen, title: "من الكتاب", cls: "border-sky/40 bg-sky-soft/70 text-[#1d4660]", chip: "bg-sky text-white" },
  enrich: { icon: Sparkles, title: "إثراء — خارج الكتاب", cls: "border-sand-300 bg-gradient-to-l from-sand-100 to-sand-50 text-[#5b4410]", chip: "bg-sand-500 text-white" },
  safe: { icon: ShieldCheck, title: "سلامتك أولاً", cls: "border-fulcrum/40 bg-fulcrum-soft/70 text-[#124440]", chip: "bg-fulcrum text-white" },
} as const;

export function Callout({
  kind = "tip",
  title,
  children,
  className,
}: {
  kind?: keyof typeof CALLOUT;
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  const c = CALLOUT[kind];
  const Icon = c.icon;
  return (
    <aside className={cn("my-4 rounded-2xl border-2 border-dashed p-4 sm:p-5", c.cls, className)}>
      <div className="mb-1.5 flex items-center gap-2">
        <span className={cn("grid h-7 w-7 place-items-center rounded-lg", c.chip)}>
          <Icon size={15} strokeWidth={2.4} />
        </span>
        <strong className="text-[0.95rem] font-bold">{title ?? c.title}</strong>
      </div>
      <div className="text-[0.98rem] leading-8">{typeof children === "string" ? <R>{children}</R> : children}</div>
    </aside>
  );
}

/* ───────────── أزرار ───────────── */
export function Btn({
  children,
  onClick,
  variant = "primary",
  icon: Icon,
  className,
  disabled,
  size = "md",
}: {
  children?: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "soft" | "ghost" | "sand";
  icon?: LucideIcon;
  className?: string;
  disabled?: boolean;
  size?: "sm" | "md";
}) {
  const v = {
    primary: "bg-moss-700 text-white hover:bg-moss-800 shadow-md shadow-moss-900/20",
    soft: "bg-moss-100 text-moss-800 hover:bg-moss-200",
    ghost: "bg-transparent text-moss-700 hover:bg-moss-100 ring-1 ring-moss-300",
    sand: "bg-sand-100 text-[#5b4410] hover:bg-sand-200 ring-1 ring-sand-300",
  };
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-45",
        size === "sm" ? "px-3 py-1.5 text-sm" : "px-4 py-2.5 text-[0.95rem]",
        v[variant],
        className,
      )}
    >
      {Icon && <Icon size={size === "sm" ? 15 : 18} strokeWidth={2.3} />}
      {children}
    </button>
  );
}

/* ───────────── منزلق + إدخال عددي ───────────── */
export function Slider({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  unit,
  color = "var(--color-moss-600)",
  decimals = 0,
  disabled,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  color?: string;
  decimals?: number;
  disabled?: boolean;
}) {
  const [txt, setTxt] = useState(String(value));
  const [focus, setFocus] = useState(false);
  useEffect(() => {
    if (!focus) setTxt(String(Number(value.toFixed(decimals))));
  }, [value, focus, decimals]);
  const pct = ((value - min) / (max - min)) * 100;
  const commit = (s: string) => {
    const n = parseFloat(s);
    if (!isNaN(n)) onChange(Math.min(max, Math.max(min, n)));
  };
  return (
    <div className={cn("py-1.5", disabled && "pointer-events-none opacity-50")}>
      <div className="mb-0.5 flex items-center justify-between gap-3">
        <label className="text-[0.93rem] font-semibold text-moss-900">
          <R>{label}</R>
        </label>
        <div className="flex items-center gap-1.5" dir="ltr">
          <input
            type="number"
            className="num w-[4.6rem] rounded-lg border border-moss-300 bg-white px-1 py-0.5 text-[0.95rem] font-semibold text-moss-900 outline-none focus:border-moss-600 focus:ring-2 focus:ring-moss-300/60"
            value={txt}
            min={min}
            max={max}
            step={step}
            onFocus={() => setFocus(true)}
            onBlur={() => {
              setFocus(false);
              commit(txt);
            }}
            onChange={(e) => {
              setTxt(e.target.value);
              const n = parseFloat(e.target.value);
              if (!isNaN(n) && n >= min && n <= max) onChange(n);
            }}
            aria-label={label.replace(/\$|\*|\[\[.:|\]\]/g, "")}
          />
          {unit && (
            <span className="w-9 text-start text-sm text-moss-700">
              <M t={`\\mathrm{${unit}}`} />
            </span>
          )}
        </div>
      </div>
      <input
        type="range"
        className="rng"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        style={{ "--c": color, "--p": `${pct}%` } as CSSProperties}
      />
    </div>
  );
}

/* ───────────── اختيار مجزّأ ───────────── */
export function Segmented<T extends string | number>({
  options,
  value,
  onChange,
  className,
}: {
  options: { id: T; label: string; icon?: LucideIcon; color?: string }[];
  value: T;
  onChange: (v: T) => void;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap gap-1.5 rounded-2xl bg-moss-100/80 p-1.5", className)} role="tablist">
      {options.map((o) => {
        const on = o.id === value;
        const Icon = o.icon;
        return (
          <button
            key={String(o.id)}
            type="button"
            role="tab"
            aria-selected={on}
            onClick={() => onChange(o.id)}
            className={cn(
              "flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-sm font-semibold transition",
              on ? "bg-white text-moss-900 shadow-md shadow-moss-900/10 ring-1 ring-moss-200" : "text-moss-700 hover:bg-white/60",
            )}
          >
            {Icon && <Icon size={16} style={{ color: on ? o.color : undefined }} />}
            <R>{o.label}</R>
          </button>
        );
      })}
    </div>
  );
}

/* ───────────── مسرح الرسم ───────────── */
export function Stage({ children, className, caption }: { children: ReactNode; className?: string; caption?: string }) {
  return (
    <div
      className={cn("stage relative overflow-hidden rounded-2xl border border-moss-200 bg-gradient-to-b from-white to-moss-50 shadow-inner", className)}
      style={{
        backgroundImage:
          "linear-gradient(rgba(47,95,72,.055) 1px, transparent 1px), linear-gradient(90deg, rgba(47,95,72,.055) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      {children}
      {caption && (
        <span className="absolute right-3 top-3 rounded-full bg-moss-900/80 px-3 py-0.5 text-xs font-medium text-moss-50 backdrop-blur">{caption}</span>
      )}
    </div>
  );
}

/* ───────────── مفتاح الألوان ───────────── */
export function Legend({ items = ["e", "r", "f"] }: { items?: ("e" | "r" | "f" | "s")[] }) {
  const map = {
    e: { c: "var(--color-effort)", t: "قوة الجهد" },
    r: { c: "var(--color-resist)", t: "قوة المقاومة" },
    f: { c: "var(--color-fulcrum)", t: "نقطة الارتكاز" },
    s: { c: "var(--color-sky)", t: "المسافة / الارتفاع" },
  };
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-moss-800">
      {items.map((k) => (
        <span key={k} className="flex items-center gap-1.5 font-medium">
          <span className="h-3.5 w-3.5 rounded-full ring-2 ring-white" style={{ background: map[k].c }} />
          {map[k].t}
        </span>
      ))}
    </div>
  );
}

/* ───────────── مؤشر قيمة ───────────── */
export function Stat({
  label,
  tex,
  tone = "moss",
  sub,
}: {
  label: string;
  tex: string;
  tone?: "moss" | "effort" | "resist" | "fulcrum" | "sky";
  sub?: string;
}) {
  const t = {
    moss: "bg-moss-50 border-moss-200 text-moss-900",
    effort: "bg-effort-soft border-effort/35 text-[#6b410a]",
    resist: "bg-resist-soft border-resist/35 text-[#6e2617]",
    fulcrum: "bg-fulcrum-soft border-fulcrum/35 text-[#124440]",
    sky: "bg-sky-soft border-sky/35 text-[#1d4660]",
  };
  return (
    <div className={cn("rounded-2xl border px-3.5 py-2.5", t[tone])}>
      <div className="text-xs font-semibold opacity-80">{label}</div>
      <div className="mt-0.5 text-lg font-bold leading-tight">
        <M t={tex} />
      </div>
      {sub && <div className="mt-0.5 text-xs opacity-75">{sub}</div>}
    </div>
  );
}

/* ───────────── مثال محلول ───────────── */
export type Step = string | { math: string };
export function Example({ title, steps, source }: { title: string; steps: Step[]; source?: string }) {
  return (
    <div className="my-4 overflow-hidden rounded-2xl border border-moss-200 bg-white">
      <div className="flex items-center justify-between gap-2 bg-moss-700 px-4 py-2 text-white">
        <strong className="text-[0.95rem]">{title}</strong>
        {source && <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-xs">{source}</span>}
      </div>
      <ol className="space-y-1 p-4">
        {steps.map((s, i) => (
          <li key={i} className="flex gap-3">
            <span className="mt-1.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-moss-100 text-xs font-bold text-moss-700">
              <M t={String(i + 1)} />
            </span>
            <div className="min-w-0 flex-1 overflow-x-auto leading-8">{typeof s === "string" ? <R>{s}</R> : <MB t={s.math} />}</div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ───────────── توقّع قبل أن تشغّل / سؤال سريع ───────────── */
export function Predict({
  q,
  options,
  correct,
  explain,
  tag = "توقّع أولاً",
}: {
  q: string;
  options: string[];
  correct: number;
  explain: string;
  tag?: string;
}) {
  const [sel, setSel] = useState<number | null>(null);
  const done = sel === correct;
  return (
    <div className="my-4 rounded-2xl border border-moss-200 bg-gradient-to-br from-white to-moss-50 p-4 sm:p-5">
      <div className="mb-2 flex items-center gap-2">
        <span className="rounded-full bg-moss-700 px-3 py-0.5 text-xs font-bold text-white">{tag}</span>
      </div>
      <p className="mb-3 text-[1.02rem] font-semibold leading-8 text-moss-900">
        <R>{q}</R>
      </p>
      <div className="grid gap-2">
        {options.map((o, i) => {
          const picked = sel === i;
          const isRight = i === correct;
          return (
            <button
              key={i}
              type="button"
              disabled={done}
              onClick={() => setSel(i)}
              className={cn(
                "flex items-center gap-3 rounded-xl border-2 px-3.5 py-2.5 text-start text-[0.97rem] transition",
                !picked && !done && "border-moss-200 bg-white hover:border-moss-400 hover:bg-moss-50",
                picked && !isRight && "border-resist/60 bg-resist-soft",
                done && isRight && "border-moss-500 bg-moss-100",
                done && !isRight && !picked && "opacity-55",
              )}
            >
              <span
                className={cn(
                  "grid h-7 w-7 shrink-0 place-items-center rounded-full text-sm font-bold",
                  picked && !isRight ? "bg-resist text-white" : done && isRight ? "bg-moss-600 text-white" : "bg-moss-100 text-moss-700",
                )}
              >
                {picked && !isRight ? <X size={15} /> : done && isRight ? <Check size={15} /> : <M t={String.fromCharCode(65 + i)} />}
              </span>
              <span className="flex-1">
                <R>{o}</R>
              </span>
            </button>
          );
        })}
      </div>
      {sel !== null && (
        <div className={cn("mt-3 rounded-xl p-3.5 text-[0.95rem] leading-8 animate-fade-up", done ? "bg-moss-100 text-moss-900" : "bg-resist-soft text-[#6e2617]")}>
          <strong>{done ? "أحسنت! " : "ليس تماماً — "}</strong>
          {done ? <R>{explain}</R> : "فكّر مرة أخرى في دور كل قوة، ثم جرّب خياراً آخر."}
          {!done && (
            <button type="button" onClick={() => setSel(null)} className="ms-3 inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-0.5 text-sm font-semibold text-resist ring-1 ring-resist/30">
              <RotateCcw size={13} /> أعد المحاولة
            </button>
          )}
        </div>
      )}
    </div>
  );
}

/* ───────────── قسم قابل للطي ───────────── */
export function Fold({ title, children, defaultOpen = false, icon: Icon }: { title: string; children: ReactNode; defaultOpen?: boolean; icon?: LucideIcon }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="my-3 overflow-hidden rounded-2xl border border-moss-200 bg-white">
      <button type="button" onClick={() => setOpen(!open)} className="flex w-full items-center gap-3 px-4 py-3 text-start font-semibold text-moss-900 hover:bg-moss-50" aria-expanded={open}>
        {Icon && <Icon size={18} className="text-moss-600" />}
        <span className="flex-1">{title}</span>
        <ChevronDown size={18} className={cn("text-moss-500 transition-transform", open && "rotate-180")} />
      </button>
      {open && <div className="animate-fade-up border-t border-moss-100 px-4 pb-4 pt-2">{children}</div>}
    </div>
  );
}

/* ───────────── شريط حالة (متزن / غير متزن …) ───────────── */
export function StatusPill({ ok, children }: { ok: boolean; children: ReactNode }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-sm font-bold", ok ? "bg-moss-600 text-white" : "bg-sand-100 text-[#5b4410] ring-1 ring-sand-300")}>
      {ok ? <Check size={15} /> : <AlertTriangle size={14} />}
      {children}
    </span>
  );
}
