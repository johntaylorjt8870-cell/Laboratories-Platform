import { useMemo, useState, type ReactNode } from "react";
import { ArrowLeft, Check, ClipboardCheck, RotateCcw, Sparkles, Star, Trophy } from "lucide-react";
import { cn } from "@/utils/cn";
import { useLab } from "@/state";
import { Btn, BookTag, Card, Chem, Feedback, MiniEq, Num, Reveal, Ring, SectionHead, Segmented, Tag } from "@/components/ui";

/* ---------------------------------------------------------------- نماذج الأسئلة */

interface Base {
  id: string;
  page?: string;
  prompt: ReactNode;
  explain: ReactNode;
}
type Q =
  | (Base & { type: "mcq"; options: ReactNode[]; answer: number; cols?: 1 | 2 })
  | (Base & { type: "multi"; options: ReactNode[]; answers: number[] })
  | (Base & { type: "tf"; answer: boolean })
  | (Base & { type: "order"; items: string[] })
  | (Base & { type: "match"; rows: { left: ReactNode; answer: string }[]; choices: string[] });

const W = (r: string[], p: string[], cond?: string) => <MiniEq r={r} p={p} cond={cond} />;

const BOOK: Q[] = [
  {
    id: "b1-1", type: "mcq", page: "28", prompt: "السؤال الأول (1): ينتج عن الاحتراق التام لغاز البوتان (الغاز المنزلي):",
    options: ["الماء فقط.", "الكربون.", "ثنائي أكسيد الكربون فقط.", "ثنائي أكسيد الكربون والماء."], answer: 3,
    explain: "الاحتراق التام للبوتان بوفرة الأكسجين ينتج ناتجين معاً: ثنائي أكسيد الكربون والماء. الكربون من نواتج الاحتراق غير التام.",
  },
  {
    id: "b1-2", type: "mcq", page: "28", prompt: "السؤال الأول (2): غاز يساعد على احتراق الوقود المنزلي:",
    options: ["الهدروجين.", "الأكسجين.", "ثنائي أكسيد الكربون.", "النتروجين."], answer: 1,
    explain: "الاحتراق هو تفاعل المادة مع الأكسجين عند درجة حرارة مناسبة؛ فالغاز المساعد على الاحتراق هو الأكسجين.",
  },
  {
    id: "b1-3", type: "mcq", page: "28", prompt: "السؤال الأول (3): عندما يشتعل المغنزيوم في الهواء يتشكّل مسحوق أبيض هو:",
    options: ["أكسيد المغنزيوم.", "نترات المغنزيوم.", "هدروكسيد البوتاسيوم.", "كبريتيد المغنزيوم."], answer: 0,
    explain: "المغنزيوم يتّحد بأكسجين الهواء فيتكوّن أكسيد المغنزيوم (المسحوق الأبيض).",
  },
  {
    id: "b1-4", type: "mcq", page: "28", prompt: "السؤال الأول (4): غاز عديم اللون وسام جداً:",
    options: ["الهدروجين.", "النيتروجين.", <span key="c">أحادي أكسيد الكربون (<Chem f="CO" />).</span>, "الأكسجين."], answer: 2,
    explain: "نصّت «إضاءة» على أن أحادي أكسيد الكربون عديم اللون سام جداً لأنه يتّحد مع كريات الدم الحمراء ويمنعها من نقل الأكسجين.",
  },
  {
    id: "b2-1", type: "mcq", page: "28", prompt: <>السؤال الثاني (1): أكمل التفاعل اللفظي: {W(["الأكسجين", "المغنزيوم"], ["؟"])}</>,
    options: ["أكسيد المغنزيوم", "كبريتيد المغنزيوم", "الماء", "ثنائي أكسيد الكربون"], answer: 0,
    explain: "الأكسجين + المغنزيوم ← أكسيد المغنزيوم. تبديل ترتيب المتفاعلين حول (+) لا يغيّر الناتج.",
  },
  {
    id: "b2-2", type: "mcq", page: "28", prompt: <>السؤال الثاني (2): أكمل التفاعل اللفظي: {W(["الزنك", "الكبريت"], ["؟"])}</>,
    options: ["أكسيد الزنك", "كبريتيد الزنك", "كبريتيد الحديد II", "الماء"], answer: 1,
    explain: "اتحاد الفلز بالكبريت يعطي «كبريتيد» الفلز: كبريتيد الزنك. أما «الأكسيد» فيحتاج الأكسجين.",
  },
  {
    id: "b2-3", type: "mcq", page: "28", prompt: <>السؤال الثاني (3): أكمل التفاعل اللفظي: {W(["الكبريت", "الحديد"], ["؟"])}</>,
    options: ["كبريتيد الحديد II", "أكسيد الحديد", "كبريتيد الزنك", "ثنائي أكسيد الكربون"], answer: 0,
    explain: "الكبريت مع الحديد يعطي كبريتيد الحديد II (كما في نشاط الصفحة 26).",
  },
  {
    id: "b3-1", type: "mcq", page: "28", prompt: "السؤال الثالث (1): اكتب معادلة لفظية لـ «احتراق الكربون بالأكسجين وانطلاق غاز ثنائي أكسيد الكربون»:",
    options: [
      W(["الكربون", "الأكسجين"], ["ثنائي أكسيد الكربون"]),
      W(["ثنائي أكسيد الكربون"], ["الكربون", "الأكسجين"]),
      W(["الكربون", "الأكسجين"], ["أحادي أكسيد الكربون"]),
      W(["الكربون", "الماء"], ["ثنائي أكسيد الكربون"]),
    ], answer: 0, cols: 1,
    explain: "المتفاعلان: الكربون والأكسجين (قبل السهم) والناتج: ثنائي أكسيد الكربون (بعده). الخيار الثاني مقلوب الاتجاه!",
  },
  {
    id: "b3-2", type: "mcq", page: "28", prompt: "السؤال الثالث (2): «تفاعل الهدروجين مع الآزوت وتكوّن النشادر»:",
    options: [
      W(["الهدروجين", "الآزوت"], ["النشادر"]),
      W(["النشادر"], ["الهدروجين", "الآزوت"]),
      W(["الهدروجين", "الأكسجين"], ["النشادر"]),
      W(["الهدروجين", "الآزوت"], ["الماء"]),
    ], answer: 0, cols: 1,
    explain: "الهدروجين والآزوت متفاعلان قبل السهم، والنشادر مادة ناتجة بعده.",
  },
  {
    id: "b3-3", type: "mcq", page: "28", prompt: "السؤال الثالث (3): «تفاعل الزنك مع الأكسجين وتشكّل أكسيد الزنك»:",
    options: [
      W(["الزنك", "الأكسجين"], ["أكسيد الزنك"]),
      W(["أكسيد الزنك"], ["الزنك", "الأكسجين"]),
      W(["الزنك", "الكبريت"], ["أكسيد الزنك"]),
      W(["الزنك", "الأكسجين"], ["كبريتيد الزنك"]),
    ], answer: 0, cols: 1,
    explain: "الزنك + الأكسجين ← أكسيد الزنك. الاسم «أكسيد» يدل على وجود الأكسجين بين المتفاعلات.",
  },
  {
    id: "b4", type: "multi", page: "29", prompt: "السؤال الرابع: وازن بين الاحتراق التام وغير التام لغاز البوتان. اختر العبارات الصحيحة:",
    options: [
      <span key="a">التام ينتج <Chem f="CO2" /> والماء.</span>,
      <span key="b">غير التام قد ينتج <Chem f="CO" /> و/أو الكربون (السخام) مع الماء.</span>,
      "التام ينتج سخاماً أسود كثيراً.",
      "غير التام يحدث عند توافر كمية كافية من الأكسجين.",
      <span key="e">غير التام أخطر لأنه قد ينتج <Chem f="CO" /> السام.</span>,
    ],
    answers: [0, 1, 4],
    explain: "التام: كمية كافية من الأكسجين ← ثنائي أكسيد الكربون والماء. غير التام: كمية غير كافية ← أحادي أكسيد الكربون السام و/أو السخام مع الماء.",
  },
  {
    id: "b5", type: "order", page: "29", prompt: "السؤال الخامس: كيف يتم الكشف عن غاز ثنائي أكسيد الكربون تجريبياً؟ رتّب الخطوات:",
    items: ["نجهّز رائق الكلس صافياً", "نمرّر الغاز في رائق الكلس", "نراقب تعكّر الرائق وظهور راسب أبيض", "نستنتج أن الغاز ثنائي أكسيد الكربون"],
    explain: "الكاشف الصافي أولاً، ثم تمرير الغاز، ثم المشاهدة (تعكّر وراسب أبيض)، وأخيراً الاستنتاج.",
  },
  {
    id: "b6-1", type: "match", page: "29", prompt: <>السؤال السادس: ميّز عملية الاحتراق في الشكلين (<Num>1</Num>) و(<Num>2</Num>):</>,
    rows: [
      { left: <>الشكل (<Num>1</Num>): موقد منزلي بلهب أزرق</>, answer: "احتراق تام" },
      { left: <>الشكل (<Num>2</Num>): لهب أصفر وطبقة سوداء على الصحن</>, answer: "احتراق غير تام" },
    ],
    choices: ["احتراق تام", "احتراق غير تام"],
    explain: "اللهب الأزرق علامة وفرة الأكسجين (تام)، واللهب الأصفر مع الطبقة السوداء علامة نقص الأكسجين (غير تام).",
  },
  {
    id: "b6-2", type: "mcq", page: "29", prompt: <>السؤال السادس (تعليل): لماذا تشكّلت الطبقة السوداء في الشكل (<Num>2</Num>)؟</>,
    options: ["ترسّب دقائق الكربون (السخام) لعدم كفاية الأكسجين", "تكاثف بخار الماء", "ذوبان صحن الخزف", "تكوّن أكسيد المغنزيوم"], answer: 0,
    explain: "نقص الأكسجين ← احتراق غير تام ← يتحرّر الكربون على شكل سخام أسود يترسّب على الصحن.",
  },
];

const CHALLENGE: Q[] = [
  { id: "c1", type: "tf", prompt: "كل فوران أو فقاعات يدلّ بالضرورة على حدوث تفاعل كيميائي.", answer: false,
    explain: "غليان الماء يُظهر فقاعات هي بخار الماء نفسه، دون مادة جديدة. الدليل الحاسم هو تكوّن مادة جديدة." },
  { id: "c2", type: "mcq", prompt: "ثوب ملوّن ظهرت عليه بقع فاتحة دائمة بعد سقوط ماء جافيل. هذا يدل على:",
    options: ["تغيّر فيزيائي مؤقت", "حدوث تفاعل كيميائي", "تبخّر الصباغ فقط", "لا شيء"], answer: 1,
    explain: "تغيّر اللون الدائم دليل على تحوّل مادة الصباغ إلى مادة جديدة: تفاعل كيميائي." },
  { id: "c3", type: "tf", prompt: "يمكننا استرجاع شريط المغنزيوم من أكسيد المغنزيوم بمجرد التبريد.", answer: false,
    explain: "أكسيد المغنزيوم مادة جديدة؛ لا تُرجَع للفلز بوسيلة فيزيائية بسيطة كالتبريد." },
  { id: "c4", type: "mcq", prompt: "في المعادلة اللفظية، أين نكتب شرط التفاعل «تسخين»؟",
    options: ["قبل السهم مع المتفاعلات", "فوق السهم", "بعد السهم مع النواتج", "لا يُكتب أبداً"], answer: 1,
    explain: "الشرط ليس مادة؛ يُكتب فوق السهم الذي يربط المتفاعلات بالنواتج." },
  {
    id: "c5", type: "match", prompt: "اربط كل ملاحظة بدليل التفاعل الذي تمثّله:",
    rows: [
      { left: "فوران وفقاعات عند إضافة الليمون إلى الكربونة", answer: "انطلاق غاز" },
      { left: "ظهور راسب أبيض في رائق الكلس", answer: "تشكّل راسب" },
      { left: "بقع فاتحة على ثوب ملوّن", answer: "تغيّر اللون" },
      { left: "ضوء ساطع وسخونة عند احتراق المغنزيوم", answer: "نشر حرارة" },
    ],
    choices: ["انطلاق غاز", "تشكّل راسب", "تغيّر اللون", "نشر حرارة"],
    explain: "كل ملاحظة تقابل دليلاً من دلائل التفاعل الأربعة التي ذكرها الكتاب.",
  },
  { id: "c6", type: "multi", prompt: "أي مما يأتي يدخل في المعادلة اللفظية لاحتراق المغنزيوم؟",
    options: ["المغنزيوم", "الأكسجين", "أكسيد المغنزيوم", "الملقط", "النظارة الواقية"], answers: [0, 1, 2],
    explain: "المتفاعلان (المغنزيوم والأكسجين) والناتج (أكسيد المغنزيوم). الأدوات ووسائل الوقاية خارج المعادلة." },
  { id: "c7", type: "order", prompt: "رتّب خطوات كتابة معادلة لفظية:",
    items: ["أحدّد المتفاعلات", "أحدّد النواتج", "أكتب المتفاعلات قبل السهم", "أكتب النواتج بعد السهم"],
    explain: "نحدّد المواد أولاً ثم نرتّبها: المتفاعلات قبل السهم والنواتج بعده من اليسار إلى اليمين." },
  { id: "c8", type: "mcq", prompt: "انطفأت شمعة غُطّيت بوعاء زجاجي مغلق لأن:",
    options: ["الوعاء بارد", "الأكسجين في الوعاء استُهلك", "الشمعة صغيرة", "الوعاء شفاف"], answer: 1,
    explain: "الاحتراق يحتاج أكسجيناً؛ وحين يُستهلك ما في الوعاء ينقطع الاحتراق." },
  { id: "c9", type: "tf", prompt: <>وجود رائحة قوية في الغرفة هو دائماً علامة على وجود <Chem f="CO" /> فيها.</>, answer: false,
    explain: "أحادي أكسيد الكربون بلا لون ولا رائحة؛ لذلك يسمّى القاتل الصامت ويلزم كاشف خاص به." },
  { id: "c10", type: "tf", prompt: "رغوة الماء والصابون تُستعمل للتأكد من وجود تسرّب في أسطوانة الغاز.", answer: true,
    explain: "تتكوّن فقاعات عند الوصلة إن كان الغاز يتسرّب منها. وهي أفضل بكثير من استعمال اللهب!" },
  {
    id: "c11", type: "mcq", prompt: "ما صيغة أكسيد المغنزيوم (تكافؤ كل من Mg وO يساوي 2)؟",
    options: [<Chem key="a" f="MgO" />, <Chem key="b" f="Mg2O" />, <Chem key="c" f="MgO2" />, <Chem key="d" f="Mg2O2" />], answer: 0,
    explain: "النسبة 2:2 تُختصر إلى 1:1، فتُكتب MgO.",
  },
];

/* ---------------------------------------------------------------- أدوات */

function shuffleNot<T>(a: T[]): T[] {
  let b = [...a];
  for (let tries = 0; tries < 20; tries++) {
    b = [...a];
    for (let i = b.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [b[i], b[j]] = [b[j], b[i]];
    }
    if (b.some((x, i) => x !== a[i])) return b;
  }
  return b;
}

function QCard({ q, onResult, last }: { q: Q; onResult: (ok: boolean) => void; last: boolean }) {
  const [sel, setSel] = useState<number | null>(null);
  const [multi, setMulti] = useState<number[]>([]);
  const [seq, setSeq] = useState<string[]>([]);
  const [map, setMap] = useState<Record<number, string>>({});
  const [tf, setTf] = useState<boolean | null>(null);
  const [checked, setChecked] = useState<null | boolean>(null);
  const bank = useMemo(() => (q.type === "order" ? shuffleNot(q.items) : []), [q]);

  const ready =
    q.type === "mcq" ? sel !== null : q.type === "multi" ? multi.length > 0 : q.type === "tf" ? tf !== null : q.type === "order" ? seq.length === q.items.length : Object.keys(map).length === q.rows.length;

  const check = () => {
    let ok = false;
    if (q.type === "mcq") ok = sel === q.answer;
    if (q.type === "multi") ok = multi.length === q.answers.length && q.answers.every((a) => multi.includes(a));
    if (q.type === "tf") ok = tf === q.answer;
    if (q.type === "order") ok = seq.every((s, i) => s === q.items[i]);
    if (q.type === "match") ok = q.rows.every((r, i) => map[i] === r.answer);
    setChecked(ok);
    onResult(ok);
  };
  const lock = checked !== null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">{q.page && <BookTag p={q.page} label="أختبر نفسي" />}</div>
      <p className="text-lg font-bold leading-9 text-ink">{q.prompt}</p>

      {q.type === "mcq" && (
        <div className={cn("grid gap-2", q.cols === 1 ? "grid-cols-1" : "sm:grid-cols-2")}>
          {q.options.map((o, i) => (
            <button
              key={i}
              disabled={lock}
              onClick={() => setSel(i)}
              className={cn(
                "flex items-center gap-3 rounded-2xl border-2 p-3 text-start font-semibold transition",
                sel === i ? "border-leaf-500 bg-leaf-50" : "border-slate-200 bg-white hover:border-leaf-300",
                lock && i === q.answer && "border-leaf-500 bg-leaf-100",
                lock && sel === i && i !== q.answer && "border-clay-400 bg-clay-50",
              )}
            >
              <span className={cn("grid h-7 w-7 shrink-0 place-items-center rounded-full text-sm font-bold", sel === i ? "bg-leaf-600 text-white" : "bg-slate-100 text-slate-500")}>
                {String.fromCharCode(0x41 + i)}
              </span>
              <span className="min-w-0 flex-1">{o}</span>
            </button>
          ))}
        </div>
      )}

      {q.type === "multi" && (
        <div className="grid gap-2">
          {q.options.map((o, i) => {
            const on = multi.includes(i);
            return (
              <button
                key={i}
                disabled={lock}
                onClick={() => setMulti((m) => (on ? m.filter((x) => x !== i) : [...m, i]))}
                className={cn(
                  "flex items-center gap-3 rounded-2xl border-2 p-3 text-start font-semibold transition",
                  on ? "border-leaf-500 bg-leaf-50" : "border-slate-200 bg-white hover:border-leaf-300",
                  lock && q.answers.includes(i) && "border-leaf-500 bg-leaf-100",
                  lock && on && !q.answers.includes(i) && "border-clay-400 bg-clay-50",
                )}
              >
                <span className={cn("grid h-6 w-6 shrink-0 place-items-center rounded-md border-2", on ? "border-leaf-600 bg-leaf-600 text-white" : "border-slate-300")}>
                  {on && <Check size={14} strokeWidth={3.5} />}
                </span>
                <span className="min-w-0 flex-1">{o}</span>
              </button>
            );
          })}
        </div>
      )}

      {q.type === "tf" && (
        <div className="grid grid-cols-2 gap-3">
          {[true, false].map((v) => (
            <button
              key={String(v)}
              disabled={lock}
              onClick={() => setTf(v)}
              className={cn(
                "rounded-2xl border-2 p-4 text-lg font-bold transition",
                tf === v ? "border-leaf-500 bg-leaf-50" : "border-slate-200 bg-white hover:border-leaf-300",
                lock && v === q.answer && "border-leaf-500 bg-leaf-100",
                lock && tf === v && v !== q.answer && "border-clay-400 bg-clay-50",
              )}
            >
              {v ? "صحيحة" : "خاطئة"}
            </button>
          ))}
        </div>
      )}

      {q.type === "order" && (
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            {bank.map((s) => {
              const used = seq.includes(s);
              return (
                <button
                  key={s}
                  disabled={used || lock}
                  onClick={() => setSeq((a) => [...a, s])}
                  className="w-full rounded-2xl border-2 border-slate-200 bg-white p-3 text-start font-semibold transition hover:border-leaf-400 disabled:border-leaf-100 disabled:bg-leaf-50 disabled:text-slate-300"
                >
                  {s}
                </button>
              );
            })}
          </div>
          <ol className="space-y-2 rounded-3xl bg-leaf-50 p-3 ring-1 ring-leaf-200">
            {q.items.map((_, k) => (
              <li key={k} className={cn("flex items-center gap-3 rounded-2xl p-2.5", seq[k] ? "bg-white shadow-sm" : "border-2 border-dashed border-leaf-200")}>
                <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-xl font-bold", seq[k] ? "bg-leaf-700 text-white" : "bg-leaf-100 text-leaf-400")}>
                  <Num>{k + 1}</Num>
                </span>
                <span className="flex-1 font-semibold">{seq[k] ?? ""}</span>
                {seq[k] && !lock && (
                  <button aria-label="إزالة" className="text-clay-500" onClick={() => setSeq((a) => a.slice(0, k))}>
                    ✕
                  </button>
                )}
              </li>
            ))}
          </ol>
        </div>
      )}

      {q.type === "match" && (
        <div className="space-y-2">
          {q.rows.map((r, i) => (
            <div
              key={i}
              className={cn(
                "flex flex-col gap-2 rounded-2xl border-2 bg-white p-3 sm:flex-row sm:items-center sm:justify-between",
                lock ? (map[i] === r.answer ? "border-leaf-400" : "border-clay-400") : "border-slate-200",
              )}
            >
              <span className="font-semibold leading-8">{r.left}</span>
              <select
                dir="rtl"
                disabled={lock}
                value={map[i] ?? ""}
                onChange={(e) => setMap((m) => ({ ...m, [i]: e.target.value }))}
                className="rounded-xl border-2 border-leaf-200 bg-leaf-50 px-3 py-2 font-semibold text-ink outline-none focus:border-leaf-500"
              >
                <option value="" disabled>
                  اختر…
                </option>
                {q.choices.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      )}

      {!lock && (
        <Btn onClick={check} disabled={!ready}>
          <Check size={16} /> تحقّق
        </Btn>
      )}
      {lock && (
        <div className="space-y-3">
          <Feedback ok={!!checked}>
            <b>{checked ? "إجابة صحيحة! " : "ليست صحيحة. "}</b>
            {q.explain}
          </Feedback>
          {!last && <span className="hidden" />}
        </div>
      )}
    </div>
  );
}

function Runner({ qs, name, flagKey }: { qs: Q[]; name: string; flagKey: string }) {
  const { setFlag, flags } = useLab();
  const [i, setI] = useState(0);
  const [res, setRes] = useState<Record<string, boolean>>({});
  const [run, setRun] = useState(0);
  const [answered, setAnswered] = useState(false);
  const finished = i >= qs.length;
  const score = Object.values(res).filter(Boolean).length;
  const pct = Math.round((score / qs.length) * 100);
  const best = typeof flags[flagKey] === "number" ? (flags[flagKey] as number) : 0;

  const next = () => {
    const ni = i + 1;
    setI(ni);
    setAnswered(false);
    if (ni >= qs.length) {
      const final = Math.round((Object.values(res).filter(Boolean).length / qs.length) * 100);
      if (final > best) setFlag(flagKey, final);
    }
  };

  if (finished) {
    const rank = pct >= 90 ? "كيميائي خبير" : pct >= 70 ? "كيميائي ماهر" : pct >= 50 ? "كيميائي واعد" : "كيميائي مبتدئ";
    const missed = qs.filter((q) => res[q.id] === false);
    return (
      <div className="animate-pop space-y-5">
        <div className="flex flex-col items-center gap-3 rounded-3xl bg-gradient-to-b from-leaf-50 to-white p-6 text-center ring-1 ring-leaf-200">
          <Ring value={pct} size={130} stroke={13}>
            <div>
              <Trophy className="mx-auto text-sun-500" size={26} />
              <span className="text-xl font-bold">
                <Num>{pct}%</Num>
              </span>
            </div>
          </Ring>
          <p className="text-2xl font-bold text-leaf-900">{rank}</p>
          <p className="text-muted">
            أجبت صحيحاً عن <Num>{score}</Num> من <Num>{qs.length}</Num> في «{name}».
          </p>
          <div className="flex gap-1">
            {[0, 1, 2].map((s) => (
              <Star key={s} size={26} className={pct >= [50, 70, 90][s] ? "fill-sun-400 text-sun-400" : "text-slate-300"} />
            ))}
          </div>
          <Btn
            variant="ghost"
            onClick={() => {
              setI(0);
              setRes({});
              setAnswered(false);
              setRun((r) => r + 1);
            }}
          >
            <RotateCcw size={16} /> أعد الاختبار
          </Btn>
        </div>
        {missed.length > 0 && (
          <div className="space-y-2">
            <p className="font-bold text-ink">للمراجعة — أسئلة أخطأت فيها:</p>
            {missed.map((q) => (
              <div key={q.id} className="rounded-2xl bg-white p-3 ring-1 ring-clay-200">
                <p className="mb-2 font-semibold leading-8">{q.prompt}</p>
                <Reveal label="اعرض التفسير">{q.explain}</Reveal>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  const q = qs[i];
  return (
    <div key={`${run}-${q.id}`} className="space-y-4">
      <div className="flex items-center gap-1.5">
        {qs.map((x, k) => (
          <span key={x.id} className={cn("h-2.5 flex-1 rounded-full transition", res[x.id] === true ? "bg-leaf-500" : res[x.id] === false ? "bg-clay-400" : k === i ? "bg-sun-400" : "bg-leaf-100")} />
        ))}
      </div>
      <div className="flex items-center justify-between text-sm font-semibold text-muted">
        <span>
          السؤال <Num>{i + 1}</Num> من <Num>{qs.length}</Num>
        </span>
        <span>
          النتيجة: <Num>{score}</Num>
        </span>
      </div>
      <QCard
        q={q}
        last={i === qs.length - 1}
        onResult={(ok) => {
          setRes((r) => ({ ...r, [q.id]: ok }));
          setAnswered(true);
        }}
      />
      {answered && (
        <Btn variant="sun" onClick={next}>
          {i + 1 < qs.length ? "السؤال التالي" : "عرض النتيجة"} <ArrowLeft size={16} />
        </Btn>
      )}
    </div>
  );
}

export default function Quiz() {
  const [sec, setSec] = useState<"book" | "challenge">("book");
  return (
    <>
      <SectionHead
        icon={ClipboardCheck}
        kicker="ص 28–29 · أختبر نفسي"
        title="اختبر نفسك: أسئلة الكتاب وتحدٍّ إثرائي"
        tags={
          <>
            <Tag tone="white">اختيار · متعدد · صح/خطأ · ترتيب · مطابقة</Tag>
            <Tag tone="white">تغذية راجعة فورية</Tag>
          </>
        }
      >
        القسم الأول يغطي أسئلة الكتاب الستة بكل فروعها، والثاني تحدٍّ إثرائي يختبر الفهم العميق. أجب، ثم اقرأ التفسير بعد كل سؤال.
      </SectionHead>
      <Card>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Segmented
            value={sec}
            onChange={setSec}
            options={[
              { id: "book", label: <span>أسئلة الكتاب (<Num>{BOOK.length}</Num>)</span>, icon: <ClipboardCheck size={16} /> },
              { id: "challenge", label: <span>تحدٍّ إثرائي (<Num>{CHALLENGE.length}</Num>)</span>, icon: <Sparkles size={16} /> },
            ]}
          />
        </div>
        {sec === "book" ? <Runner key="book" qs={BOOK} name="أسئلة الكتاب" flagKey="quiz-book" /> : <Runner key="ch" qs={CHALLENGE} name="التحدي الإثرائي" flagKey="quiz-challenge" />}
      </Card>
    </>
  );
}
