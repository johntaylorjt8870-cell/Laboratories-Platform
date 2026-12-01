import { useState, type ReactNode } from "react";
import { Award, BookOpenCheck, Brain, CheckCircle2, Layers3, Printer, RotateCcw, Sparkles, Target, Trophy } from "lucide-react";
import { cn } from "@/utils/cn";
import { TABS, useLab, type TabId } from "@/state";
import { WhatsAppLogo } from "@/components/Contact";
import { BookTag, Btn, Callout, Card, Chem, H3, Ltr, Num, Ring, SectionHead, Tag, WordEq } from "@/components/ui";

const TAKEAWAYS: { t: ReactNode; to: TabId }[] = [
  { t: <>التفاعل الكيميائي: <b>تحوّل</b> تتكوّن فيه <b>مواد جديدة</b> (ناتجة) من مواد البداية (متفاعلة). من دلائله غالباً: تغيّر اللون، راسب، غاز، حرارة.</>, to: "definition" },
  { t: <>المعادلة اللفظية: <b>متفاعلات + متفاعلات → نواتج</b>، تُكتب من اليسار إلى اليمين، والشرط (كالتسخين) فوق السهم.</>, to: "equations" },
  { t: <>الاحتراق: تفاعل المادة مع <b>الأكسجين</b> عند درجة حرارة مناسبة؛ ويحتاج وقوداً وأكسجيناً وحرارة معاً.</>, to: "combustion" },
  { t: <>التام (أكسجين كافٍ، لهب أزرق): <Ltr><Chem f="CO2" /> + <Chem f="H2O" /></Ltr>. غير التام (أكسجين غير كافٍ، لهب أصفر): <Chem f="CO" /> و/أو <Chem f="C" /> مع <Chem f="H2O" />.</>, to: "types" },
  { t: <>الأمان: الغاز المنزلي يُكشف تسرّبه برغوة الصابون لا باللهب، و<Chem f="CO" /> سام لا لون له ولا رائحة. ثنائي أكسيد الكربون يُكشف برائق الكلس.</>, to: "gas" },
];

const MAP: { title: string; to: TabId; kids: { t: ReactNode; to: TabId }[]; tone: string }[] = [
  { title: "التفاعل الكيميائي", to: "definition", tone: "from-lagoon-600 to-lagoon-500", kids: [{ t: "الدلائل", to: "scenes" }, { t: "متفاعلات ونواتج", to: "sorting" }, { t: "احتراق المغنزيوم", to: "magnesium" }] },
  { title: "المعادلة اللفظية", to: "equations", tone: "from-leaf-700 to-leaf-500", kids: [{ t: "الاتجاه من اليسار لليمين", to: "equations" }, { t: "الشرط فوق السهم", to: "equations" }, { t: "الأسماء والصيغ", to: "names" }] },
  { title: "الاحتراق", to: "combustion", tone: "from-sun-600 to-sun-400", kids: [{ t: "مثلث الاحتراق", to: "combustion" }, { t: "موقد بنزن", to: "burner" }, { t: "تام وغير تام", to: "types" }] },
  { title: "الغاز والسلامة", to: "gas", tone: "from-clay-600 to-clay-400", kids: [{ t: "تسرب الغاز", to: "gas" }, { t: <>غاز <Chem f="CO" /></>, to: "co" }, { t: <>كشف <Chem f="CO2" /></>, to: "co2" }] },
];

const OBJ = [
  "أتعرّف التفاعل الكيميائي.",
  "أميّز بين المواد المتفاعلة والناتجة.",
  "أتعرّف تفاعل الاحتراق.",
  "أميّز أنواع تفاعلات الاحتراق.",
  "أقارن نواتج الاحتراق التام وغير التام.",
  "أعبّر عن التفاعل الكيميائي بمعادلة كيميائية لفظية.",
];

const CARDS: { q: ReactNode; a: ReactNode }[] = [
  { q: "ما التفاعل الكيميائي؟", a: "تحوّل يطرأ على مواد (متفاعلة) وتتكوّن مواد جديدة (ناتجة)." },
  { q: "أين يُكتب شرط التفاعل في المعادلة اللفظية؟", a: "فوق السهم، والاتجاه من اليسار إلى اليمين." },
  { q: "ما الاحتراق؟", a: "تفاعل المادة مع الأكسجين عند درجة حرارة مناسبة." },
  { q: "ما نواتج الاحتراق التام للبوتان؟", a: <><Chem f="CO2" /> والماء.</> },
  { q: "لماذا يتكوّن السخام؟", a: "لأن الأكسجين غير كافٍ فلا يحترق الكربون كله (احتراق غير تام)." },
  { q: "كيف نكشف عن ثنائي أكسيد الكربون؟", a: "بإمراره في رائق الكلس فيتعكّر ويظهر راسب أبيض." },
  { q: "كيف نتأكد من وجود تسرّب في أسطوانة الغاز؟", a: "برغوة الماء والصابون عند الوصلات." },
  { q: <>لماذا <Chem f="CO" /> خطير؟</>, a: "يتّحد مع كريات الدم الحمراء فيمنعها من نقل الأكسجين، ولا لون له ولا رائحة." },
];

function Flash({ q, a }: { q: ReactNode; a: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <button
      onClick={() => setOpen((o) => !o)}
      aria-pressed={open}
      className={cn("min-h-[8rem] rounded-3xl border-2 p-4 text-start transition hover:-translate-y-1 hover:shadow-lg", open ? "border-sun-300 bg-sun-50" : "border-leaf-200 bg-gradient-to-br from-white to-leaf-50")}
    >
      <p className="mb-1 text-xs font-bold text-muted">{open ? "الجواب" : "السؤال · اضغط لتقلب البطاقة"}</p>
      <div key={String(open)} className="animate-pop text-[16px] font-bold leading-8 text-ink">
        {open ? a : q}
      </div>
    </button>
  );
}

export default function Summary() {
  const { go, visited, flags, setFlag, resetProgress } = useLab();
  const name = typeof flags["cert-name"] === "string" ? (flags["cert-name"] as string) : "";
  const num = (k: string) => (typeof flags[k] === "number" ? (flags[k] as number) : 0);
  const on = (k: string) => flags[k] === true;

  const badges: { label: ReactNode; ok: boolean }[] = [
    { label: "مشاهد ألاحظ وأجيب", ok: on("scenes-done") },
    { label: "محقق التفاعلات", ok: on("definition-deck") },
    { label: "مشعل المغنزيوم", ok: on("mg-burned") },
    { label: <>مستنتج الصيغة <Chem f="MgO" /></>, ok: on("mg-formula") },
    { label: "فارز المواد", ok: on("sorting-done") },
    { label: "كاتب المعادلات", ok: on("equations-done") },
    { label: "مثلث الاحتراق", ok: on("triangle-used") },
    { label: "خبير موقد بنزن", ok: on("burner-lab") },
    { label: "محقق الاحتراق", ok: on("types-deck") },
    { label: "مفتش الأسطوانات", ok: on("foam-test") },
    { label: "حارس الأمان", ok: on("gas-safety") },
    { label: <>كاشف <Chem f="CO" /></>, ok: on("co-detector") },
    { label: <>كاشف <Chem f="CO2" /></>, ok: on("co2-detected") },
    { label: "مرتّب الخطوات", ok: on("co2-order") },
    { label: "صانع المركّبات", ok: num("names-count") >= 3 },
    { label: <>اختبار الكتاب <Num>≥ 60%</Num></>, ok: num("quiz-book") >= 60 },
    { label: <>التحدي الإثرائي <Num>≥ 60%</Num></>, ok: num("quiz-challenge") >= 60 },
  ];
  const earned = badges.filter((b) => b.ok).length;
  const objDone = OBJ.filter((_, i) => on(`obj-${i}`)).length;
  const pct = Math.round(((earned / badges.length) * 0.6 + (visited.length / TABS.length) * 0.4) * 100);
  const certOk = earned >= 8 && num("quiz-book") >= 50;

  return (
    <>
      <SectionHead
        icon={Trophy}
        kicker="الخلاصة والإنجاز"
        title="تعلّمت: خلاصة الدرس الرابع"
        tags={
          <>
            <Tag tone="white">ملخص</Tag>
            <Tag tone="white">خريطة مفاهيم</Tag>
            <Tag tone="white">أوسمة وشهادة</Tag>
          </>
        }
      >
        لنجمع خيوط الرحلة: ما الذي عرفناه؟ وما الذي أتقنته فعلاً؟ راجع، قيّم نفسك، واجمع أوسمتك.
      </SectionHead>

      <Card>
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <H3 icon={Brain}>خمس أفكار تلخّص الدرس</H3>
          <BookTag p="27" label="صندوق «تعلّمت»" />
        </div>
        <ol className="space-y-3">
          {TAKEAWAYS.map((x, i) => (
            <li key={i} className="flex items-start gap-3 rounded-2xl bg-gradient-to-l from-leaf-50 to-white p-4 ring-1 ring-leaf-100">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-leaf-700 text-lg font-bold text-white shadow">
                <Num>{i + 1}</Num>
              </span>
              <p className="min-w-0 flex-1 leading-9 text-ink">{x.t}</p>
              <Btn variant="soft" size="sm" onClick={() => go(x.to)} aria-label="الذهاب إلى المحطة">
                راجع
              </Btn>
            </li>
          ))}
        </ol>
        <div className="mt-5 rounded-3xl bg-gradient-to-b from-leaf-50 to-white p-4 ring-1 ring-leaf-100">
          <p className="mb-2 text-center text-sm font-bold text-muted">الصورة الكبرى في معادلة واحدة</p>
          <WordEq reactants={["المغنزيوم", "الأكسجين"]} products={["أكسيد المغنزيوم"]} condition="تسخين" />
        </div>
      </Card>

      <Card>
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <H3 icon={Layers3}>خريطة المفاهيم</H3>
          <span className="text-sm text-muted">اضغط على أي عقدة لتنتقل إلى محطتها</span>
        </div>
        <div className="flex flex-col items-center">
          <button
            onClick={() => go("home")}
            className="rounded-3xl bg-gradient-to-l from-leaf-900 to-leaf-600 px-8 py-4 text-xl font-bold text-white shadow-xl transition hover:-translate-y-0.5"
          >
            التفاعلات الكيميائية
          </button>
          <div className="h-6 w-1 rounded bg-leaf-300" />
          <div className="relative w-full">
            <div className="absolute inset-x-[12.5%] top-0 hidden h-1 rounded bg-leaf-300 md:block" />
            <div className="grid gap-5 pt-0 md:grid-cols-4">
              {MAP.map((b) => (
                <div key={b.title} className="relative flex flex-col items-center">
                  <div className="hidden h-6 w-1 rounded bg-leaf-300 md:block" />
                  <button onClick={() => go(b.to)} className={cn("w-full rounded-2xl bg-gradient-to-l px-4 py-3 text-center text-lg font-bold text-white shadow-lg transition hover:-translate-y-0.5", b.tone)}>
                    {b.title}
                  </button>
                  <div className="h-4 w-1 rounded bg-leaf-200" />
                  <div className="flex w-full flex-col gap-2">
                    {b.kids.map((k, i) => (
                      <button key={i} onClick={() => go(k.to)} className="rounded-xl border-2 border-leaf-200 bg-white px-3 py-2 text-center text-sm font-bold text-leaf-900 transition hover:border-leaf-400 hover:bg-leaf-50">
                        {k.t}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      <Card>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <H3 icon={Target}>قيّم نفسك: هل حققت الأهداف؟</H3>
          <span className="rounded-full bg-leaf-100 px-3 py-1 text-sm font-bold text-leaf-800">
            <Num>{objDone}</Num> / <Num>{OBJ.length}</Num>
          </span>
        </div>
        <div className="grid gap-2.5 md:grid-cols-2">
          {OBJ.map((o, i) => {
            const k = `obj-${i}`;
            const d = on(k);
            return (
              <button
                key={o}
                onClick={() => setFlag(k, !d)}
                aria-pressed={d}
                className={cn("flex items-center gap-3 rounded-2xl border-2 p-3.5 text-start font-semibold transition", d ? "border-leaf-400 bg-leaf-50" : "border-slate-200 bg-white hover:border-leaf-300")}
              >
                <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-xl", d ? "bg-leaf-600 text-white" : "bg-slate-100 text-slate-400")}>
                  <CheckCircle2 size={18} />
                </span>
                {o}
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-sm text-muted">علّم «أتقنت» فقط على ما شعرت أنك تستطيع شرحه لزميلك.</p>
      </Card>

      <Card>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <H3 icon={Award}>أوسمة المختبر</H3>
          <div className="flex items-center gap-3">
            <Ring value={pct} size={64} stroke={8}>
              <span className="text-sm font-bold">
                <Num>{pct}%</Num>
              </span>
            </Ring>
            <p className="text-sm font-semibold text-muted">
              <Num>{earned}</Num> من <Num>{badges.length}</Num> وساماً
              <br />
              زرت <Num>{visited.length}</Num> من <Num>{TABS.length}</Num> محطة
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {badges.map((b, bi) => (
            <div
              key={bi}
              className={cn(
                "flex flex-col items-center gap-2 rounded-2xl border-2 p-3 text-center transition",
                b.ok ? "border-sun-300 bg-gradient-to-b from-sun-50 to-white shadow-md" : "border-dashed border-slate-200 bg-slate-50 opacity-70",
              )}
            >
              <span className={cn("grid h-11 w-11 place-items-center rounded-full", b.ok ? "bg-sun-300 text-sun-900 shadow" : "bg-slate-200 text-slate-400")}>
                <Sparkles size={20} />
              </span>
              <span className="text-[13px] font-bold leading-5 text-ink">{b.label}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Btn variant="ghost" size="sm" onClick={resetProgress}>
            <RotateCcw size={15} /> مسح تقدّمي
          </Btn>
          <span className="text-sm text-muted">يُحفظ التقدّم على جهازك تلقائياً.</span>
        </div>
      </Card>

      <Card>
        <H3 icon={BookOpenCheck}>بطاقات المراجعة السريعة</H3>
        <p className="mb-4 mt-2 text-muted">اقرأ السؤال، أجب في ذهنك، ثم اضغط لتقلب البطاقة.</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map((c, i) => (
            <Flash key={i} q={c.q} a={c.a} />
          ))}
        </div>
      </Card>

      <Card>
        <div className="no-print mb-4 flex flex-wrap items-center justify-between gap-3">
          <H3 icon={Trophy}>شهادة الإنجاز</H3>
          {!certOk && <Tag tone="sun">اجمع <Num>8</Num> أوسمة وحقق <Num>50%</Num> في أسئلة الكتاب لتفتح الشهادة</Tag>}
        </div>
        {certOk ? (
          <div className="space-y-4">
            <label className="no-print block">
              <span className="mb-1 block text-sm font-bold text-muted">اكتب اسمك لتظهر على الشهادة:</span>
              <input
                dir="rtl"
                value={name}
                onChange={(e) => setFlag("cert-name", e.target.value)}
                placeholder="اسم الطالب / الطالبة"
                className="w-full max-w-md rounded-2xl border-2 border-leaf-200 bg-white px-4 py-2.5 text-lg font-semibold outline-none focus:border-leaf-500"
              />
            </label>
            <div id="certificate" className="relative overflow-hidden rounded-[2rem] border-[10px] border-double border-leaf-700 bg-gradient-to-br from-white via-leaf-50 to-sun-50 p-6 text-center shadow-xl md:p-10">
              <div className="hex-bg pointer-events-none absolute inset-0 [&::before]:opacity-[0.07] [&::before]:invert" />
              <div className="relative space-y-3">
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-sun-300 to-sun-500 text-sun-900 shadow-lg">
                  <Trophy size={32} />
                </div>
                <p className="text-sm font-bold tracking-wide text-sun-700">شهادة إنجاز</p>
                <h3 className="text-3xl font-bold text-leaf-900 md:text-4xl">مختبر التفاعلات الكيميائية</h3>
                <p className="text-lg text-muted">تشهد المنصّة بأن الطالب / الطالبة</p>
                <p className="mx-auto min-h-[3rem] max-w-xl border-b-2 border-dashed border-leaf-400 pb-1 text-3xl font-bold text-leaf-800">{name || "………………………"}</p>
                <p className="mx-auto max-w-2xl leading-9 text-ink">
                  قد أتمّ بنجاح الدرس الرابع «التفاعلات الكيميائية» من الوحدة الأولى للصف الثامن، وأجرى تجارب المغنزيوم وموقد بنزن وكشف ثنائي أكسيد الكربون،
                  وتدرّب على كتابة المعادلات اللفظية وقواعد السلامة.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4 pt-2 text-sm font-semibold text-leaf-800">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 ring-1 ring-leaf-200">
                    <Award size={16} className="text-sun-600" /> الأوسمة: <Num>{earned}</Num> / <Num>{badges.length}</Num>
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 ring-1 ring-leaf-200">
                    <WhatsAppLogo className="h-5 w-5" /> إشراف: المهندس سومر شاهين
                  </span>
                </div>
              </div>
            </div>
            <Btn className="no-print" onClick={() => window.print()}>
              <Printer size={16} /> اطبع الشهادة
            </Btn>
          </div>
        ) : (
          <Callout tone="tip" title="كيف تحصل عليها؟">
            زُر المحطات وأنجز أنشطتها (كل نشاط ناجح يمنحك وساماً)، وحاول أن تحقق على الأقل <Num>50%</Num> في «أسئلة الكتاب». عندها ستظهر شهادتك هنا لتطبعها!
          </Callout>
        )}
      </Card>
    </>
  );
}
