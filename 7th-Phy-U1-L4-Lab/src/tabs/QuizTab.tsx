import { useMemo, useState } from "react";
import { ArrowLeft, Check, RotateCcw, Trophy, X } from "lucide-react";
import { cn } from "@/utils/cn";
import { useProgress } from "@/lib/progress";
import { r, shuffle } from "@/lib/physics";
import { Btn, Panel, R, SectionTitle, TabIntro } from "@/components/ui";

type Q = { q: string; options: string[]; correct: number; explain: string; src: string };

const BANK: Q[] = [
  { src: "الكتاب ص 50", q: "يعطى قانون العمل بالعلاقة الرياضية:", options: [r`W = d - F`, r`W = F - d`, r`W = F + d`, r`W = F\,d`], correct: 3, explain: r`يعطى العمل في حالة توافق اتجاه القوة والانتقال بالعلاقة $W=Fd$.` },
  { src: "الكتاب ص 50", q: "تُقدّر الاستطاعة في الجملة الدولية بوحدة:", options: [r`\text{J}`, r`\text{kg}`, r`\text{N}`, r`\text{W}`], correct: 3, explain: r`وحدة الاستطاعة الواط $\text{W}$؛ أما الجول $\text{J}$ فوحدة العمل.` },
  { src: "الكتاب ص 50", q: r`تنجز آلة عملاً مقداره $54000\un{J}$ خلال $6\un{s}$. ما استطاعتها؟`, options: [r`54006\un{W}`, r`9000\un{W}`, r`53994\un{W}`, r`9006\un{W}`], correct: 1, explain: r`$P=\dfrac{W}{t}=\dfrac{54000}{6}=9000\un{W}$.` },
  { src: "الكتاب ص 50", q: r`ينجز عامل عملاً مقداره $1500\un{J}$ بقوة $50\un{N}$. ما المسافة التي ينتقلها الجسم في اتجاه القوة؟`, options: [r`40\un{m}`, r`50\un{m}`, r`30\un{m}`, r`10\un{m}`], correct: 2, explain: r`$d=\dfrac{W}{F}=\dfrac{1500}{50}=30\un{m}$.` },
  { src: "الدرس", q: "يدفع طالب جداراً بكل قوته لكن الجدار لا يتحرك. ما عمل قوة دفعه على الجدار؟", options: ["موجب لأنه متعب", "معدوم لأن الجدار لم ينتقل", "سالب لأن الجدار ثابت"], correct: 1, explain: r`لا تنتقل نقطة تأثير القوة: $d=0$ فيكون $W=0$.` },
  { src: "الدرس", q: "تتحرك عربة إلى الأمام وتؤثر فيها قوة إلى الخلف. ما إشارة عمل هذه القوة؟", options: ["موجب", "سالب", "معدوم دائماً"], correct: 1, explain: "القوة تعاكس اتجاه الانتقال فيكون عملها سالباً." },
  { src: "الدرس", q: "تحمل صندوقاً أفقياً بقوة إلى أعلى. ما عمل قوة الحمل على انتقاله الأفقي؟", options: ["موجب", "سالب", "معدوم لأن القوة عمودية على الانتقال"], correct: 2, explain: "اتجاه قوة الحمل إلى أعلى والانتقال أفقي؛ هما متعامدان فالعمل معدوم." },
  { src: "الدرس", q: r`أنجزت آلة عملاً مقداره $600\un{J}$ في $10\un{s}$. ما استطاعتها؟`, options: [r`60\un{W}`, r`610\un{W}`, r`6000\un{W}`], correct: 0, explain: r`$P=\dfrac{600}{10}=60\un{W}$.` },
  { src: "الكتاب ص 51", q: "كم مرة يتضاعف العمل اللازم لرفع الثقل نفسه إلى ثلاثة أمثال الارتفاع؟", options: ["لا يتغير", "مرتين", "ثلاث مرات", "تسع مرات"], correct: 2, explain: r`القوة ثابتة والمسافة ثلاثة أمثال، و$W=Fd$ ⇐ يصبح العمل ثلاثة أمثال.` },
  { src: "الكتاب ص 51", q: r`إذا كانت استطاعة عامل $5\un{W}$، فما مقدار العمل المنجز خلال وحدة الزمن (ثانية واحدة)؟`, options: [r`1\un{J}`, r`5\un{J}`, r`25\un{J}`, r`0.2\un{J}`], correct: 1, explain: r`الواط جول في كل ثانية: $W=Pt=5\times1=5\un{J}$.` },
  { src: "الكتاب ص 48", q: r`العلاقة التي يعتمدها الكتاب بين الحصان البخاري والواط هي:`, options: [r`1\un{HP}=75\un{W}`, r`1\un{HP}=750\un{W}`, r`1\un{HP}=7500\un{W}`, r`1\un{HP}=1000\un{W}`], correct: 1, explain: r`$1\un{HP}=750\un{W}$.` },
  { src: "تطبيق", q: r`يرفع عامل حملاً وزنه $20\un{N}$ مسافة $3\un{m}$ خلال $6\un{s}$. ما استطاعته؟`, options: [r`10\un{W}`, r`60\un{W}`, r`3.3\un{W}`, r`360\un{W}`], correct: 0, explain: r`$W=Fd=20\times3=60\un{J}$ ثم $P=\dfrac{60}{6}=10\un{W}$.` },
];

/** أسئلة خياراتها صيغ رياضية تُعرض بـ KaTeX */
const MATH_OPTS = new Set([0, 1, 2, 3, 7, 9, 10, 11]);

function levelOf(score: number, total: number) {
  const f = score / total;
  if (f >= 0.92) return { t: "مهندس العمل والاستطاعة", e: "🏆", c: "from-sand-300 to-sand-500" };
  if (f >= 0.75) return { t: "ممتاز! أنت قريب من الإتقان", e: "🌟", c: "from-forest-300 to-forest-600" };
  if (f >= 0.5) return { t: "جيد — راجع الأفكار الأخيرة", e: "🌿", c: "from-lake-300 to-lake-600" };
  return { t: "تابع التدريب في المختبر", e: "🌱", c: "from-mist-300 to-mist-500" };
}

export default function QuizTab() {
  const { complete } = useProgress();
  const [order, setOrder] = useState<number[]>(() => shuffle(BANK.map((_, i) => i)));
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const finished = i >= order.length;

  const q = BANK[order[Math.min(i, order.length - 1)]];
  const score = useMemo(() => answers.reduce<number>((s, a, k) => s + (a === BANK[order[k]].correct ? 1 : 0), 0), [answers, order]);

  const choose = (k: number) => {
    if (picked !== null) return;
    setPicked(k);
  };
  const next = () => {
    const a = [...answers, picked];
    setAnswers(a);
    setPicked(null);
    const ni = i + 1;
    setI(ni);
    if (ni >= order.length) {
      const sc = a.reduce<number>((s, v, k) => s + (v === BANK[order[k]].correct ? 1 : 0), 0);
      if (sc / order.length >= 0.75) complete("quiz");
    }
  };
  const restart = () => {
    setOrder(shuffle(BANK.map((_, k) => k)));
    setI(0);
    setPicked(null);
    setAnswers([]);
  };

  const lv = levelOf(score, order.length);
  const R_ = 52;
  const C = 2 * Math.PI * R_;

  return (
    <div className="space-y-6">
      <TabIntro
        no={9}
        title="اختبر نفسك: التحدّي الكبير"
        lead="اثنا عشر سؤالاً من أسئلة الكتاب (ص 48–52) وأسئلة الدرس وتطبيقات إضافية. أحرز **75%** أو أكثر لتفتح نجمة الإتقان الأخيرة!"
        chips={["أسئلة الكتاب", "أسئلة الدرس", "تطبيقات"]}
      />

      <Panel>
        {!finished ? (
          <div className="mx-auto max-w-3xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="kx text-sm font-bold text-forest-800">
                {i + 1} / {order.length}
              </span>
              <div dir="ltr" className="h-3 flex-1 overflow-hidden rounded-full bg-forest-100">
                <div className="h-full rounded-full bg-gradient-to-r from-forest-400 to-forest-700 transition-all" style={{ width: `${(i / order.length) * 100}%` }} />
              </div>
              <span className="rounded-full bg-sand-100 px-3 py-0.5 text-xs font-bold text-[#5a4413] ring-1 ring-sand-200">{q.src}</span>
            </div>

            <h3 className="mb-4 text-xl font-bold leading-10 text-forest-950">
              <R t={q.q} />
            </h3>

            <div className="grid gap-2.5">
              {q.options.map((o, k) => {
                const right = k === q.correct;
                const state = picked === null ? "idle" : right ? "right" : picked === k ? "wrong" : "dim";
                return (
                  <button
                    key={k}
                    type="button"
                    onClick={() => choose(k)}
                    disabled={picked !== null}
                    className={cn(
                      "flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border-2 px-4 py-2 text-start text-[16px] font-medium transition disabled:cursor-default",
                      state === "idle" && "border-forest-100 bg-white hover:border-forest-400 hover:bg-forest-50",
                      state === "right" && "border-forest-500 bg-forest-100",
                      state === "wrong" && "border-coral-400 bg-coral-50",
                      state === "dim" && "border-forest-100 bg-white opacity-55",
                    )}
                  >
                    <span className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold", state === "right" ? "bg-forest-600 text-white" : state === "wrong" ? "bg-coral-500 text-white" : "bg-forest-100 text-forest-700")}>
                      {state === "right" ? <Check className="h-5 w-5" /> : state === "wrong" ? <X className="h-5 w-5" /> : "أبجد"[k]}
                    </span>
                    <span className="min-w-0 flex-1">
                      <R t={MATH_OPTS.has(order[i]) ? `$${o}$` : o} />
                    </span>
                  </button>
                );
              })}
            </div>

            {picked !== null && (
              <div className={cn("anim-rise mt-4 rounded-2xl p-4 leading-8", picked === q.correct ? "bg-forest-100 text-forest-900" : "bg-coral-50 text-coral-700")}>
                <b>{picked === q.correct ? "إجابة صحيحة ✔ " : "الإجابة الصحيحة موضّحة بالأخضر. "}</b>
                <R t={q.explain} />
                <div className="mt-3">
                  <Btn onClick={next}>
                    {i + 1 >= order.length ? "عرض النتيجة" : "السؤال التالي"} <ArrowLeft className="h-4 w-4" />
                  </Btn>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="mx-auto max-w-3xl space-y-6">
            <div className="anim-pop flex flex-col items-center gap-4 text-center">
              <div className="relative">
                <svg viewBox="0 0 128 128" className="h-40 w-40 -rotate-90">
                  <circle cx="64" cy="64" r={R_} fill="none" stroke="#dfeee5" strokeWidth="12" />
                  <circle cx="64" cy="64" r={R_} fill="none" stroke="#2e6c4e" strokeWidth="12" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - score / order.length)} style={{ transition: "stroke-dashoffset 1s ease" }} />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="kx text-4xl font-bold text-forest-900">
                    {score}/{order.length}
                  </span>
                  <span className="text-xl">{lv.e}</span>
                </div>
              </div>
              <div className={cn("rounded-full bg-gradient-to-l px-6 py-2 text-lg font-bold text-white shadow-lg", lv.c)}>{lv.t}</div>
              <p className="text-muted">{score / order.length >= 0.75 ? "فُتحت نجمة الإتقان الأخيرة — أنت جاهز لدرس الآلات البسيطة!" : "أعد المحاولة بعد مراجعة الأفكار في التبويبات؛ ستُرتَّب الأسئلة بشكل مختلف."}</p>
              <Btn onClick={restart}>
                <RotateCcw className="h-4 w-4" /> أعد الاختبار
              </Btn>
            </div>

            <div>
              <SectionTitle icon={<Trophy className="h-5 w-5" />}>مراجعة إجاباتك</SectionTitle>
              <ul className="space-y-2">
                {order.map((qi, k) => {
                  const Q_ = BANK[qi];
                  const a = answers[k];
                  const ok = a === Q_.correct;
                  return (
                    <li key={k} className={cn("rounded-2xl border p-3", ok ? "border-forest-200 bg-forest-50/60" : "border-coral-300 bg-coral-50/60")}>
                      <div className="flex items-start gap-2">
                        <span className={cn("mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white", ok ? "bg-forest-600" : "bg-coral-500")}>{ok ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}</span>
                        <div className="min-w-0 text-[15px] leading-8">
                          <div className="font-semibold text-forest-950">
                            <R t={Q_.q} />
                          </div>
                          {!ok && (
                            <div className="text-coral-700">
                              <R t={Q_.explain} />
                            </div>
                          )}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        )}
      </Panel>
    </div>
  );
}
