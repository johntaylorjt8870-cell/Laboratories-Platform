import { useState, type ReactNode } from "react";
import { CheckCircle2, XCircle, Lightbulb, AlertTriangle, Sparkles, Info, RotateCcw } from "lucide-react";
import { M, MB } from "./Math";

export function Card({
  children,
  className = "",
  tone = "white",
}: {
  children: ReactNode;
  className?: string;
  tone?: "white" | "leaf" | "sand" | "dark";
}) {
  const tones = {
    white: "bg-white/90 border-leaf-200/80",
    leaf: "bg-leaf-50 border-leaf-200",
    sand: "bg-sand-50 border-sand-200",
    dark: "bg-leaf-800 border-leaf-700 text-leaf-50",
  } as const;
  return (
    <div className={`rounded-3xl border shadow-[0_8px_30px_-12px_rgba(39,69,45,0.25)] ${tones[tone]} ${className}`}>
      {children}
    </div>
  );
}

export function SectionTitle({
  icon,
  title,
  sub,
  number,
}: {
  icon?: ReactNode;
  title: ReactNode;
  sub?: ReactNode;
  number?: string;
}) {
  return (
    <div className="flex items-start gap-3 mb-4">
      {number ? (
        <div className="shrink-0 w-11 h-11 rounded-2xl bg-leaf-700 text-white grid place-items-center font-bold text-lg shadow-md">
          <span className="ltr">{number}</span>
        </div>
      ) : icon ? (
        <div className="shrink-0 w-11 h-11 rounded-2xl bg-leaf-100 text-leaf-700 grid place-items-center">{icon}</div>
      ) : null}
      <div>
        <h2 className="text-xl md:text-2xl font-bold text-leaf-800 leading-snug">{title}</h2>
        {sub && <p className="text-leaf-600 text-sm md:text-base mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}

export function Definition({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="relative rounded-2xl bg-gradient-to-l from-leaf-50 to-white border border-leaf-200 p-5 pe-6 overflow-hidden">
      <div className="absolute inset-y-0 end-0 w-1.5 bg-leaf-500" />
      <div className="text-xs font-semibold tracking-wide text-leaf-500 mb-1">تعريف</div>
      <div className="font-bold text-leaf-800 mb-1">{title}</div>
      <div className="text-leaf-900/90">{children}</div>
    </div>
  );
}

export function Law({
  name,
  tex,
  symbols,
}: {
  name: string;
  tex: string;
  symbols?: { sym: string; meaning: string; unit?: string }[];
}) {
  return (
    <div className="rounded-2xl bg-leaf-800 text-leaf-50 p-5 shadow-lg relative overflow-hidden">
      <div className="absolute -top-10 -start-10 w-40 h-40 rounded-full bg-leaf-600/40" />
      <div className="relative">
        <div className="text-xs font-semibold text-leaf-300 mb-1">قانون</div>
        <div className="font-bold mb-2">{name}</div>
        <div className="bg-white/10 rounded-xl py-3 text-2xl md:text-3xl">
          <MB tex={tex} />
        </div>
        {symbols && (
          <ul className="mt-3 grid gap-1.5 sm:grid-cols-3 text-sm">
            {symbols.map((s) => (
              <li key={s.sym} className="flex items-center gap-2 bg-white/10 rounded-lg px-3 py-1.5">
                <M tex={s.sym} />
                <span className="text-leaf-100">{s.meaning}</span>
                {s.unit && (
                  <span className="ms-auto text-leaf-300">
                    <M tex={`\\mathrm{${s.unit}}`} />
                  </span>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export function Callout({
  tone = "info",
  title,
  children,
}: {
  tone?: "info" | "warn" | "tip" | "fact";
  title?: string;
  children: ReactNode;
}) {
  const cfg = {
    info: { cls: "bg-sky-50 border-sky-200 text-sky-900", icon: <Info size={20} />, t: "ملاحظة" },
    warn: { cls: "bg-amber-50 border-amber-300 text-amber-900", icon: <AlertTriangle size={20} />, t: "انتبه" },
    tip: { cls: "bg-leaf-50 border-leaf-300 text-leaf-900", icon: <Lightbulb size={20} />, t: "فكرة" },
    fact: { cls: "bg-fuchsia-50 border-fuchsia-200 text-fuchsia-900", icon: <Sparkles size={20} />, t: "إثراء" },
  }[tone];
  return (
    <div className={`rounded-2xl border p-4 flex gap-3 ${cfg.cls}`}>
      <div className="mt-0.5 shrink-0">{cfg.icon}</div>
      <div>
        <div className="font-bold mb-0.5">{title ?? cfg.t}</div>
        <div className="text-[0.95rem] leading-relaxed">{children}</div>
      </div>
    </div>
  );
}

export function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  color = "#4e8a50",
  unit = "N",
  tex,
}: {
  label?: ReactNode;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
  color?: string;
  unit?: string;
  tex?: string;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="rounded-2xl bg-white border border-leaf-200 p-4">
      <div className="flex items-center justify-between mb-3 gap-2">
        <div className="flex items-center gap-2 font-semibold text-leaf-800">
          <span className="w-3 h-3 rounded-full" style={{ background: color }} />
          {label}
          {tex && <M tex={tex} />}
        </div>
        <div className="rounded-xl px-3 py-0.5 text-white font-bold min-w-20 text-center" style={{ background: color }}>
          <M tex={`${value}\\,\\mathrm{${unit}}`} />
        </div>
      </div>
      <input
        type="range"
        className="force-range"
        min={min}
        max={max}
        step={step}
        value={value}
        style={{ ["--rc" as string]: color, ["--pct" as string]: `${pct}%` }}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={typeof label === "string" ? label : "slider"}
      />
      <div dir="ltr" className="flex justify-between text-xs text-leaf-500 mt-1.5">
        <M tex={String(min)} />
        <M tex={String(max)} />
      </div>
    </div>
  );
}

export function Btn({
  children,
  onClick,
  variant = "solid",
  active,
  className = "",
  disabled,
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "solid" | "soft" | "ghost";
  active?: boolean;
  className?: string;
  disabled?: boolean;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 font-semibold text-sm transition active:scale-95 disabled:opacity-40 disabled:pointer-events-none cursor-pointer";
  const v = {
    solid: "bg-leaf-700 text-white hover:bg-leaf-800 shadow",
    soft: active
      ? "bg-leaf-700 text-white shadow"
      : "bg-leaf-100 text-leaf-800 hover:bg-leaf-200",
    ghost: "border border-leaf-300 text-leaf-700 hover:bg-leaf-50",
  }[variant];
  return (
    <button disabled={disabled} onClick={onClick} className={`${base} ${v} ${className}`}>
      {children}
    </button>
  );
}

/** سطور حل مرتّبة، كل سطر صيغة KaTeX من اليسار لليمين */
export function EqSteps({ steps, result }: { steps: { label: string; tex: string }[]; result?: string }) {
  return (
    <div className="rounded-2xl bg-white border border-leaf-200 overflow-hidden">
      {steps.map((s, i) => (
        <div key={i} className="flex items-center gap-3 px-4 py-2.5 border-b border-leaf-100 last:border-0">
          <span className="shrink-0 w-6 h-6 rounded-full bg-leaf-100 text-leaf-700 text-xs font-bold grid place-items-center">
            <span className="ltr">{i + 1}</span>
          </span>
          <span className="text-sm text-leaf-600 w-24 shrink-0">{s.label}</span>
          <div className="overflow-x-auto"><M tex={s.tex} /></div>
        </div>
      ))}
      {result && (
        <div className="bg-leaf-700 text-white px-4 py-3 flex items-center gap-3">
          <CheckCircle2 size={20} />
          <span className="font-bold text-sm">النتيجة</span>
          <span className="text-lg"><M tex={result} /></span>
        </div>
      )}
    </div>
  );
}

/** سؤال اختيار من متعدد مع شرح */
export function Check({
  question,
  options,
  correct,
  explain,
  onAnswer,
}: {
  question: ReactNode;
  options: ReactNode[];
  correct: number;
  explain: ReactNode;
  onAnswer?: (ok: boolean) => void;
}) {
  const [sel, setSel] = useState<number | null>(null);
  const done = sel !== null;
  return (
    <div className="rounded-2xl bg-white border border-leaf-200 p-5">
      <div className="font-semibold text-leaf-900 mb-3 leading-loose">{question}</div>
      <div className="grid gap-2">
        {options.map((o, i) => {
          const isC = i === correct;
          const isS = i === sel;
          let cls = "border-leaf-200 hover:border-leaf-400 hover:bg-leaf-50";
          if (done && isC) cls = "border-leaf-500 bg-leaf-100 text-leaf-900";
          else if (done && isS) cls = "border-rose bg-rose/10 text-rose";
          else if (done) cls = "border-leaf-100 opacity-60";
          return (
            <button
              key={i}
              disabled={done}
              onClick={() => {
                setSel(i);
                onAnswer?.(i === correct);
              }}
              className={`text-start rounded-xl border-2 px-4 py-2.5 transition flex items-center gap-3 cursor-pointer ${cls}`}
            >
              <span className="w-7 h-7 rounded-full bg-leaf-100 text-leaf-700 grid place-items-center text-sm font-bold shrink-0">
                {done && isC ? <CheckCircle2 size={18} /> : done && isS ? <XCircle size={18} /> : ["أ", "ب", "ج", "د"][i]}
              </span>
              <span>{o}</span>
            </button>
          );
        })}
      </div>
      {done && (
        <div className={`mt-3 rounded-xl p-3 text-sm pop-in ${sel === correct ? "bg-leaf-50 text-leaf-800" : "bg-amber-50 text-amber-900"}`}>
          <b>{sel === correct ? "أحسنت! " : "ليست هذه الإجابة. "}</b>
          {explain}
          {sel !== correct && (
            <button className="ms-3 underline inline-flex items-center gap-1 cursor-pointer" onClick={() => setSel(null)}>
              <RotateCcw size={13} /> أعد المحاولة
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export function Pill({ children, color = "#4e8a50" }: { children: ReactNode; color?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold text-white" style={{ background: color }}>
      {children}
    </span>
  );
}
