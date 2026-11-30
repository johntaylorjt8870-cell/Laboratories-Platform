import { useMemo, useState } from "react";
import { Award, Medal, RotateCcw, Trophy } from "lucide-react";
import { Callout, P, Section } from "../components/ui";
import { R, Tex } from "../components/Tex";
import { useProgress } from "../lib/progress";

interface Q {
  id: string;
  q: string;
  o: string[];
  c: number;
  e: string;
  topic: string;
  topicName: string;
}

const BANK: Q[] = [
  { id: "x1", q: "الرابطة الكيميائية هي:", o: ["مادة لاصقة بين الذرّات", "القوى التي تجذب الذرّات أو الأيونات أو الجزيئات إلى بعضها", "حرارة تنتج من التفاعل", "نواة الذرّة"], c: 1, e: "الرابطة الكيميائية **قوى جذب** وليست مادة.", topic: "start", topicName: "ابدأ هنا" },
  { id: "x2", q: "إلكترونات السطح (التكافؤ) هي:", o: ["كل إلكترونات الذرّة", "إلكترونات السوية الخارجية الأخيرة", "إلكترونات النواة", "إلكترونات السوية الأولى دائماً"], c: 1, e: "هي إلكترونات **السوية الأخيرة** وهي وحدها التي تشارك في الروابط.", topic: "atom", topicName: "الذرّة" },
  { id: "x3", q: "ذرّة صوديوم ($_{11}\\text{Na}$) فقدت إلكتروناً واحداً. شحنة الأيون الناتج:", o: ["$-1$", "$+1$", "$0$", "$+11$"], c: 1, e: "$q=11-10=+1$: فُقدت شحنة سالبة فغلبت الموجبة.", topic: "ions", topicName: "الأيونات" },
  { id: "x4", q: "عدد الإلكترونات في أيون الكلوريد $\\ce{Cl-}$ ($Z=17$):", o: ["$16$", "$17$", "$18$", "$19$"], c: 2, e: "اكتسب إلكتروناً: $17+1=18$ وتوزيعه $2\\text{-}8\\text{-}8$.", topic: "ions", topicName: "الأيونات" },
  { id: "x5", q: "أي الأزواج التالية يكوّن رابطة **أيونية**؟", o: ["$\\ce{C}$ و$\\ce{H}$", "$\\ce{O}$ و$\\ce{O}$", "$\\ce{Na}$ و$\\ce{Cl}$", "$\\ce{H}$ و$\\ce{Cl}$"], c: 2, e: "الأيونية بين **فلزّ** ($\\ce{Na}$) و**لافلزّ** ($\\ce{Cl}$). البقية لافلزّات.", topic: "compare", topicName: "المقارنة" },
  { id: "x6", q: "الرابطة الأيونية هي قوى تجاذب:", o: ["مغناطيسي بين الأقطاب", "نووي", "كهربائي ساكن بين أيونين متعاكسين", "كهربائي بين إلكترونين"], c: 2, e: "تجاذب **كهربائي ساكن** بين أيون موجب وأيون سالب.", topic: "ionic", topicName: "الرابطة الأيونية" },
  { id: "x7", q: "في $\\ce{Na2O}$ نحتاج ذرّتي صوديوم لكل ذرّة أكسجين لأن:", o: ["الصوديوم يكتسب إلكتروناً", "الأكسجين ينقصه إلكترونان وكل صوديوم يعطي واحداً", "الأكسجين فلزّ", "الصوديوم يملك إلكترونين في سطحه"], c: 1, e: "$2\\times(+1)+(-2)=0$: الفقد الكلي يساوي الاكتساب الكلي.", topic: "ionic", topicName: "الرابطة الأيونية" },
  { id: "x8", q: "تتحطّم بلّورة ملح الطعام عند طرقها لأن:", o: ["الأيونات تذوب", "انزلاق طبقة يجعل الأيونات المتشابهة متقابلة فتتنافر", "الملح يتبخّر", "الأيونات تتحوّل إلى ذرّات"], c: 1, e: "التنافر بين الشحنات المتماثلة يشقّ البلّورة: هي صلبة لكنها **هشّة**.", topic: "ionic", topicName: "الرابطة الأيونية" },
  { id: "x9", q: "محلول ملح الطعام ينقل التيار الكهربائي لأن:", o: ["فيه أيونات حرّة الحركة", "فيه جزيئات متعادلة", "الماء فلزّ", "الملح يتحوّل إلى سكر"], c: 0, e: "الذوبان حرّر الأيونات فصارت تحمل الشحنة وتنقل التيار.", topic: "props", topicName: "مختبر الخواص" },
  { id: "x10", q: "عدد الأزواج المشتركة بين ذرّتي الأكسجين في $\\ce{O2}$:", o: ["$1$", "$2$", "$3$", "$4$"], c: 1, e: "ينقص كل ذرّة إلكترونان فتتشاركان بزوجين: $\\ce{O=O}$.", topic: "covalent", topicName: "الرابطة المشتركة" },
  { id: "x11", q: "عدد الأزواج غير المشتركة على ذرّة الأكسجين في جزيء الماء:", o: ["$0$", "$1$", "$2$", "$3$"], c: 2, e: "سطح الأكسجين $6$: يشارك بإلكترونين ويبقى $4$ أي زوجان.", topic: "covalent", topicName: "الرابطة المشتركة" },
  { id: "x12", q: "اختر المختلف:", o: ["$\\ce{H2O}$", "$\\ce{NH3}$", "$\\ce{CaO}$", "$\\ce{CH4}$"], c: 2, e: "$\\ce{CaO}$ فلزّ + لافلزّ (أيونية)، والبقية لافلزّات (مشتركة).", topic: "compare", topicName: "المقارنة" },
  { id: "x13", q: "معظم المركّبات ذات الرابطة المشتركة:", o: ["صلبة وتنقل التيار", "غازات وغير ناقلة وغليانها منخفض", "تنصهر عند ألف درجة", "أيونات حرّة"], c: 1, e: "نصّ الكتاب: «معظمها غازات وغير ناقلة للتيار ودرجات غليانها منخفضة».", topic: "props", topicName: "مختبر الخواص" },
  { id: "x14", q: "عدد النيوترونات في أيون $^{19}_{9}\\text{F}^{-}$ هو:", o: ["$9$", "$10$", "$19$", "$28$"], c: 1, e: "النيوترونات $=19-9=10$، والشحنة لا تؤثّر في عددها.", topic: "ions", topicName: "الأيونات" },
  { id: "x15", q: "توزيع أيون المغنزيوم $\\ce{Mg^2+}$ ($Z=12$) هو:", o: ["$2\\text{-}8\\text{-}2$", "$2\\text{-}8$", "$2\\text{-}8\\text{-}4$", "$2\\text{-}6$"], c: 1, e: "عدد الإلكترونات $12-2=10$ فتوزيعه $2\\text{-}8$ مثل النيون.", topic: "ions", topicName: "الأيونات" },
  { id: "x16", q: "الأكسجين مع الكالسيوم يكتسب إلكترونين، ومع الهيدروجين يشارك. السبب:", o: ["الأكسجين يغيّر عدده الذري", "اللافلزّ يتصرّف بحسب شريكه: فلزّ يعطي، لافلزّ لا يعطي", "الهيدروجين فلزّ", "الكالسيوم لافلزّ"], c: 1, e: "اللافلزّ **لا يكتسب دائماً**؛ مع الفلزّ يكتسب، ومع لافلزّ آخر يشارك.", topic: "elements", topicName: "الفلزّات واللافلزّات" },
  { id: "x17", q: "لماذا يكتفي الهيدروجين بإلكترونين في سطحه بعد الارتباط؟", o: ["لأنه فلزّ", "لأن سويّته الأولى تتّسع لإلكترونين فقط", "لأنه يملك ثمانية إلكترونات", "لأنه غاز نبيل"], c: 1, e: "السوية الأولى تتّسع لإلكترونين: قاعدة الثنائي.", topic: "covalent", topicName: "الرابطة المشتركة" },
];

function shuffle<T>(a: T[]) {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

function Exam({ go }: { go: (id: string) => void }) {
  const { award } = useProgress();
  const [run, setRun] = useState(0);
  const deck = useMemo(() => shuffle(BANK).map((q) => {
    const idx = shuffle(q.o.map((_, i) => i));
    return { ...q, o: idx.map((i) => q.o[i]), c: idx.indexOf(q.c) };
  }), [run]);
  const [i, setI] = useState(0);
  const [ans, setAns] = useState<(number | null)[]>(Array(BANK.length).fill(null));
  const [started, setStarted] = useState(false);
  const [showRes, setShowRes] = useState(false);
  const done = ans.every((a) => a !== null);
  const q = deck[i];
  const score = ans.filter((a, k) => a === deck[k].c).length;
  const pct = Math.round((score / BANK.length) * 100);

  const choose = (k: number) => {
    if (ans[i] !== null) return;
    const n = [...ans];
    n[i] = k;
    setAns(n);
    if (k === q.c) award("exam-" + q.id, 5);
    if (n.every((a) => a !== null)) {
      const sc = n.filter((a, j) => a === deck[j].c).length;
      if (sc / BANK.length >= 0.9) award("exam-gold", 20);
    }
  };
  const restart = () => {
    setRun(run + 1);
    setShowRes(false);
    setI(0);
    setAns(Array(BANK.length).fill(null));
  };

  if (!started)
    return (
      <div className="text-center py-6">
        <div className="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-br from-sand-200 to-sand-400 grid place-items-center shadow-lg mb-4"><Trophy size={48} className="text-g-900" /></div>
        <div className="text-2xl font-bold text-g-900 mb-2">جاهز للتحدّي؟</div>
        <p className="text-g-700 max-w-lg mx-auto leading-[2] mb-5"><R>{`$${BANK.length}$ سؤالاً تغطّي كل أفكار الدرس. الأسئلة والخيارات تتبدّل في كل مرة. بعد كل إجابة تظهر التغذية الراجعة فوراً، وفي النهاية تعرف نقاط قوّتك وما يحتاج مراجعة.`}</R></p>
        <button className="btn btn-primary !px-8 !py-3 !text-base" onClick={() => setStarted(true)}>ابدأ الاختبار</button>
      </div>
    );

  const wrong = deck.filter((d, k) => ans[k] !== d.c && ans[k] !== null);
  const topics = Array.from(new Map(wrong.map((w) => [w.topic, w.topicName])).entries());
  const grade = pct >= 90 ? { t: "خبير الروابط الكيميائية", icon: <Trophy size={44} />, c: "from-sand-200 to-sand-400" } : pct >= 70 ? { t: "كيميائي واعد", icon: <Medal size={44} />, c: "from-g-200 to-g-400" } : pct >= 50 ? { t: "متدرّب مجتهد", icon: <Award size={44} />, c: "from-g-100 to-g-300" } : { t: "ابدأ رحلتك من جديد", icon: <RotateCcw size={40} />, c: "from-g-100 to-g-200" };

  if (done && showRes) {
    return (
      <div className="text-center py-4 anim-pop">
        <div className={`w-28 h-28 mx-auto rounded-full bg-gradient-to-br ${grade.c} grid place-items-center shadow-xl mb-3 text-g-900`}>{grade.icon}</div>
        <div className="text-2xl font-bold text-g-900">{grade.t}</div>
        <div className="text-4xl font-bold my-2 text-g-800"><Tex c={`${score}/${BANK.length}`} /></div>
        <div className="text-g-700 mb-4"><Tex c={`${pct}\\%`} /></div>
        {topics.length > 0 ? (
          <div className="max-w-xl mx-auto rounded-2xl bg-sand-50 border border-sand-200 p-4 text-start mb-4">
            <div className="font-bold text-sand-600 mb-2">راجع هذه التبويبات:</div>
            <div className="flex flex-wrap gap-2">
              {topics.map(([id, name]) => (<button key={id} className="btn btn-soft border" onClick={() => go(id)}>{name}</button>))}
            </div>
          </div>
        ) : (
          <div className="max-w-xl mx-auto rounded-2xl bg-[#e1f3e8] border border-ok p-4 mb-4 font-bold text-g-900">إجابات كاملة! أتقنتَ كل أفكار الدرس 🌟</div>
        )}
        <button className="btn btn-primary" onClick={restart}><RotateCcw size={16} /> أعد الاختبار</button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-2 text-sm text-g-700">
        <span>السؤال <Tex c={`${i + 1}/${BANK.length}`} /></span>
        <span className="chip bg-g-100 text-g-700"><Trophy size={14} /> <Tex c={String(score)} /></span>
      </div>
      <div className="flex gap-1 mb-4" dir="ltr">
        {deck.map((d, k) => (<button key={k} onClick={() => setI(k)} aria-label={`السؤال ${k + 1}`} className={`h-2.5 flex-1 rounded-full ${k === i ? "ring-2 ring-g-700 ring-offset-1" : ""} ${ans[k] === null ? "bg-g-200" : ans[k] === d.c ? "bg-ok" : "bg-bad"}`} />))}
      </div>
      <div key={i + "-" + run} className="rounded-2xl border border-g-200 bg-white/90 p-5 anim-fade-up">
        <div className="text-lg font-bold text-g-900 leading-[1.9] mb-4"><R>{q.q}</R></div>
        <div className="grid sm:grid-cols-2 gap-2.5">
          {q.o.map((o, k) => {
            const sel = ans[i] === k;
            const cls = ans[i] === null ? "border-g-200 bg-white hover:bg-g-50 hover:border-g-400" : k === q.c ? "border-ok bg-[#e1f3e8]" : sel ? "border-bad bg-[#fbe9e6]" : "border-g-200 bg-white opacity-60";
            return (
              <button key={k} onClick={() => choose(k)} className={`text-start rounded-xl border-2 px-4 py-3 text-[15.5px] cursor-pointer transition ${cls}`}><R>{o}</R></button>
            );
          })}
        </div>
        {ans[i] !== null && (
          <div className={`mt-4 rounded-xl px-4 py-3 text-[14.5px] leading-[1.95] anim-fade-up ${ans[i] === q.c ? "bg-[#e1f3e8]" : "bg-[#fbe9e6]"}`}>
            <strong className={ans[i] === q.c ? "text-ok" : "text-bad"}>{ans[i] === q.c ? "أحسنت! " : "الصحيح مظلّل بالأخضر. "}</strong><R>{q.e}</R>
          </div>
        )}
      </div>
      <div className="flex justify-between mt-4">
        <button className="btn btn-ghost" disabled={i === 0} onClick={() => setI(i - 1)}>السابق</button>
        {i < BANK.length - 1 ? (
          <button className="btn btn-primary" disabled={ans[i] === null} onClick={() => setI(i + 1)}>التالي</button>
        ) : (
          <button className="btn btn-primary" disabled={!done} onClick={() => setShowRes(true)}>{done ? "اعرض النتيجة" : "أجب عن كل الأسئلة"}</button>
        )}
      </div>
    </div>
  );
}

export function ExamTab({ go }: { go: (id: string) => void }) {
  return (
    <div className="space-y-6">
      <Section kicker="الاختبار الشامل" title="اختبر نفسك في كل أفكار الدرس">
        <Exam go={go} />
      </Section>
      <Callout kind="tip" title="نصيحة قبل البدء">
        لا تتسرّع: اقرأ الخيارات كلها. وإن أخطأت فاقرأ التفسير جيداً؛ فالخطأ بعد التفسير أفضل طريقة للتعلّم.
      </Callout>
      <P>بالتوفيق! كل إجابة صحيحة تمنحك نقاطاً تضاف إلى رصيدك أعلى الصفحة.</P>
    </div>
  );
}
