import { useState } from "react";
import { Check, ClipboardCheck, RotateCcw, Trophy, X } from "lucide-react";
import { M, R } from "@/components/Math";
import { parseNum } from "@/components/NumAnswer";
import { Btn, Card, SectionHead } from "@/components/ui";
import { cn } from "@/utils/cn";
import type { TabProps } from "./types";

type Q =
  | { t: "mcq"; q: string; o: string[]; a: number; e: string; lv: string }
  | { t: "tf"; q: string; a: boolean; e: string; lv: string }
  | { t: "num"; q: string; unit?: string; a: number; e: string; lv: string };

const QS: Q[] = [
  { t: "mcq", lv: "أساسي", q: "أي عبارة تصف الفائدة الآلية بدقة؟", o: ["نسبة المقاومة إلى الجهد", "زمن إنجاز العمل", "جهة القوة فقط", "مقدار العمل في الثانية"], a: 0, e: "الفائدة الآلية تقارن شدتي القوتين. تغيير الجهة وظيفة ممكنة، والاستطاعة تقارن العمل بالزمن." },
  { t: "tf", lv: "أساسي", q: "كل آلة بسيطة تقلّل مقدار قوة الجهد اللازمة في كل استخدام.", a: false, e: "قد تغيّر الآلة جهة القوة أو تزيد مسافة حركة المقاومة بدلاً من تقليل قوة الجهد." },
  { t: "num", lv: "متوسط", q: "آلة مقاومتها $280\\,\\mathrm{N}$ وجهدها $70\\,\\mathrm{N}$. احسب فائدتها الآلية.", unit: "بلا وحدة", a: 4, e: "$280\\div70=4$. النسبة بلا وحدة." },
  { t: "mcq", lv: "متوسط", q: "في نموذج مثالي، زاد طول منحدر مع ثبات ارتفاعه والحمل. ما المتوقع؟", o: ["قوة جهد أقل وطريق أطول", "قوة جهد أقل وطريق أقصر", "اختفاء المقاومة", "تضاعف ارتفاع المنصة"], a: 0, e: "المقارنة عند الارتفاع والحمل نفسيهما مع إهمال الاحتكاك: تقليل القوة يقابله طريق أطول." },
  { t: "mcq", lv: "متوسط", q: "ما الذي يجب فحصه قبل تعميم نتيجة قوة الجهد في جهاز بكرات؟", o: ["لون الحبل", "الفروع الحاملة وتكوين الجهاز وشروط النموذج", "عدد الدوائر المرسومة فقط", "طول اسم الجهاز"], a: 1, e: "نتيجة التكوين ذي الفرعين لا تعمم على كل جهاز يحتوي بكرة متحركة." },
  { t: "mcq", lv: "أساسي", q: "ما أثر تقارب أسنان البرغي البسيط في تقدمه خلال الدورة الواحدة؟", o: ["تقدم أقل", "تقدم أكبر", "انعدام الدوران", "لا أثر له"], a: 0, e: "الأسنان المتقاربة تعني تقدماً أقل في الدورة الواحدة في التمثيل المدروس." },
  { t: "mcq", lv: "متوسط", q: "تقع نقطة الارتكاز بين الجهد والمقاومة. ما نوع الرافعة؟", o: ["الأول", "الثاني", "الثالث", "لا توجد رافعة"], a: 0, e: "موضع الارتكاز بين القوتين يحدد النوع الأول." },
  { t: "num", lv: "متقدم", q: "رافعة متزنة في النموذج المدروس. المقاومة $120\\,\\mathrm{N}$ وذراعها $0.2\\,\\mathrm{m}$، وذراع الجهد $0.6\\,\\mathrm{m}$. احسب الجهد.", unit: "N", a: 40, e: "$F\\times0.6=120\\times0.2\\Rightarrow F=40\\,\\mathrm{N}$." },
  { t: "num", lv: "متوسط", q: "الجهد عند عجلة نصف قطرها $16\\,\\mathrm{cm}$ والقوة الناتجة عند محور نصف قطره $4\\,\\mathrm{cm}$. احسب الفائدة الآلية المثالية.", unit: "بلا وحدة", a: 4, e: "$16\\div4=4$. هذه النسبة تخص الجهد عند العجلة." },
  { t: "mcq", lv: "متقدم", q: "رُفع الحمل نفسه إلى الارتفاع نفسه في نصف الزمن، مع بقاء العمل نفسه. ماذا يحدث للاستطاعة؟", o: ["تتضاعف", "تنخفض للنصف", "تبقى نفسها", "تساوي الفائدة الآلية"], a: 0, e: "$P=W/t$. عند ثبات العمل ونقص الزمن إلى النصف تتضاعف الاستطاعة." },
  { t: "tf", lv: "متوسط", q: "البكرة الثابتة المثالية تغيّر جهة القوة وفائدتها الآلية تساوي $1$.", a: true, e: "تتساوى شدتا الجهد والمقاومة، وما نكسبه هو جهة سحب مناسبة." },
  { t: "num", lv: "متقدم", q: "حمل شدته $90\\,\\mathrm{N}$ رُفع $2\\,\\mathrm{m}$ خلال $6\\,\\mathrm{s}$ بقوة رفع تساوي ثقله. احسب الاستطاعة.", unit: "W", a: 30, e: "$W=90\\times2=180\\,\\mathrm{J}$ ثم $P=180\\div6=30\\,\\mathrm{W}$." },
];

type Ans = number | boolean | string;

export default function Quiz({ no, total }: TabProps) {
  const [i, setI] = useState(0);
  const [ans, setAns] = useState<Record<number, Ans>>({});
  const [val, setVal] = useState("");
  const [fin, setFin] = useState(false);

  const q = QS[i];
  const done = ans[i] !== undefined;
  const isRight = (k: number, a: Ans) => {
    const z = QS[k];
    if (z.t === "mcq") return a === z.a;
    if (z.t === "tf") return a === z.a;
    return Math.abs(parseNum(String(a)) - z.a) < 1e-6 * Math.max(1, Math.abs(z.a)) + 0.005;
  };
  const score = Object.entries(ans).filter(([k, a]) => isRight(+k, a)).length;
  const answer = (a: Ans) => !done && setAns({ ...ans, [i]: a });
  const reset = () => {
    setAns({});
    setI(0);
    setFin(false);
    setVal("");
  };
  const next = () => {
    setVal("");
    if (i + 1 < QS.length) setI(i + 1);
    else setFin(true);
  };
  const pct = Math.round((score / QS.length) * 100);
  const medal = pct >= 90 ? ["مهندس الآلات البسيطة", "text-sand-500"] : pct >= 70 ? ["مخترع واعد", "text-moss-600"] : pct >= 50 ? ["مستكشف مجتهد", "text-sky"] : ["ابدأ المحاولة من جديد", "text-resist"];

  return (
    <>
      <SectionHead no={no} total={total} icon={ClipboardCheck} title="اختبر نفسك" lead="اثنا عشر سؤالاً تغطي كل أفكار الدرس. حاول قبل أن ترى التفسير — فالخطأ هنا فرصة للفهم، لا درجة تُحتسب عليك." goals={["أسئلة متنوعة", "تفسير فوري لكل إجابة", "وسام بحسب نتيجتك"]} />

      {!fin ? (
        <Card className="space-y-5">
          <div className="flex items-center gap-3">
            <div className="h-3 flex-1 overflow-hidden rounded-full bg-moss-100">
              <div className="h-full rounded-full bg-gradient-to-l from-moss-500 to-moss-700 transition-all duration-500" style={{ width: `${((i + (done ? 1 : 0)) / QS.length) * 100}%` }} />
            </div>
            <span className="rounded-full bg-moss-700 px-3.5 py-1 text-sm font-bold text-white">
              <M t={`${i + 1}/${QS.length}`} />
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="rounded-full bg-sand-100 px-3 py-0.5 font-bold text-[#5b4410] ring-1 ring-sand-300">{q.lv}</span>
            <span className="text-moss-600">{q.t === "mcq" ? "اختيار من متعدد" : q.t === "tf" ? "صح أم خطأ" : "إجابة عددية"}</span>
          </div>
          <h3 className="text-xl font-bold leading-10 text-moss-900">
            <R>{q.q}</R>
          </h3>

          {q.t === "mcq" && (
            <div className="grid gap-2.5">
              {q.o.map((o, k) => {
                const picked = ans[i] === k;
                const right = k === q.a;
                return (
                  <button key={k} type="button" disabled={done} onClick={() => answer(k)} className={cn("flex items-center gap-3 rounded-2xl border-2 px-4 py-3 text-start text-[1rem] transition", !done && "border-moss-200 bg-white hover:border-moss-500 hover:bg-moss-50", done && right && "border-moss-500 bg-moss-100", done && picked && !right && "border-resist bg-resist-soft", done && !picked && !right && "opacity-50")}>
                    <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-full font-bold", done && right ? "bg-moss-600 text-white" : done && picked ? "bg-resist text-white" : "bg-moss-100 text-moss-700")}>
                      {done && right ? <Check size={16} /> : done && picked ? <X size={16} /> : <M t={String.fromCharCode(65 + k)} />}
                    </span>
                    {o}
                  </button>
                );
              })}
            </div>
          )}
          {q.t === "tf" && (
            <div className="grid grid-cols-2 gap-3">
              {([true, false] as const).map((b) => {
                const picked = ans[i] === b;
                const right = b === q.a;
                return (
                  <button key={String(b)} type="button" disabled={done} onClick={() => answer(b)} className={cn("rounded-2xl border-2 px-4 py-4 text-lg font-bold transition", !done && "border-moss-200 bg-white hover:border-moss-500 hover:bg-moss-50", done && right && "border-moss-500 bg-moss-100 text-moss-800", done && picked && !right && "border-resist bg-resist-soft text-resist", done && !picked && !right && "opacity-50")}>
                    {b ? "صحيحة ✓" : "خاطئة ✗"}
                  </button>
                );
              })}
            </div>
          )}
          {q.t === "num" && (
            <div className="flex flex-wrap items-center gap-2" dir="ltr">
              <input
                inputMode="decimal"
                value={done ? String(ans[i]) : val}
                disabled={done}
                onChange={(e) => setVal(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && val.trim() && answer(val)}
                placeholder="؟"
                aria-label="الإجابة"
                className={cn("num w-36 rounded-xl border-2 px-3 py-2.5 text-xl font-bold outline-none focus:ring-4", done ? (isRight(i, ans[i]) ? "border-moss-500 bg-moss-50" : "border-resist bg-resist-soft") : "border-moss-300 bg-white focus:border-moss-600 focus:ring-moss-200")}
              />
              {q.unit && q.unit !== "بلا وحدة" && <span className="text-lg font-semibold"><M t={`\\mathrm{${q.unit}}`} /></span>}
              {q.unit === "بلا وحدة" && <span className="text-sm text-moss-600" dir="rtl">(بلا وحدة)</span>}
              {!done && (
                <button type="button" disabled={!val.trim()} onClick={() => answer(val)} className="rounded-xl bg-moss-700 px-5 py-2.5 font-semibold text-white transition hover:bg-moss-800 disabled:opacity-40" dir="rtl">
                  تحقّق
                </button>
              )}
            </div>
          )}

          {done && (
            <div className={cn("animate-fade-up rounded-2xl p-4 leading-8", isRight(i, ans[i]) ? "bg-moss-100 text-moss-900" : "bg-resist-soft text-[#6e2617]")}>
              <strong>{isRight(i, ans[i]) ? "إجابة صحيحة! " : "ليست دقيقة. "}</strong>
              <R>{q.e}</R>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-sm text-moss-600">الصحيح حتى الآن: <strong><M t={String(score)} /></strong></span>
            <Btn onClick={next} disabled={!done}>{i + 1 < QS.length ? "السؤال التالي" : "اعرض نتيجتي"}</Btn>
          </div>
        </Card>
      ) : (
        <Card className="space-y-5 text-center">
          <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-sand-200 to-sand-300 shadow-lg" style={{ animation: "pop .6s both" }}>
            <Trophy size={46} className={medal[1]} />
          </div>
          <div className="text-4xl font-bold text-moss-900"><M t={`${score}/${QS.length}`} /></div>
          <div className={cn("text-2xl font-bold", medal[1])}>{medal[0]}</div>
          <p className="mx-auto max-w-lg leading-8 text-moss-700">
            {pct >= 90 ? "أداء ممتاز! فهمتَ الآلات البسيطة بعمق، يمكنك شرحها لزملائك." : pct >= 70 ? "أداء جيد جداً. راجع التبويبات المتعلقة بالأسئلة التي أخطأت فيها." : "لا بأس! عُد إلى المختبرات ذات الصلة وأعد المحاولة؛ التجربة أفضل معلّم."}
          </p>
          <div className="mx-auto grid max-w-xl gap-2 text-start">
            {QS.map((z, k) => {
              const ok = isRight(k, ans[k] ?? "");
              return (
                <div key={k} className={cn("flex items-start gap-3 rounded-xl px-3.5 py-2 text-[0.93rem]", ok ? "bg-moss-50" : "bg-resist-soft/70")}>
                  <span className={cn("mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full text-white", ok ? "bg-moss-600" : "bg-resist")}>{ok ? <Check size={12} /> : <X size={12} />}</span>
                  <span className="line-clamp-2 leading-7"><R>{z.q}</R></span>
                </div>
              );
            })}
          </div>
          <Btn icon={RotateCcw} onClick={reset}>أعد الاختبار</Btn>
        </Card>
      )}
    </>
  );
}
