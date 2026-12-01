import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowLeft,
  Atom,
  CircleHelp,
  Flame,
  HelpCircle,
  Lightbulb,
  MousePointerClick,
  PenLine,
  RotateCcw,
  Scale,
  Search,
  Sparkles,
  Target,
  ArrowRightLeft,
  Map as MapIcon,
} from "lucide-react";
import { cn } from "@/utils/cn";
import { GROUPS, TABS, useLab, type TabId } from "@/state";
import { BookQuote, BookTag, Btn, Callout, Card, Chem, EnrichTag, H3, Num, Tag } from "@/components/ui";

const OBJECTIVES: { text: string; icon: typeof Atom; to: TabId; lab: string }[] = [
  { text: "يتعرّف التفاعل الكيميائي.", icon: Atom, to: "definition", lab: "مختبر التفاعل الكيميائي" },
  { text: "يميّز بين المواد المتفاعلة والناتجة.", icon: ArrowRightLeft, to: "sorting", lab: "فرز المواد" },
  { text: "يتعرّف تفاعل الاحتراق.", icon: Flame, to: "combustion", lab: "مثلث الاحتراق" },
  { text: "يميّز أنواع تفاعلات الاحتراق.", icon: Scale, to: "types", lab: "التام وغير التام" },
  { text: "يقارن نواتج الاحتراق التام وغير التام.", icon: Search, to: "burner", lab: "مختبر موقد بنزن" },
  { text: "يعبّر عن التفاعل الكيميائي بمعادلة كيميائية لفظية.", icon: PenLine, to: "equations", lab: "منشئ المعادلات" },
];

const TERMS: { term: string; def: ReactNode }[] = [
  { term: "تفاعل كيميائي", def: "تحوّل تتغيّر فيه هوية المواد، فتتكوّن مواد جديدة بخصائص مختلفة." },
  { term: "مواد متفاعلة", def: "مواد البداية التي تدخل التفاعل؛ نكتبها قبل السهم." },
  { term: "مواد ناتجة", def: "المواد الجديدة المتكوّنة بعد التفاعل؛ نكتبها بعد السهم." },
  { term: "معادلة كيميائية لفظية", def: "وصف التفاعل بأسماء المواد: متفاعلات ← نواتج، من اليسار إلى اليمين." },
  { term: "احتراق تام", def: "تفاعل المادة مع كمية كافية من الأكسجين؛ نواتجه آمنة نسبياً." },
  { term: "احتراق غير تام", def: "يحدث عند نقص الأكسجين؛ تظهر نواتج أخرى كالسخام والغاز السام CO." },
];

const FACTS: ReactNode[] = [
  <>
    في بدايات التصوير الضوئي كان <b>ومضة المغنزيوم</b> هي «الفلاش» — لأن احتراقه يعطي ضوءاً أبيض شديد السطوع.
  </>,
  <>
    اللهب الأزرق في موقد الغاز <b>أسخن</b> من اللهب الأصفر، والأصفر مضيء لأنه يحوي جسيمات كربون متوهجة.
  </>,
  <>
    الغاز المنزلي بلا رائحة بطبيعته، وتُضاف إليه مادة <b>المركبتان</b> عمداً لتكشف رائحتها أي تسرّب.
  </>,
  <>
    الفوران الذي تراه مع الكربونة والليمون هو غاز <Chem f="CO2" /> نفسه الذي يعكّر رائق الكلس!
  </>,
  <>
    غاز <Chem f="CO" /> لا لون له ولا رائحة تنبّهك، ولهذا يُسمّى «القاتل الصامت».
  </>,
];

function TermCard({ term, def, i }: { term: string; def: ReactNode; i: number }) {
  const [open, setOpen] = useState(false);
  return (
    <button
      onClick={() => setOpen((o) => !o)}
      aria-pressed={open}
      className={cn(
        "group relative min-h-[8.5rem] overflow-hidden rounded-3xl border p-4 text-start transition hover:-translate-y-1 hover:shadow-lg",
        open ? "border-sun-300 bg-sun-50" : "border-leaf-200 bg-gradient-to-br from-white to-leaf-50",
      )}
    >
      <span className="absolute -end-3 -top-4 text-7xl font-bold text-leaf-100 transition group-hover:text-leaf-200">
        <Num>{i + 1}</Num>
      </span>
      {open ? (
        <div className="animate-pop relative">
          <p className="mb-1 text-sm font-bold text-sun-700">{term}</p>
          <p className="leading-8 text-ink">{def}</p>
        </div>
      ) : (
        <div className="relative flex h-full flex-col justify-between gap-3">
          <p className="text-lg font-bold text-leaf-900">{term}</p>
          <p className="flex items-center gap-1.5 text-sm text-muted">
            <MousePointerClick size={15} /> اضغط لتعرف معناها
          </p>
        </div>
      )}
    </button>
  );
}

function FactTicker() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % FACTS.length), 6500);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-l from-sun-100 via-sun-50 to-white p-5 ring-1 ring-sun-200">
      <div className="flex items-start gap-4">
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-sun-300 text-sun-900 shadow">
          <Lightbulb size={24} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="mb-1 flex items-center gap-2 text-sm font-bold text-sun-700">
            هل تعلم؟ <EnrichTag>إثراء</EnrichTag>
          </p>
          <p key={i} className="animate-fadeup min-h-[3.5rem] text-[16px] leading-8 text-ink">
            {FACTS[i]}
          </p>
        </div>
      </div>
      <div className="mt-2 flex justify-center gap-1.5">
        {FACTS.map((_, k) => (
          <button
            key={k}
            aria-label={`معلومة ${k + 1}`}
            onClick={() => setI(k)}
            className={cn("h-2 rounded-full transition-all", k === i ? "w-6 bg-sun-500" : "w-2 bg-sun-200")}
          />
        ))}
      </div>
    </div>
  );
}

function Predict() {
  const { go } = useLab();
  const [c, setC] = useState<number | null>(null);
  const opts = ["تبقى الشمعة مشتعلة كما هي.", "تنطفئ بعد قليل.", "يزداد اللهب ويكبر."];
  return (
    <Card className="bg-gradient-to-br from-white to-lagoon-50">
      <H3 icon={CircleHelp}>تنبّأ قبل أن تجرّب</H3>
      <p className="mt-3 leading-8 text-ink">
        نُشعل شمعة ثم نقلب فوقها وعاءً زجاجياً كبيراً يغطيها. <b>ماذا تتوقع أن يحدث؟</b>
      </p>
      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        {opts.map((o, i) => (
          <button
            key={o}
            onClick={() => setC(i)}
            className={cn(
              "rounded-2xl border-2 p-3 text-start font-semibold transition",
              c === i ? "border-lagoon-500 bg-lagoon-100 text-lagoon-900" : "border-lagoon-100 bg-white hover:border-lagoon-300",
            )}
          >
            {o}
          </button>
        ))}
      </div>
      {c !== null && (
        <div className="animate-pop mt-3 rounded-2xl bg-white p-4 ring-1 ring-lagoon-200">
          <p className="leading-8">
            {c === 1 ? (
              <>
                <b className="text-leaf-700">توقّع سليم!</b> تنطفئ لأن الأكسجين الذي في الوعاء يُستهلك.
              </>
            ) : (
              <>
                <b className="text-clay-600">لنتحقق معاً.</b> الجواب في محطة «الاحتراق»؛ ستشاهد الشمعة تخبو ثم تنطفئ.
              </>
            )}
          </p>
          <Btn variant="soft" size="sm" className="mt-2" onClick={() => go("combustion")}>
            جرّب في محطة الاحتراق <ArrowLeft size={15} />
          </Btn>
        </div>
      )}
    </Card>
  );
}

export default function Home() {
  const { go, visited } = useLab();
  return (
    <>
      <Card className="bg-gradient-to-br from-white via-white to-leaf-50">
        <div className="flex flex-col gap-5 md:flex-row md:items-center">
          <div className="grid h-20 w-20 shrink-0 place-items-center rounded-3xl bg-gradient-to-br from-leaf-600 to-leaf-800 text-white shadow-lg">
            <Target size={38} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-leaf-900">خريطة الدرس: ماذا سنتعلّم؟</h2>
            <p className="mt-1 leading-8 text-muted">
              هذه هي الأهداف الستة المطبوعة في الكتاب. لكل هدف مختبر تفاعلي يخدمه — اضغط على زر المختبر لتبدأ.
            </p>
          </div>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {OBJECTIVES.map((o, i) => (
            <div
              key={o.text}
              className="group relative flex flex-col justify-between gap-4 overflow-hidden rounded-3xl border border-leaf-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="absolute -start-6 -top-6 h-24 w-24 rounded-full bg-leaf-100 transition group-hover:scale-125 group-hover:bg-leaf-200" />
              <div className="relative flex items-start gap-3">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-leaf-700 text-xl font-bold text-white shadow">
                  <Num>{i + 1}</Num>
                </span>
                <div>
                  <p className="text-[17px] font-bold leading-8 text-leaf-950">{o.text}</p>
                  <span className="text-xs text-muted">
                    <o.icon size={13} className="me-1 inline" />
                    {o.lab}
                  </span>
                </div>
              </div>
              <Btn variant="soft" size="sm" className="relative self-start" onClick={() => go(o.to)}>
                ابدأ المختبر <ArrowLeft size={15} />
              </Btn>
            </div>
          ))}
        </div>
        <div className="mt-5">
          <BookTag p="24" label="الأهداف من الكتاب" />
        </div>
      </Card>

      <Card>
        <H3 icon={Sparkles}>الكلمات المفتاحية الست</H3>
        <p className="mb-4 mt-2 text-muted">
          مصطلحات الكتاب كما وردت في الصفحة <Num>24</Num>. اضغط على أي بطاقة لتقلبها وتقرأ معناها بلغة مبسّطة.
        </p>
        <BookQuote p="24" className="mb-5">
          الكلمات المفتاحية: تفاعل كيميائي – مواد متفاعلة – مواد ناتجة – معادلة كيميائية لفظية – احتراق تام – احتراق غير تام.
        </BookQuote>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TERMS.map((t, i) => (
            <TermCard key={t.term} term={t.term} def={t.def} i={i} />
          ))}
        </div>
      </Card>

      <Card>
        <H3 icon={MapIcon}>رحلتك في المختبر</H3>
        <p className="mb-5 mt-2 text-muted">أربع مراحل، كل مرحلة تبني على التي قبلها. المحطات التي زرتها تظهر بعلامة ✓.</p>
        <ol className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {GROUPS.filter((g) => g.id > 0).map((g, gi) => {
            const items = TABS.filter((t) => t.group === g.id);
            return (
              <li key={g.id} className="relative rounded-3xl border border-leaf-200 bg-gradient-to-b from-white to-leaf-50 p-4">
                <div className="mb-3 flex items-center gap-2">
                  <span className={cn("grid h-9 w-9 place-items-center rounded-xl text-white", g.dot)}>
                    <Num>{gi + 1}</Num>
                  </span>
                  <p className="font-bold text-leaf-900">{g.name}</p>
                </div>
                <div className="flex flex-col gap-1.5">
                  {items.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => go(t.id)}
                      className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-start text-sm font-semibold text-leaf-900 ring-1 ring-leaf-100 transition hover:bg-leaf-100"
                    >
                      <t.icon size={16} className="text-leaf-600" />
                      <span className="flex-1">{t.label}</span>
                      {visited.includes(t.id) && <span className="text-leaf-600">✓</span>}
                    </button>
                  ))}
                </div>
              </li>
            );
          })}
        </ol>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Predict />
        <FactTicker />
      </div>

      <Callout tone="tip" title="كيف تقرأ هذا المختبر؟">
        <div className="flex flex-wrap items-center gap-2">
          <BookTag p="24" label="من الكتاب" /> نص أو سؤال مطبوع في الكتاب.
          <EnrichTag /> شرح وتجارب إضافية من المنصة.
          <Tag tone="clay" icon={HelpCircle}>
            سلامة
          </Tag>{" "}
          تنبيهات الأمان في التجارب.
        </div>
        <p className="mt-2 flex items-center gap-2">
          <RotateCcw size={15} /> المعادلات والعبارات الرياضية تُكتب دائماً من اليسار إلى اليمين، كما في كتب الكيمياء.
        </p>
      </Callout>
    </>
  );
}
