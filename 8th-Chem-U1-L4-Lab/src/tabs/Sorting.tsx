import { useEffect, useMemo, useState } from "react";
import { ArrowRightLeft, Check, Eye, Hand, Lightbulb, MousePointerClick, RotateCcw, Wrench, Zap, FlaskConical, Boxes, Thermometer } from "lucide-react";
import { cn } from "@/utils/cn";
import { useLab } from "@/state";
import { BookQuote, Btn, Callout, Card, EnrichTag, Feedback, H3, Num, SectionHead, Segmented, Tag, WordEq } from "@/components/ui";

type Cat = "reactant" | "product" | "condition" | "tool" | "sign";
interface Item {
  t: string;
  c: Cat;
}
interface Exp {
  id: string;
  name: string;
  page: string;
  items: Item[];
  eq: { r: string[]; p: string[]; cond?: string };
}

const EXPS: Exp[] = [
  {
    id: "mg",
    name: "احتراق المغنزيوم",
    page: "25",
    items: [
      { t: "المغنزيوم", c: "reactant" },
      { t: "الأكسجين", c: "reactant" },
      { t: "أكسيد المغنزيوم", c: "product" },
      { t: "التسخين بلهب الموقد", c: "condition" },
      { t: "الملقط", c: "tool" },
      { t: "النظارة الواقية", c: "tool" },
      { t: "جفنة الرمل", c: "tool" },
      { t: "ضوء أبيض ساطع", c: "sign" },
    ],
    eq: { r: ["المغنزيوم", "الأكسجين"], p: ["أكسيد المغنزيوم"], cond: "تسخين" },
  },
  {
    id: "fes",
    name: "الحديد + الكبريت",
    page: "26",
    items: [
      { t: "الحديد", c: "reactant" },
      { t: "الكبريت", c: "reactant" },
      { t: "كبريتيد الحديد II", c: "product" },
      { t: "التسخين", c: "condition" },
      { t: "أنبوب الاختبار", c: "tool" },
      { t: "تغيّر اللون إلى الأسود", c: "sign" },
    ],
    eq: { r: ["الحديد", "الكبريت"], p: ["كبريتيد الحديد II"], cond: "تسخين" },
  },
  {
    id: "water",
    name: "تكوّن الماء",
    page: "26",
    items: [
      { t: "الهيدروجين", c: "reactant" },
      { t: "الأكسجين", c: "reactant" },
      { t: "الماء", c: "product" },
      { t: "شرارة صغيرة", c: "condition" },
      { t: "ظهور قطرات على الجدار", c: "sign" },
      { t: "نظارات الوقاية", c: "tool" },
    ],
    eq: { r: ["الهيدروجين", "الأكسجين"], p: ["الماء"], cond: "شرارة" },
  },
  {
    id: "butane",
    name: "احتراق البوتان التام",
    page: "28",
    items: [
      { t: "البوتان", c: "reactant" },
      { t: "الأكسجين", c: "reactant" },
      { t: "ثنائي أكسيد الكربون", c: "product" },
      { t: "الماء", c: "product" },
      { t: "الشرارة / اللهب", c: "condition" },
      { t: "موقد الغاز", c: "tool" },
      { t: "لهب أزرق هادئ", c: "sign" },
    ],
    eq: { r: ["البوتان", "الأكسجين"], p: ["ثنائي أكسيد الكربون", "الماء"] },
  },
];

const BUCKETS: { id: Cat; title: string; sub: string; box: string; head: string; icon: typeof Hand }[] = [
  { id: "reactant", title: "مادة متفاعلة", sub: "قبل السهم", box: "border-leaf-300 bg-leaf-50", head: "bg-leaf-600 text-white", icon: FlaskConical },
  { id: "product", title: "مادة ناتجة", sub: "بعد السهم", box: "border-sun-300 bg-sun-50", head: "bg-sun-400 text-sun-900", icon: Boxes },
  { id: "condition", title: "شرط التفاعل", sub: "فوق السهم", box: "border-lagoon-300 bg-lagoon-50", head: "bg-lagoon-500 text-white", icon: Thermometer },
  { id: "tool", title: "أدوات ووقاية", sub: "لا تُكتب", box: "border-sand-300 bg-sand-50", head: "bg-sand-500 text-white", icon: Wrench },
  { id: "sign", title: "ملاحظة / دليل", sub: "لا تُكتب", box: "border-clay-200 bg-clay-50", head: "bg-clay-400 text-white", icon: Eye },
];

const REASON: Record<Cat, string> = {
  reactant: "هذه المادة من مواد البداية التي تدخل التفاعل، مكانها قبل السهم.",
  product: "هذه مادة جديدة تتكوّن بعد التفاعل، مكانها بعد السهم.",
  condition: "هذا شرط يلزم لبدء التفاعل؛ يُكتب فوق السهم ولا يُعدّ مادة.",
  tool: "الأدوات ووسائل السلامة تساعدنا في العمل فقط، ولا تدخل في المعادلة.",
  sign: "هذه ملاحظة تدلّ على حدوث تفاعل، وليست مادة في المعادلة.",
};

function BeforeAfter({ exp }: { exp: Exp }) {
  const [p, setP] = useState(0);
  return (
    <Card>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <H3 icon={ArrowRightLeft}>مشهد «قبل ← بعد»</H3>
        <EnrichTag />
      </div>
      <p className="mb-4 text-muted">
        حرّك المؤشّر لتتابع مصير المواد في تجربة «{exp.name}»: <b>المتفاعلات تُستهلك</b> و<b>النواتج تظهر</b>.
      </p>
      <div dir="ltr" className="grid items-stretch gap-3 md:grid-cols-[1fr_auto_1fr]">
        <div className="rounded-3xl border-2 border-leaf-200 bg-leaf-50 p-4">
          <p dir="rtl" className="mb-3 text-center text-sm font-bold text-leaf-800">قبل التفاعل · مواد متفاعلة</p>
          <div className="flex min-h-[7rem] flex-wrap items-center justify-center gap-2">
            {exp.eq.r.map((x, i) => (
              <span
                key={x}
                dir="rtl"
                className="rounded-2xl border-2 border-leaf-300 bg-white px-3 py-2 font-bold text-leaf-900 transition-all"
                style={{ opacity: 1 - p * 0.95, transform: `scale(${1 - p * 0.35}) translateX(${p * (i ? -10 : 10)}px)`, filter: `blur(${p * 2}px)` }}
              >
                {x}
              </span>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-center text-leaf-700">
          <svg viewBox="0 0 64 16" className="h-4 w-14 rotate-90 md:rotate-0" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 8h56M50 2l10 6-10 6" />
          </svg>
        </div>
        <div className="rounded-3xl border-2 border-sun-200 bg-sun-50 p-4">
          <p dir="rtl" className="mb-3 text-center text-sm font-bold text-sun-700">بعد التفاعل · مواد ناتجة</p>
          <div className="flex min-h-[7rem] flex-wrap items-center justify-center gap-2">
            {exp.eq.p.map((x) => (
              <span
                key={x}
                dir="rtl"
                className="rounded-2xl border-2 border-sun-300 bg-white px-3 py-2 font-bold text-sun-900 transition-all"
                style={{ opacity: p, transform: `scale(${0.6 + p * 0.4})` }}
              >
                {x}
              </span>
            ))}
          </div>
        </div>
      </div>
      <input
        type="range"
        min={0}
        max={1}
        step={0.01}
        value={p}
        onChange={(e) => setP(Number(e.target.value))}
        aria-label="تقدّم التفاعل"
        className="lab-range mt-5"
        style={{ ["--track-a" as string]: "#8ecba4", ["--track-b" as string]: "#f6b21f", ["--thumb" as string]: "#2b7a50" }}
      />
    </Card>
  );
}

export default function Sorting() {
  const { setFlag } = useLab();
  const [ei, setEi] = useState(0);
  const exp = EXPS[ei];
  const [placed, setPlaced] = useState<Record<string, Record<string, Cat>>>({});
  const [sel, setSel] = useState<string | null>(null);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [shake, setShake] = useState<Cat | null>(null);

  const mine = placed[exp.id] ?? {};
  const left = useMemo(() => exp.items.filter((i) => !mine[i.t]), [exp, mine]);
  const complete = left.length === 0;
  const doneCount = EXPS.filter((e) => e.items.every((i) => placed[e.id]?.[i.t])).length;

  useEffect(() => {
    if (doneCount >= 2) setFlag("sorting-done", true);
  }, [doneCount, setFlag]);

  const drop = (b: Cat) => {
    if (!sel) {
      setMsg({ ok: false, text: "اختر عنصراً من «المواد على الطاولة» أولاً، ثم اضغط على الصندوق المناسب." });
      return;
    }
    const item = exp.items.find((i) => i.t === sel)!;
    if (item.c === b) {
      setPlaced((p) => ({ ...p, [exp.id]: { ...(p[exp.id] ?? {}), [sel]: b } }));
      setMsg({ ok: true, text: `«${sel}»: ${REASON[b]}` });
      setSel(null);
    } else {
      setShake(b);
      setTimeout(() => setShake(null), 500);
      setMsg({ ok: false, text: `«${sel}» ليست هنا. ${REASON[item.c]}` });
    }
  };

  const switchExp = (i: number) => {
    setEi(i);
    setSel(null);
    setMsg(null);
  };

  return (
    <>
      <SectionHead
        icon={ArrowRightLeft}
        kicker="ص 24–26 · الأهداف: أميّز بين المواد المتفاعلة والناتجة"
        title="من يدخل المعادلة؟ المتفاعلات والنواتج والشروط والأدوات"
        tags={
          <>
            <Tag tone="white">فرز تفاعلي</Tag>
            <Tag tone="white">أربع تجارب</Tag>
          </>
        }
      >
        على طاولة المخبر أشياء كثيرة: مواد، شروط، أدوات، وملاحظات. ليست كلها «مواد متفاعلة»! تعلّم أن تفرز بدقة قبل أن تكتب أي معادلة.
      </SectionHead>

      <BeforeAfter exp={exp} />

      <Card>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <H3 icon={MousePointerClick}>لعبة الفرز</H3>
          <Segmented
            value={String(ei)}
            onChange={(v) => switchExp(Number(v))}
            options={EXPS.map((e, i) => ({
              id: String(i),
              label: e.name,
              icon: e.items.every((it) => placed[e.id]?.[it.t]) ? <Check size={14} className="text-sun-300" /> : undefined,
            }))}
          />
        </div>
        <p className="mb-4 mt-3 text-muted">
          اضغط على عنصر من الطاولة ثم على الصندوق الذي يناسبه. تجربة «{exp.name}» ({" "}
          <Num>{exp.items.length - left.length}</Num> / <Num>{exp.items.length}</Num> ).
        </p>

        {/* الطاولة */}
        <div className="rounded-3xl border-2 border-dashed border-sand-300 bg-sand-50 p-4">
          <p className="mb-3 flex items-center gap-2 text-sm font-bold text-sand-700">
            <Hand size={16} /> المواد والأدوات على الطاولة
          </p>
          <div className="flex min-h-[3.2rem] flex-wrap gap-2">
            {left.length === 0 && <span className="text-muted">لا شيء متبقٍّ — أحسنت!</span>}
            {left.map((it) => (
              <button
                key={it.t}
                onClick={() => {
                  setSel(it.t);
                  setMsg(null);
                }}
                aria-pressed={sel === it.t}
                className={cn(
                  "rounded-2xl border-2 px-4 py-2 font-bold shadow-sm transition active:scale-95",
                  sel === it.t ? "-translate-y-1 border-leaf-600 bg-leaf-700 text-white shadow-lg" : "border-sand-200 bg-white text-ink hover:border-leaf-400",
                )}
              >
                {it.t}
              </button>
            ))}
          </div>
        </div>

        {/* الصناديق */}
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {BUCKETS.map((b) => {
            const inside = exp.items.filter((i) => mine[i.t] === b.id);
            return (
              <button
                key={b.id}
                onClick={() => drop(b.id)}
                className={cn(
                  "group flex min-h-[10.5rem] flex-col overflow-hidden rounded-3xl border-2 text-start transition hover:-translate-y-0.5 hover:shadow-lg",
                  b.box,
                  shake === b.id && "animate-shake",
                  sel && "ring-2 ring-leaf-300 ring-offset-2",
                )}
              >
                <span className={cn("flex items-center gap-2 px-3 py-2 text-sm font-bold", b.head)}>
                  <b.icon size={16} /> {b.title}
                  <span className="ms-auto text-[11px] font-medium opacity-90">{b.sub}</span>
                </span>
                <span className="flex flex-1 flex-wrap content-start gap-1.5 p-2.5">
                  {inside.map((i) => (
                    <span key={i.t} className="animate-pop rounded-xl bg-white px-2.5 py-1 text-sm font-semibold text-ink shadow-sm ring-1 ring-black/5">
                      {i.t}
                    </span>
                  ))}
                  {inside.length === 0 && <span className="m-auto text-xs text-muted/80">أسقط هنا</span>}
                </span>
              </button>
            );
          })}
        </div>

        {msg && (
          <div className="mt-4">
            <Feedback ok={msg.ok}>{msg.text}</Feedback>
          </div>
        )}

        {complete && (
          <div className="animate-pop mt-5 space-y-3 rounded-3xl bg-gradient-to-b from-leaf-50 to-white p-5 ring-1 ring-leaf-200">
            <p className="flex items-center gap-2 font-bold text-leaf-900">
              <Zap className="text-sun-500" size={20} /> أنجزت الفرز! هذه المعادلة اللفظية الناتجة:
            </p>
            <WordEq reactants={exp.eq.r} products={exp.eq.p} condition={exp.eq.cond} />
            <p className="text-sm text-muted">الأدوات والملاحظات بقيت خارج المعادلة، والشرط صعد فوق السهم.</p>
            <div className="flex flex-wrap gap-2">
              {ei < EXPS.length - 1 && (
                <Btn onClick={() => switchExp(ei + 1)}>التجربة التالية</Btn>
              )}
              <Btn
                variant="ghost"
                onClick={() => {
                  setPlaced((p) => ({ ...p, [exp.id]: {} }));
                  setMsg(null);
                }}
              >
                <RotateCcw size={15} /> أعد هذه التجربة
              </Btn>
            </div>
          </div>
        )}
      </Card>

      <Card>
        <H3 icon={Lightbulb}>قاعدة الفرز في سطر واحد</H3>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-leaf-200">
          <table className="w-full min-w-[34rem] text-start text-[15px]">
            <thead className="bg-leaf-100 text-leaf-900">
              <tr>
                <th className="p-3 text-start">ماذا أرى؟</th>
                <th className="p-3 text-start">أين أضعه؟</th>
                <th className="p-3 text-start">مثال من التجارب</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-leaf-100 bg-white">
              <tr><td className="p-3 font-bold text-leaf-800">مادة تختفي أو تُستهلك</td><td className="p-3">قبل السهم</td><td className="p-3">المغنزيوم، الأكسجين</td></tr>
              <tr><td className="p-3 font-bold text-sun-700">مادة جديدة تظهر</td><td className="p-3">بعد السهم</td><td className="p-3">أكسيد المغنزيوم</td></tr>
              <tr><td className="p-3 font-bold text-lagoon-700">ما يُشعل أو يبدأ التفاعل</td><td className="p-3">فوق السهم</td><td className="p-3">تسخين</td></tr>
              <tr><td className="p-3 font-bold text-sand-700">أدوات وسلامة</td><td className="p-3">خارج المعادلة</td><td className="p-3">ملقط، نظارة، جفنة</td></tr>
              <tr><td className="p-3 font-bold text-clay-600">ما أشاهده (دلائل)</td><td className="p-3">خارج المعادلة</td><td className="p-3">ضوء ساطع، دخان</td></tr>
            </tbody>
          </table>
        </div>
        <div className="mt-4">
          <BookQuote p="25">التفاعل الكيميائي: تحوّل يطرأ على مواد كيميائية (مواد متفاعلة) وتتكون مواد جديدة (مواد ناتجة).</BookQuote>
        </div>
      </Card>

      <Callout tone="tip" title="خطأ شائع يقع فيه كثيرون">
        تصنيف الكبريت مع النواتج لمجرد أنه مذكور بعد كلمة «يتفاعل مع…»، أو إدخال «الملقط» و«النظارة» في المعادلة. اسأل دائماً:{" "}
        <b>هل هي مادة بدأت التفاعل، أم مادة نتجت عنه، أم مجرد شرط أو أداة؟</b>
      </Callout>
    </>
  );
}
