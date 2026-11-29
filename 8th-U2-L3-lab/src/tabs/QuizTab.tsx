import { useMemo, useState } from "react";
import { M, Num } from "../components/Math";
import { Badge, Button, Card, SectionTitle } from "../components/ui";

type Q =
  | { kind: "choice"; id: string; src: string; text: React.ReactNode; options: string[]; answer: number; explain: React.ReactNode }
  | { kind: "tf"; id: string; src: string; text: React.ReactNode; answer: boolean; explain: React.ReactNode }
  | { kind: "numeric"; id: string; src: string; text: React.ReactNode; answer: number; tol: number; unit: string; explain: React.ReactNode };

const QUESTIONS: Q[] = [
  { kind: "choice", id: "f1", src: "السؤال الأول · ص 84", text: "تتجاذب الشحنات الكهربائية إذا كانت من نوعين ……", options: ["متماثلين", "مختلفين", "موجبين", "سالبين"], answer: 1, explain: "المختلفات تتجاذب والمتماثلات تتنافر." },
  { kind: "choice", id: "f2", src: "السؤال الأول · ص 84", text: "الأفعال المتبادلة بين الشحنات المتماثلة بالنوع تكون على شكل قوى ……", options: ["تجاذب", "تنافر", "جاذبية", "احتكاك"], answer: 1, explain: "شحنتان من النوع نفسه تتدافعان." },
  { kind: "choice", id: "f3", src: "السؤال الأول · ص 84", text: "عند ملامسة جسم مشحون لجسم ثانٍ معتدل، يتكهرب الجسم الثاني بشحنة …… بالنوع.", options: ["مخالفة", "مماثلة", "معدومة", "مضاعفة"], answer: 1, explain: "اللمس يُعطي مثله: تنتقل شحنات من المشحون إلى المعتدل فيحمل النوع نفسه." },
  { kind: "choice", id: "f4", src: "السؤال الأول · ص 84", text: "عند تقريب جسم مشحون لجسم ناقل معتدل، يتكهرب الجسم الناقل بطريقة ……", options: ["الدلك", "اللمس", "التأثير", "التفريغ"], answer: 2, explain: "لا تلامس هنا، فقط اقتراب → إعادة توزّع الشحنات → تكهرب بالتأثير." },
  { kind: "choice", id: "f5", src: "السؤال الأول · ص 84", text: "تنافر ورقتي الكاشف الكهربائي يدلّ على اكتساب كلٍّ منهما …… كهربائية متماثلة.", options: ["طاقة", "شحنة", "مقاومة", "حرارة"], answer: 1, explain: "الوريقتان متصلتان فتحملان دائماً شحنة من النوع نفسه وتتنافران." },
  { kind: "tf", id: "t1", src: "السؤال الثاني · ص 84", text: "عند ملامسة ساق بلاستيكية معتدلة لساق معدنية تحوي إلكترونات حرة، تتكهرب الساق البلاستيكية باللمس بشحنة سالبة.", answer: false, explain: "غلط. التكهرب باللمس يحتاج جسماً مشحوناً؛ الساق المعدنية هنا معتدلة (إلكتروناتها الحرة يقابلها عدد مساوٍ من البروتونات)، فلا تنتقل شحنة صافية. التصحيح: لا تتكهرب الساق البلاستيكية." },
  { kind: "tf", id: "t2", src: "السؤال الثاني · ص 84", text: "عند دلك البلاستيك بالصوف يكتسب شحنة سالبة.", answer: true, explain: "صح. البلاستيك يسحب إلكترونات من الصوف فيصبح سالباً والصوف موجباً." },
  { kind: "tf", id: "t3", src: "السؤال الثاني · ص 84", text: "في الذرة المعتدلة تكون شحنة الإلكترونات مساوية لشحنة البروتونات بالقيمة المطلقة.", answer: true, explain: "صح. عدد الإلكترونات = عدد البروتونات، ومقدار شحنة كلٍّ منهما e." },
  { kind: "tf", id: "t4", src: "السؤال الثاني · ص 84", text: "إذا تدافع جسمان مشحونان كهربائياً مع بعضهما فتكون شحنتهما موجبة.", answer: false, explain: "غلط. التدافع يعني أن الشحنتين متماثلتان فقط؛ قد تكونان موجبتين معاً أو سالبتين معاً. التصحيح: فتكون شحنتاهما متماثلتين." },
  { kind: "choice", id: "q3", src: "السؤال الثالث · ص 84", text: "هل يمكن أن يتكهرب جسم ناقل بالدلك؟", options: ["لا، أبداً؛ النواقل لا تتكهرب", "نعم، بشرط أن يكون معزولاً عن الأرض (مثلاً بمقبض عازل)", "نعم، دائماً وبأي طريقة", "فقط إذا كان مغناطيسياً"], answer: 1, explain: "الشحنة على الناقل تتحرك بحرية؛ إذا أمسكته بيدك هربت عبر جسمك إلى الأرض. لذا نمسكه بمقبض عازل ثم ندلكه فيحتفظ بشحنته." },
  { kind: "choice", id: "m1", src: "السؤال الرابع (مطابقة) · ص 85", text: "«أصغر شحنة موجبة في الطبيعة» تناسب:", options: ["عازل", "البروتون", "تفريغ", "تدافع"], answer: 1, explain: "البروتون يحمل شحنة +e، أصغر شحنة موجبة." },
  { kind: "choice", id: "m2", src: "السؤال الرابع (مطابقة) · ص 85", text: "«ابتعاد الكرة البلاستيكية عن ساق بلاستيكي» تناسب:", options: ["تكهرب", "تفريغ", "تدافع", "موجب"], answer: 2, explain: "كلاهما سالب (دُلك بالصوف) فيتدافعان." },
  { kind: "choice", id: "m3", src: "السؤال الرابع (مطابقة) · ص 85", text: "«ظهور شرارات كهربائية خفيفة» تناسب:", options: ["تفريغ", "عازل", "البروتون", "تكهرب"], answer: 0, explain: "الشرارة تفريغ كهربائي للشحنة المتراكمة عبر الهواء." },
  { kind: "choice", id: "m4", src: "السؤال الرابع (مطابقة) · ص 85", text: "«جسم إلكترونات ذراته السطحية قليلة وشديدة الارتباط بالنواة» تناسب:", options: ["تدافع", "موجب", "عازل", "تفريغ"], answer: 2, explain: "هذا تعريف العازل: لا إلكترونات حرة." },
  { kind: "choice", id: "m5", src: "السؤال الرابع (مطابقة) · ص 85", text: "«تجمّع الإلكترونات على جسم ما» تناسب:", options: ["تكهرب", "البروتون", "عازل", "موجب"], answer: 0, explain: "اكتساب الجسم إلكترونات زائدة هو تكهرب (بشحنة سالبة)." },
  {
    kind: "numeric",
    id: "n1",
    src: "المسألة الأولى · ص 85",
    text: (
      <>
        المول يحوي <M tex="6.02\times10^{23}" /> حبة. احسب شحنة مول من الإلكترونات بالكولوم، علماً أن <M tex="e = -1.6\times10^{-19}\ \mathrm{C}" />.
        (أدخل القيمة بالإشارة)
      </>
    ),
    answer: -96320,
    tol: 0.01,
    unit: "C",
    explain: (
      <>
        <M display tex="q = n\cdot e = (6.02\times10^{23})\times(-1.6\times10^{-19})" />
        <M display tex="q = -9.632\times10^{4}\ \mathrm{C} = -96320\ \mathrm{C}" />
        <p>هذا الرقم يُسمّى «ثابت فاراداي» ويُستخدم في الكيمياء الكهربائية.</p>
      </>
    ),
  },
  { kind: "choice", id: "e1", src: "إثراء", text: <>إذا زادت المسافة بين شحنتين إلى ثلاثة أمثالها، فإن قوة كولوم بينهما:</>, options: ["تصبح ثلث ما كانت", "تصبح تُسع ما كانت", "تزداد تسع مرات", "لا تتغير"], answer: 1, explain: <>القوة تتناسب عكساً مع <M tex="d^{2}" />: <M tex="3^{2} = 9" /> فتصبح <M tex="F/9" />.</> },
  { kind: "choice", id: "e2", src: "إثراء", text: "لماذا تنجذب قصاصة ورق معتدلة إلى ساق مشحونة؟", options: ["لأن الورق مشحون دائماً", "بسبب التكهرب بالتأثير: الطرف القريب يكتسب شحنة مخالفة فيُجذب أكثر من تنافر الطرف البعيد", "بسبب الجاذبية الأرضية", "لأن الهواء يدفعها"], answer: 1, explain: "الاستقطاب بالتأثير + ضعف القوة مع البعد = جذب صافٍ." },
  { kind: "choice", id: "e3", src: "إثراء", text: "مانعة الصواعق:", options: ["تمنع حدوث الصاعقة", "تجذب الصاعقة وتوفّر لها مساراً آمناً إلى الأرض", "تمتص الشحنة وتخزّنها", "تحوّل الصاعقة إلى مطر"], answer: 1, explain: "لا تمنع الصاعقة لكنها تفرّغ الشحنة بأمان عبر سلك ناقل إلى الأرض." },
];

export default function QuizTab() {
  const [answers, setAnswers] = useState<Record<string, number | boolean | string>>({});
  const [submitted, setSubmitted] = useState(false);

  const results = useMemo(() => {
    if (!submitted) return null;
    let score = 0;
    const detail: Record<string, boolean> = {};
    for (const q of QUESTIONS) {
      const a = answers[q.id];
      let ok = false;
      if (q.kind === "choice") ok = a === q.answer;
      else if (q.kind === "tf") ok = a === q.answer;
      else if (q.kind === "numeric") {
        const v = parseFloat(String(a ?? "").replace(/[×x]10\^?/i, "e").replace(/\s/g, ""));
        ok = Number.isFinite(v) && Math.abs(v - q.answer) / Math.abs(q.answer) <= q.tol;
      }
      detail[q.id] = ok;
      if (ok) score++;
    }
    return { score, detail };
  }, [submitted, answers]);

  const answeredCount = Object.keys(answers).length;
  const pct = results ? Math.round((results.score / QUESTIONS.length) * 100) : 0;

  return (
    <div className="space-y-6">
      <SectionTitle
        kicker="الفكرة الثامنة"
        title="اختبر نفسك"
        description="أسئلة الكتاب (ص 84–86) بصيغة تفاعلية، مع أسئلة إثرائية. أجب عن الكل ثم اضغط «صحّح» لترى الحل والتفسير."
      />

      <div className="sticky top-[118px] z-20 rounded-2xl border border-moss-200 glass p-3 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-semibold text-moss-900">
            أجبت عن <Num>{answeredCount}</Num> من <Num>{QUESTIONS.length}</Num>
          </p>
          <div className="h-2 flex-1 min-w-[120px] overflow-hidden rounded-full bg-moss-100">
            <div className="h-full bg-gradient-to-l from-moss-500 to-moss-700 transition-all" style={{ width: `${(answeredCount / QUESTIONS.length) * 100}%` }} />
          </div>
          {!submitted ? (
            <Button onClick={() => setSubmitted(true)} disabled={answeredCount === 0}>
              ✅ صحّح إجاباتي
            </Button>
          ) : (
            <Button
              variant="soft"
              onClick={() => {
                setSubmitted(false);
                setAnswers({});
              }}
            >
              🔄 إعادة المحاولة
            </Button>
          )}
        </div>
        {results && (
          <div className="mt-3 flex items-center gap-4 rounded-2xl bg-white p-3 animate-fade-in">
            <div className="relative h-16 w-16">
              <svg viewBox="0 0 36 36" className="h-16 w-16 -rotate-90">
                <circle cx="18" cy="18" r="15.5" fill="none" stroke="#e1efe4" strokeWidth="4" />
                <circle cx="18" cy="18" r="15.5" fill="none" stroke={pct >= 70 ? "#356f4a" : pct >= 40 ? "#d98c5f" : "#b91c1c"} strokeWidth="4" strokeDasharray={`${pct} 100`} strokeLinecap="round" pathLength={100} />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-moss-900">
                <Num>{pct}%</Num>
              </span>
            </div>
            <div>
              <p className="font-bold text-moss-900">
                نتيجتك: <Num>{results.score}</Num> / <Num>{QUESTIONS.length}</Num>
              </p>
              <p className="text-sm text-moss-700">
                {pct >= 90 ? "ممتاز! أنت تتقن الكهرباء الساكنة ⚡" : pct >= 70 ? "جيد جداً، راجع الأسئلة الخاطئة." : pct >= 40 ? "لا بأس، أعد زيارة التبويبات وحاول مجدداً." : "ابدأ من تبويب «الشحنة» وتقدّم خطوة خطوة."}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="space-y-4">
        {QUESTIONS.map((q, idx) => {
          const ok = results?.detail[q.id];
          const border = results ? (ok ? "border-emerald-400" : "border-rose-300") : "border-moss-200";
          return (
            <Card key={q.id} className={border} tone="default">
              <div className="mb-3 flex items-start justify-between gap-3">
                <div className="flex gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-moss-700 text-sm font-bold text-white">
                    <Num>{idx + 1}</Num>
                  </span>
                  <p className="leading-relaxed text-moss-900">{q.text}</p>
                </div>
                <Badge tone={q.src === "إثراء" ? "enrich" : "book"}>{q.src}</Badge>
              </div>

              {q.kind === "choice" && (
                <div className="grid gap-2 sm:grid-cols-2">
                  {q.options.map((o, i) => {
                    const selected = answers[q.id] === i;
                    let cls = "border-moss-200 bg-white hover:bg-moss-50";
                    if (results) {
                      if (i === q.answer) cls = "border-emerald-500 bg-emerald-50";
                      else if (selected) cls = "border-rose-400 bg-rose-50";
                    } else if (selected) cls = "border-moss-600 bg-moss-100";
                    return (
                      <button
                        key={i}
                        type="button"
                        disabled={submitted}
                        onClick={() => setAnswers((a) => ({ ...a, [q.id]: i }))}
                        className={`rounded-xl border px-3 py-2 text-start text-sm transition ${cls}`}
                      >
                        {o}
                      </button>
                    );
                  })}
                </div>
              )}

              {q.kind === "tf" && (
                <div className="flex gap-2">
                  {[true, false].map((v) => {
                    const selected = answers[q.id] === v;
                    let cls = "border-moss-200 bg-white hover:bg-moss-50";
                    if (results) {
                      if (v === q.answer) cls = "border-emerald-500 bg-emerald-50";
                      else if (selected) cls = "border-rose-400 bg-rose-50";
                    } else if (selected) cls = "border-moss-600 bg-moss-100";
                    return (
                      <button key={String(v)} type="button" disabled={submitted} onClick={() => setAnswers((a) => ({ ...a, [q.id]: v }))} className={`flex-1 rounded-xl border px-3 py-2 text-sm font-semibold transition ${cls}`}>
                        {v ? "✔ صح" : "✘ غلط"}
                      </button>
                    );
                  })}
                </div>
              )}

              {q.kind === "numeric" && (
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    dir="ltr"
                    disabled={submitted}
                    value={String(answers[q.id] ?? "")}
                    placeholder="مثال: -96320 أو -9.632e4"
                    onChange={(e) => setAnswers((a) => ({ ...a, [q.id]: e.target.value }))}
                    className="num w-64 rounded-xl border border-moss-300 bg-white px-3 py-2 text-left focus:border-moss-600 focus:outline-none"
                  />
                  <span className="text-sm text-moss-700">{q.unit}</span>
                </div>
              )}

              {results && (
                <div className={`mt-3 animate-fade-in rounded-2xl p-3 text-sm leading-relaxed ${ok ? "bg-emerald-50 text-emerald-900" : "bg-rose-50 text-rose-900"}`}>
                  <p className="font-bold">{ok ? "✅ إجابة صحيحة" : "❌ إجابة غير صحيحة"}</p>
                  <div className="mt-1 text-moss-900">{q.explain}</div>
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
