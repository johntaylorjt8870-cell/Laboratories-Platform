import { useState, type ButtonHTMLAttributes, type ElementType, type ReactNode } from "react";
import {
  AlertTriangle,
  BookOpen,
  Check,
  ChevronDown,
  Lightbulb,
  Minus,
  Plus,
  RotateCcw,
  Sparkles,
  X,
  Lock,
  Info,
} from "lucide-react";
import { cn } from "@/utils/cn";
import { R } from "@/lib/rich";

/* ───────────────────────── البطاقات ───────────────────────── */

export function Panel({
  children,
  className,
  title,
  icon: Icon,
  badge,
}: {
  children: ReactNode;
  className?: string;
  title?: ReactNode;
  icon?: ElementType;
  badge?: ReactNode;
}) {
  return (
    <section
      className={cn(
        "relative rounded-3xl border border-leaf-200/80 bg-white/90 p-4 shadow-[0_8px_30px_-12px_rgba(39,74,55,0.25)] backdrop-blur sm:p-6",
        className,
      )}
    >
      {(title || badge) && (
        <header className="mb-4 flex flex-wrap items-center gap-3">
          {Icon && (
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-leaf-100 text-leaf-700">
              <Icon size={20} />
            </span>
          )}
          {title && <h3 className="text-lg font-semibold text-leaf-900 sm:text-xl">{typeof title === "string" ? <R>{title}</R> : title}</h3>}
          {badge && <span className="ms-auto">{badge}</span>}
        </header>
      )}
      {children}
    </section>
  );
}

export function SubTitle({ children, icon: Icon }: { children: ReactNode; icon?: ElementType }) {
  return (
    <h4 className="mb-3 mt-1 flex items-center gap-2 text-base font-semibold text-leaf-800">
      {Icon && <Icon size={18} className="text-leaf-500" />}
      {typeof children === "string" ? <R>{children}</R> : children}
    </h4>
  );
}

/* ───────────────────────── التنبيهات ───────────────────────── */

export type CalloutKind = "book" | "enrich" | "warn" | "tip" | "info";

const CALLOUT: Record<
  CalloutKind,
  { label: string; icon: ElementType; box: string; chip: string }
> = {
  book: {
    label: "من الكتاب",
    icon: BookOpen,
    box: "bg-leaf-50 border-leaf-300 text-leaf-900",
    chip: "bg-leaf-600 text-white",
  },
  enrich: {
    label: "إثراء",
    icon: Sparkles,
    box: "bg-gold-50 border-gold-300 text-[#5a4410]",
    chip: "bg-gold-500 text-white",
  },
  warn: {
    label: "انتبه",
    icon: AlertTriangle,
    box: "bg-coral-50 border-coral-400/50 text-[#7a2a1f]",
    chip: "bg-coral-500 text-white",
  },
  tip: {
    label: "فكرة",
    icon: Lightbulb,
    box: "bg-sky-50 border-sky-400/40 text-[#1c4a74]",
    chip: "bg-sky-500 text-white",
  },
  info: {
    label: "ملاحظة",
    icon: Info,
    box: "bg-slate-50 border-slate-400/40 text-leaf-900",
    chip: "bg-slate-600 text-white",
  },
};

export function Callout({
  kind = "info",
  title,
  page,
  children,
  className,
}: {
  kind?: CalloutKind;
  title?: string;
  page?: string;
  children: ReactNode;
  className?: string;
}) {
  const c = CALLOUT[kind];
  const Icon = c.icon;
  return (
    <div className={cn("rounded-2xl border-s-4 border p-4 text-[15px] leading-8", c.box, className)}>
      <div className="mb-1 flex flex-wrap items-center gap-2">
        <span className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-xs font-semibold", c.chip)}>
          <Icon size={13} />
          {title ?? c.label}
        </span>
        {page && (
          <span className="rounded-full bg-white/70 px-2.5 py-0.5 text-xs font-medium text-leaf-700">
            <R>{`ص ${page}`}</R>
          </span>
        )}
      </div>
      <div>{children}</div>
    </div>
  );
}

/* ───────────────────────── رأس كل تبويب ───────────────────────── */

export function TabIntro({
  icon: Icon,
  title,
  lead,
  page,
  enrich,
  step,
}: {
  icon: ElementType;
  title: string;
  lead: string;
  page?: string;
  enrich?: boolean;
  step?: string;
}) {
  return (
    <div className="fade-up mb-5 flex flex-col gap-4 sm:flex-row sm:items-center">
      <div className="relative grid h-16 w-16 shrink-0 place-items-center rounded-3xl bg-gradient-to-br from-leaf-500 to-leaf-700 text-white shadow-lg shadow-leaf-600/30">
        <Icon size={30} strokeWidth={1.8} />
        <span className="absolute -inset-1 -z-10 rounded-[28px] bg-leaf-300/40 blur-md" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="mb-1 flex flex-wrap items-center gap-2">
          {step && <span className="rounded-full bg-leaf-100 px-3 py-0.5 text-xs font-semibold text-leaf-700"><R>{step}</R></span>}
          {page && (
            <span className="inline-flex items-center gap-1 rounded-full bg-leaf-600 px-3 py-0.5 text-xs font-semibold text-white">
              <BookOpen size={12} />
              <R>{`ص ${page}`}</R>
            </span>
          )}
          {enrich && (
            <span className="inline-flex items-center gap-1 rounded-full bg-gold-500 px-3 py-0.5 text-xs font-semibold text-white">
              <Sparkles size={12} />
              يتضمّن إثراءً
            </span>
          )}
        </div>
        <h2 className="text-2xl font-bold text-leaf-900 sm:text-3xl"><R>{title}</R></h2>
        <p className="mt-1 max-w-3xl text-[15px] leading-8 text-leaf-800/85">
          <R>{lead}</R>
        </p>
      </div>
    </div>
  );
}

/* ───────────────────────── الأزرار ───────────────────────── */

type BtnVariant = "primary" | "soft" | "ghost" | "danger" | "gold" | "outline";

const BTN: Record<BtnVariant, string> = {
  primary: "bg-gradient-to-b from-leaf-500 to-leaf-600 text-white shadow-md shadow-leaf-600/25 hover:from-leaf-600 hover:to-leaf-700",
  soft: "bg-leaf-100 text-leaf-800 hover:bg-leaf-200",
  ghost: "text-leaf-700 hover:bg-leaf-100",
  danger: "bg-coral-500 text-white hover:bg-coral-600",
  gold: "bg-gradient-to-b from-gold-300 to-gold-500 text-[#4a360a] shadow-md shadow-gold-500/25 hover:brightness-105",
  outline: "border border-leaf-300 bg-white text-leaf-800 hover:bg-leaf-50",
};

export function Btn({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: BtnVariant; size?: "sm" | "md" | "lg" }) {
  return (
    <button
      {...rest}
      className={cn(
        "inline-flex select-none items-center justify-center gap-2 rounded-2xl font-medium transition active:scale-95 disabled:pointer-events-none disabled:opacity-40",
        size === "sm" && "px-3 py-1.5 text-sm",
        size === "md" && "px-4 py-2.5 text-[15px]",
        size === "lg" && "px-6 py-3 text-base",
        BTN[variant],
        className,
      )}
    >
      {children}
    </button>
  );
}

/* ───────────────────────── مفاتيح الاختيار ───────────────────────── */

export function Segmented<T extends string>({
  options,
  value,
  onChange,
  className,
}: {
  options: { value: T; label: ReactNode; icon?: ElementType }[];
  value: T;
  onChange: (v: T) => void;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      className={cn(
        "thin-scroll inline-flex max-w-full gap-1 overflow-x-auto rounded-2xl bg-leaf-100 p-1",
        className,
      )}
    >
      {options.map((o) => {
        const Icon = o.icon;
        const active = o.value === value;
        return (
          <button
            key={o.value}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(o.value)}
            className={cn(
              "inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-medium transition",
              active ? "bg-white text-leaf-800 shadow-sm" : "text-leaf-700/80 hover:bg-white/60",
            )}
          >
            {Icon && <Icon size={15} />}
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

export function Toggle({
  checked,
  onChange,
  children,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  children: ReactNode;
}) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="inline-flex items-center gap-2.5 rounded-full py-1 pe-3 text-sm text-leaf-800"
    >
      <span
        className={cn(
          "relative h-6 w-11 rounded-full transition",
          checked ? "bg-leaf-500" : "bg-leaf-200",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all",
            checked ? "end-0.5" : "end-[22px]",
          )}
        />
      </span>
      {children}
    </button>
  );
}

/* ───────────────────────── العدّاد ───────────────────────── */

const TONES = {
  proton: { ring: "border-coral-400/50", bg: "bg-coral-50", text: "text-coral-600", btn: "bg-coral-500 hover:bg-coral-600" },
  neutron: { ring: "border-slate-400/50", bg: "bg-slate-50", text: "text-slate-600", btn: "bg-slate-500 hover:bg-slate-600" },
  electron: { ring: "border-sky-400/50", bg: "bg-sky-50", text: "text-sky-600", btn: "bg-sky-500 hover:bg-sky-600" },
  leaf: { ring: "border-leaf-300", bg: "bg-leaf-50", text: "text-leaf-700", btn: "bg-leaf-500 hover:bg-leaf-600" },
} as const;

export type Tone = keyof typeof TONES;

export function Stepper({
  label,
  value,
  min = 0,
  max = 99,
  onChange,
  tone = "leaf",
  locked,
  hint,
}: {
  label: string;
  value: number;
  min?: number;
  max?: number;
  onChange: (v: number) => void;
  tone?: Tone;
  locked?: boolean;
  hint?: string;
}) {
  const t = TONES[tone];
  return (
    <div className={cn("rounded-2xl border p-3", t.ring, t.bg)}>
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className={cn("text-sm font-semibold", t.text)}><R>{label}</R></span>
        {locked && (
          <span className="inline-flex items-center gap-1 text-xs text-leaf-700/80">
            <Lock size={12} />
            مرتبط
          </span>
        )}
      </div>
      <div className="flex items-center justify-between gap-2" dir="ltr">
        <button
          aria-label="إنقاص"
          disabled={locked || value <= min}
          onClick={() => onChange(Math.max(min, value - 1))}
          className={cn(
            "grid h-11 w-11 place-items-center rounded-full text-white transition active:scale-90 disabled:opacity-30",
            t.btn,
          )}
        >
          <Minus size={20} />
        </button>
        <span key={value} className={cn("kx pop-in text-4xl font-medium tabular-nums", t.text)}>
          {value}
        </span>
        <button
          aria-label="زيادة"
          disabled={locked || value >= max}
          onClick={() => onChange(Math.min(max, value + 1))}
          className={cn(
            "grid h-11 w-11 place-items-center rounded-full text-white transition active:scale-90 disabled:opacity-30",
            t.btn,
          )}
        >
          <Plus size={20} />
        </button>
      </div>
      {hint && <p className="mt-2 text-xs leading-6 text-leaf-800/70"><R>{hint}</R></p>}
    </div>
  );
}

/* ───────────────────────── شارات ───────────────────────── */

export function Chip({
  children,
  tone = "leaf",
  className,
}: {
  children: ReactNode;
  tone?: Tone | "gold";
  className?: string;
}) {
  const map: Record<string, string> = {
    leaf: "bg-leaf-100 text-leaf-800",
    proton: "bg-coral-100 text-coral-600",
    neutron: "bg-slate-100 text-slate-600",
    electron: "bg-sky-100 text-sky-600",
    gold: "bg-gold-100 text-gold-700",
  };
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium", map[tone], className)}>
      {children}
    </span>
  );
}

/* ───────────────────────── طيّ/فتح ───────────────────────── */

export function Reveal({
  title,
  children,
  defaultOpen = false,
  kind = "tip",
}: {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
  kind?: "tip" | "enrich" | "book";
}) {
  const [open, setOpen] = useState(defaultOpen);
  const tone =
    kind === "enrich"
      ? "border-gold-300 bg-gold-50"
      : kind === "book"
        ? "border-leaf-300 bg-leaf-50"
        : "border-sky-400/40 bg-sky-50";
  return (
    <div className={cn("rounded-2xl border", tone)}>
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-start font-semibold text-leaf-900"
        aria-expanded={open}
      >
        <span>{title}</span>
        <ChevronDown size={18} className={cn("transition", open && "rotate-180")} />
      </button>
      {open && <div className="fade-up px-4 pb-4 text-[15px] leading-8">{children}</div>}
    </div>
  );
}

/* ───────────────────────── سؤال سريع ───────────────────────── */

export interface MCQ {
  q: string;
  options: string[];
  correct: number;
  explain: string;
}

export function QuickCheck({
  item,
  index,
  onResult,
}: {
  item: MCQ;
  index?: number;
  onResult?: (ok: boolean) => void;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const done = picked !== null;
  const ok = picked === item.correct;
  return (
    <div className="rounded-2xl border border-leaf-200 bg-white p-4">
      <p className="mb-3 flex gap-2 font-semibold leading-8 text-leaf-900">
        {index !== undefined && (
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-leaf-600 text-sm text-white">
            <span className="kx">{index + 1}</span>
          </span>
        )}
        <span>
          <R>{item.q}</R>
        </span>
      </p>
      <div className="grid gap-2">
        {item.options.map((o, i) => {
          const isRight = done && i === item.correct;
          const isWrong = done && i === picked && !ok;
          return (
            <button
              key={i}
              disabled={done}
              onClick={() => {
                setPicked(i);
                onResult?.(i === item.correct);
              }}
              className={cn(
                "flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-start text-[15px] transition",
                !done && "border-leaf-200 bg-leaf-50/40 hover:border-leaf-400 hover:bg-leaf-50",
                isRight && "border-leaf-500 bg-leaf-100 text-leaf-900",
                isWrong && "shake border-coral-500 bg-coral-50 text-coral-600",
                done && !isRight && !isWrong && "border-leaf-100 opacity-60",
              )}
            >
              <span
                className={cn(
                  "grid h-6 w-6 shrink-0 place-items-center rounded-full border text-xs",
                  isRight ? "border-leaf-600 bg-leaf-600 text-white" : isWrong ? "border-coral-500 bg-coral-500 text-white" : "border-leaf-300",
                )}
              >
                {isRight ? <Check size={14} /> : isWrong ? <X size={14} /> : null}
              </span>
              <span>
                <R>{o}</R>
              </span>
            </button>
          );
        })}
      </div>
      {done && (
        <div
          className={cn(
            "fade-up mt-3 rounded-xl px-3.5 py-2.5 text-sm leading-7",
            ok ? "bg-leaf-100 text-leaf-900" : "bg-coral-50 text-[#7a2a1f]",
          )}
        >
          <b>{ok ? "أحسنت! " : "ليست هذه الإجابة. "}</b>
          <R>{item.explain}</R>
          {!ok && (
            <button
              onClick={() => setPicked(null)}
              className="ms-2 inline-flex items-center gap-1 font-semibold underline underline-offset-4"
            >
              <RotateCcw size={13} /> حاول مجدداً
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export function QuickCheckSet({
  title,
  items,
  page,
}: {
  title?: string;
  items: MCQ[];
  page?: string;
}) {
  return (
    <Panel
      title={title ?? "تحقّق سريع"}
      icon={Check}
      badge={page ? <span className="text-xs font-semibold text-leaf-700"><R>{`ص ${page}`}</R></span> : undefined}
    >
      <div className="grid gap-3 lg:grid-cols-2">
        {items.map((it, i) => (
          <QuickCheck key={i} item={it} index={i} />
        ))}
      </div>
    </Panel>
  );
}

/* ───────────────────────── حلقة التقدّم ───────────────────────── */

export function ProgressRing({
  value,
  size = 96,
  stroke = 9,
  children,
}: {
  value: number;
  size?: number;
  stroke?: number;
  children?: ReactNode;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e2efe5" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="url(#ringGrad)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - Math.min(1, Math.max(0, value)))}
          style={{ transition: "stroke-dashoffset .8s ease" }}
        />
        <defs>
          <linearGradient id="ringGrad" x1="0" x2="1">
            <stop offset="0" stopColor="#6ba97f" />
            <stop offset="1" stopColor="#2d5b42" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 grid place-items-center">{children}</div>
    </div>
  );
}
