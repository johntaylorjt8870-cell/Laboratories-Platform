import { useState } from "react";
import { ArrowDown, ArrowUp, Check, ChevronLeft, ChevronRight, RotateCcw, Trophy, X } from "lucide-react";
import { cn } from "@/utils/cn";
import { Btn, Callout, Panel, ProgressRing } from "@/components/ui";
import { R, parseIntSafe, symTex } from "@/lib/rich";

type Level = "أساسي" | "متوسط" | "متقدم";
type Q =
  | { kind: "mcq"; level: Level; prompt: string; options: string[]; answer: number; explain: string }
  | { kind: "tf"; level: Level; prompt: string; answer: boolean; explain: string }
  | { kind: "fill"; level: Level; prompt: string; answer: number; hint: string; explain: string }
  | { kind: "order"; level: Level; prompt: string; items: string[]; explain: string };

const S = (a: number, z: number, s: string) => "$" + symTex(a, z, s) + "$";

const QUESTIONS: Q[] = [
  {
    kind: "mcq",
    level: "أساسي",
    prompt: "أيّ الجسيمات يحدّد هوية العنصر؟",
    options: ["النيوترونات", "البروتونات", "الإلكترونات", "النواة كما هي"],
    answer: 1,
    explain: "عدد البروتونات (العدد الذري) وحده هو الذي يحدّد هوية العنصر، ولا يوجد عنصران متساويان فيه.",
  },
  {
    kind: "tf",
    level: "أساسي",
    prompt: "الإلكترونات جسيمات تقع داخل النواة.",
    answer: false,
    explain: "الإلكترونات تسبح في الفراغ حول النواة ولا تدخلها؛ أما داخل النواة فبروتونات ونيوترونات.",
  },
  {
    kind: "mcq",
    level: "أساسي",
    prompt: "كتلة الذرّة تتمثّل بكتلة…",
    options: ["الإلكترونات فقط", "النواة", "الفراغ حول النواة", "مجموع كتل الإلكترونات والبروتونات"],
    answer: 1,
    explain: "كتلة الإلكترونات صغيرة جداً (أصغر بحدود 1860 مرة)، فتتمثّل كتلة الذرّة بكتلة النواة.",
  },
  {
    kind: "fill",
    level: "متوسط",
    prompt: "ذرّة عددها الذري $Z=13$ وعددها الكلي $A=27$. ما عدد النيوترونات فيها؟",
    answer: 14,
    hint: "عدد النيوترونات",
    explain: "$N=A-Z=27-13=14$.",
  },
  {
    kind: "tf",
    level: "متوسط",
    prompt: "في الذرّة المتعادلة كهربائياً، عدد الإلكترونات يساوي عدد النيوترونات.",
    answer: false,
    explain: "عدد الإلكترونات يساوي عدد البروتونات (العدد الذري)، وليس عدد النيوترونات.",
  },
  {
    kind: "fill",
    level: "متوسط",
    prompt: "ذرّة فيها 19 بروتوناً و20 نيوتروناً. ما عددها الكلي $A$؟",
    answer: 39,
    hint: "العدد الكلي",
    explain: "$A=Z+N=19+20=39$. لا نضيف الإلكترونات.",
  },
  {
    kind: "mcq",
    level: "متوسط",
    prompt: `في الرمز ${S(56, 26, "Fe")} ما عدد البروتونات في نواة الذرّة؟`,
    options: ["$26$", "$30$", "$56$", "$82$"],
    answer: 0,
    explain: "عدد البروتونات هو العدد الذري المكتوب أسفل الرمز: $Z=26$.",
  },
  {
    kind: "fill",
    level: "متقدم",
    prompt: `في الرمز ${S(37, 17, "Cl")} ما عدد النيوترونات في نواة الذرّة؟`,
    answer: 20,
    hint: "عدد النيوترونات",
    explain: "$N=A-Z=37-17=20$.",
  },
  {
    kind: "mcq",
    level: "متقدم",
    prompt: "ذرّة متعادلة فيها 16 إلكتروناً و16 نيوتروناً. أيّ رمز يعبّر عنها؟",
    options: [S(32, 16, "S"), S(37, 17, "Cl"), S(27, 13, "Al"), S(12, 6, "C")],
    answer: 0,
    explain: "$Z=16$ (عدد الإلكترونات = عدد البروتونات) و$A=16+16=32$، والعنصر الذي عدده الذري 16 هو الكبريت.",
  },
  {
    kind: "order",
    level: "متقدم",
    prompt: `رتّب خطوات إيجاد عدد النيوترونات في ذرّة معطاة بالرمز ${"$" + "{}^{A}_{Z}\\mathrm{X}" + "$"}.`,
    items: [
      "أقرأ العدد الذري $Z$ المكتوب أسفل رمز العنصر.",
      "أقرأ العدد الكلي $A$ المكتوب أعلى رمز العنصر.",
      "أحسب عدد النيوترونات بالعلاقة $N=A-Z$.",
      "أتحقّق من النتيجة: $A=Z+N$ وعدد الإلكترونات = $Z$.",
    ],
    explain: "نقرأ $Z$ ثم $A$، ثم نطرح لنحصل على $N$، وأخيراً نتحقّق من النتيجة.",
  },
];

const START_ORDER = [1, 3, 0, 2];
type Ans = number | boolean | string | number[] | null;

function isRight(q: Q, a: Ans): boolean {
  if (a === null) return false;
  switch (q.kind) {
    case "mcq":
      return a === q.answer;
    case "tf":
      return a === q.answer;
    case "fill":
      return parseIntSafe(String(a)) === q.answer;
    case "order":
      return Array.isArray(a) && a.every((v, i) => v === i);
  }
}

function answered(q: Q, a: Ans, touched: boolean): boolean {
  if (q.kind === "order") return touched;
  if (q.kind === "fill") return typeof a === "string" && a.trim() !== "";
  return a !== null;
}

function showAnswer(q: Q): string {
  switch (q.kind) {
    case "mcq":
      return q.options[q.answer];
    case "tf":
      return q.answer ? "صواب" : "خطأ";
    case "fill":
      return `$${q.answer}$`;
    case "order":
      return q.items.map((t, i) => `${i + 1}) ${t}`).join("  ");
  }
}

function showUser(q: Q, a: Ans): string {
  if (a === null) return "لم تُجب";
  switch (q.kind) {
    case "mcq":
      return q.options[a as number];
    case "tf":
      return a ? "صواب" : "خطأ";
    case "fill":
      return `$${String(a)}$`;
    case "order":
      return (a as number[]).map((v, i) => `${i + 1}) ${q.items[v]}`).join("  ");
  }
}

export default function QuizTab({ onScore }: { onScore: (s: number) => void }) {
  const [i, setI] = useState(0);
  const [ans, setAns] = useState<Ans[]>(() => QUESTIONS.map((q) => (q.kind === "order" ? START_ORDER : null)));
  const [touched, setTouched] = useState(false);
  const [done, setDone] = useState(false);
  const q = QUESTIONS[i];
  const a = ans[i];

  const set = (v: Ans) => setAns((l) => l.map((x, k) => (k === i ? v : x)));
  const allDone = QUESTIONS.every((qq, k) => answered(qq, ans[k], touched));
  const score = QUESTIONS.reduce((s, qq, k) => s + (isRight(qq, ans[k]) ? 1 : 0), 0);

  const move = (idx: number, dir: -1 | 1) => {
    const order = [...(a as number[])];
    const j = idx + dir;
    if (j < 0 || j >= order.length) return;
    [order[idx], order[j]] = [order[j], order[idx]];
    setTouched(true);
    set(order);
  };
  const submit = () => {
    setDone(true);
    onScore(score);
  };
  const restart = () => {
    setAns(QUESTIONS.map((x) => (x.kind === "order" ? START_ORDER : null)));
    setTouched(false);
    setDone(false);
    setI(0);
  };

  /* ───── النتيجة ───── */
  if (done) {
    const levels: Level[] = ["أساسي", "متوسط", "متقدم"];
    const msg = score === 10 ? "علامة كاملة! أنت متقن للدرس 🌟" : score >= 8 ? "ممتاز! أنت قريب من الإتقان." : score >= 5 ? "جيد! راجع الأسئلة الخاطئة أدناه." : "لا بأس، عُد إلى التبويبات وحاول مجدداً.";
    return (
      <div className="space-y-5">
        <Panel>
          <div className="pop-in flex flex-col items-center gap-5 text-center md:flex-row md:text-start">
            <ProgressRing value={score / 10} size={140} stroke={13}>
              <div>
                <div className="kx text-4xl text-leaf-800">{score}<span className="text-xl text-leaf-400">/10</span></div>
              </div>
            </ProgressRing>
            <div className="flex-1">
              <div className="mb-1 flex items-center justify-center gap-2 text-2xl font-extrabold text-leaf-900 md:justify-start">
                <Trophy className="text-gold-500" /> نتيجتك في الاختبار
              </div>
              <p className="text-lg text-leaf-800">{msg}</p>
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                {levels.map((lv) => {
                  const idxs = QUESTIONS.map((x, k) => (x.level === lv ? k : -1)).filter((k) => k >= 0);
                  const ok = idxs.filter((k) => isRight(QUESTIONS[k], ans[k])).length;
                  return (
                    <div key={lv} className="rounded-2xl bg-leaf-50 p-2.5 ring-1 ring-leaf-200">
                      <div className="text-xs font-semibold text-leaf-700">{lv}</div>
                      <div className="kx text-xl text-leaf-800">{ok}/{idxs.length}</div>
                      <div dir="ltr" className="mt-1 h-1.5 overflow-hidden rounded-full bg-leaf-100">
                        <div className="h-full rounded-full bg-leaf-500" style={{ width: `${(ok / idxs.length) * 100}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
              <Btn className="mt-4" onClick={restart}>
                <RotateCcw size={16} /> أعد الاختبار
              </Btn>
            </div>
          </div>
        </Panel>

        <Panel title="مراجعة الأجوبة والتفسيرات">
          <div className="space-y-3">
            {QUESTIONS.map((qq, k) => {
              const ok = isRight(qq, ans[k]);
              return (
                <div key={k} className={cn("rounded-2xl border p-4", ok ? "border-leaf-300 bg-leaf-50/60" : "border-coral-400/40 bg-coral-50/60")}>
                  <div className="mb-1 flex items-start gap-2.5">
                    <span className={cn("mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-white", ok ? "bg-leaf-600" : "bg-coral-500")}>
                      {ok ? <Check size={16} /> : <X size={16} />}
                    </span>
                    <p className="font-semibold leading-8 text-leaf-950">
                      <span className="kx ml-1.5">{k + 1}.</span>
                      <R>{qq.prompt}</R>
                    </p>
                  </div>
                  <div className="ms-10 space-y-1 text-[14.5px] leading-8">
                    {!ok && (
                      <div className="text-[#7a2a1f]">
                        إجابتك: <R>{showUser(qq, ans[k])}</R>
                      </div>
                    )}
                    <div className="text-leaf-900">
                      الصواب: <b><R>{showAnswer(qq)}</R></b>
                    </div>
                    <div className="rounded-xl bg-white/80 px-3 py-1.5 text-leaf-800">
                      <R>{qq.explain}</R>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Panel>
      </div>
    );
  }

  /* ───── الأسئلة ───── */
  const lvTone = q.level === "أساسي" ? "bg-leaf-100 text-leaf-800" : q.level === "متوسط" ? "bg-gold-100 text-gold-700" : "bg-coral-100 text-coral-600";
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-1.5" dir="rtl">
        {QUESTIONS.map((qq, k) => (
          <button
            key={k}
            onClick={() => setI(k)}
            aria-label={`السؤال ${k + 1}`}
            className={cn(
              "kx h-9 flex-1 rounded-xl text-sm transition",
              k === i ? "bg-leaf-700 text-white shadow" : answered(qq, ans[k], touched) ? "bg-leaf-300 text-leaf-900" : "bg-leaf-100 text-leaf-600 hover:bg-leaf-200",
            )}
          >
            {k + 1}
          </button>
        ))}
      </div>

      <Panel>
        <div key={i} className="fade-up">
          <div className="mb-3 flex items-center gap-2">
            <span className={cn("rounded-full px-3 py-0.5 text-xs font-bold", lvTone)}>{q.level}</span>
            <span className="rounded-full bg-sky-50 px-3 py-0.5 text-xs font-semibold text-sky-600">
              {q.kind === "mcq" ? "اختيار من متعدد" : q.kind === "tf" ? "صواب / خطأ" : q.kind === "fill" ? "إكمال رقمي" : "ترتيب تفاعلي"}
            </span>
            <span className="kx mr-auto text-sm text-leaf-600">{i + 1} / 10</span>
          </div>
          <p className="mb-4 text-lg font-semibold leading-9 text-leaf-950">
            <R>{q.prompt}</R>
          </p>

          {q.kind === "mcq" && (
            <div className="grid gap-2 sm:grid-cols-2">
              {q.options.map((o, k) => (
                <button
                  key={k}
                  onClick={() => set(k)}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl border-2 px-4 py-3 text-start text-[15.5px] transition active:scale-[.98]",
                    a === k ? "border-leaf-600 bg-leaf-100" : "border-leaf-100 bg-white hover:border-leaf-300",
                  )}
                >
                  <span className={cn("grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 text-xs", a === k ? "border-leaf-600 bg-leaf-600 text-white" : "border-leaf-300")}>
                    {a === k && <Check size={13} />}
                  </span>
                  <R>{o}</R>
                </button>
              ))}
            </div>
          )}

          {q.kind === "tf" && (
            <div className="grid max-w-md grid-cols-2 gap-3">
              {[
                { v: true, t: "صواب", c: "leaf" },
                { v: false, t: "خطأ", c: "coral" },
              ].map((o) => (
                <button
                  key={String(o.v)}
                  onClick={() => set(o.v)}
                  className={cn(
                    "rounded-2xl border-2 py-4 text-lg font-bold transition active:scale-95",
                    a === o.v
                      ? o.c === "leaf"
                        ? "border-leaf-600 bg-leaf-100 text-leaf-800"
                        : "border-coral-500 bg-coral-50 text-coral-600"
                      : "border-leaf-100 bg-white text-leaf-800 hover:border-leaf-300",
                  )}
                >
                  {o.t}
                </button>
              ))}
            </div>
          )}

          {q.kind === "fill" && (
            <div className="flex max-w-sm items-center gap-3">
              <input
                dir="ltr"
                inputMode="numeric"
                value={typeof a === "string" ? a : ""}
                onChange={(e) => set(e.target.value)}
                placeholder="؟"
                className="kx w-32 rounded-2xl border-2 border-leaf-200 bg-white px-3 py-3 text-center text-3xl outline-none focus:border-leaf-500"
              />
              <span className="text-sm text-leaf-700">{q.hint}</span>
            </div>
          )}

          {q.kind === "order" && (
            <div className="space-y-2">
              <p className="text-sm text-leaf-700">استعمل الأسهم لتحريك الخطوات إلى مكانها الصحيح:</p>
              {(a as number[]).map((v, pos) => (
                <div key={v} className="flex items-center gap-2 rounded-2xl border-2 border-leaf-100 bg-white p-2.5">
                  <span className="kx grid h-8 w-8 shrink-0 place-items-center rounded-full bg-leaf-600 text-sm text-white">{pos + 1}</span>
                  <span className="flex-1 text-[15px] leading-8">
                    <R>{q.items[v]}</R>
                  </span>
                  <div className="flex flex-col gap-1">
                    <button disabled={pos === 0} onClick={() => move(pos, -1)} className="grid h-7 w-8 place-items-center rounded-lg bg-leaf-100 text-leaf-700 hover:bg-leaf-200 disabled:opacity-30" aria-label="أعلى">
                      <ArrowUp size={15} />
                    </button>
                    <button disabled={pos === 3} onClick={() => move(pos, 1)} className="grid h-7 w-8 place-items-center rounded-lg bg-leaf-100 text-leaf-700 hover:bg-leaf-200 disabled:opacity-30" aria-label="أسفل">
                      <ArrowDown size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6 flex items-center justify-between gap-3">
          <Btn variant="outline" disabled={i === 0} onClick={() => setI(i - 1)}>
            <ChevronRight size={17} /> السابق
          </Btn>
          {i < QUESTIONS.length - 1 ? (
            <Btn onClick={() => setI(i + 1)}>
              التالي <ChevronLeft size={17} />
            </Btn>
          ) : (
            <Btn variant="gold" disabled={!allDone} onClick={submit}>
              <Trophy size={17} /> تسليم الاختبار
            </Btn>
          )}
        </div>
        {i === QUESTIONS.length - 1 && !allDone && <p className="mt-2 text-center text-sm text-coral-600">أجب عن كل الأسئلة أولاً (الأرقام الملوّنة تدل على ما أجبت عنه).</p>}
      </Panel>

      <Callout kind="info">لا يظهر التصحيح ولا التعليل قبل التسليم. بعد التسليم تظهر لك المقارنة مع الصواب مع تفسير كل سؤال.</Callout>
    </div>
  );
}
