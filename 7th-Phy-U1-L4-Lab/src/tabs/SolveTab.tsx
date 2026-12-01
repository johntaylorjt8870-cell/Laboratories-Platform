import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Dices, Lightbulb, RotateCcw, SkipForward, Target, Trophy } from "lucide-react";
import { cn } from "@/utils/cn";
import { useProgress } from "@/lib/progress";
import { fmt, nearly, parseNum, pick, r, randInt, tex } from "@/lib/physics";
import { Btn, Callout, LabBox, M, MB, Panel, R, SectionTitle, Seg, StepRow, TabIntro } from "@/components/ui";

/* ═════════ مسائل الكتاب ═════════ */
type NumStep = { kind: "num"; ask: string; answer: number; unit: string; hint: string; done: string };
type ChoiceStep = { kind: "choice"; ask: string; options: string[]; correct: number; hint: string; done: string };
type Step = NumStep | ChoiceStep;
type Problem = { id: string; emoji: string; short: string; src: string; text: string; given: string[]; find: string; steps: Step[]; result: string };

const PROBLEMS: Problem[] = [
  {
    id: "cat",
    emoji: "🐈",
    short: "القطة",
    src: "مثال الكتاب — ص 46",
    text: r`تقفز قطة وزنها $30\un{N}$ إلى سور ارتفاعه $1.5\un{m}$. احسب العمل الذي أنجزته. (نفترض أن قوة الرفع تساوي وزنها كما في المعالجة المدرسية.)`,
    given: [r`G = 30\un{N}`, r`d = 1.5\un{m}`],
    find: r`W = ?`,
    steps: [
      { kind: "num", ask: r`ما قوة الرفع $F$ بالنيوتن؟`, answer: 30, unit: r`\text{N}`, hint: "نفترض أن قوة الرفع تساوي وزن القطة.", done: r`F = 30\un{N}` },
      { kind: "num", ask: r`احسب العمل $W=Fd$ بالجول.`, answer: 45, unit: r`\text{J}`, hint: r`اضرب $30$ في $1.5$.`, done: r`W = F\,d = 30 \times 1.5 = 45\un{J}` },
    ],
    result: r`W = 45\un{J}`,
  },
  {
    id: "force",
    emoji: "🔧",
    short: "إيجاد القوة",
    src: "تطبيق — ص 46",
    text: r`ينجز عامل عملاً مقداره $1400\un{J}$ فتنتقل نقطة تأثير القوة مسافة $20\un{m}$ في اتجاهها. ما شدة القوة؟`,
    given: [r`W = 1400\un{J}`, r`d = 20\un{m}`],
    find: r`F = ?`,
    steps: [
      { kind: "choice", ask: "اختر العلاقة التي تعطي القوة:", options: [r`F = W \times d`, r`F = \dfrac{W}{d}`, r`F = \dfrac{d}{W}`], correct: 1, hint: r`من $W=Fd$ نقسم الطرفين على $d$.`, done: r`W = F\,d \;\Rightarrow\; F = \dfrac{W}{d}` },
      { kind: "num", ask: "احسب القوة بالنيوتن:", answer: 70, unit: r`\text{N}`, hint: r`اقسم $1400$ على $20$.`, done: r`F = \dfrac{1400}{20} = 70\un{N}` },
    ],
    result: r`F = 70\un{N}`,
  },
  {
    id: "bag",
    emoji: "🎒",
    short: "الكيس",
    src: "مسألة الكتاب — ص 52",
    text: r`ينقل عامل كيساً كتلته $80\un{kg}$ إلى ارتفاع $36\un{m}$ خلال $10$ دقائق. باعتبار $g=10\un{m.s^{-2}}$ احسب العمل الذي ينجزه والاستطاعة بالحصان البخاري.`,
    given: [r`m = 80\un{kg}`, r`d = 36\un{m}`, r`t = 10\un{min}`, r`g = 10`],
    find: r`W = ?\quad P = ?\un{HP}`,
    steps: [
      { kind: "num", ask: r`احسب وزن الكيس (قوة الرفع) $F=mg$:`, answer: 800, unit: r`\text{N}`, hint: r`$80 \times 10$`, done: r`F = m\,g = 80 \times 10 = 800\un{N}` },
      { kind: "num", ask: r`احسب العمل $W=Fd$:`, answer: 28800, unit: r`\text{J}`, hint: r`$800 \times 36$`, done: r`W = F\,d = 800 \times 36 = 28800\un{J}` },
      { kind: "num", ask: "حوّل الزمن إلى ثوانٍ:", answer: 600, unit: r`\text{s}`, hint: r`الدقيقة $60$ ثانية.`, done: r`t = 10 \times 60 = 600\un{s}` },
      { kind: "num", ask: r`احسب الاستطاعة $P=\dfrac{W}{t}$ بالواط:`, answer: 48, unit: r`\text{W}`, hint: r`اقسم $28800$ على $600$.`, done: r`P = \dfrac{28800}{600} = 48\un{W}` },
      { kind: "num", ask: r`حوّل إلى الحصان البخاري ($1\,\text{HP}=750\,\text{W}$):`, answer: 0.064, unit: r`\text{HP}`, hint: r`اقسم $48$ على $750$.`, done: r`P = \dfrac{48}{750} = 0.064\un{HP}` },
    ],
    result: r`W = 28800\un{J},\quad P = 48\un{W} = 0.064\un{HP}`,
  },
  {
    id: "man",
    emoji: "🧍",
    short: "الرجل والطوابق",
    src: "مسألة الكتاب — ص 52",
    text: r`يصعد رجل وزنه $750\un{N}$ إلى سطح الطابق الرابع خلال دقيقتين. إذا كان متوسط ارتفاع الطابق $3\un{m}$، احسب الاستطاعة الوسطى للرجل.`,
    given: [r`F = 750\un{N}`, r`d = 4 \times 3\un{m}`, r`t = 2\un{min}`],
    find: r`P = ?`,
    steps: [
      { kind: "num", ask: "ما الارتفاع الكلي لأربعة طوابق؟", answer: 12, unit: r`\text{m}`, hint: r`$4 \times 3$`, done: r`d = 4 \times 3 = 12\un{m}` },
      { kind: "num", ask: "احسب العمل بالجول:", answer: 9000, unit: r`\text{J}`, hint: r`$750 \times 12$`, done: r`W = F\,d = 750 \times 12 = 9000\un{J}` },
      { kind: "num", ask: "الزمن بالثواني:", answer: 120, unit: r`\text{s}`, hint: r`$2 \times 60$`, done: r`t = 2 \times 60 = 120\un{s}` },
      { kind: "num", ask: "احسب الاستطاعة الوسطى:", answer: 75, unit: r`\text{W}`, hint: r`اقسم $9000$ على $120$.`, done: r`P = \dfrac{9000}{120} = 75\un{W}` },
    ],
    result: r`P = 75\un{W}`,
  },
  {
    id: "pump",
    emoji: "⛲",
    short: "العامل والمضخة",
    src: "تطبيق محلول — ص 48",
    text: r`ينقل عامل مضخة بقوة $40\un{N}$ مسافة $30\un{m}$، واستغرق ذلك دقيقتين. احسب العمل والاستطاعة.`,
    given: [r`F = 40\un{N}`, r`d = 30\un{m}`, r`t = 2\un{min}`],
    find: r`W = ?\quad P = ?`,
    steps: [
      { kind: "num", ask: "حوّل الزمن إلى ثوانٍ:", answer: 120, unit: r`\text{s}`, hint: "دقيقتان = 2 × 60.", done: r`t = 2 \times 60 = 120\un{s}` },
      { kind: "num", ask: "احسب العمل:", answer: 1200, unit: r`\text{J}`, hint: r`$40 \times 30$`, done: r`W = F\,d = 40 \times 30 = 1200\un{J}` },
      { kind: "num", ask: "احسب الاستطاعة:", answer: 10, unit: r`\text{W}`, hint: r`اقسم $1200$ على $120$.`, done: r`P = \dfrac{1200}{120} = 10\un{W}` },
    ],
    result: r`W = 1200\un{J},\quad P = 10\un{W}`,
  },
  {
    id: "machine",
    emoji: "🏭",
    short: "آلة صناعية",
    src: "سؤال الكتاب — ص 50",
    text: r`تنجز آلة عملاً مقداره $54000\un{J}$ خلال $6\un{s}$. ما استطاعتها؟`,
    given: [r`W = 54000\un{J}`, r`t = 6\un{s}`],
    find: r`P = ?`,
    steps: [
      { kind: "choice", ask: "اختر القانون المناسب:", options: [r`P = W \times t`, r`P = \dfrac{W}{t}`, r`P = \dfrac{t}{W}`], correct: 1, hint: "الاستطاعة هي العمل المنجز في وحدة الزمن.", done: r`P = \dfrac{W}{t}` },
      { kind: "num", ask: "احسب الاستطاعة بالواط:", answer: 9000, unit: r`\text{W}`, hint: r`اقسم $54000$ على $6$.`, done: r`P = \dfrac{54000}{6} = 9000\un{W}` },
    ],
    result: r`P = 9000\un{W}`,
  },
  {
    id: "dist",
    emoji: "📏",
    short: "إيجاد المسافة",
    src: "سؤال الكتاب — ص 50",
    text: r`ينجز عامل عملاً مقداره $1500\un{J}$ بقوة $50\un{N}$. ما المسافة التي ينتقلها الجسم في اتجاه القوة؟`,
    given: [r`W = 1500\un{J}`, r`F = 50\un{N}`],
    find: r`d = ?`,
    steps: [
      { kind: "choice", ask: "اختر العلاقة التي تعطي المسافة:", options: [r`d = \dfrac{F}{W}`, r`d = W \times F`, r`d = \dfrac{W}{F}`], correct: 2, hint: r`من $W=Fd$ نقسم الطرفين على $F$.`, done: r`W = F\,d \;\Rightarrow\; d = \dfrac{W}{F}` },
      { kind: "num", ask: "احسب المسافة بالمتر:", answer: 30, unit: r`\text{m}`, hint: r`اقسم $1500$ على $50$.`, done: r`d = \dfrac{1500}{50} = 30\un{m}` },
    ],
    result: r`d = 30\un{m}`,
  },
];

function Solver({ prob, onSolved }: { prob: Problem; onSolved: (id: string) => void }) {
  const [idx, setIdx] = useState(0);
  const [val, setVal] = useState("");
  const [pick_, setPick] = useState<number | null>(null);
  const [tries, setTries] = useState(0);
  const [hint, setHint] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const finished = idx >= prob.steps.length;
  const step = prob.steps[idx];
  const sent = useRef(false);

  useEffect(() => {
    if (finished && !sent.current) {
      sent.current = true;
      onSolved(prob.id);
    }
  }, [finished, onSolved, prob.id]);

  const advance = () => {
    setIdx((i) => i + 1);
    setVal("");
    setPick(null);
    setTries(0);
    setHint(false);
    setMsg(null);
  };

  const check = () => {
    if (!step) return;
    if (step.kind === "num") {
      const n = parseNum(val);
      if (n === null) return setMsg("اكتب رقماً فقط (مثال: 45 أو 0.064).");
      if (nearly(n, step.answer, 0.005) || Math.abs(n - step.answer) < 1e-9) return advance();
      setTries((t) => t + 1);
      setHint(true);
      setMsg("ليست الإجابة الصحيحة بعد — راجع التلميح وحاول مرة أخرى.");
    } else {
      if (pick_ === null) return;
      if (pick_ === step.correct) return advance();
      setTries((t) => t + 1);
      setHint(true);
      setMsg("اختيار آخر أنسب — اقرأ التلميح.");
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-forest-200 bg-gradient-to-br from-white to-forest-50 p-4">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-2xl ring-1 ring-forest-100">{prob.emoji}</span>
          <span className="rounded-full bg-sand-100 px-3 py-0.5 text-xs font-bold text-[#5a4413] ring-1 ring-sand-200">{prob.src}</span>
        </div>
        <p className="text-[16px] leading-9 text-forest-950">
          <R t={prob.text} />
        </p>
        <div className="mt-3 grid gap-3 sm:grid-cols-[2fr_1fr]">
          <div className="rounded-xl bg-white p-3 ring-1 ring-forest-100">
            <div className="mb-1 text-[13px] font-bold text-forest-700">المعطيات</div>
            <div className="flex flex-wrap gap-2">
              {prob.given.map((g) => (
                <span key={g} className="rounded-lg bg-forest-50 px-2.5 py-0.5 ring-1 ring-forest-100">
                  <M>{g}</M>
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-xl bg-white p-3 ring-1 ring-sand-200">
            <div className="mb-1 text-[13px] font-bold text-[#8f6a22]">المطلوب</div>
            <span className="rounded-lg bg-sand-50 px-2.5 py-0.5 ring-1 ring-sand-200">
              <M>{prob.find}</M>
            </span>
          </div>
        </div>
      </div>

      <ol className="space-y-3">
        {prob.steps.slice(0, idx).map((s, i) => (
          <StepRow key={i} n={i + 1} label={<span className="inline-flex items-center gap-1 font-semibold text-forest-700"><CheckCircle2 className="h-4 w-4" /> <R t={s.ask} /></span>} math={s.done} />
        ))}
      </ol>

      {!finished && step && (
        <div className="anim-rise rounded-2xl border-2 border-forest-400 bg-white p-4 shadow-[0_16px_30px_-22px_rgba(26,57,43,0.8)]">
          <div className="mb-2 flex items-center gap-2 text-sm font-bold text-forest-700">
            <span className="kx flex h-7 w-7 items-center justify-center rounded-full bg-forest-600 text-white">{idx + 1}</span>
            الخطوة <span className="kx">{idx + 1}</span> من <span className="kx">{prob.steps.length}</span>
          </div>
          <p className="mb-3 text-[16px] font-semibold leading-8 text-forest-950">
            <R t={step.ask} />
          </p>
          {step.kind === "num" ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                check();
              }}
              className="flex flex-wrap items-center gap-3"
            >
              <div dir="ltr" className="flex items-center gap-2 rounded-2xl border-2 border-forest-200 bg-forest-50 px-3 focus-within:border-forest-500">
                <input value={val} onChange={(e) => setVal(e.target.value)} inputMode="decimal" placeholder="؟" aria-label="إجابتك" className="kx w-32 bg-transparent py-2 text-2xl font-semibold text-forest-950 outline-none placeholder:text-forest-300" />
                <M>{step.unit}</M>
              </div>
              <Btn type="submit">تحقّق</Btn>
            </form>
          ) : (
            <div className="space-y-3">
              <div className="grid gap-2 sm:grid-cols-3">
                {step.options.map((o, i) => (
                  <button key={i} type="button" onClick={() => setPick(i)} className={cn("cursor-pointer rounded-2xl border-2 p-2 transition", pick_ === i ? "border-forest-500 bg-forest-100" : "border-forest-100 bg-white hover:bg-forest-50")}>
                    <MB small>{o}</MB>
                  </button>
                ))}
              </div>
              <Btn onClick={check} disabled={pick_ === null}>
                تحقّق
              </Btn>
            </div>
          )}
          {msg && <p className="anim-rise mt-3 rounded-xl bg-coral-50 px-3 py-2 text-[14.5px] font-semibold text-coral-700">{msg}</p>}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => setHint((h) => !h)} className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-sand-100 px-3 py-1 text-[13px] font-bold text-[#5a4413] ring-1 ring-sand-200 hover:bg-sand-200">
              <Lightbulb className="h-4 w-4" /> تلميح
            </button>
            {tries >= 3 && (
              <button
                type="button"
                onClick={advance}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[13px] font-bold text-forest-700 ring-1 ring-forest-200 hover:bg-forest-50"
              >
                <SkipForward className="h-4 w-4" /> أرني الحل وانتقل
              </button>
            )}
          </div>
          {hint && (
            <p className="anim-rise mt-2 rounded-xl bg-sand-50 px-3 py-2 text-[14.5px] leading-7 text-[#5a4413]">
              💡 <R t={step.hint} />
            </p>
          )}
        </div>
      )}

      {finished && (
        <div className="anim-pop rounded-2xl border-2 border-forest-500 bg-gradient-to-br from-forest-50 to-white p-4 text-center">
          <div className="mb-1 flex items-center justify-center gap-2 text-lg font-bold text-forest-800">
            <Trophy className="h-6 w-6 text-sand-500" /> أحسنت! حللت المسألة
          </div>
          <MB>{prob.result}</MB>
        </div>
      )}
    </div>
  );
}

/* ═════════ مولّد التدريب ═════════ */
type Level = "easy" | "mid" | "hard";
type Gen = { emoji: string; text: string; unit: string; answer: number; solution: string };

function makeProblem(level: Level): Gen {
  if (level === "easy") {
    if (Math.random() < 0.55) {
      const F = randInt(5, 60, 5);
      const d = randInt(2, 15);
      const [e, tx] = pick([
        ["🛒", `تدفع سلمى عربة تسوّق بقوة $${F}\\un{N}$ مسافة $${d}\\un{m}$ في اتجاه القوة. احسب العمل المنجز.`],
        ["📚", `يرفع أحمد كتباً وزنها $${F}\\un{N}$ إلى رف ارتفاعه $${d}\\un{m}$. احسب العمل.`],
        ["🚜", `يسحب جرّار مقطورة بقوة $${F}\\un{N}$ مسافة $${d}\\un{m}$ في اتجاه القوة. ما العمل المنجز؟`],
      ]);
      return { emoji: e, text: tx, unit: "J", answer: F * d, solution: r`W = F\,d = ${F} \times ${d} = ${F * d}\un{J}` };
    }
    const W = randInt(100, 2000, 100);
    const t = pick([2, 4, 5, 10, 20, 25, 50]);
    return { emoji: "⚙️", text: `أنجزت آلة عملاً مقداره $${W}\\un{J}$ خلال $${t}\\un{s}$. ما استطاعتها؟`, unit: "W", answer: W / t, solution: r`P = \dfrac{W}{t} = \dfrac{${W}}{${t}} = ${tex(W / t)}\un{W}` };
  }
  if (level === "mid") {
    const k = pick(["F", "d", "t"]);
    if (k === "F") {
      const d = randInt(2, 20);
      const F = randInt(10, 90, 5);
      return { emoji: "🏗️", text: `أنجز عامل عملاً مقداره $${F * d}\\un{J}$ فانتقلت نقطة تأثير القوة $${d}\\un{m}$ في اتجاهها. ما شدة القوة بالنيوتن؟`, unit: "N", answer: F, solution: r`F = \dfrac{W}{d} = \dfrac{${F * d}}{${d}} = ${F}\un{N}` };
    }
    if (k === "d") {
      const d = randInt(2, 20);
      const F = randInt(10, 90, 5);
      return { emoji: "📐", text: `قوة شدتها $${F}\\un{N}$ أنجزت عملاً مقداره $${F * d}\\un{J}$ في اتجاهها. ما المسافة التي انتقلتها نقطة تأثيرها؟`, unit: "m", answer: d, solution: r`d = \dfrac{W}{F} = \dfrac{${F * d}}{${F}} = ${d}\un{m}` };
    }
    const P = randInt(10, 200, 10);
    const t = randInt(2, 30);
    return { emoji: "⏱️", text: `آلة استطاعتها $${P}\\un{W}$ أنجزت عملاً مقداره $${P * t}\\un{J}$. كم ثانية استغرقت؟`, unit: "s", answer: t, solution: r`t = \dfrac{W}{P} = \dfrac{${P * t}}{${P}} = ${t}\un{s}` };
  }
  const k = pick(["min", "hp", "mg"]);
  if (k === "min") {
    const F = randInt(100, 800, 100);
    const d = randInt(1, 10) * 3;
    const tm = pick([1, 2, 5]);
    const W = F * d;
    const P = W / (tm * 60);
    return { emoji: "🏋️", text: `يرفع عامل حمولة بقوة $${F}\\un{N}$ إلى ارتفاع $${d}\\un{m}$ خلال $${tm}$ ${tm === 1 ? "دقيقة" : tm === 2 ? "دقيقتين" : "دقائق"}. احسب استطاعته بالواط.`, unit: "W", answer: P, solution: r`W = ${F} \times ${d} = ${W}\un{J},\quad t = ${tm} \times 60 = ${tm * 60}\un{s}\quad\Rightarrow\quad P = \dfrac{${W}}{${tm * 60}} = ${tex(P, 2)}\un{W}` };
  }
  if (k === "hp") {
    const hp = pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5]);
    if (Math.random() < 0.5) {
      return { emoji: "🐎", text: `مضخة استطاعتها $${hp * 750}\\un{W}$. كم حصاناً بخارياً تساوي؟ ($1\\,\\text{HP}=750\\,\\text{W}$)`, unit: "HP", answer: hp, solution: r`P = \dfrac{${hp * 750}}{750} = ${tex(hp, 1)}\un{HP}` };
    }
    return { emoji: "🐎", text: `محرك استطاعته $${hp}\\un{HP}$. كم واطاً يساوي؟ ($1\\,\\text{HP}=750\\,\\text{W}$)`, unit: "W", answer: hp * 750, solution: r`P = ${tex(hp, 1)} \times 750 = ${hp * 750}\un{W}` };
  }
  const m = randInt(10, 90, 10);
  const d = randInt(2, 12);
  const t = pick([10, 20, 25, 50]);
  const W = m * 10 * d;
  return { emoji: "🧱", text: `يرفع عامل كيساً كتلته $${m}\\un{kg}$ إلى ارتفاع $${d}\\un{m}$ خلال $${t}\\un{s}$. باعتبار $g=10\\un{m.s^{-2}}$ احسب استطاعته.`, unit: "W", answer: W / t, solution: r`F = m\,g = ${m} \times 10 = ${m * 10}\un{N}\;\Rightarrow\; W = ${m * 10} \times ${d} = ${W}\un{J}\;\Rightarrow\; P = \dfrac{${W}}{${t}} = ${tex(W / t, 2)}\un{W}` };
}

function Trainer() {
  const { complete } = useProgress();
  const [level, setLevel] = useState<Level>("easy");
  const [prob, setProb] = useState<Gen>(() => makeProblem("easy"));
  const [val, setVal] = useState("");
  const [res, setRes] = useState<null | "ok" | "bad">(null);
  const [score, setScore] = useState({ ok: 0, total: 0, streak: 0, best: 0 });

  const next = (lv = level) => {
    setProb(makeProblem(lv));
    setVal("");
    setRes(null);
  };
  const check = () => {
    if (res) return;
    const n = parseNum(val);
    if (n === null) return;
    const ok = nearly(n, prob.answer, 0.01) || Math.abs(n - prob.answer) < 0.011;
    setRes(ok ? "ok" : "bad");
    setScore((s) => {
      const streak = ok ? s.streak + 1 : 0;
      if (streak >= 3) complete("solve");
      return { ok: s.ok + (ok ? 1 : 0), total: s.total + 1, streak, best: Math.max(s.best, streak) };
    });
  };
  return (
    <LabBox title="مولّد التدريب: مسائل جديدة في كل مرة" hint="اختر المستوى، حلّ بالورقة والقلم ثم اكتب الجواب. أجب ثلاث إجابات صحيحة متتالية لتفتح نجمة الإتقان!">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Seg
            value={level}
            onChange={(l) => {
              setLevel(l);
              next(l);
            }}
            options={[
              { id: "easy" as Level, label: "🌱 سهل" },
              { id: "mid" as Level, label: "🌿 متوسط" },
              { id: "hard" as Level, label: "🌳 متقدم" },
            ]}
          />
          <div className="flex items-center gap-3 rounded-2xl bg-forest-100 px-4 py-2 text-sm font-semibold text-forest-900">
            <span>
              صحيح <span className="kx text-lg font-bold">{score.ok}/{score.total}</span>
            </span>
            <span className="h-5 w-px bg-forest-300" />
            <span>
              🔥 متتالية <span className="kx text-lg font-bold">{score.streak}</span>
            </span>
            <span className="h-5 w-px bg-forest-300" />
            <span>
              الأفضل <span className="kx text-lg font-bold">{score.best}</span>
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-forest-200 bg-gradient-to-br from-white to-forest-50 p-4">
          <div className="flex gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-2xl ring-1 ring-forest-100">{prob.emoji}</span>
            <p className="pt-1 text-[16.5px] leading-9 text-forest-950">
              <R t={prob.text} />
            </p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              check();
            }}
            className="mt-4 flex flex-wrap items-center gap-3"
          >
            <div dir="ltr" className={cn("flex items-center gap-2 rounded-2xl border-2 bg-white px-3", res === "ok" ? "border-forest-500" : res === "bad" ? "border-coral-400" : "border-forest-200 focus-within:border-forest-500")}>
              <input value={val} onChange={(e) => setVal(e.target.value)} disabled={!!res} inputMode="decimal" placeholder="؟" aria-label="إجابتك" className="kx w-32 bg-transparent py-2 text-2xl font-semibold text-forest-950 outline-none placeholder:text-forest-300" />
              <M>{`\\text{${prob.unit}}`}</M>
            </div>
            <Btn type="submit" disabled={!!res || parseNum(val) === null}>
              <Target className="h-4 w-4" /> تحقّق
            </Btn>
            <Btn variant="ghost" onClick={() => next()}>
              <Dices className="h-4 w-4" /> مسألة أخرى
            </Btn>
          </form>
        </div>

        {res && (
          <div className="anim-rise space-y-2">
            <Callout tone={res === "ok" ? "forest" : "coral"} title={res === "ok" ? "إجابة صحيحة! 🎉" : `ليست الإجابة المطلوبة — الصحيح ${fmt(prob.answer, 3)}`} icon="none">
              {res === "ok" ? "رائع، تابع بمسألة جديدة." : "راجع الحل ثم جرّب مسألة أخرى."}
            </Callout>
            <div className="rounded-2xl border border-forest-200 bg-white p-2">
              <div className="px-2 pt-1 text-[13px] font-bold text-forest-700">الحل</div>
              <MB small>{prob.solution}</MB>
            </div>
            <Btn onClick={() => next()}>
              <RotateCcw className="h-4 w-4" /> التالية
            </Btn>
          </div>
        )}
      </div>
    </LabBox>
  );
}

export default function SolveTab() {
  const { complete, done } = useProgress();
  const [pid, setPid] = useState("cat");
  const [solved, setSolved] = useState<string[]>([]);
  const prob = PROBLEMS.find((p) => p.id === pid)!;

  const onSolved = (id: string) => {
    setSolved((s) => {
      if (s.includes(id)) return s;
      const n = [...s, id];
      if (n.length >= 2) complete("solve");
      return n;
    });
  };

  return (
    <div className="space-y-6">
      <TabIntro
        no={8}
        title="حلّ المسائل: خطة من خمس خطوات"
        lead="النجاح في المسائل لا يحتاج حفظاً بل خطة ثابتة: **المعطيات ← المطلوب ← القانون ← تحويل الوحدات ← التعويض مع الوحدة**. اكتب الحساب دائماً من اليسار إلى اليمين."
        chips={["① المعطيات", "② المطلوب", "③ القانون", "④ الوحدات", "⑤ التعويض"]}
      />

      <Callout tone="sand" title="لا تنسَ">
        الزمن في قانون الاستطاعة يكون <b>بالثانية</b> دائماً: <M>{r`1\,\text{min} = 60\,\text{s}`}</M>. وللتحويل إلى الحصان البخاري اقسم الواط على <M>750</M>.
      </Callout>

      <LabBox title="المحقّق خطوة بخطوة: مسائل الكتاب المدرسي" hint="اختر مسألة وحلّها بأسلوب الخطوات. إذا أخطأت يظهر تلميح، وبعد ثلاث محاولات يمكنك رؤية الحل.">
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="اختيار المسألة">
            {PROBLEMS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPid(p.id)}
                aria-pressed={pid === p.id}
                className={cn("inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-2xl border px-3.5 text-sm font-semibold transition", pid === p.id ? "border-forest-600 bg-forest-600 text-white" : "border-forest-200 bg-white text-forest-800 hover:bg-forest-50")}
              >
                <span className="text-lg leading-none">{p.emoji}</span>
                {p.short}
                {solved.includes(p.id) && <CheckCircle2 className={cn("h-4 w-4", pid === p.id ? "text-sand-200" : "text-forest-600")} />}
              </button>
            ))}
          </div>
          <Solver key={pid} prob={prob} onSolved={onSolved} />
        </div>
      </LabBox>

      <Trainer />

      <Panel className="text-center">
        <SectionTitle icon={<Trophy className="h-5 w-5" />} className="justify-center">
          حالة الإتقان
        </SectionTitle>
        <p className="text-[15px] text-muted">
          حُلَّت <span className="kx font-bold text-forest-800">{solved.length}</span> مسألة بالمحقّق{done.includes("solve") ? " — وفُتحت نجمة هذه الفكرة ⭐" : "؛ أنهِ مسألتين أو أجب ثلاث إجابات صحيحة متتالية في المولّد لتفتح النجمة."}
        </p>
      </Panel>
    </div>
  );
}
