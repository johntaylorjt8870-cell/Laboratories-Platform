import { useState, type ReactNode } from "react";
import { BookOpen, Check, ChevronDown, FlaskConical, Lightbulb, RotateCcw, Sparkles, TriangleAlert, X, Brain } from "lucide-react";
import { R, Tex } from "./Tex";
import { ELEMENTS, kindColor, type El } from "../lib/chem";
import { useProgress } from "../lib/progress";

/* ------------------------------------------------------------------ */
export function Section({ title, kicker, children, className = "" }: { title: string; kicker?: string; children: ReactNode; className?: string }) {
  return (
    <section className={`card p-5 sm:p-7 anim-fade-up ${className}`}>
      <header className="mb-4">
        {kicker && <div className="text-xs font-bold tracking-wide text-g-500 mb-1"><R>{kicker}</R></div>}
        <h2 className="text-xl sm:text-2xl font-bold text-g-900 leading-snug">
          <R>{title}</R>
        </h2>
        <div className="mt-2 h-1 w-14 rounded-full bg-gradient-to-l from-g-300 to-sand-400" />
      </header>
      {children}
    </section>
  );
}

export function P({ children, className = "" }: { children: string; className?: string }) {
  return (
    <p className={`text-[15.5px] text-g-900/90 leading-[2] mb-3 ${className}`}>
      <R>{children}</R>
    </p>
  );
}

export function Eq({ c }: { c: string }) {
  return (
    <div className="my-3 rounded-xl bg-g-50 border border-g-200 px-3 py-2">
      <Tex c={c} d />
    </div>
  );
}

/* ------------------------------------------------------------------ */
type CK = "book" | "enrich" | "tip" | "warn" | "think" | "lab";
const CALL: Record<CK, { label: string; bg: string; bd: string; fg: string; icon: ReactNode }> = {
  book: { label: "من الكتاب المدرسي", bg: "#fbf6e4", bd: "#e4d193", fg: "#7a5f12", icon: <BookOpen size={16} /> },
  enrich: { label: "إثراء من خارج المنهج", bg: "#e8f3f6", bd: "#a9cfdb", fg: "#1f5f78", icon: <Sparkles size={16} /> },
  tip: { label: "تذكّر", bg: "#e8f4ec", bd: "#b2d6bd", fg: "#256843", icon: <Lightbulb size={16} /> },
  warn: { label: "تصوّر خاطئ شائع", bg: "#fbeceb", bd: "#e8b4ad", fg: "#9a3f33", icon: <TriangleAlert size={16} /> },
  think: { label: "فكّر قليلاً", bg: "#fdf3dc", bd: "#ecd08d", fg: "#8a6410", icon: <Brain size={16} /> },
  lab: { label: "مختبر", bg: "#eaf1e6", bd: "#b9d3ae", fg: "#37622a", icon: <FlaskConical size={16} /> },
};

export function Callout({ kind, title, page, children }: { kind: CK; title?: string; page?: string; children: string | ReactNode }) {
  const s = CALL[kind];
  return (
    <aside className="my-4 rounded-2xl border p-4" style={{ background: s.bg, borderColor: s.bd }}>
      <div className="flex items-center gap-2 mb-1.5 text-[13px] font-bold" style={{ color: s.fg }}>
        {s.icon}
        <span><R>{title ?? s.label}</R></span>
        {kind === "book" && page && (
          <span className="chip bg-white/70 border border-sand-200 text-sand-600">
            <R>{`ص${page}`}</R>
          </span>
        )}
      </div>
      <div className="text-[15px] leading-[1.95] text-g-900/90">{typeof children === "string" ? <R>{children}</R> : children}</div>
    </aside>
  );
}

/* ------------------------------------------------------------------ */
export function Reveal({ label, children }: { label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="my-3 rounded-xl border border-g-200 bg-white/60 overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between gap-3 px-4 py-2.5 text-sm font-semibold text-g-800 hover:bg-g-50 cursor-pointer">
        <span>
          <R>{label}</R>
        </span>
        <ChevronDown size={18} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="px-4 pb-4 pt-1 anim-fade-up">{children}</div>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
export function Stat({ label, value, tone = "g" }: { label: string; value: ReactNode; tone?: "g" | "sand" | "cat" | "an" }) {
  const tones = {
    g: "bg-g-50 border-g-200",
    sand: "bg-sand-50 border-sand-200",
    cat: "bg-[#fbefe0] border-[#efc99b]",
    an: "bg-[#e6f1f6] border-[#a9cfdb]",
  };
  return (
    <div className={`rounded-xl border px-3 py-2 ${tones[tone]}`}>
      <div className="text-[11.5px] font-semibold text-g-700/80">
        <R>{label}</R>
      </div>
      <div className="text-[15px] font-bold text-g-900 min-h-7 flex items-center">{value}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
export function MCQ({
  id,
  q,
  options,
  correct,
  explain,
  points = 10,
  compact = false,
}: {
  id: string;
  q: string;
  options: string[];
  correct: number;
  explain: string;
  points?: number;
  compact?: boolean;
}) {
  const { award } = useProgress();
  const [sel, setSel] = useState<number | null>(null);
  const done = sel === correct;
  const wrong = sel !== null && sel !== correct;

  const pick = (i: number) => {
    if (done) return;
    setSel(i);
    if (i === correct) award(id, points);
  };

  return (
    <div className={`rounded-2xl border border-g-200 bg-white/80 ${compact ? "p-3" : "p-4"} my-3`}>
      <div className="font-semibold text-g-900 mb-3 leading-[1.9]">
        <R>{q}</R>
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((o, i) => {
          const isSel = sel === i;
          const st = isSel ? (i === correct ? "border-ok bg-[#e1f3e8]" : "border-bad bg-[#fbe9e6] anim-shake") : done && i === correct ? "border-ok bg-[#e1f3e8]" : "border-g-200 bg-white hover:bg-g-50 hover:border-g-400";
          return (
            <button key={i} onClick={() => pick(i)} className={`text-start rounded-xl border-2 px-3 py-2.5 text-[15px] flex items-center gap-2 cursor-pointer transition ${st}`}>
              <span className="w-6 h-6 shrink-0 rounded-full border border-g-300 grid place-items-center text-xs font-bold bg-white">
                {isSel ? i === correct ? <Check size={14} className="text-ok" /> : <X size={14} className="text-bad" /> : ["أ", "ب", "ج", "د"][i]}
              </span>
              <span>
                <R>{o}</R>
              </span>
            </button>
          );
        })}
      </div>
      {sel !== null && (
        <div className={`mt-3 rounded-xl px-3 py-2.5 text-[14.5px] leading-[1.9] anim-fade-up ${done ? "bg-[#e1f3e8] text-g-900" : "bg-[#fbe9e6] text-g-900"}`}>
          <strong className={done ? "text-ok" : "text-bad"}>{done ? "إجابة صحيحة! " : "ليست دقيقة بعد. "}</strong>
          {(done || wrong) && <R>{explain}</R>}
          {wrong && (
            <button className="btn btn-ghost mt-2 !py-1 !text-xs" onClick={() => setSel(null)}>
              <RotateCcw size={13} /> حاول مجدداً
            </button>
          )}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* جدول دوري مصغّر للعناصر 1–20                                         */
/* ------------------------------------------------------------------ */
const GRID: (number | null)[][] = [
  [1, null, null, null, null, null, null, 2],
  [3, 4, 5, 6, 7, 8, 9, 10],
  [11, 12, 13, 14, 15, 16, 17, 18],
  [19, 20, null, null, null, null, null, null],
];

export function PeriodicPicker({ value, onChange, allowed }: { value: string; onChange: (sym: string) => void; allowed?: string[] }) {
  return (
    <div className="grid gap-1.5" dir="ltr" style={{ gridTemplateColumns: "repeat(8, minmax(0, 1fr))" }}>
      {GRID.flat().map((z, i) => {
        if (z === null) return <div key={i} />;
        const e = ELEMENTS[z - 1];
        const k = kindColor[e.kind];
        const off = allowed && !allowed.includes(e.sym);
        const on = value === e.sym;
        return (
          <button
            key={i}
            disabled={off}
            onClick={() => onChange(e.sym)}
            title={e.ar}
            className="relative aspect-square rounded-lg border-2 grid place-items-center cursor-pointer transition hover:-translate-y-0.5 disabled:opacity-30 disabled:cursor-not-allowed"
            style={{ background: k.bg, borderColor: on ? "#1d3b2b" : k.ring + "88", color: k.fg, boxShadow: on ? "0 6px 14px -6px #1d3b2b" : undefined }}
          >
            <span className="absolute top-0.5 left-1 text-[9px] kx opacity-70">{e.z}</span>
            <span className="kx text-[15px] sm:text-[17px] font-bold">{e.sym}</span>
          </button>
        );
      })}
    </div>
  );
}

export function Legend() {
  const items: [string, string][] = [
    ["metal", "فلزّ"],
    ["nonmetal", "لافلزّ"],
    ["metalloid", "شبه فلزّ"],
    ["noble", "غاز نبيل"],
  ];
  return (
    <div className="flex flex-wrap gap-2 text-xs">
      {items.map(([k, l]) => {
        const c = kindColor[k as El["kind"]];
        return (
          <span key={k} className="chip border" style={{ background: c.bg, color: c.fg, borderColor: c.ring }}>
            {l}
          </span>
        );
      })}
    </div>
  );
}

export function Pill({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button onClick={onClick} className={`btn !py-1.5 !px-3 border ${on ? "pill-on" : "btn-soft"}`}>
      {children}
    </button>
  );
}

export function Reward({ text }: { text: string }) {
  return (
    <span className="chip bg-sand-100 text-sand-600 border border-sand-200 anim-pop">
      <Sparkles size={13} /> <R>{text}</R>
    </span>
  );
}
