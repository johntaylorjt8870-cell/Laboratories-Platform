import { useState, type ReactNode } from "react";
import {
  AlertTriangle,
  BookOpen,
  Check,
  ChevronDown,
  KeyRound,
  Lightbulb,
  Minus,
  Plus,
  RotateCcw,
  Sparkles,
  X,
  FlaskConical,
  ArrowLeft,
} from "lucide-react";
import { cn } from "@/utils/cn";
import { P, Rich } from "@/lib/tex";
import { useProgress } from "@/lib/progress";

/* ---------------------------------------------------------------------------
   عناوين الأقسام
   ------------------------------------------------------------------------ */
export function SectionTitle({
  kicker,
  title,
  sub,
  icon,
}: {
  kicker?: string;
  title: string;
  sub?: string;
  icon?: ReactNode;
}) {
  return (
    <header className="mb-5 flex items-start gap-3">
      {icon && (
        <div className="mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-leaf-500 to-leaf-700 text-white shadow-md shadow-leaf-700/25">
          {icon}
        </div>
      )}
      <div>
        {kicker && (
          <div className="text-[0.8rem] font-semibold tracking-wide text-leaf-600">
            <Rich>{kicker}</Rich>
          </div>
        )}
        <h2 className="text-[1.55rem] font-bold leading-snug text-leaf-900 sm:text-[1.8rem]">
          <Rich>{title}</Rich>
        </h2>
        {sub && (
          <p className="mt-1 max-w-3xl text-[1rem] text-muted">
            <Rich>{sub}</Rich>
          </p>
        )}
      </div>
    </header>
  );
}

export function SubTitle({ children, icon }: { children: string; icon?: ReactNode }) {
  return (
    <h3 className="mb-3 mt-1 flex items-center gap-2 text-[1.18rem] font-bold text-leaf-800">
      {icon && <span className="text-leaf-500">{icon}</span>}
      <Rich>{children}</Rich>
    </h3>
  );
}

/* ---------------------------------------------------------------------------
   وسوم المصدر
   ------------------------------------------------------------------------ */
export function Tag({
  kind,
  children,
}: {
  kind: "book" | "enrich" | "lab" | "game";
  children?: ReactNode;
}) {
  const map = {
    book: { cls: "bg-sand-100 text-sand-700 border-sand-200", icon: <BookOpen size={13} />, label: "من الكتاب" },
    enrich: { cls: "bg-pos-50 text-pos-700 border-pos-200", icon: <Sparkles size={13} />, label: "إثراء" },
    lab: { cls: "bg-leaf-100 text-leaf-800 border-leaf-200", icon: <FlaskConical size={13} />, label: "مختبر تفاعلي" },
    game: { cls: "bg-neg-50 text-neg-700 border-neg-200", icon: <Sparkles size={13} />, label: "تحدٍّ" },
  }[kind];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[0.78rem] font-semibold",
        map.cls
      )}
    >
      {map.icon}
      {children ?? map.label}
    </span>
  );
}

/* ---------------------------------------------------------------------------
   صناديق التنبيه
   ------------------------------------------------------------------------ */
const tones = {
  tip: { cls: "border-leaf-200 bg-leaf-50", icon: <Lightbulb size={19} />, ic: "bg-leaf-500 text-white" },
  warn: { cls: "border-neg-200 bg-neg-50", icon: <AlertTriangle size={19} />, ic: "bg-neg-500 text-white" },
  book: { cls: "border-sand-200 bg-sand-50", icon: <BookOpen size={19} />, ic: "bg-sand-400 text-white" },
  enrich: { cls: "border-pos-200 bg-pos-50", icon: <Sparkles size={19} />, ic: "bg-pos-500 text-white" },
  key: { cls: "border-leaf-300 bg-leaf-100/70", icon: <KeyRound size={19} />, ic: "bg-leaf-700 text-white" },
} as const;

export function Callout({
  tone = "tip",
  title,
  children,
  className,
}: {
  tone?: keyof typeof tones;
  title?: string;
  children?: ReactNode;
  className?: string;
}) {
  const t = tones[tone];
  return (
    <aside className={cn("flex gap-3 rounded-2xl border p-4", t.cls, className)}>
      <div className={cn("mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl", t.ic)}>
        {t.icon}
      </div>
      <div className="min-w-0 flex-1">
        {title && (
          <div className="mb-1 font-bold text-leaf-900">
            <Rich>{title}</Rich>
          </div>
        )}
        <div className="space-y-2 text-[0.99rem] leading-[1.9] text-ink/90">{children}</div>
      </div>
    </aside>
  );
}

/** إطار المختبر: خلفية شبكية خفيفة وشريط عنوان */
export function Lab({
  title,
  children,
  className,
  hint,
}: {
  title: string;
  children: ReactNode;
  className?: string;
  hint?: string;
}) {
  return (
    <section
      className={cn(
        "relative overflow-hidden rounded-3xl border border-leaf-200 bg-gradient-to-b from-white to-leaf-50/70 shadow-soft",
        className
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(74,148,98,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(74,148,98,.07) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          maskImage: "linear-gradient(to bottom, black, transparent 85%)",
          WebkitMaskImage: "linear-gradient(to bottom, black, transparent 85%)",
        }}
      />
      <div className="relative flex flex-wrap items-center gap-3 border-b border-leaf-100 bg-white/70 px-4 py-3 sm:px-6">
        <span className="grid h-8 w-8 place-items-center rounded-xl bg-leaf-600 text-white">
          <FlaskConical size={17} />
        </span>
        <h3 className="text-[1.08rem] font-bold text-leaf-900">
          <Rich>{title}</Rich>
        </h3>
        <Tag kind="lab" />
        {hint && <span className="ms-auto text-[0.86rem] text-muted"><Rich>{hint}</Rich></span>}
      </div>
      <div className="relative p-4 sm:p-6">{children}</div>
    </section>
  );
}

/* ---------------------------------------------------------------------------
   العدّاد (+ / −)
   ------------------------------------------------------------------------ */
export function Counter({
  value,
  min = 0,
  max = 9,
  onChange,
  label,
  tone = "leaf",
  render,
}: {
  value: number;
  min?: number;
  max?: number;
  onChange: (v: number) => void;
  label?: ReactNode;
  tone?: "leaf" | "pos" | "neg";
  render?: (v: number) => ReactNode;
}) {
  const bg = { leaf: "bg-leaf-600", pos: "bg-pos-600", neg: "bg-neg-600" }[tone];
  return (
    <div className="inline-flex items-center gap-2">
      {label && <span className="text-[0.95rem] font-medium text-leaf-900">{label}</span>}
      <div dir="ltr" className="inline-flex items-center overflow-hidden rounded-2xl border border-leaf-200 bg-white shadow-sm">
        <button
          type="button"
          aria-label="إنقاص"
          disabled={value <= min}
          onClick={() => onChange(Math.max(min, value - 1))}
          className={cn("grid h-10 w-10 place-items-center text-white transition disabled:opacity-35", bg)}
        >
          <Minus size={18} />
        </button>
        <span className="num grid min-w-[2.8rem] place-items-center px-1 text-center text-[1.25rem] font-semibold">{render ? render(value) : value}</span>
        <button
          type="button"
          aria-label="زيادة"
          disabled={value >= max}
          onClick={() => onChange(Math.min(max, value + 1))}
          className={cn("grid h-10 w-10 place-items-center text-white transition disabled:opacity-35", bg)}
        >
          <Plus size={18} />
        </button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   إظهار/إخفاء
   ------------------------------------------------------------------------ */
export function Reveal({
  label,
  children,
  defaultOpen = false,
}: {
  label: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="overflow-hidden rounded-2xl border border-leaf-200 bg-white">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-start font-semibold text-leaf-800 transition hover:bg-leaf-50"
      >
        <span><Rich>{label}</Rich></span>
        <ChevronDown size={19} className={cn("transition-transform", open && "rotate-180")} />
      </button>
      {open && <div className="fade-up border-t border-leaf-100 bg-leaf-50/50 p-4">{children}</div>}
    </div>
  );
}

/* ---------------------------------------------------------------------------
   سؤال اختيار من متعدد صغير (تقييم ذاتي فوري بتغذية راجعة)
   ------------------------------------------------------------------------ */
const LETTERS = ["أ", "ب", "ج", "د", "هـ"];

export function MiniQuiz({
  id,
  q,
  options,
  answer,
  explain,
  hint,
  source,
}: {
  id: string;
  q: string;
  options: string[];
  answer: number;
  explain: string;
  hint?: string;
  source?: string;
}) {
  const { record, answers } = useProgress();
  const [picked, setPicked] = useState<number | null>(null);
  const [tries, setTries] = useState(0);
  const solved = picked === answer;
  const wrong = picked !== null && !solved;

  const choose = (i: number) => {
    if (solved) return;
    setPicked(i);
    setTries((t) => t + 1);
    if (i === answer) record(id, tries === 0);
    else record(id, false);
  };

  return (
    <div className="rounded-2xl border border-leaf-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        {source && <Tag kind="book">{source}</Tag>}
        {id in answers && solved && (
          <span className="text-[0.78rem] font-semibold text-leaf-600">
            {answers[id] ? "أصبت من المحاولة الأولى" : "أُنجز"}
          </span>
        )}
      </div>
      <div className="mb-3.5 text-[1.03rem] font-semibold leading-[1.9] text-leaf-950">
        <Rich>{q}</Rich>
      </div>
      <div className="grid gap-2.5 sm:grid-cols-2">
        {options.map((o, i) => {
          const isPicked = picked === i;
          const state = solved && i === answer ? "ok" : isPicked && wrong ? "bad" : "idle";
          return (
            <button
              key={i}
              type="button"
              disabled={solved && i !== answer}
              onClick={() => choose(i)}
              className={cn(
                "flex items-center gap-3 rounded-xl border-2 px-3 py-2.5 text-start transition",
                state === "idle" && "border-leaf-100 bg-leaf-50/40 hover:border-leaf-300 hover:bg-leaf-50",
                state === "ok" && "border-leaf-500 bg-leaf-100",
                state === "bad" && "shake border-neg-400 bg-neg-50",
                solved && i !== answer && "opacity-50"
              )}
            >
              <span
                className={cn(
                  "grid h-7 w-7 shrink-0 place-items-center rounded-lg text-[0.85rem] font-bold",
                  state === "ok" ? "bg-leaf-600 text-white" : state === "bad" ? "bg-neg-500 text-white" : "bg-white text-leaf-700 ring-1 ring-leaf-200"
                )}
              >
                {state === "ok" ? <Check size={15} /> : state === "bad" ? <X size={15} /> : LETTERS[i]}
              </span>
              <span className="min-w-0 flex-1 text-[0.99rem]">
                <Rich>{o}</Rich>
              </span>
            </button>
          );
        })}
      </div>
      {wrong && (
        <div className="fade-up mt-3 rounded-xl bg-neg-50 px-4 py-2.5 text-[0.96rem] text-neg-700">
          <Rich>{hint ? `ليست هذه الإجابة. تلميح: ${hint}` : "ليست هذه الإجابة، جرّب مرة أخرى."}</Rich>
        </div>
      )}
      {solved && (
        <div className="fade-up mt-3 rounded-xl bg-leaf-50 px-4 py-3 text-[0.98rem] leading-[1.9] text-leaf-900 ring-1 ring-leaf-200">
          <strong className="text-leaf-700">إجابة صحيحة. </strong>
          <Rich>{explain}</Rich>
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------------------
   فرز سريع: عنصر واحد في كل مرة وفئات للاختيار
   ------------------------------------------------------------------------ */
export type TriageItem = { id: string; content: string; cat: string; why: string };

export function Triage({
  idPrefix,
  items,
  cats,
  prompt,
}: {
  idPrefix: string;
  items: TriageItem[];
  cats: Array<{ id: string; label: string }>;
  prompt: string;
}) {
  const { record } = useProgress();
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [firstTry, setFirstTry] = useState(true);
  const done = i >= items.length;
  const item = items[Math.min(i, items.length - 1)];
  const correct = picked === item.cat;

  const pick = (c: string) => {
    if (picked === item.cat) return;
    setPicked(c);
    if (c === item.cat) {
      record(`${idPrefix}-${item.id}`, firstTry);
      if (firstTry) setScore((s) => s + 1);
    } else {
      setFirstTry(false);
    }
  };
  const next = () => {
    setI((x) => x + 1);
    setPicked(null);
    setFirstTry(true);
  };
  const restart = () => {
    setI(0);
    setPicked(null);
    setScore(0);
    setFirstTry(true);
  };

  if (done) {
    return (
      <div className="pop-in rounded-2xl border border-leaf-200 bg-white p-6 text-center">
        <div className="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-full bg-leaf-600 text-white">
          <Check size={28} />
        </div>
        <div className="text-[1.2rem] font-bold text-leaf-900">
          أنهيت الجولة: <span className="num">{score}</span> من <span className="num">{items.length}</span> من المحاولة الأولى
        </div>
        <button type="button" onClick={restart} className="btn btn-soft mt-4">
          <RotateCcw size={16} /> أعد الجولة
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-leaf-200 bg-white p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-3 text-[0.9rem] text-muted">
        <span><Rich>{prompt}</Rich></span>
        <span className="flex gap-1" aria-label="التقدّم">
          {items.map((_, k) => (
            <span
              key={k}
              className={cn("h-2 w-5 rounded-full", k < i ? "bg-leaf-500" : k === i ? "bg-leaf-300" : "bg-leaf-100")}
            />
          ))}
        </span>
      </div>
      <div className="grid place-items-center rounded-2xl bg-gradient-to-br from-leaf-50 to-white py-6 ring-1 ring-leaf-100">
        <div key={item.id} className="pop-in text-[2rem] text-leaf-950">
          <Rich>{item.content}</Rich>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-2.5">
        {cats.map((c) => (
          <button
            key={c.id}
            type="button"
            disabled={correct}
            onClick={() => pick(c.id)}
            className={cn(
              "btn btn-ghost",
              picked === c.id && !correct && "shake !border-neg-400 !bg-neg-50",
              correct && c.id === item.cat && "!border-leaf-500 !bg-leaf-100"
            )}
          >
            <Rich>{c.label}</Rich>
          </button>
        ))}
      </div>
      {picked && (
        <div
          className={cn(
            "fade-up mt-4 rounded-xl px-4 py-3 text-[0.98rem] leading-[1.9]",
            correct ? "bg-leaf-50 text-leaf-900 ring-1 ring-leaf-200" : "bg-neg-50 text-neg-700"
          )}
        >
          {correct ? (
            <>
              <strong>صحيح. </strong>
              <Rich>{item.why}</Rich>
            </>
          ) : (
            "ليس هذا التصنيف، فكّر في شكل الرمز وموضع الشحنة ثم جرّب مجددًا."
          )}
          {correct && (
            <div className="mt-3">
              <button type="button" onClick={next} className="btn btn-primary">
                {i + 1 === items.length ? "إنهاء الجولة" : "التالي"} <ArrowLeft size={16} className="rtl:rotate-0 ltr:rotate-180" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/** فقرة نصية مختصرة داخل بطاقة */
export function Prose({ children }: { children: string }) {
  return <P>{children}</P>;
}

/** صف معادلة: دائمًا من اليسار إلى اليمين مهما كان اتجاه الصفحة */
export function EqRow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div dir="ltr" className={cn("flex flex-wrap items-center justify-center gap-2.5", className)}>
      {children}
    </div>
  );
}

export function EqChip({
  children,
  tone = "leaf",
  className,
}: {
  children: ReactNode;
  tone?: "leaf" | "pos" | "neg" | "sand";
  className?: string;
}) {
  const t = {
    leaf: "bg-leaf-100 text-leaf-900 ring-leaf-200",
    pos: "bg-pos-100 text-pos-700 ring-pos-200",
    neg: "bg-neg-100 text-neg-700 ring-neg-200",
    sand: "bg-sand-100 text-sand-700 ring-sand-200",
  }[tone];
  return (
    <span dir="rtl" className={cn("inline-flex items-center rounded-xl px-3 py-1.5 text-[0.98rem] font-semibold ring-1", t, className)}>
      {children}
    </span>
  );
}
