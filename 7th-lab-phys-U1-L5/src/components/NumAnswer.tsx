import { useState } from "react";
import { Check, X } from "lucide-react";
import { cn } from "@/utils/cn";
import { M, R } from "./Math";

export function parseNum(s: string): number {
  const t = s
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
    .replace(/[٫,،]/g, ".")
    .replace(/\s+/g, "")
    .replace(/[−–]/g, "-");
  return t === "" ? NaN : Number(t);
}

/** سؤال بإجابة عددية: يقبل الأرقام العربية والإنكليزية */
export function NumAnswer({
  q,
  answer,
  unit,
  tol = 0.01,
  explain,
  hint,
  tag = "احسب",
}: {
  q: string;
  answer: number;
  unit?: string;
  tol?: number;
  explain: string;
  hint?: string;
  tag?: string;
}) {
  const [v, setV] = useState("");
  const [state, setState] = useState<"idle" | "ok" | "bad">("idle");
  const [showHint, setShowHint] = useState(false);
  const check = () => {
    const n = parseNum(v);
    if (isNaN(n)) return;
    setState(Math.abs(n - answer) <= tol * Math.max(1, Math.abs(answer)) ? "ok" : "bad");
  };
  return (
    <div className="my-3 rounded-2xl border border-moss-200 bg-white p-4">
      <div className="mb-2 flex items-center gap-2">
        <span className="rounded-full bg-sky px-3 py-0.5 text-xs font-bold text-white">{tag}</span>
      </div>
      <p className="mb-3 font-semibold leading-8 text-moss-900">
        <R>{q}</R>
      </p>
      <div className="flex flex-wrap items-center gap-2" dir="ltr">
        <input
          inputMode="decimal"
          value={v}
          onChange={(e) => {
            setV(e.target.value);
            setState("idle");
          }}
          onKeyDown={(e) => e.key === "Enter" && check()}
          placeholder="؟"
          aria-label="الإجابة"
          className={cn(
            "num w-28 rounded-xl border-2 bg-white px-3 py-2 text-lg font-bold outline-none transition focus:ring-4",
            state === "ok" ? "border-moss-500 focus:ring-moss-200" : state === "bad" ? "border-resist focus:ring-resist/20" : "border-moss-300 focus:border-moss-600 focus:ring-moss-200",
          )}
        />
        {unit && <span className="text-lg font-semibold text-moss-800"><M t={`\\mathrm{${unit}}`} /></span>}
        <button type="button" onClick={check} className="rounded-xl bg-moss-700 px-4 py-2.5 font-semibold text-white transition hover:bg-moss-800 active:scale-95" dir="rtl">
          تحقّق
        </button>
        {hint && state !== "ok" && (
          <button type="button" onClick={() => setShowHint(!showHint)} className="rounded-xl px-3 py-2.5 text-sm font-semibold text-moss-700 ring-1 ring-moss-300 hover:bg-moss-50" dir="rtl">
            تلميح
          </button>
        )}
      </div>
      {showHint && hint && state !== "ok" && <p className="mt-2 rounded-xl bg-sand-100 p-3 text-sm leading-7 text-[#5b4410] animate-fade-up"><R>{hint}</R></p>}
      {state !== "idle" && (
        <div className={cn("mt-3 flex items-start gap-2.5 rounded-xl p-3.5 text-[0.95rem] leading-8 animate-fade-up", state === "ok" ? "bg-moss-100 text-moss-900" : "bg-resist-soft text-[#6e2617]")}>
          <span className={cn("mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full text-white", state === "ok" ? "bg-moss-600" : "bg-resist")}>
            {state === "ok" ? <Check size={14} /> : <X size={14} />}
          </span>
          <div>{state === "ok" ? <><strong>إجابة صحيحة! </strong><R>{explain}</R></> : "راجع خطواتك: هل رتّبت النسبة والوحدات بشكل صحيح؟ جرّب مرة أخرى."}</div>
        </div>
      )}
    </div>
  );
}
