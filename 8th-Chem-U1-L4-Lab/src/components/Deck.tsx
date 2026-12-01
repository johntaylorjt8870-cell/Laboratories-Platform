import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, RotateCcw, Trophy } from "lucide-react";
import { cn } from "@/utils/cn";
import { Btn, Feedback, Ring } from "./ui";

export interface DeckCard {
  id: string;
  text: ReactNode;
  answer: 0 | 1;
  why: ReactNode;
}

const TONE = {
  leaf: "bg-leaf-600 text-white hover:bg-leaf-700",
  sun: "bg-sun-400 text-sun-900 hover:bg-sun-300",
  lagoon: "bg-lagoon-500 text-white hover:bg-lagoon-600",
  clay: "bg-clay-500 text-white hover:bg-clay-600",
} as const;

/** بطاقات تصنيف ثنائية: بطاقة واحدة في كل مرة مع تغذية راجعة فورية. */
export function BinaryDeck({
  cards,
  labels,
  tones = ["leaf", "sun"],
  onDone,
  endMessage,
}: {
  cards: DeckCard[];
  labels: [ReactNode, ReactNode];
  tones?: [keyof typeof TONE, keyof typeof TONE];
  onDone?: (score: number, total: number) => void;
  endMessage?: (score: number, total: number) => ReactNode;
}) {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<0 | 1 | null>(null);
  const [score, setScore] = useState(0);
  const [run, setRun] = useState(0);
  const reported = useRef(false);
  const finished = i >= cards.length;

  useEffect(() => {
    if (finished && !reported.current) {
      reported.current = true;
      onDone?.(score, cards.length);
    }
  }, [finished, score, cards.length, onDone]);

  const restart = () => {
    setI(0);
    setPick(null);
    setScore(0);
    setRun((r) => r + 1);
    reported.current = false;
  };

  if (finished) {
    const pct = Math.round((score / cards.length) * 100);
    return (
      <div className="animate-pop flex flex-col items-center gap-4 rounded-3xl border border-leaf-200 bg-leaf-50 p-6 text-center">
        <Ring value={pct} size={110} stroke={11}>
          <Trophy className="text-sun-500" size={28} />
        </Ring>
        <p className="text-2xl font-bold text-leaf-900">
          أحسنت! نتيجتك <span className="num">{score}</span> من <span className="num">{cards.length}</span>
        </p>
        <div className="max-w-xl leading-8 text-muted">
          {endMessage ? endMessage(score, cards.length) : pct >= 80 ? "تصنيف ممتاز — فكرتك واضحة." : "أعد المحاولة وركّز على التعليل بعد كل بطاقة."}
        </div>
        <Btn variant="ghost" onClick={restart}>
          <RotateCcw size={16} /> أعد الجولة
        </Btn>
      </div>
    );
  }

  const c = cards[i];
  const answered = pick !== null;
  const ok = pick === c.answer;

  return (
    <div key={`${run}-${i}`} className="space-y-4">
      <div className="flex items-center gap-1.5" aria-label={`البطاقة ${i + 1} من ${cards.length}`}>
        {cards.map((_, k) => (
          <span
            key={k}
            className={cn("h-2 flex-1 rounded-full transition", k < i ? "bg-leaf-500" : k === i ? "bg-sun-400" : "bg-leaf-100")}
          />
        ))}
      </div>
      <div
        className={cn(
          "grid min-h-[8rem] place-items-center rounded-3xl border-2 border-dashed bg-white p-6 text-center text-xl font-bold leading-9 text-leaf-950 shadow-sm",
          answered ? (ok ? "border-leaf-400" : "animate-shake border-clay-300") : "border-leaf-300",
        )}
      >
        <div className="animate-pop">{c.text}</div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {([0, 1] as const).map((k) => {
          const isRight = answered && c.answer === k;
          const isWrong = answered && pick === k && c.answer !== k;
          return (
            <button
              key={k}
              disabled={answered}
              onClick={() => {
                setPick(k);
                if (k === c.answer) setScore((s) => s + 1);
              }}
              className={cn(
                "rounded-2xl px-3 py-4 text-lg font-bold shadow-md transition active:scale-95",
                TONE[tones[k]],
                answered && !isRight && !isWrong && "opacity-40",
                isRight && "ring-4 ring-leaf-300 ring-offset-2",
                isWrong && "ring-4 ring-clay-300 ring-offset-2",
              )}
            >
              {labels[k]}
            </button>
          );
        })}
      </div>
      {answered && (
        <div className="space-y-3">
          <Feedback ok={ok}>
            <b>{ok ? "إجابة صحيحة. " : "ليس تماماً. "}</b>
            {c.why}
          </Feedback>
          <Btn onClick={() => { setI(i + 1); setPick(null); }}>
            {i + 1 < cards.length ? "البطاقة التالية" : "عرض النتيجة"} <ArrowLeft size={16} />
          </Btn>
        </div>
      )}
    </div>
  );
}
