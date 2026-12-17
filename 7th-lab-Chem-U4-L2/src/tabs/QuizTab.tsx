import { useEffect, useState, type ReactNode } from "react";
import { ArrowLeft, Award, CheckCircle2, Medal, RotateCcw, Sprout, Trophy, XCircle } from "lucide-react";
import { cn } from "@/utils/cn";
import { F, M } from "@/components/ui/M";
import { Pill, TabHeader, Verdict } from "@/components/ui/common";
import { useProgress } from "@/context/progress";

type Kind = "mcq" | "tf" | "fill";
interface Question {
  kind: Kind;
  q: ReactNode;
  options?: ReactNode[];
  /** فهرس الإجابة الصحيحة (mcq) أو 0 = صحيح / 1 = خطأ (tf) */
  answer?: number;
  /** إجابة رقمية (fill) */
  num?: number;
  explain: ReactNode;
  book?: boolean;
}

const TF = ["صحيح", "خطأ"];

const QUESTIONS: Question[] = [
  { kind: "mcq", q: "ما تعريف العنصر؟", options: ["مادة من نوع واحد من الذرّات", "مادة من نوعين بالضرورة", "أي خليط من مادتين"], answer: 0, explain: "العنصر مادة نقية تتكوّن من نوع واحد من الذرّات.", book: true },
  { kind: "tf", q: <>الأوزون <F f="O3" /> مركّب.</>, options: TF, answer: 1, explain: "الأوزون يتكوّن من ذرّات الأكسجين وحدها فهو صورة لعنصر الأكسجين.", book: true },
  { kind: "fill", q: <>كم ذرّة أكسجين في <F f="CO2" />؟</>, num: 2, explain: "العدد السفلي 2 يتبع رمز الأكسجين.", book: true },
  { kind: "fill", q: <>كم ذرّة هيدروجين في <F f="C2H5OH" />؟</>, num: 6, explain: <>نجمع خمس ذرّات من الجزء الأول وذرّة من الجزء الأخير: <M t="5+1=6" />.</>, book: true },
  { kind: "mcq", q: <>ما الفرق بين <F f="O2" /> و<F f="O3" />؟</>, options: ["كلّ منهما عنصر مختلف", "عدد ذرّات الأكسجين في الجزيء", "نوع الذرّات مختلف"], answer: 1, explain: "كلاهما صورتان للعنصر نفسه، لكن الجزيء يحوي ذرّتين أو ثلاثاً.", book: true },
  { kind: "tf", q: <>صيغة <F f="NaCl" /> تصف جزيئاً منفرداً مثل الماء.</>, options: TF, answer: 1, explain: "الصيغة تبيّن أبسط نسبة بين مكوّنات الشبكة ولا تعني جزيئاً منفرداً.", book: true },
  { kind: "mcq", q: "ما صيغة جزيء من ذرّة نتروجين وثلاث ذرّات هيدروجين؟", options: [<F key="a" f="NH3" />, <F key="b" f="N3H" />, <F key="c" f="NH" />], answer: 0, explain: "العدد السفلي 3 يتبع رمز الهيدروجين.", book: true },
  { kind: "mcq", q: "أي رمز يدلّ على الكلور؟", options: [<F key="a" f="C" />, <F key="b" f="Cl" />, <F key="c" f="Ca" />], answer: 1, explain: <>الرمز <F f="Cl" /> للكلور، و<F f="C" /> للكربون.</>, book: true },
  { kind: "fill", q: <>كم نوعاً من الذرّات يوجد في <F f="HNO3" />؟</>, num: 3, explain: "الصيغة تحوي الهيدروجين والنتروجين والأكسجين: ثلاثة أنواع.", book: true },
  { kind: "mcq", q: "أي إجراء يقلّل خطر التسمّم بأحادي أكسيد الكربون؟", options: ["تشغيل المحرّك في مكان مغلق", "صيانة أجهزة الاحتراق والتهوية واستخدام كاشف", "إغلاق فتحات التهوية"], answer: 1, explain: "الصيانة والتهوية والكاشف تساعد على تقليل خطر تراكم الغاز السام.", book: true },
  // أسئلة إثرائية
  { kind: "fill", q: <>كم ذرّة (المجموع) في جزيء <F f="H2SO4" />؟</>, num: 7, explain: <>هيدروجين 2 + كبريت 1 + أكسجين 4: <M t="2+1+4=7" />.</> },
  { kind: "mcq", q: "أي المواد التالية جزيء ثنائي الذرّة لعنصر؟", options: [<F key="a" f="H2O" />, <F key="b" f="N2" />, <F key="c" f="CO2" />], answer: 1, explain: <><F f="N2" /> ذرّتان من نوع واحد؛ أمّا <F f="H2O" /> و<F f="CO2" /> فمركّبان من ثلاث ذرّات.</> },
  { kind: "mcq", q: "ما رمز الذهب؟", options: [<F key="a" f="Ag" />, <F key="b" f="Au" />, <F key="c" f="Ar" />], answer: 1, explain: <>الذهب <F f="Au" /> من الاسم اللاتيني Aurum، أمّا <F f="Ag" /> فهو الفضة.</> },
  { kind: "tf", q: "يوجد الهيليوم في الطبيعة على هيئة ذرّات منفردة.", options: TF, answer: 0, explain: "نعم؛ ويسمّيه الكتاب «جزيئاً أحادي الذرّة»." },
  { kind: "mcq", q: "أي الصيغ التالية تمثّل مركّباً؟", options: [<F key="a" f="Cl2" />, <F key="b" f="Co" />, <F key="c" f="CO" />], answer: 2, explain: <><F f="CO" /> من حرفين كبيرين: كربون وأكسجين ← مركّب. أمّا <F f="Co" /> فعنصر الكوبالت، و<F f="Cl2" /> جزيء عنصر الكلور.</> },
];

const KEY = "elements-compounds-lab-quiz-best-v1";

function medal(p: number) {
  if (p >= 90) return { t: "كيميائي ماهر", c: "from-[#f6d56a] to-[#d49a1a]", e: Trophy, msg: "أداء رائع! فهمتَ العنصر والمركّب والصيغ بعمق." };
  if (p >= 70) return { t: "مستكشف متقدّم", c: "from-forest-300 to-forest-600", e: Medal, msg: "جيّد جداً! راجع الأسئلة التي أخطأت فيها لتبلغ القمّة." };
  if (p >= 50) return { t: "مختبِر واعد", c: "from-sky to-[#3b8ea2]", e: Award, msg: "بداية جيّدة. عُد إلى التبويبات التفاعلية وجرّب مرّة أخرى." };
  return { t: "متدرّب", c: "from-sage to-moss", e: Sprout, msg: "لا بأس! التعلّم تدريجي. ابدأ من «تمهيد وورشة الذرّات» ثم أعد المحاولة." };
}

const toNum = (s: string) => parseFloat(s.replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).trim());

export default function QuizTab({ go }: { go: (t: string) => void }) {
  const { mark } = useProgress();
  const [i, setI] = useState(0);
  const [ans, setAns] = useState<(number | null)[]>(Array(QUESTIONS.length).fill(null));
  const [txt, setTxt] = useState("");
  const [finished, setFinished] = useState(false);
  const [best, setBest] = useState<number>(() => {
    try { return +(localStorage.getItem(KEY) || 0); } catch { return 0; }
  });

  const q = QUESTIONS[i];
  const a = ans[i];
  const answered = a !== null;
  const isRight = (k: number, v: number | null) => {
    const Q = QUESTIONS[k];
    return v !== null && (Q.kind === "fill" ? v === Q.num : v === Q.answer);
  };
  const score = ans.filter((v, k) => isRight(k, v)).length;
  const pct = Math.round((score / QUESTIONS.length) * 100);

  useEffect(() => {
    if (finished) {
      mark("quiz");
      if (pct > best) {
        setBest(pct);
        try { localStorage.setItem(KEY, String(pct)); } catch { /* تجاهل */ }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished]);

  const pick = (v: number) => { if (!answered) setAns((x) => x.map((o, k) => (k === i ? v : o))); };
  const submitFill = () => {
    const n = toNum(txt);
    if (Number.isNaN(n) || answered) return;
    setAns((x) => x.map((o, k) => (k === i ? n : o)));
  };
  const next = () => {
    if (i + 1 >= QUESTIONS.length) { setFinished(true); return; }
    setI(i + 1);
    setTxt("");
  };
  const restart = () => { setI(0); setAns(Array(QUESTIONS.length).fill(null)); setTxt(""); setFinished(false); };

  if (finished) {
    const m = medal(pct);
    return (
      <div className="space-y-6">
        <TabHeader icon={<Trophy size={30} />} eyebrow="اختبر نفسك" title="النتيجة النهائية" />
        <div className="card text-center">
          <div className={cn("mx-auto grid h-40 w-40 place-items-center rounded-full bg-gradient-to-br text-white shadow-2xl [animation:var(--animate-pop)]", m.c)}>
            <div>
              <m.e size={52} className="mx-auto" />
              <div className="num text-3xl font-bold">{pct}%</div>
            </div>
          </div>
          <h3 className="mt-4 text-3xl font-bold text-forest-800">{m.t}</h3>
          <p className="prose-ar mx-auto max-w-lg">{m.msg}</p>
          <div className="mt-2 flex flex-wrap justify-center gap-2">
            <Pill tone="green">الصحيح: <span className="num">{score}</span> من <span className="num">{QUESTIONS.length}</span></Pill>
            <Pill tone="sand">أفضل نتيجة لك: <span className="num">{Math.max(best, pct)}%</span></Pill>
          </div>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button className="btn-primary" onClick={restart}><RotateCcw size={16} /> أعد الاختبار</button>
            <button className="btn" onClick={() => go("review")}>راجع الأفكار</button>
          </div>
        </div>
        <div className="card">
          <h3 className="mb-3 text-xl font-bold text-forest-800">مراجعة الإجابات</h3>
          <div className="space-y-2.5">
            {QUESTIONS.map((Q, k) => {
              const ok = isRight(k, ans[k]);
              return (
                <div key={k} className={cn("rounded-2xl border p-3", ok ? "border-forest-200 bg-forest-50/60" : "border-clay/50 bg-clay/5")}>
                  <div className="flex items-start gap-2">
                    {ok ? <CheckCircle2 size={20} className="mt-1.5 shrink-0 text-forest-600" /> : <XCircle size={20} className="mt-1.5 shrink-0 text-clay" />}
                    <div className="flex-1">
                      <div className="font-bold leading-8"><span className="num">{k + 1}</span>) {Q.q}</div>
                      <div className="text-sm leading-7 text-forest-700">
                        إجابتك: {Q.kind === "fill" ? <b className="num">{ans[k] ?? "—"}</b> : ans[k] !== null ? Q.options![ans[k]!] : "—"}
                        {!ok && <> · الصحيحة: {Q.kind === "fill" ? <b className="num">{Q.num}</b> : Q.options![Q.answer!]}</>}
                      </div>
                      <div className="text-sm leading-7 text-forest-600">{Q.explain}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <TabHeader icon={<Trophy size={30} />} eyebrow="اختبر نفسك" title="اختبار الدرس: عشرة أسئلة من الكتاب وخمسة إثرائية">
        <p>تحصل على تغذية راجعة وتفسير بعد كلّ إجابة. حاول أن تستنتج قبل أن تختار!</p>
      </TabHeader>

      <div className="card mx-auto max-w-3xl">
        <div className="mb-4 flex items-center gap-3">
          <span className="num text-sm font-bold text-forest-700">{i + 1} / {QUESTIONS.length}</span>
          <div className="h-3 flex-1 overflow-hidden rounded-full bg-forest-100">
            <div className="h-full rounded-full bg-gradient-to-l from-forest-400 to-forest-600 transition-all duration-500" style={{ width: `${((i + (answered ? 1 : 0)) / QUESTIONS.length) * 100}%` }} />
          </div>
          <Pill tone="green"><Award size={13} /> <span className="num">{score}</span></Pill>
        </div>
        <div className="mb-1 flex flex-wrap gap-2">
          <Pill tone={q.book ? "sand" : "plum"}>{q.book ? "من الكتاب" : "إثراء"}</Pill>
          <Pill tone="gray">{q.kind === "mcq" ? "اختيار من متعدّد" : q.kind === "tf" ? "صحيح أم خطأ" : "أجب برقم"}</Pill>
        </div>
        <div key={i} className="fade-in">
          <h3 className="my-3 text-2xl font-bold leading-[2.2] text-forest-900">{q.q}</h3>

          {q.kind !== "fill" ? (
            <div className={cn("grid gap-3", q.kind === "tf" ? "grid-cols-2" : "")}>
              {q.options!.map((o, k) => {
                const chosen = a === k;
                const correct = k === q.answer;
                return (
                  <button
                    key={k}
                    onClick={() => pick(k)}
                    disabled={answered}
                    className={cn(
                      "flex cursor-pointer items-center gap-3 rounded-2xl border-2 px-4 py-3 text-start text-lg font-semibold transition disabled:cursor-default",
                      !answered && "border-forest-100 bg-white hover:-translate-y-0.5 hover:border-forest-400 hover:shadow-md",
                      answered && correct && "border-forest-500 bg-forest-100",
                      answered && chosen && !correct && "shake border-clay bg-clay/10",
                      answered && !chosen && !correct && "border-forest-100 bg-white opacity-50"
                    )}
                  >
                    <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-bold", answered && correct ? "bg-forest-500 text-white" : answered && chosen ? "bg-clay text-white" : "bg-forest-100 text-forest-700")}>
                      {q.kind === "tf" ? (k === 0 ? "✓" : "✕") : ["أ", "ب", "ج"][k]}
                    </span>
                    <span>{o}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              <input
                dir="ltr"
                inputMode="numeric"
                value={answered ? String(a) : txt}
                onChange={(e) => setTxt(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") submitFill(); }}
                disabled={answered}
                className="num w-32 rounded-2xl border-2 border-forest-200 bg-white px-4 py-3 text-center text-3xl font-bold outline-none focus:border-forest-500 focus:ring-4 focus:ring-forest-100 disabled:bg-forest-50"
                aria-label="اكتب إجابتك"
                placeholder="؟"
              />
              <button className="btn-primary" onClick={submitFill} disabled={answered || Number.isNaN(toNum(txt))}>تأكيد</button>
            </div>
          )}

          {answered && (
            <div className="mt-4 space-y-3" aria-live="polite">
              <Verdict ok={isRight(i, a)}>
                <b>{isRight(i, a) ? "إجابة صحيحة! " : "ليست صحيحة. "}</b>
                {!isRight(i, a) && q.kind === "fill" && <>الجواب الصحيح <b className="num">{q.num}</b>. </>}
                {q.explain}
              </Verdict>
              <button className="btn-primary" onClick={next}>
                {i + 1 >= QUESTIONS.length ? "اعرض النتيجة" : "السؤال التالي"} <ArrowLeft size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
      {best > 0 && <div className="text-center text-sm font-semibold text-forest-600">أفضل نتيجة سابقة: <span className="num">{best}%</span></div>}
    </div>
  );
}
