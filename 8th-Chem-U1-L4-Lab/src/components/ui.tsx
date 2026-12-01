import { Fragment, useMemo, useState, type ButtonHTMLAttributes, type ReactNode } from "react";
import katex from "katex";
import "katex/contrib/mhchem";
import {
  BookOpen,
  Check,
  Eye,
  EyeOff,
  Info,
  Lightbulb,
  ShieldAlert,
  Sparkles,
  TriangleAlert,
  X,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/utils/cn";

/* ============================================================
   الأرقام والصيغ: كلها تُعزل LTR كي لا تنقلب داخل النص العربي
   ============================================================ */

/** رقم أو عبارة رقمية قصيرة داخل نص عربي (معزولة LTR). */
export function Num({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <bdi dir="ltr" className={cn("num", className)}>
      {children}
    </bdi>
  );
}

/** مجموعة رموز/مجاميع كيميائية تُعرض من اليسار إلى اليمين داخل نص عربي. */
export function Ltr({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span dir="ltr" className={cn("ltr inline-block", className)}>
      {children}
    </span>
  );
}

/** عبارة KaTeX (رياضية) — تُعرض دائماً من اليسار إلى اليمين. */
export function Tex({
  m,
  display = false,
  className,
}: {
  m: string;
  display?: boolean;
  className?: string;
}) {
  const html = useMemo(
    () =>
      katex.renderToString(m, {
        displayMode: display,
        throwOnError: false,
        output: "html",
        strict: "ignore",
      }),
    [m, display],
  );
  return (
    <span
      dir="ltr"
      className={cn("tex", display && "tex-block", className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/** صيغة أو معادلة كيميائية عبر mhchem داخل KaTeX، مثل: CO2 أو Ca(OH)2. */
export function Chem({
  f,
  display = false,
  className,
}: {
  f: string;
  display?: boolean;
  className?: string;
}) {
  return <Tex m={`\\ce{${f}}`} display={display} className={className} />;
}

/** رقم صفحة في الكتاب: «ص 24» */
export function Pg({ n }: { n: string }) {
  return (
    <span className="whitespace-nowrap">
      ص&nbsp;<Num>{n}</Num>
    </span>
  );
}

/* ============================================================
   وسوم المصدر: من الكتاب / إثراء / تجربة
   ============================================================ */
export function BookTag({ p, label = "من الكتاب" }: { p: string; label?: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-sand-300 bg-sand-100 px-2.5 py-0.5 text-xs font-semibold text-sand-700">
      <BookOpen size={12} />
      {label} · <Pg n={p} />
    </span>
  );
}

export function EnrichTag({ children = "إثراء من المنصة" }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-sun-300 bg-sun-100 px-2.5 py-0.5 text-xs font-semibold text-sun-700">
      <Sparkles size={12} />
      {children}
    </span>
  );
}

export function Tag({
  children,
  tone = "leaf",
  icon: Icon,
}: {
  children: ReactNode;
  tone?: "leaf" | "lagoon" | "clay" | "sun" | "white";
  icon?: LucideIcon;
}) {
  const t = {
    leaf: "bg-leaf-100 text-leaf-800 border-leaf-200",
    lagoon: "bg-lagoon-100 text-lagoon-700 border-lagoon-200",
    clay: "bg-clay-100 text-clay-700 border-clay-200",
    sun: "bg-sun-100 text-sun-700 border-sun-200",
    white: "bg-white/15 text-white border-white/30",
  }[tone];
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold", t)}>
      {Icon && <Icon size={12} />}
      {children}
    </span>
  );
}

/** نص منقول من الكتاب كما هو (إطار مميز). */
export function BookQuote({ p, children, className }: { p: string; children: ReactNode; className?: string }) {
  return (
    <figure
      className={cn(
        "relative overflow-hidden rounded-2xl border border-sand-200 bg-gradient-to-l from-sand-50 to-white p-4 pe-5 shadow-sm",
        className,
      )}
    >
      <div className="absolute inset-y-3 end-0 w-1.5 rounded-full bg-gradient-to-b from-leaf-400 to-leaf-600" />
      <BookTag p={p} />
      <blockquote className="mt-2 text-[15px] leading-8 text-ink">{children}</blockquote>
    </figure>
  );
}

/* ============================================================
   بطاقات وتنبيهات
   ============================================================ */
export function Card({
  children,
  className,
  as: As = "section",
}: {
  children: ReactNode;
  className?: string;
  as?: "section" | "div" | "article";
}) {
  return (
    <As
      className={cn(
        "rounded-3xl border border-leaf-100 bg-white/90 p-5 shadow-[0_8px_30px_-12px_rgba(31,78,55,0.25)] backdrop-blur md:p-7",
        className,
      )}
    >
      {children}
    </As>
  );
}

const TONES = {
  info: { box: "bg-lagoon-50 border-lagoon-200", ic: "bg-lagoon-100 text-lagoon-700", icon: Info, label: "معلومة" },
  tip: { box: "bg-sun-50 border-sun-200", ic: "bg-sun-100 text-sun-700", icon: Lightbulb, label: "فكرة" },
  warn: { box: "bg-clay-50 border-clay-200", ic: "bg-clay-100 text-clay-700", icon: TriangleAlert, label: "انتبه" },
  safety: { box: "bg-clay-50 border-clay-200", ic: "bg-clay-100 text-clay-700", icon: ShieldAlert, label: "سلامة" },
  enrich: { box: "bg-leaf-50 border-leaf-200", ic: "bg-sun-100 text-sun-700", icon: Sparkles, label: "إثراء" },
  ok: { box: "bg-leaf-50 border-leaf-200", ic: "bg-leaf-100 text-leaf-700", icon: Check, label: "تذكّر" },
} as const;

export function Callout({
  tone = "info",
  title,
  children,
  className,
}: {
  tone?: keyof typeof TONES;
  title?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  const t = TONES[tone];
  const Icon = t.icon;
  return (
    <div className={cn("flex gap-3 rounded-2xl border p-4", t.box, className)}>
      <div className={cn("mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl", t.ic)}>
        <Icon size={18} />
      </div>
      <div className="min-w-0 flex-1 text-[15px] leading-8">
        <p className="font-bold text-ink">{title ?? t.label}</p>
        {children && <div className="text-muted">{children}</div>}
      </div>
    </div>
  );
}

/** ترويسة التبويب. */
export function SectionHead({
  icon: Icon,
  kicker,
  title,
  children,
  tags,
}: {
  icon: LucideIcon;
  kicker: ReactNode;
  title: ReactNode;
  children?: ReactNode;
  tags?: ReactNode;
}) {
  return (
    <header className="hex-bg relative overflow-hidden rounded-3xl bg-gradient-to-l from-leaf-900 via-leaf-800 to-leaf-600 p-6 text-white shadow-lg md:p-8">
      <div className="pointer-events-none absolute -start-10 -top-16 h-56 w-56 rounded-full bg-leaf-300/20 blur-3xl" />
      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start">
        <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/30 backdrop-blur">
          <Icon size={32} />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium text-leaf-200">{kicker}</p>
          <h2 className="text-2xl font-bold leading-snug md:text-[1.9rem]">{title}</h2>
          {children && <p className="mt-2 max-w-3xl leading-8 text-leaf-50/90">{children}</p>}
          {tags && <div className="mt-3 flex flex-wrap gap-2">{tags}</div>}
        </div>
      </div>
    </header>
  );
}

export function H3({ children, icon: Icon, className }: { children: ReactNode; icon?: LucideIcon; className?: string }) {
  return (
    <h3 className={cn("flex items-center gap-2 text-xl font-bold text-leaf-900", className)}>
      {Icon && (
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-leaf-100 text-leaf-700">
          <Icon size={19} />
        </span>
      )}
      {children}
    </h3>
  );
}

/* ============================================================
   أزرار وتحكمات
   ============================================================ */
export function Btn({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "soft" | "ghost" | "warn" | "sun";
  size?: "sm" | "md" | "lg";
}) {
  const v = {
    primary: "bg-leaf-700 text-white hover:bg-leaf-800 shadow-md shadow-leaf-900/15 disabled:bg-leaf-300",
    soft: "bg-leaf-100 text-leaf-800 hover:bg-leaf-200 disabled:opacity-50",
    ghost: "bg-white text-leaf-800 border border-leaf-200 hover:bg-leaf-50 disabled:opacity-50",
    warn: "bg-clay-500 text-white hover:bg-clay-600 shadow-md shadow-clay-900/15 disabled:opacity-50",
    sun: "bg-sun-400 text-sun-900 hover:bg-sun-300 shadow-md shadow-sun-900/10 disabled:opacity-50",
  }[variant];
  const s = { sm: "px-3 py-1.5 text-sm", md: "px-4 py-2.5 text-[15px]", lg: "px-6 py-3 text-base" }[size];
  return (
    <button
      type="button"
      {...rest}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition active:scale-[0.97]",
        v,
        s,
        className,
      )}
    >
      {children}
    </button>
  );
}

export function Segmented<T extends string>({
  value,
  onChange,
  options,
  className,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { id: T; label: ReactNode; icon?: ReactNode }[];
  className?: string;
}) {
  return (
    <div
      role="tablist"
      className={cn("inline-flex max-w-full flex-wrap gap-1 rounded-2xl border border-leaf-200 bg-leaf-50 p-1", className)}
    >
      {options.map((o) => (
        <button
          key={o.id}
          role="tab"
          aria-selected={value === o.id}
          onClick={() => onChange(o.id)}
          className={cn(
            "flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition",
            value === o.id ? "bg-leaf-700 text-white shadow" : "text-leaf-800 hover:bg-leaf-100",
          )}
        >
          {o.icon}
          {o.label}
        </button>
      ))}
    </div>
  );
}

/** إجابة مخفية تظهر بزر. */
export function Reveal({
  label = "اكشف الإجابة",
  children,
  className,
}: {
  label?: string;
  children: ReactNode;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className={className}>
      <Btn variant="soft" size="sm" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        {open ? <EyeOff size={16} /> : <Eye size={16} />}
        {open ? "أخفِ الإجابة" : label}
      </Btn>
      {open && (
        <div className="animate-pop mt-2 rounded-2xl border border-leaf-200 bg-leaf-50 p-4 leading-8 text-ink">{children}</div>
      )}
    </div>
  );
}

export function Feedback({ ok, children, className }: { ok: boolean; children: ReactNode; className?: string }) {
  return (
    <div
      role="status"
      className={cn(
        "animate-pop flex items-start gap-3 rounded-2xl border p-3.5 text-[15px] leading-8",
        ok ? "border-leaf-300 bg-leaf-50 text-leaf-900" : "border-clay-200 bg-clay-50 text-clay-900",
        className,
      )}
    >
      <span
        className={cn(
          "mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full text-white",
          ok ? "bg-leaf-600" : "bg-clay-500",
        )}
      >
        {ok ? <Check size={14} /> : <X size={14} />}
      </span>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

export function Meter({
  value,
  label,
  from = "#8ecba4",
  to = "#2b7a50",
  className,
  right,
}: {
  value: number;
  label: ReactNode;
  from?: string;
  to?: string;
  className?: string;
  right?: ReactNode;
}) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className={className}>
      <div className="mb-1 flex items-center justify-between text-sm font-semibold text-ink">
        <span>{label}</span>
        {right}
      </div>
      <div className="h-3.5 overflow-hidden rounded-full bg-leaf-100 ring-1 ring-leaf-200">
        <div
          className="h-full rounded-full transition-[width] duration-500"
          style={{ width: `${v}%`, background: `linear-gradient(90deg, ${from}, ${to})` }}
        />
      </div>
    </div>
  );
}

/** حلقة نسبة مئوية. */
export function Ring({ value, size = 96, stroke = 10, children }: { value: number; size?: number; stroke?: number; children?: ReactNode }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="#ddf0e3" strokeWidth={stroke} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke="url(#ring-grad)"
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - Math.max(0, Math.min(1, value / 100)))}
          style={{ transition: "stroke-dashoffset .8s ease" }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">{children}</div>
    </div>
  );
}

/* ============================================================
   المعادلة اللفظية — دائماً من اليسار إلى اليمين كما في الكتاب
   كل حدّ في عنصر معزول حتى لا تنعكس ترتيب الكلمات العربية حول (+) و(→)
   ============================================================ */
export function EqArrow({ condition, className }: { condition?: ReactNode; className?: string }) {
  return (
    <div className={cn("relative flex h-12 min-w-[4.6rem] items-center justify-center px-1", className)} aria-hidden={!condition}>
      {condition && (
        <span
          dir="rtl"
          className="absolute bottom-[calc(50%+6px)] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-sun-100 px-1.5 text-[12px] font-semibold leading-5 text-sun-700"
        >
          {condition}
        </span>
      )}
      <svg viewBox="0 0 64 16" className="h-4 w-16 text-leaf-800" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 8h56" />
        <path d="M50 2l10 6-10 6" />
      </svg>
    </div>
  );
}

export function EqPlus() {
  return (
    <div className="flex h-12 w-6 items-center justify-center text-2xl font-bold text-leaf-700" aria-hidden>
      +
    </div>
  );
}

export function EqTerm({
  children,
  tone,
  role,
  className,
}: {
  children: ReactNode;
  tone: "reactant" | "product" | "blank" | "plain";
  role?: string;
  className?: string;
}) {
  const t = {
    reactant: "border-leaf-300 bg-leaf-50 text-leaf-900",
    product: "border-sun-300 bg-sun-50 text-sun-900",
    blank: "border-dashed border-leaf-300 bg-white text-leaf-500",
    plain: "border-leaf-200 bg-white text-ink",
  }[tone];
  return (
    <div className="flex flex-col items-center gap-1">
      <div
        dir="rtl"
        className={cn(
          "flex min-h-12 min-w-[5rem] items-center justify-center rounded-2xl border-2 px-3.5 py-1.5 text-center text-[15px] font-bold leading-6",
          t,
          className,
        )}
      >
        {children}
      </div>
      {role && (
        <span dir="rtl" className="text-[11.5px] font-medium text-muted">
          ({role})
        </span>
      )}
    </div>
  );
}

export function WordEq({
  reactants,
  products,
  condition,
  roles = true,
  className,
}: {
  reactants: ReactNode[];
  products: ReactNode[];
  condition?: ReactNode;
  roles?: boolean;
  className?: string;
}) {
  return (
    <div dir="ltr" className={cn("flex flex-wrap items-start justify-center gap-x-1.5 gap-y-3 py-1", className)}>
      {reactants.map((r, i) => (
        <Fragment key={`r${i}`}>
          {i > 0 && <EqPlus />}
          <EqTerm tone="reactant" role={roles ? "مادة متفاعلة" : undefined}>
            {r}
          </EqTerm>
        </Fragment>
      ))}
      <EqArrow condition={condition} />
      {products.map((p, i) => (
        <Fragment key={`p${i}`}>
          {i > 0 && <EqPlus />}
          <EqTerm tone="product" role={roles ? "مادة ناتجة" : undefined}>
            {p}
          </EqTerm>
        </Fragment>
      ))}
    </div>
  );
}

/** عبارة (+) و(→) صغيرة داخل الأسئلة (خيارات). */
export function MiniEq({ r, p, cond }: { r: ReactNode[]; p: ReactNode[]; cond?: ReactNode }) {
  return (
    <span dir="ltr" className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 align-middle">
      {r.map((x, i) => (
        <Fragment key={`r${i}`}>
          {i > 0 && <b className="text-leaf-700">+</b>}
          <bdi dir="rtl" className="rounded-lg bg-leaf-50 px-2 py-0.5 font-semibold text-leaf-900 ring-1 ring-leaf-200">
            {x}
          </bdi>
        </Fragment>
      ))}
      <span className="relative inline-flex flex-col items-center px-1">
        {cond && (
          <bdi dir="rtl" className="text-[10.5px] font-semibold leading-3 text-sun-700">
            {cond}
          </bdi>
        )}
        <span className="text-lg font-bold leading-4 text-leaf-800">→</span>
      </span>
      {p.map((x, i) => (
        <Fragment key={`p${i}`}>
          {i > 0 && <b className="text-leaf-700">+</b>}
          <bdi dir="rtl" className="rounded-lg bg-sun-50 px-2 py-0.5 font-semibold text-sun-900 ring-1 ring-sun-200">
            {x}
          </bdi>
        </Fragment>
      ))}
    </span>
  );
}

/** مفتاح تبديل (Switch). */
export function Toggle({
  checked,
  onChange,
  label,
  icon,
  tone = "leaf",
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: ReactNode;
  icon?: ReactNode;
  tone?: "leaf" | "sun" | "clay" | "lagoon";
}) {
  const on = { leaf: "bg-leaf-600", sun: "bg-sun-500", clay: "bg-clay-500", lagoon: "bg-lagoon-500" }[tone];
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn(
        "flex w-full items-center gap-3 rounded-2xl border px-3.5 py-2.5 text-start text-[15px] font-semibold transition",
        checked ? "border-leaf-300 bg-leaf-50 text-leaf-900" : "border-slate-200 bg-white text-slate-600",
      )}
    >
      {icon && <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/80 shadow-sm">{icon}</span>}
      <span className="flex-1">{label}</span>
      <span className={cn("relative h-6 w-11 shrink-0 rounded-full transition", checked ? on : "bg-slate-300")} dir="ltr">
        <span
          className={cn(
            "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all",
            checked ? "left-[22px]" : "left-0.5",
          )}
        />
      </span>
    </button>
  );
}
