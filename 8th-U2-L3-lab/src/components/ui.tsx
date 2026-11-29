import { type ReactNode } from "react";
import { clsx } from "clsx";

export function Card({
  children,
  className = "",
  title,
  icon,
  badge,
  tone = "default",
}: {
  children: ReactNode;
  className?: string;
  title?: ReactNode;
  icon?: ReactNode;
  badge?: ReactNode;
  tone?: "default" | "book" | "lab" | "life" | "enrich" | "warn";
}) {
  const tones = {
    default: "border-moss-200 bg-white/85",
    book: "border-moss-300 bg-moss-50/90",
    lab: "border-moss-200 bg-gradient-to-br from-white to-moss-50",
    life: "border-sand-300 bg-gradient-to-br from-sand-50 to-white",
    enrich: "border-emerald-200 bg-gradient-to-br from-emerald-50/70 to-white",
    warn: "border-amber-200 bg-amber-50/80",
  };
  return (
    <section className={clsx("rounded-3xl border p-5 shadow-sm md:p-6", tones[tone], className)}>
      {(title || badge) && (
        <header className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h3 className="flex items-center gap-2 text-lg font-semibold text-moss-900">
            {icon && <span className="text-xl">{icon}</span>}
            {title}
          </h3>
          {badge}
        </header>
      )}
      {children}
    </section>
  );
}

export function Badge({
  children,
  tone = "book",
}: {
  children: ReactNode;
  tone?: "book" | "lab" | "life" | "enrich" | "warn" | "ok" | "err";
}) {
  const tones = {
    book: "bg-moss-700 text-white",
    lab: "bg-moss-100 text-moss-800 border border-moss-300",
    life: "bg-sand-200 text-amber-900 border border-sand-300",
    enrich: "bg-emerald-100 text-emerald-900 border border-emerald-300",
    warn: "bg-amber-100 text-amber-900 border border-amber-300",
    ok: "bg-emerald-600 text-white",
    err: "bg-rose-600 text-white",
  };
  return (
    <span className={clsx("inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold", tones[tone])}>
      {children}
    </span>
  );
}

export function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  display,
}: {
  label: ReactNode;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
  display?: ReactNode;
}) {
  return (
    <label className="block">
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="text-sm font-medium text-moss-900">{label}</span>
        <span className="rounded-lg bg-moss-100 px-2.5 py-1 text-sm font-semibold text-moss-800">
          {display ?? <bdi dir="ltr" className="num">{value}</bdi>}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
      />
    </label>
  );
}

export function Button({
  children,
  onClick,
  variant = "primary",
  className = "",
  disabled,
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "ghost" | "soft" | "danger";
  className?: string;
  disabled?: boolean;
}) {
  const variants = {
    primary: "bg-moss-700 text-white hover:bg-moss-800 shadow-md shadow-moss-700/20",
    ghost: "border border-moss-300 text-moss-800 hover:bg-moss-50",
    soft: "bg-moss-100 text-moss-800 hover:bg-moss-200",
    danger: "bg-rose-100 text-rose-800 hover:bg-rose-200",
  };
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={clsx(
        "rounded-xl px-4 py-2 text-sm font-semibold transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-50",
        variants[variant],
        className
      )}
    >
      {children}
    </button>
  );
}

export function SectionTitle({
  kicker,
  title,
  description,
}: {
  kicker: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-6 animate-fade-in">
      <span className="mb-2 inline-block rounded-full bg-moss-100 px-3 py-1 text-xs font-bold tracking-wide text-moss-700">
        {kicker}
      </span>
      <h2 className="text-2xl font-bold text-moss-950 md:text-3xl">{title}</h2>
      {description && <p className="mt-2 max-w-3xl leading-relaxed text-moss-800/80">{description}</p>}
    </div>
  );
}

export function Step({ n, children }: { n: number; children: ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-moss-700 text-sm font-bold text-white">
        <bdi dir="ltr">{n}</bdi>
      </span>
      <div className="leading-relaxed text-moss-900">{children}</div>
    </li>
  );
}

export function Callout({
  children,
  icon = "💡",
  tone = "enrich",
  title,
}: {
  children: ReactNode;
  icon?: string;
  tone?: "enrich" | "warn" | "life" | "book";
  title?: string;
}) {
  const tones = {
    enrich: "border-emerald-300 bg-emerald-50",
    warn: "border-amber-300 bg-amber-50",
    life: "border-sand-300 bg-sand-50",
    book: "border-moss-300 bg-moss-50",
  };
  return (
    <div className={clsx("flex gap-3 rounded-2xl border p-4", tones[tone])}>
      <span className="text-2xl leading-none">{icon}</span>
      <div className="text-sm leading-relaxed text-moss-900">
        {title && <p className="mb-1 font-bold">{title}</p>}
        {children}
      </div>
    </div>
  );
}

export function ResultBox({ ok, children }: { ok: boolean | null; children: ReactNode }) {
  if (ok === null) return null;
  return (
    <div
      className={clsx(
        "mt-3 animate-fade-in rounded-2xl border p-4 text-sm leading-relaxed",
        ok ? "border-emerald-300 bg-emerald-50 text-emerald-900" : "border-rose-300 bg-rose-50 text-rose-900"
      )}
    >
      {children}
    </div>
  );
}
