import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/utils/cn";
import { Feedback } from "./ui";

/** سؤال اختيار من متعدد بإجابة واحدة: يسمح بإعادة المحاولة حتى الصواب. */
export function Choice({
  prompt,
  options,
  answer,
  why,
  hint,
  cols = 2,
  onCorrect,
  bare = false,
}: {
  prompt?: ReactNode;
  options: ReactNode[];
  answer: number;
  why: ReactNode;
  hint?: ReactNode;
  cols?: 1 | 2 | 3 | 4;
  onCorrect?: () => void;
  bare?: boolean;
}) {
  const [pick, setPick] = useState<number | null>(null);
  const ok = pick === answer;
  useEffect(() => {
    if (ok) onCorrect?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ok]);
  const grid = { 1: "grid-cols-1", 2: "sm:grid-cols-2", 3: "sm:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[cols];
  return (
    <div className={cn("space-y-3", !bare && "rounded-2xl border border-leaf-100 bg-white p-4")}>
      {prompt && <div className="font-bold leading-8 text-ink">{prompt}</div>}
      <div className={cn("grid gap-2", grid)}>
        {options.map((o, i) => {
          const chosen = pick === i;
          return (
            <button
              key={i}
              disabled={ok}
              onClick={() => setPick(i)}
              className={cn(
                "flex items-center gap-3 rounded-2xl border-2 p-3 text-start text-[15px] font-semibold transition",
                !chosen && "border-slate-200 bg-white hover:border-leaf-300 hover:bg-leaf-50",
                chosen && i === answer && "border-leaf-500 bg-leaf-100 text-leaf-900",
                chosen && i !== answer && "animate-shake border-clay-400 bg-clay-50 text-clay-900",
                ok && !chosen && "opacity-50",
              )}
            >
              <span
                className={cn(
                  "grid h-7 w-7 shrink-0 place-items-center rounded-full text-sm font-bold",
                  chosen ? (i === answer ? "bg-leaf-600 text-white" : "bg-clay-500 text-white") : "bg-slate-100 text-slate-500",
                )}
              >
                {String.fromCharCode(0x41 + i)}
              </span>
              <span className="min-w-0 flex-1">{o}</span>
            </button>
          );
        })}
      </div>
      {pick !== null && (
        <Feedback ok={ok}>
          {ok ? why : <>{hint ?? "ليست هذه الإجابة؛ فكّر مجدداً وحاول ثانية."}</>}
        </Feedback>
      )}
    </div>
  );
}
