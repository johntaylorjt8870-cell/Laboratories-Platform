import { useMemo, useState, type ReactNode } from "react";
import { AlertTriangle, Check, Gauge, Layers, Scale, Skull, Flame, Wind, ShieldCheck, ListChecks } from "lucide-react";
import { cn } from "@/utils/cn";
import { useLab } from "@/state";
import { AtomBall, Bond, Stage } from "@/components/art";
import { BinaryDeck, type DeckCard } from "@/components/Deck";
import { BookQuote, BookTag, Btn, Callout, Card, Chem, EnrichTag, Feedback, H3, Ltr, Num, SectionHead, Tag, WordEq } from "@/components/ui";

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const smooth = (e0: number, e1: number, x: number) => {
  const t = clamp((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};
const mix = (c1: number[], c2: number[], t: number) => `rgb(${c1.map((v, i) => Math.round(v + (c2[i] - v) * t)).join(",")})`;

/* ---------------------------------------------------------------- مطبخ النواتج */

function ProductKitchen() {
  const [o2, setO2] = useState(90);
  const o = o2 / 100;
  const co2 = 100 * smooth(0.12, 0.9, o);
  const h2o = 78 + 0.2 * o2;
  const co = 100 * smooth(0.0, 0.3, o) * (1 - smooth(0.42, 0.85, o));
  const soot = 100 * (1 - smooth(0.04, 0.55, o));
  const complete = o >= 0.72;
  const flame = mix([255, 197, 49], [74, 139, 240], smooth(0.35, 0.85, o));
  const bars: { k: string; label: ReactNode; v: number; color: string; tip?: string }[] = [
    { k: "co2", label: <Chem f="CO2" />, v: co2, color: "#4aa5bd" },
    { k: "h2o", label: <Chem f="H2O" />, v: h2o, color: "#7cc2d3" },
    { k: "co", label: <Chem f="CO" />, v: co, color: "#cf4a3a", tip: "سام" },
    { k: "c", label: <Chem f="C" />, v: soot, color: "#27312d", tip: "سخام" },
  ];

  return (
    <Card>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <H3 icon={Gauge}>مطبخ النواتج: تحكّم بكمية الأكسجين</H3>
        <EnrichTag>نموذج نوعي</EnrichTag>
      </div>
      <p className="mb-5 leading-8 text-muted">
        نحرق غاز البوتان (الغاز المنزلي). حرّك المؤشّر لتغيّر كمية الأكسجين الواصلة إلى اللهب، وراقب النواتج. <b>الأعمدة توضّح الاتجاه العام لا أرقاماً دقيقة.</b>
      </p>
      <div className="grid items-center gap-6 lg:grid-cols-[1fr_1.15fr]">
        <div className="space-y-4">
          <div className="rounded-3xl bg-gradient-to-b from-lagoon-50 to-white p-5 ring-1 ring-lagoon-100">
            <p className="mb-2 flex items-center justify-between font-bold text-ink">
              <span className="flex items-center gap-2">
                <Wind size={18} className="text-lagoon-600" /> كمية الأكسجين
              </span>
              <span className="text-sm font-semibold text-lagoon-700">{o >= 0.72 ? "كافية" : o >= 0.4 ? "تقلّ" : "قليلة جداً"}</span>
            </p>
            <input
              type="range"
              min={0}
              max={100}
              value={o2}
              onChange={(e) => setO2(Number(e.target.value))}
              aria-label="كمية الأكسجين"
              className="lab-range"
              style={{ ["--track-a" as string]: "#f6b21f", ["--track-b" as string]: "#277088", ["--thumb" as string]: "#277088" }}
            />
            <div dir="ltr" className="mt-1 flex justify-between text-xs font-semibold text-muted">
              <span>قليلة</span>
              <span>وفيرة</span>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-3xl bg-white p-4 ring-1 ring-leaf-100">
            <div className="relative h-20 w-20 shrink-0">
              <div className="absolute inset-0 rounded-full blur-xl transition-colors duration-500" style={{ background: flame, opacity: 0.55 }} />
              <svg viewBox="-30 -90 60 100" className="relative h-full w-full">
                <path d="M0 0C-17 -8 -21 -30 -13 -48C-9 -58 -3 -66 0 -82C5 -66 10 -58 14 -48C22 -30 17 -8 0 0Z" fill={flame} className="animate-flicker origin-bottom-center" style={{ transition: "fill .4s" }} />
              </svg>
            </div>
            <div>
              <p className="text-xs font-bold text-muted">لون اللهب (تقريباً)</p>
              <p className="text-lg font-bold" style={{ color: complete ? "#277088" : "#a15a0a" }}>
                {o >= 0.72 ? "أزرق" : o >= 0.4 ? "أزرق مائل للأصفر" : "أصفر مضيء"}
              </p>
            </div>
          </div>
          <div
            className={cn(
              "flex items-center gap-3 rounded-3xl border-2 p-4 font-bold transition-colors",
              complete ? "border-leaf-300 bg-leaf-50 text-leaf-900" : "border-clay-300 bg-clay-50 text-clay-800",
            )}
          >
            {complete ? <ShieldCheck size={26} className="text-leaf-600" /> : <AlertTriangle size={26} className="text-clay-500" />}
            <div>
              <p className="text-lg">{complete ? "احتراق تام" : "احتراق غير تام"}</p>
              <p className="text-sm font-medium opacity-80">{complete ? "نواتجه: ثنائي أكسيد الكربون والماء." : "تظهر نواتج جديدة سامة أو سوداء."}</p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-gradient-to-b from-white to-leaf-50 p-5 ring-1 ring-leaf-100">
          <p className="mb-3 text-center text-sm font-bold text-muted">النواتج المتكوّنة (اتجاه عام)</p>
          <div dir="ltr" className="flex h-56 items-end justify-around gap-3 border-b-2 border-leaf-200 px-2">
            {bars.map((b) => (
              <div key={b.k} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                {b.tip && b.v > 12 && (
                  <span dir="rtl" className="animate-pop mb-1 flex items-center gap-1 rounded-full bg-clay-100 px-2 py-0.5 text-[11px] font-bold text-clay-700">
                    {b.k === "co" && <Skull size={11} />}
                    {b.tip}
                  </span>
                )}
                <div
                  className="w-full max-w-[3.6rem] rounded-t-2xl transition-[height] duration-500"
                  style={{ height: `${Math.max(3, b.v * 0.82)}%`, background: `linear-gradient(180deg, ${b.color}, ${b.color}cc)` }}
                />
              </div>
            ))}
          </div>
          <div dir="ltr" className="mt-2 flex justify-around gap-3 text-center">
            {bars.map((b) => (
              <div key={b.k} className="flex-1 text-lg font-bold text-ink">
                {b.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}

/* ---------------------------------------------------------------- جزيئات */

function Molecules() {
  return (
    <Card>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <H3 icon={Layers}>ثنائي… أم أحادي؟ انظر إلى الذرّات</H3>
        <EnrichTag />
      </div>
      <p className="mb-5 leading-8 text-muted">
        غازان يشتركان في الكربون والأكسجين، لكنهما مختلفان تماماً! البادئة في الاسم تخبرك <b>بعدد ذرّات الأكسجين</b>: «ثنائي» = ذرتان، «أحادي» = ذرة واحدة.
      </p>
      <div className="grid gap-5 md:grid-cols-2">
        <figure className="rounded-3xl border-2 border-lagoon-200 bg-gradient-to-b from-white to-lagoon-50 p-4 text-center">
          <Stage viewBox="0 0 300 120" label="جزيء ثنائي أكسيد الكربون: ذرة كربون بين ذرتي أكسجين">
            <rect width="300" height="120" fill="#f5fbfd" />
            <Bond x1={70} y1={60} x2={150} y2={60} order={2} />
            <Bond x1={150} y1={60} x2={230} y2={60} order={2} />
            <AtomBall x={70} y={60} el="O" r={26} />
            <AtomBall x={150} y={60} el="C" r={28} />
            <AtomBall x={230} y={60} el="O" r={26} />
          </Stage>
          <figcaption className="mt-3 space-y-1">
            <p className="text-2xl font-bold text-lagoon-700">
              <Chem f="CO2" />
            </p>
            <p className="font-bold text-ink">ثنائي أكسيد الكربون — ذرتا أكسجين</p>
            <p className="text-sm text-muted">ناتج الاحتراق التام · يعكّر رائق الكلس · غير سام بهذا المعنى</p>
          </figcaption>
        </figure>
        <figure className="rounded-3xl border-2 border-clay-200 bg-gradient-to-b from-white to-clay-50 p-4 text-center">
          <Stage viewBox="0 0 300 120" label="جزيء أحادي أكسيد الكربون: ذرة كربون وذرة أكسجين واحدة">
            <rect width="300" height="120" fill="#fef8f6" />
            <Bond x1={110} y1={60} x2={190} y2={60} order={3} />
            <AtomBall x={110} y={60} el="C" r={28} />
            <AtomBall x={190} y={60} el="O" r={26} />
          </Stage>
          <figcaption className="mt-3 space-y-1">
            <p className="text-2xl font-bold text-clay-600">
              <Chem f="CO" />
            </p>
            <p className="font-bold text-ink">أحادي أكسيد الكربون — ذرة أكسجين واحدة</p>
            <p className="text-sm text-muted">ناتج الاحتراق غير التام · عديم اللون · سام جداً</p>
          </figcaption>
        </figure>
      </div>
    </Card>
  );
}

/* ---------------------------------------------------------------- سؤال الكتاب 4 */

const OPTS: { id: string; label: ReactNode }[] = [
  { id: "co2", label: <Chem f="CO2" /> },
  { id: "h2o", label: <Chem f="H2O" /> },
  { id: "co", label: <Chem f="CO" /> },
  { id: "c", label: <Chem f="C" /> },
];

function Book4() {
  const [comp, setComp] = useState<string[]>([]);
  const [inc, setInc] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const tog = (set: (f: (v: string[]) => string[]) => void, id: string) => {
    setDone(false);
    set((v) => (v.includes(id) ? v.filter((x) => x !== id) : [...v, id]));
  };
  const okComp = comp.length === 2 && comp.includes("co2") && comp.includes("h2o");
  const okInc = inc.includes("h2o") && (inc.includes("co") || inc.includes("c")) && inc.length >= 2;
  const grp = (title: string, sel: string[], set: (f: (v: string[]) => string[]) => void, tone: string) => (
    <div className={cn("rounded-3xl border-2 p-4", tone)}>
      <p className="mb-3 font-bold text-ink">{title}</p>
      <div className="flex flex-wrap gap-2">
        {OPTS.map((o) => {
          const on = sel.includes(o.id);
          return (
            <button
              key={o.id}
              onClick={() => tog(set, o.id)}
              aria-pressed={on}
              className={cn("flex items-center gap-2 rounded-2xl border-2 px-4 py-2 text-lg font-bold transition", on ? "border-leaf-600 bg-leaf-700 text-white" : "border-slate-200 bg-white text-ink hover:border-leaf-300")}
            >
              {on && <Check size={15} strokeWidth={3.5} />}
              {o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
  return (
    <Card>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <H3 icon={ListChecks}>أوازن بين التام وغير التام (السؤال الرابع)</H3>
        <BookTag p="29" label="أختبر نفسي" />
      </div>
      <BookQuote p="29">وازن بين الاحتراق التام والاحتراق غير التام لغاز البوتان، من حيث نواتج الاحتراق.</BookQuote>
      <p className="mb-3 mt-4 text-muted">اختر النواتج التي تنتمي لكل نوع (يمكن أن يضم غير التام أكثر من ناتج):</p>
      <div className="grid gap-4 md:grid-cols-2">
        {grp("نواتج الاحتراق التام للبوتان", comp, setComp, "border-leaf-200 bg-leaf-50")}
        {grp("نواتج الاحتراق غير التام للبوتان", inc, setInc, "border-clay-200 bg-clay-50")}
      </div>
      <div className="mt-4">
        <Btn onClick={() => setDone(true)} disabled={comp.length === 0 || inc.length === 0}>
          <Check size={16} /> تحقّق من الموازنة
        </Btn>
      </div>
      {done && (
        <div className="mt-3">
          <Feedback ok={okComp && okInc}>
            {okComp && okInc ? (
              <>
                موازنة سليمة: التام ← ثنائي أكسيد الكربون والماء. وغير التام ← الماء مع أحادي أكسيد الكربون السام و/أو الكربون (السخام).
              </>
            ) : !okComp ? (
              <>
                الاحتراق <b>التام</b> للبوتان ينتج ناتجين فقط معاً: ثنائي أكسيد الكربون والماء. لا CO ولا سخام.
              </>
            ) : (
              <>
                في الاحتراق <b>غير التام</b> يتكوّن الماء أيضاً، وتظهر نواتج الكربون غير الكاملة: <Chem f="CO" /> و/أو <Chem f="C" />.
              </>
            )}
          </Feedback>
        </div>
      )}
    </Card>
  );
}

/* ---------------------------------------------------------------- لعبة التصنيف */

const CARDS: DeckCard[] = [
  { id: "1", text: "لهب أزرق هادئ في موقد الغاز المنزلي", answer: 0, why: "اللهب الأزرق علامة على وفرة الأكسجين، فالاحتراق تام." },
  { id: "2", text: "سخام أسود على قاع قدر فوق لهب أصفر", answer: 1, why: "السخام كربون لم يحترق بسبب نقص الأكسجين؛ احتراق غير تام." },
  { id: "3", text: "ثقب الهواء في موقد بنزن مفتوح كلياً", answer: 0, why: "هواء كافٍ ← احتراق تام ولهب أزرق." },
  { id: "4", text: "مدفأة وقود تعمل في غرفة محكمة الإغلاق", answer: 1, why: <>الأكسجين يقلّ تدريجياً فيصير الاحتراق غير تام ويتولّد <Chem f="CO" /> السام.</> },
  { id: "5", text: "مولّد كهربائي يعمل داخل مرآب مغلق", answer: 1, why: <>نقص التهوية يعني نقص الأكسجين وتراكم <Chem f="CO" /> — خطر شديد.</> },
  { id: "6", text: "أغلقنا ثقب الهواء جزئياً فتحوّل اللهب إلى أصفر", answer: 1, why: "قلّة الهواء تعني احتراقاً غير تام." },
  { id: "7", text: <>غاز البوتان يحترق بوفرة الهواء فينتج <Chem f="CO2" /> والماء فقط</>, answer: 0, why: "ناتجان فقط هما ثنائي أكسيد الكربون والماء — هذا هو الاحتراق التام." },
  { id: "8", text: "طبقة سوداء على صحن الخزف فوق اللهب في الحالة (2)", answer: 1, why: "ترسّب دقائق الكربون الناتجة عن احتراق غير تام." },
];

export default function Types() {
  const { setFlag } = useLab();
  const rows = useMemo(
    () => [
      { k: "الأكسجين", a: "كمية كافية", b: "كمية غير كافية" },
      { k: "لون اللهب", a: "أزرق", b: "أصفر" },
      {
        k: "نواتج البوتان",
        a: (
          <Ltr>
            <Chem f="CO2" /> + <Chem f="H2O" />
          </Ltr>
        ),
        b: (
          <>
            <Chem f="CO" /> و/أو <Chem f="C" /> مع <Chem f="H2O" />
          </>
        ),
      },
      { k: "الأثر", a: "نظيف وآمن نسبياً", b: "سخام وغاز سام" },
      { k: "مثال", a: "موقد الغاز بثقب مفتوح", b: "مدفأة في غرفة مغلقة" },
    ],
    [],
  );
  return (
    <>
      <SectionHead
        icon={Scale}
        kicker="ص 26–29 · أميّز أنواع الاحتراق وأقارن نواتجها"
        title="الاحتراق نوعان: تام وغير تام"
        tags={
          <>
            <Tag tone="white">منزلق الأكسجين</Tag>
            <Tag tone="white">جزيئات</Tag>
            <Tag tone="white">لعبة تصنيف</Tag>
          </>
        }
      >
        الوقود نفسه يعطي نواتج مختلفة بحسب كمية الأكسجين. تعلّم كيف تقرأ علامات كل نوع، ولماذا يُعدّ غير التام خطراً حقيقياً في البيوت.
      </SectionHead>

      <Card>
        <div className="grid gap-3 md:grid-cols-3">
          <BookQuote p="26">الاحتراق نوعان: تام وغير تام.</BookQuote>
          <BookQuote p="26">يحدث الاحتراق التام عندما تتوافر كمية كافية من الأكسجين.</BookQuote>
          <BookQuote p="26">يحدث الاحتراق غير التام عندما تكون كمية الأكسجين غير كافية.</BookQuote>
        </div>
      </Card>

      <ProductKitchen />

      <Card>
        <H3 icon={Flame}>المقارنة في لمحة</H3>
        <div className="mt-4 overflow-x-auto rounded-3xl border border-leaf-200">
          <table className="w-full min-w-[34rem] text-start text-[15px]">
            <thead>
              <tr>
                <th className="bg-leaf-50 p-3 text-start text-muted">المعيار</th>
                <th className="bg-leaf-600 p-3 text-start text-white">احتراق تام</th>
                <th className="bg-clay-500 p-3 text-start text-white">احتراق غير تام</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-leaf-100 bg-white">
              {rows.map((r) => (
                <tr key={r.k}>
                  <td className="bg-leaf-50 p-3 font-bold text-leaf-900">{r.k}</td>
                  <td className="p-3">{r.a}</td>
                  <td className="p-3">{r.b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl bg-leaf-50 p-4 ring-1 ring-leaf-200">
            <p className="mb-2 font-bold text-leaf-800">المعادلة اللفظية للاحتراق التام</p>
            <WordEq reactants={["البوتان", "الأكسجين (كافٍ)"]} products={["ثنائي أكسيد الكربون", "الماء"]} roles={false} />
          </div>
          <div className="rounded-3xl bg-clay-50 p-4 ring-1 ring-clay-200">
            <p className="mb-2 font-bold text-clay-700">وللاحتراق غير التام</p>
            <WordEq reactants={["البوتان", "الأكسجين (غير كافٍ)"]} products={["أحادي أكسيد الكربون و/أو الكربون", "الماء"]} roles={false} />
          </div>
        </div>
      </Card>

      <Molecules />
      <Book4 />

      <Card>
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <H3 icon={Gauge}>لعبة المحقق: تام أم غير تام؟</H3>
          <EnrichTag />
        </div>
        <p className="mb-5 text-muted">
          <Num>{CARDS.length}</Num> مواقف من الحياة والمختبر. اقرأ العلامات واحكم.
        </p>
        <BinaryDeck
          cards={CARDS}
          labels={["احتراق تام", "احتراق غير تام"]}
          tones={["leaf", "clay"]}
          onDone={(s, t) => s / t >= 0.7 && setFlag("types-deck", true)}
        />
      </Card>

      <Callout tone="tip" title="قاعدة الإبهام">
        لهب أزرق + لا سخام = احتراق تام. لهب أصفر + سخام = أكسجين غير كافٍ. وإن اجتمع <b>مكان مغلق</b> مع أي وقود يحترق، فاحذر <Chem f="CO" />.
      </Callout>
    </>
  );
}
