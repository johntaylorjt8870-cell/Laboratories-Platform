import { useState, type ReactNode } from "react";
import { HelpCircle, Minus, Plus } from "lucide-react";
import { cn } from "@/utils/cn";
import { Verdict } from "./common";

/** سؤال تحقّق سريع باختيار من متعدد مع تغذية راجعة فورية */
export function MiniCheck({
  q, options, correct, explain, onResult, className,
}: {
  q: ReactNode;
  options: ReactNode[];
  correct: number;
  explain: ReactNode;
  onResult?: (ok: boolean) => void;
  className?: string;
}) {
  const [chosen, setChosen] = useState<number | null>(null);
  const ok = chosen === correct;
  return (
    <div className={cn("rounded-2xl border border-forest-200 bg-white p-4 shadow-sm", className)}>
      <div className="mb-2 flex items-start gap-2 font-bold text-forest-800">
        <HelpCircle size={20} className="mt-1.5 shrink-0 text-forest-500" />
        <div className="leading-8">{q}</div>
      </div>
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {options.map((o, i) => (
          <button
            key={i}
            onClick={() => {
              setChosen(i);
              onResult?.(i === correct);
            }}
            className={cn(
              "cursor-pointer rounded-xl border px-3 py-2 text-start text-[15px] font-semibold transition",
              chosen === i
                ? i === correct
                  ? "border-forest-500 bg-forest-100 text-forest-900"
                  : "shake border-clay bg-clay/10 text-[#8a3d1f]"
                : "border-forest-100 bg-forest-50/50 hover:border-forest-300 hover:bg-forest-50"
            )}
          >
            {o}
          </button>
        ))}
      </div>
      {chosen !== null && (
        <div className="mt-3">
          <Verdict ok={ok}>
            <b>{ok ? "إجابة صحيحة. " : "ليست دقيقة، جرّب خياراً آخر. "}</b>
            {(ok || chosen !== null) && explain}
          </Verdict>
        </div>
      )}
    </div>
  );
}

/** عدّاد بزرّي + و − */
export function Stepper({
  value, onChange, min = 0, max = 99, size = "md", label,
}: { value: number; onChange: (n: number) => void; min?: number; max?: number; size?: "sm" | "md"; label?: string }) {
  const sm = size === "sm";
  return (
    <div dir="ltr" className="inline-flex items-center gap-1 rounded-xl bg-forest-50 p-1 ring-1 ring-forest-100" role="group" aria-label={label}>
      <button
        type="button"
        aria-label="إنقاص"
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
        className={cn("grid cursor-pointer place-items-center rounded-lg bg-white text-forest-700 shadow-sm transition hover:bg-forest-100 active:scale-90 disabled:opacity-35", sm ? "h-7 w-7" : "h-9 w-9")}
      >
        <Minus size={sm ? 14 : 16} />
      </button>
      <span className={cn("num text-center font-bold text-forest-900", sm ? "min-w-6 text-base" : "min-w-8 text-xl")}>{value}</span>
      <button
        type="button"
        aria-label="زيادة"
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
        className={cn("grid cursor-pointer place-items-center rounded-lg bg-forest-600 text-white shadow-sm transition hover:bg-forest-500 active:scale-90 disabled:opacity-35", sm ? "h-7 w-7" : "h-9 w-9")}
      >
        <Plus size={sm ? 14 : 16} />
      </button>
    </div>
  );
}
