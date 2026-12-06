import { useState, type ReactNode } from "react";
import { M } from "@/lib/Math";
import { Callout, Reveal } from "@/components/ui";
import { IconCheck, IconQuiz, IconRefresh, IconStar, IconX } from "@/components/icons";

type Q = { tag: string; q: ReactNode; opts: ReactNode[]; ok: number; why: ReactNode };

const QS: Q[] = [
  {
    tag: "شدة التيار",
    q: <>وحدة قياس شدة التيار الكهربائي هي:</>,
    opts: [<>الفولط <M tex="V" /></>, <>الأمبير <M tex="A" /></>, <>الأوم <M tex="\Omega" /></>, <>الكولوم <M tex="C" /></>],
    ok: 1,
    why: <>الأمبير وحدة الشدة، تكريماً للعالم الفرنسي أمبير. الفولط للتوتر والأوم للمقاومة والكولوم للشحنة.</>,
  },
  {
    tag: "شدة التيار",
    q: <>شدة التيار الكهربائي تساوي:</>,
    opts: [<><M tex="Q\\times t" /></>, <><M tex="\\dfrac{t}{Q}" /></>, <><M tex="\\dfrac{Q}{t}" /></>, <><M tex="\\dfrac{W}{Q}" /></>],
    ok: 2,
    why: <><M tex="I=Q/t" />: الشحنة المارة في مقطع الناقل خلال وحدة الزمن. أما <M tex="W/Q" /> فهو التوتر!</>,
  },
  {
    tag: "حساب",
    q: <>تمر شحنة <M tex="10\\ \\mathrm{C}" /> في ناقل خلال <M tex="5\\ \\mathrm{s}" />، فتكون شدة التيار:</>,
    opts: [<><M tex="50\\ \\mathrm{A}" /></>, <><M tex="0.5\\ \\mathrm{A}" /></>, <><M tex="2\\ \\mathrm{A}" /></>, <><M tex="15\\ \\mathrm{A}" /></>],
    ok: 2,
    why: <><M tex="I=\tfrac{Q}{t}=\tfrac{10}{5}=2\ \mathrm{A}" /></>,
  },
  {
    tag: "الأمبيرمتر",
    q: <>لقياس شدة التيار في مصباح، يربط الأمبيرمتر:</>,
    opts: [<>على التوازي مع المصباح</>, <>على التسلسل مع المصباح</>, <>بين قطبي المولد مباشرة</>, <>لا حاجة لربطه في الدارة</>],
    ok: 1,
    why: <>على التسلسل دائماً لتعبره الشحنة كاملة، أما التوازي فيسبب دارة قصر!</>,
  },
  {
    tag: "الأمبيرمتر",
    q: <>ماذا يحدث لو ربطت الأمبيرمتر على التوازي مع المستهلك؟</>,
    opts: [<>يقيس بدقة أكبر</>, <>لا يتأثر شيء</>, <>تقل الشدة إلى النصف</>, <>دارة قصر قد تتلف الجهاز</>],
    ok: 3,
    why: <>مقاومته شبه معدومة، فيمر تيار هائل بين قطبي المولد — دارة قصر تحرق الجهاز أو الفيوز.</>,
  },
  {
    tag: "التوتر",
    q: <>يبذل مولد شغلاً <M tex="12\\ \\mathrm{J}" /> لنقل شحنة <M tex="4\\ \\mathrm{C}" />، فتوتره يساوي:</>,
    opts: [<><M tex="48\\ \\mathrm{V}" /></>, <><M tex="3\\ \\mathrm{V}" /></>, <><M tex="0.33\\ \\mathrm{V}" /></>, <><M tex="8\\ \\mathrm{V}" /></>],
    ok: 1,
    why: <><M tex="V=\tfrac{W}{Q}=\tfrac{12}{4}=3\ \mathrm{V}" /></>,
  },
  {
    tag: "الفولطمتر",
    q: <>لقياس توتر مصباح، يربط الفولطمتر:</>,
    opts: [<>على التسلسل معه</>, <>على التوازي معه</>, <>خارج الدارة</>, <>مع الأمبيرمتر فقط</>],
    ok: 1,
    why: <>على التوازي مع العنصر، لأن التوتر فرق كمون «بين» نقطتين، ومقاومته الكبيرة تمنعه من سحب التيار.</>,
  },
  {
    tag: "قانون أوم",
    q: <>ناقل مقاومته <M tex="4\\ \\Omega" /> يمر فيه تيار <M tex="3\\ \\mathrm{A}" />، فتوتره:</>,
    opts: [<><M tex="0.75\\ \\mathrm{V}" /></>, <><M tex="1.33\\ \\mathrm{V}" /></>, <><M tex="7\\ \\mathrm{V}" /></>, <><M tex="12\\ \\mathrm{V}" /></>],
    ok: 3,
    why: <><M tex="V=R\times I=4\times3=12\ \mathrm{V}" /></>,
  },
  {
    tag: "قانون أوم",
    q: <>في ناقل أومي، إذا ضاعفنا التوتر مع ثبات المقاومة فإن الشدة:</>,
    opts: [<>تبقى ثابتة</>, <>تتضاعف</>, <>تنخفض للنصف</>, <>تصبح صفراً</>],
    ok: 1,
    why: <>من <M tex="I=V/R" />: الشدة تتناسب طرداً مع التوتر عند ثبات المقاومة — خط بياني مستقيم.</>,
  },
  {
    tag: "المقاومة",
    q: <>عند تسخين سلك معدني فإن مقاومته الكهربائية:</>,
    opts: [<>تزداد</>, <>تقل</>, <>تبقى ثابتة</>, <>تنعدم</>],
    ok: 0,
    why: <>في المعادن تزداد المقاومة بالحرارة لأن اهتزاز الذرات يعيق مرور الإلكترونات أكثر.</>,
  },
];

export function StationQuiz() {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>(QS.map(() => null));
  const [done, setDone] = useState(false);

  const score = answers.filter((a, i) => a === QS[i].ok).length;
  const q = QS[idx];

  const pick = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    setAnswers((p) => p.map((v, j) => (j === idx ? i : v)));
  };

  const next = () => {
    if (idx + 1 >= QS.length) setDone(true);
    else {
      setIdx(idx + 1);
      setPicked(null);
    }
  };

  const restart = () => {
    setIdx(0);
    setPicked(null);
    setAnswers(QS.map(() => null));
    setDone(false);
  };

  if (done) {
    const pct = score / QS.length;
    const msg =
      pct >= 0.9
        ? { t: "أسطوري! أنت مهندس المستقبل ⚡", c: "text-forest-700", b: "border-forest-400 bg-forest-50" }
        : pct >= 0.7
          ? { t: "ممتاز جداً! مراجعة خفيفة وتتقن الدرس", c: "text-forest-700", b: "border-forest-400 bg-forest-50" }
          : pct >= 0.5
            ? { t: "جيد — أعد زيارة المحطات التي أخطأت بها", c: "text-volt-700", b: "border-volt-400 bg-volt-100" }
            : { t: "لا بأس! عُد للمحطة الأولى وامشِ معها خطوة خطوة", c: "text-danger-700", b: "border-danger-500/40 bg-danger-100" };
    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <div className={`rounded-[28px] border-2 p-8 text-center shadow-lift ${msg.b}`}>
          <span className="mx-auto mb-4 grid size-20 place-items-center rounded-full bg-forest-950">
            <IconStar className="size-10 text-volt-400" />
          </span>
          <p dir="ltr" className="font-mono text-6xl font-bold text-forest-900">
            {score}<span className="text-2xl text-forest-500">/{QS.length}</span>
          </p>
          <p className={`mt-3 text-lg font-bold ${msg.c}`}>{msg.t}</p>
          <button
            type="button"
            onClick={restart}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-forest-800 px-6 py-2.5 font-bold text-white transition hover:bg-forest-700"
          >
            <IconRefresh className="size-5" /> إعادة المحاولة
          </button>
        </div>

        {answers.some((a, i) => a !== QS[i].ok) && (
          <div className="rounded-[24px] border border-forest-200 bg-white p-5">
            <p className="mb-3 font-bold text-forest-900">راجع هذه الأسئلة:</p>
            <div className="space-y-3">
              {QS.map((qq, i) =>
                answers[i] !== qq.ok ? (
                  <div key={i} className="rounded-xl border border-danger-500/30 bg-danger-100/50 p-3 text-sm">
                    <p className="font-bold text-ink/90">{i + 1}. {qq.q}</p>
                    <p className="mt-1 text-forest-800">الصحيح: <b>{qq.opts[qq.ok]}</b></p>
                  </div>
                ) : null
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      {/* شريط التقدم */}
      <div>
        <div className="mb-2 flex items-center justify-between text-xs font-bold text-forest-700">
          <span className="flex items-center gap-1.5"><IconQuiz className="size-4" /> السؤال {idx + 1} من {QS.length}</span>
          <span dir="ltr" className="font-mono">Score: {score}</span>
        </div>
        <div className="flex gap-1">
          {QS.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
                i < idx || (i === idx && picked !== null)
                  ? answers[i] === QS[i].ok
                    ? "bg-forest-500"
                    : answers[i] !== null
                      ? "bg-danger-500"
                      : "bg-forest-200"
                  : i === idx
                    ? "bg-volt-400"
                    : "bg-forest-100"
              }`}
            />
          ))}
        </div>
      </div>

      <Reveal key={idx}>
        <div className="overflow-hidden rounded-[24px] border border-forest-200 bg-white shadow-lift">
          <div className="border-b border-forest-100 bg-forest-50 px-5 py-2.5">
            <span className="rounded-full bg-forest-800 px-3 py-1 text-[11px] font-bold text-volt-300">{q.tag}</span>
          </div>
          <div className="p-5 sm:p-6">
            <p className="mb-5 text-lg font-bold leading-8 text-forest-950">{q.q}</p>
            <div className="space-y-2.5">
              {q.opts.map((o, i) => {
                const state =
                  picked === null ? "idle" : i === q.ok ? "good" : i === picked ? "bad" : "dim";
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => pick(i)}
                    disabled={picked !== null}
                    className={`flex w-full items-center gap-3 rounded-2xl border-2 px-4 py-3 text-right font-bold transition-all duration-300 ${
                      state === "idle"
                        ? "border-forest-200 bg-white text-forest-900 hover:-translate-y-0.5 hover:border-forest-500 hover:bg-forest-50"
                        : state === "good"
                          ? "border-forest-500 bg-forest-50 text-forest-800"
                          : state === "bad"
                            ? "border-danger-500 bg-danger-100 text-danger-700"
                            : "border-forest-100 bg-white text-ink/40"
                    }`}
                  >
                    <span dir="ltr" className="grid size-7 shrink-0 place-items-center rounded-full bg-forest-100 font-mono text-sm text-forest-700">
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className="flex-1">{o}</span>
                    {state === "good" && <IconCheck className="size-5 shrink-0 text-forest-600" />}
                    {state === "bad" && <IconX className="size-5 shrink-0 text-danger-500" />}
                  </button>
                );
              })}
            </div>

            {picked !== null && (
              <Callout
                tone={picked === q.ok ? "tip" : "warn"}
                title={picked === q.ok ? "إجابة صحيحة — أحسنت!" : "ليست الإجابة الصحيحة"}
                className="mt-5"
              >
                {q.why}
              </Callout>
            )}
          </div>
          <div className="flex justify-end border-t border-forest-100 bg-forest-50/60 px-5 py-3">
            <button
              type="button"
              onClick={next}
              disabled={picked === null}
              className="rounded-full bg-forest-800 px-6 py-2 font-bold text-white transition-all hover:bg-forest-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {idx + 1 >= QS.length ? "عرض النتيجة ◄" : "السؤال التالي ◄"}
            </button>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
