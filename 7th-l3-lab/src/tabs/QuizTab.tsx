import { useState, type ReactNode } from "react";
import { ClipboardCheck, CheckCircle2, XCircle, ArrowLeft, RotateCcw, Trophy } from "lucide-react";
import { Card, SectionTitle, Btn } from "../components/ui";
import { M } from "../components/Math";
import type { TabProps } from "./IntroTab";

type Q =
  | { type: "mcq"; q: ReactNode; options: ReactNode[]; correct: number; explain: ReactNode }
  | { type: "num"; q: ReactNode; answer: number; unit: string; explain: ReactNode };

const QUESTIONS: Q[] = [
  {
    type: "mcq",
    q: "القوى على حامل واحد هي القوى التي:",
    options: ["تؤثر وفق مستقيم واحد", "تؤثر في جسم واحد فقط", "لها الشدّة نفسها"],
    correct: 0,
    explain: "الحامل هو المستقيم الذي تؤثر وفقه القوة، فإذا انطبقت حوامل القوى كانت على حامل واحد.",
  },
  {
    type: "num",
    q: <>قوتان على حامل واحد وبجهة واحدة شدّتاهما <M tex="40\,\mathrm{N}" /> و <M tex="25\,\mathrm{N}" />. ما شدّة المحصّلة؟</>,
    answer: 65,
    unit: "N",
    explain: <><M tex="F = F_1 + F_2 = 40 + 25 = 65\,\mathrm{N}" /></>,
  },
  {
    type: "num",
    q: <>قوتان متعاكستان على حامل واحد شدّتاهما <M tex="70\,\mathrm{N}" /> و <M tex="45\,\mathrm{N}" />. ما شدّة المحصّلة؟</>,
    answer: 25,
    unit: "N",
    explain: <><M tex="F = 70 - 45 = 25\,\mathrm{N}" /> (الأكبر − الأصغر).</>,
  },
  {
    type: "mcq",
    q: <>قوة <M tex="60\,\mathrm{N}" /> نحو اليمين وقوة <M tex="90\,\mathrm{N}" /> نحو اليسار على حامل واحد. جهة المحصّلة:</>,
    options: ["نحو اليمين", "نحو اليسار", "لا جهة لها"],
    correct: 1,
    explain: <>جهة المحصّلة هي جهة القوة الأكبر (اليسار)، وشدّتها <M tex="90-60=30\,\mathrm{N}" />.</>,
  },
  {
    type: "mcq",
    q: "محصّلة قوتين متعاكستين مباشرة تساوي:",
    options: ["مجموع شدّتيهما", "ضعف إحداهما", "صفراً"],
    correct: 2,
    explain: "القوتان المتعاكستان مباشرة متساويتان شدّةً ومتعاكستان جهةً على حامل واحد، فتلغي إحداهما الأخرى.",
  },
  {
    type: "mcq",
    q: "أي مما يلي ليس شرطاً من شروط القوتين المتعاكستين مباشرة؟",
    options: ["انطباق الحاملين", "تساوي الشدّتين", "اختلاف نقطة التأثير بينهما كثيراً"],
    correct: 2,
    explain: "للقوتين المتعاكستين مباشرة نقطة تأثير مشتركة، وحاملاهما منطبقان وشدّتاهما متساويتان وجهتاهما متعاكستان.",
  },
  {
    type: "num",
    q: <>في شدّ الحبل: الفريق الأول لاعبوه <M tex="120,\;150,\;90\,\mathrm{N}" /> والثاني <M tex="200,\;140\,\mathrm{N}" />. ما شدّة المحصّلة؟</>,
    answer: 20,
    unit: "N",
    explain: <>الأول: <M tex="120+150+90=360" /> ، الثاني: <M tex="200+140=340" /> ثم <M tex="F=360-340=20\,\mathrm{N}" /> نحو الفريق الأول.</>,
  },
  {
    type: "mcq",
    q: <>دفعت جداراً بيدك بقوة <M tex="30\,\mathrm{N}" />. يدفع الجدار يدك بقوة:</>,
    options: [<M key="a" tex="0\,\mathrm{N}" />, <M key="b" tex="30\,\mathrm{N}" />, <M key="c" tex="60\,\mathrm{N}" />],
    correct: 1,
    explain: "ردّ الفعل يساوي الفعل في الشدّة ويعاكسه في الجهة ويطبّق على حامل واحد.",
  },
  {
    type: "mcq",
    q: "لماذا لا تلغي قوتا الفعل وردّ الفعل إحداهما الأخرى؟",
    options: ["لأنهما غير متساويتين", "لأنهما تؤثران في جسمين مختلفين", "لأنهما في الجهة نفسها"],
    correct: 1,
    explain: "الإلغاء يحدث فقط بين قوى تؤثر في الجسم نفسه. الفعل وردّ الفعل يؤثر كلٌّ منهما في جسم مختلف.",
  },
  {
    type: "num",
    q: <>على حامل واحد: قوتان نحو اليمين <M tex="50\,\mathrm{N}" /> و <M tex="30\,\mathrm{N}" /> وقوة نحو اليسار <M tex="20\,\mathrm{N}" />. ما شدّة المحصّلة؟</>,
    answer: 60,
    unit: "N",
    explain: <><M tex="F = +50 + 30 - 20 = 60\,\mathrm{N}" /> نحو اليمين (الإشارة موجبة).</>,
  },
];

export default function QuizTab({ go }: TabProps) {
  const [i, setI] = useState(0);
  const [sel, setSel] = useState<number | null>(null);
  const [text, setText] = useState("");
  const [checked, setChecked] = useState(false);
  const [results, setResults] = useState<boolean[]>([]);

  const q = QUESTIONS[i];
  const [finished, setFinished] = useState(false);
  const score = results.filter(Boolean).length;
  const answered = q && (q.type === "mcq" ? sel !== null : checked);
  const lastOk = results[i];

  const submitMcq = (k: number) => {
    if (sel !== null || q.type !== "mcq") return;
    setSel(k);
    setResults((r) => [...r, k === q.correct]);
  };
  const submitNum = () => {
    if (checked || q.type !== "num" || text === "") return;
    setChecked(true);
    setResults((r) => [...r, Number(text) === q.answer]);
  };
  const next = () => {
    if (i === QUESTIONS.length - 1) {
      setFinished(true);
      return;
    }
    setI((x) => x + 1);
    setSel(null);
    setText("");
    setChecked(false);
  };
  const restart = () => {
    setFinished(false);
    setI(0);
    setSel(null);
    setText("");
    setChecked(false);
    setResults([]);
  };

  const msg =
    score === 10 ? "ممتاز! أنت بطل القوى على حامل واحد 🏆" : score >= 8 ? "رائع جداً! فهمك للدرس ممتاز" : score >= 6 ? "جيد! راجع التبويبات التي أخطأت فيها" : "لا بأس، أعد التجارب في المختبر ثم حاول مجدداً";

  if (finished) {
    return (
      <Card className="p-8 text-center fade-up">
        <div className="mx-auto w-24 h-24 rounded-full bg-gradient-to-br from-leaf-400 to-leaf-700 grid place-items-center text-white shadow-xl mb-4 floaty">
          <Trophy size={44} />
        </div>
        <div className="text-leaf-600 font-semibold">نتيجتك</div>
        <div className="text-6xl font-bold text-leaf-800 my-2"><M tex={`${score}/${QUESTIONS.length}`} /></div>
        <p className="text-lg text-leaf-700 mb-5">{msg}</p>
        <div className="flex justify-center gap-2 mb-6" dir="ltr">
          {results.map((r, k) => (
            <span key={k} className={`w-8 h-8 rounded-full grid place-items-center text-white ${r ? "bg-leaf-500" : "bg-rose"}`}>
              {r ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
            </span>
          ))}
        </div>
        <div className="flex gap-2 justify-center flex-wrap">
          <Btn onClick={restart}><RotateCcw size={16} /> أعد الاختبار</Btn>
          <Btn variant="ghost" onClick={() => go("summary")}>إلى ملخّص الدرس</Btn>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-5">
      <Card className="p-5 md:p-7">
        <SectionTitle icon={<ClipboardCheck />} title="اختبر نفسك" sub="عشرة أسئلة متنوعة — اقرأ بتمعّن وأجب" />
        <div className="flex items-center gap-1.5 mb-5" dir="ltr">
          {QUESTIONS.map((_, k) => (
            <div key={k} className={`h-2.5 flex-1 rounded-full transition ${k < results.length ? (results[k] ? "bg-leaf-500" : "bg-rose") : k === i ? "bg-leaf-300" : "bg-leaf-100"}`} />
          ))}
        </div>

        <div key={i} className="fade-up">
          <div className="flex items-center gap-3 mb-3">
            <span className="rounded-lg bg-leaf-700 text-white text-sm font-bold px-3 py-1">سؤال <span className="ltr">{i + 1}</span></span>
            <span className="text-leaf-500 text-sm">من <span className="ltr">{QUESTIONS.length}</span></span>
          </div>
          <div className="text-lg font-semibold leading-loose mb-4">{q.q}</div>

          {q.type === "mcq" ? (
            <div className="grid gap-2">
              {q.options.map((o, k) => {
                const isC = k === q.correct;
                const isS = k === sel;
                let cls = "border-leaf-200 hover:border-leaf-400 hover:bg-leaf-50";
                if (sel !== null && isC) cls = "border-leaf-500 bg-leaf-100";
                else if (sel !== null && isS) cls = "border-rose bg-rose/10";
                else if (sel !== null) cls = "border-leaf-100 opacity-60";
                return (
                  <button key={k} onClick={() => submitMcq(k)} disabled={sel !== null} className={`text-start rounded-xl border-2 px-4 py-3 transition flex items-center gap-3 cursor-pointer ${cls}`}>
                    <span className="w-8 h-8 rounded-full bg-leaf-100 text-leaf-700 grid place-items-center font-bold shrink-0">
                      {sel !== null && isC ? <CheckCircle2 size={18} /> : sel !== null && isS ? <XCircle size={18} /> : ["أ", "ب", "ج"][k]}
                    </span>
                    {o}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 rounded-xl border-2 border-leaf-200 focus-within:border-leaf-500 bg-white px-3">
                <span className="text-leaf-500">F =</span>
                <input
                  dir="ltr"
                  inputMode="numeric"
                  value={text}
                  disabled={checked}
                  onChange={(e) => setText(e.target.value.replace(/[^0-9]/g, ""))}
                  onKeyDown={(e) => e.key === "Enter" && submitNum()}
                  className="w-28 py-2.5 text-xl outline-none bg-transparent text-center"
                  placeholder="؟"
                />
                <M tex={`\\mathrm{${q.unit}}`} />
              </div>
              <Btn onClick={submitNum} disabled={checked || text === ""}>تحقّق</Btn>
            </div>
          )}

          {answered && (
            <div className={`mt-4 rounded-2xl p-4 pop-in ${lastOk ? "bg-leaf-100 text-leaf-900" : "bg-amber-50 text-amber-900"}`}>
              <div className="font-bold flex items-center gap-2 mb-1">{lastOk ? <><CheckCircle2 size={18} /> إجابة صحيحة!</> : <><XCircle size={18} /> ليست الإجابة الصحيحة</>}</div>
              <div>{q.explain}</div>
            </div>
          )}
        </div>

        <div className="mt-5 flex justify-between items-center">
          <div className="text-sm text-leaf-600">الدرجة الحالية: <M tex={`${score}/${results.length}`} /></div>
          <Btn onClick={next} disabled={!answered}>
            {i === QUESTIONS.length - 1 ? "عرض النتيجة" : "السؤال التالي"} <ArrowLeft size={16} />
          </Btn>
        </div>
      </Card>
    </div>
  );
}
