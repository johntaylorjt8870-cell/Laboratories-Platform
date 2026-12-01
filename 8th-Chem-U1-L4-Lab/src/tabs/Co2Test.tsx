import { useEffect, useMemo, useRef, useState } from "react";
import { Beaker, Check, ListOrdered, Microscope, Play, RotateCcw, TestTube, TestTubes } from "lucide-react";
import { cn } from "@/utils/cn";
import { useLab } from "@/state";
import { Bubbles, Stage } from "@/components/art";
import { Choice } from "@/components/Choice";
import { BookQuote, BookTag, Btn, Callout, Card, Chem, EnrichTag, Feedback, H3, Num, SectionHead, Segmented, Tag, WordEq } from "@/components/ui";

/* ---------------------------------------------------------------- أنبوب رائق الكلس */

function Tube({ milk, bubbling }: { milk: number; bubbling: boolean }) {
  const tube = "M90 150V84H262V224";
  return (
    <Stage viewBox="0 0 400 300" label="غاز يمرّ عبر أنبوب في أنبوب اختبار يحوي رائق الكلس فيتغير مظهره">
      <defs>
        <clipPath id="co2-liquid">
          <path d="M235 112V226a27 27 0 0 0 54 0V112Z" />
        </clipPath>
        <clipPath id="co2-gen">
          <path d="M74 152h32v26l32 62q5 14-9 14H51q-14 0-9-14l32-62z" />
        </clipPath>
      </defs>
      <rect x="0" y="262" width="400" height="38" fill="url(#bench-g)" />
      <rect x="0" y="258" width="400" height="6" fill="#c9b78d" />
      {/* مولّد الغاز */}
      <path d="M72 150h36v26l34 66q6 16-10 16H48q-16 0-10-16l34-66z" fill="url(#glass-g)" stroke="#9fcbd6" strokeWidth="3.2" strokeLinejoin="round" />
      <g clipPath="url(#co2-gen)">
        <rect x="30" y="206" width="120" height="60" fill="#eef5d8" opacity="0.85" />
        {bubbling && <Bubbles x={56} y={246} width={68} count={9} maxR={4.5} duration={2} />}
      </g>
      <rect x="66" y="140" width="48" height="12" rx="3" fill="#b9855a" />
      <text x="90" y="236" textAnchor="middle" fontSize="13" fontWeight="700" fill="#235b6e">مصدر الغاز</text>
      {/* الأنبوب */}
      <path d={tube} fill="none" stroke="#9fcbd6" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <path d={tube} fill="none" stroke="#f1fafc" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      {bubbling && <path d={tube} fill="none" stroke="#2f9a63" strokeWidth="2.6" strokeDasharray="3 9" strokeLinecap="round" className="animate-dash" />}
      {/* الأنبوب الاختباري */}
      <rect x="212" y="92" width="100" height="190" rx="16" fill="#b9d3da" opacity="0.5" />
      <path d="M232 110V226a30 30 0 0 0 60 0V110" fill="url(#glass-g)" stroke="#9fcbd6" strokeWidth="3.5" />
      <g clipPath="url(#co2-liquid)">
        <rect x="230" y="150" width="64" height="120" fill="#cdebf3" opacity="0.85" />
        <rect x="230" y="150" width="64" height="120" fill="#ffffff" style={{ opacity: milk * 0.95, transition: "opacity 3.4s ease-in-out" }} />
        <ellipse cx="262" cy="248" rx="22" ry="8" fill="#ffffff" stroke="#e3ecee" style={{ opacity: milk > 0.6 ? 1 : 0, transition: "opacity 2s ease" }} />
        {bubbling && <Bubbles x={250} y={218} width={24} count={10} maxR={3.5} duration={1.6} />}
      </g>
      <rect x="224" y="100" width="76" height="14" rx="4" fill="#b9855a" />
      <path d="M232 150H292" stroke="#8fc7d6" strokeWidth="1.5" strokeDasharray="3 3" />
      <text x="262" y="284" textAnchor="middle" fontSize="13" fontWeight="700" fill="#55655e">رائق الكلس</text>
    </Stage>
  );
}

/* ---------------------------------------------------------------- مختبر الاختبار */

interface Src {
  id: string;
  name: string;
  co2: boolean;
  note?: string;
}
const KNOWN: Src[] = [
  { id: "breath", name: "زفير (هواء الزفير)", co2: true },
  { id: "lemon", name: "ليمون + كربونة", co2: true },
  { id: "o2", name: "غاز الأكسجين", co2: false },
  { id: "n2", name: "غاز النيتروجين (الآزوت)", co2: false },
  { id: "co", name: "أحادي أكسيد الكربون", co2: false, note: "نظرياً فقط — غاز سام لا يُجرَّب أبداً." },
];

function shuffle<T>(a: T[]): T[] {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

function TestLab() {
  const { setFlag } = useLab();
  const [mode, setMode] = useState<"known" | "mystery">("known");
  const [pick, setPick] = useState<string | null>(null);
  const [milk, setMilk] = useState(0);
  const [bubbling, setBubbling] = useState(false);
  const [log, setLog] = useState<{ name: string; co2: boolean }[]>([]);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const mystery = useMemo(() => {
    const g = shuffle([
      { co2: true, real: "ثنائي أكسيد الكربون" },
      { co2: false, real: "الأكسجين" },
      { co2: false, real: "النيتروجين" },
    ]);
    return g.map((x, i) => ({ id: ["A", "B", "C"][i], name: `الجرّة ${["A", "B", "C"][i]}`, ...x }));
  }, []);
  const [ans, setAns] = useState<string | null>(null);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => clearTimers, []);

  const fresh = () => {
    clearTimers();
    setMilk(0);
    setBubbling(false);
  };

  const run = (name: string, co2: boolean) => {
    fresh();
    setBubbling(true);
    timers.current.push(
      setTimeout(() => setMilk(co2 ? 1 : 0), 700),
      setTimeout(() => {
        setBubbling(false);
        setLog((l) => [...l.filter((x) => x.name !== name), { name, co2 }]);
        if (co2) setFlag("co2-detected", true);
      }, 4600),
    );
  };

  const cur = mode === "known" ? KNOWN.find((k) => k.id === pick) : mystery.find((k) => k.id === pick);

  return (
    <Card>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <H3 icon={TestTube}>مختبر الكشف عن ثنائي أكسيد الكربون</H3>
        <Segmented
          value={mode}
          onChange={(m) => {
            setMode(m);
            setPick(null);
            fresh();
          }}
          options={[
            { id: "known", label: "اختبر غازاً معروفاً" },
            { id: "mystery", label: "تحدّي الغاز المجهول" },
          ]}
        />
      </div>
      <div className="mb-4 grid gap-3 md:grid-cols-2">
        <BookQuote p="24">عند مرور غاز ثنائي أكسيد الكربون في رائق الكلس، ماذا ألاحظ؟</BookQuote>
        <BookQuote p="29">كيف يتم الكشف عن غاز ثنائي أكسيد الكربون تجريبياً.</BookQuote>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-3">
          <Tube milk={milk} bubbling={bubbling} />
          <div className="flex flex-wrap justify-center gap-2 text-sm">
            <span className={cn("rounded-full px-3 py-1 font-bold ring-1", milk > 0.5 ? "bg-white text-ink ring-leaf-200" : "bg-lagoon-50 text-lagoon-700 ring-lagoon-200")}>
              {milk > 0.5 ? "الرائق صار عكراً" : "الرائق صافٍ"}
            </span>
          </div>
        </div>
        <div className="space-y-4">
          {mode === "known" ? (
            <>
              <p className="font-bold text-ink">اختر الغاز الذي تمرّره:</p>
              <div className="grid gap-2">
                {KNOWN.map((k) => (
                  <button
                    key={k.id}
                    onClick={() => {
                      setPick(k.id);
                      fresh();
                    }}
                    aria-pressed={pick === k.id}
                    className={cn("rounded-2xl border-2 p-3 text-start font-semibold transition", pick === k.id ? "border-leaf-500 bg-leaf-50" : "border-slate-200 bg-white hover:border-leaf-300")}
                  >
                    {k.name}
                    {k.id === "co" && <span className="ms-2 text-xs font-medium text-clay-600">(سام)</span>}
                  </button>
                ))}
              </div>
              {cur && "note" in cur && cur.note && <p className="rounded-xl bg-clay-50 p-2 text-sm text-clay-700">{cur.note}</p>}
            </>
          ) : (
            <>
              <p className="font-bold text-ink">ثلاث جرار فيها: ثنائي أكسيد الكربون، أكسجين، نيتروجين — بترتيب سري. اختبر كلّاً بدورها:</p>
              <div className="grid grid-cols-3 gap-2">
                {mystery.map((k) => (
                  <button
                    key={k.id}
                    onClick={() => {
                      setPick(k.id);
                      fresh();
                    }}
                    className={cn("rounded-2xl border-2 p-3 text-center transition", pick === k.id ? "border-leaf-500 bg-leaf-50" : "border-slate-200 bg-white hover:border-leaf-300")}
                  >
                    <TestTubes className="mx-auto text-leaf-600" />
                    <span className="mt-1 block text-lg font-bold">
                      <Num>{k.id}</Num>
                    </span>
                    {log.some((l) => l.name === k.name) && <Check size={14} className="mx-auto text-leaf-600" />}
                  </button>
                ))}
              </div>
            </>
          )}
          <div className="flex flex-wrap gap-2">
            <Btn onClick={() => cur && run(cur.name, cur.co2)} disabled={!cur || bubbling}>
              <Play size={16} /> مرّر الغاز في رائق الكلس
            </Btn>
            <Btn variant="ghost" onClick={fresh}>
              <RotateCcw size={16} /> أنبوب جديد
            </Btn>
          </div>

          {log.length > 0 && (
            <div className="overflow-hidden rounded-2xl border border-leaf-200">
              <table className="w-full text-start text-[14.5px]">
                <thead className="bg-leaf-100 text-leaf-900">
                  <tr>
                    <th className="p-2.5 text-start">الغاز</th>
                    <th className="p-2.5 text-start">رائق الكلس</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-leaf-100 bg-white">
                  {log.map((l) => (
                    <tr key={l.name}>
                      <td className="p-2.5 font-semibold">{mode === "mystery" ? l.name : l.name}</td>
                      <td className={cn("p-2.5 font-bold", l.co2 ? "text-leaf-700" : "text-muted")}>{l.co2 ? "تعكّر + راسب أبيض" : "لا تغيّر"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {mode === "mystery" && (
        <div className="mt-5 space-y-3 rounded-3xl bg-sand-50 p-4 ring-1 ring-sand-200">
          <p className="font-bold text-ink">أي الجرار تحوي ثنائي أكسيد الكربون؟</p>
          <div className="flex flex-wrap gap-2">
            {mystery.map((k) => (
              <Btn key={k.id} variant={ans === k.id ? "primary" : "ghost"} onClick={() => setAns(k.id)}>
                الجرّة <Num>{k.id}</Num>
              </Btn>
            ))}
          </div>
          {ans && (
            <Feedback ok={mystery.find((m) => m.id === ans)!.co2}>
              {mystery.find((m) => m.id === ans)!.co2 ? (
                <>
                  صحيح! الغاز الذي عكّر رائق الكلس هو <Chem f="CO2" />. الجرّتان الأخريان (أكسجين ونيتروجين) لا تغيّران رائق الكلس.
                </>
              ) : (
                <>
                  هذه الجرّة تحوي {mystery.find((m) => m.id === ans)!.real} وهو لا يعكّر رائق الكلس. اختبر الجرار الثلاث وابحث عن التعكّر!
                </>
              )}
            </Feedback>
          )}
        </div>
      )}
    </Card>
  );
}

/* ---------------------------------------------------------------- ترتيب الخطوات */

const STEPS = [
  "نجهّز رائق الكلس صافياً شفافاً",
  "نمرّر الغاز المراد اختباره في رائق الكلس",
  "نراقب تعكّر الرائق وظهور راسب أبيض",
  "نستنتج أن الغاز هو ثنائي أكسيد الكربون",
];

function OrderSteps() {
  const { setFlag } = useLab();
  const order = useMemo(() => shuffle([0, 1, 2, 3]), []);
  const [done, setDone] = useState<number[]>([]);
  const [wrong, setWrong] = useState<number | null>(null);
  const finished = done.length === STEPS.length;
  useEffect(() => {
    if (finished) setFlag("co2-order", true);
  }, [finished, setFlag]);
  return (
    <Card>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <H3 icon={ListOrdered}>رتّب خطوات الكشف</H3>
        <EnrichTag />
      </div>
      <p className="mb-4 text-muted">اضغط على الخطوات بالترتيب الصحيح، من البداية حتى الاستنتاج:</p>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-2">
          {order.map((i) => {
            const used = done.includes(i);
            return (
              <button
                key={i}
                disabled={used}
                onClick={() => {
                  if (i === done.length) {
                    setDone((d) => [...d, i]);
                    setWrong(null);
                  } else {
                    setWrong(i);
                    setTimeout(() => setWrong(null), 600);
                  }
                }}
                className={cn(
                  "flex w-full items-center gap-3 rounded-2xl border-2 p-3 text-start font-semibold transition",
                  used ? "border-leaf-200 bg-leaf-50 text-slate-400" : "border-slate-200 bg-white hover:border-leaf-400",
                  wrong === i && "animate-shake border-clay-400 bg-clay-50",
                )}
              >
                {STEPS[i]}
              </button>
            );
          })}
        </div>
        <ol className="space-y-2 rounded-3xl bg-leaf-50 p-4 ring-1 ring-leaf-200">
          {STEPS.map((_, k) => (
            <li key={k} className={cn("flex items-center gap-3 rounded-2xl p-2.5 transition", done[k] !== undefined ? "bg-white shadow-sm" : "border-2 border-dashed border-leaf-200")}>
              <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-xl font-bold", done[k] !== undefined ? "bg-leaf-700 text-white" : "bg-leaf-100 text-leaf-400")}>
                <Num>{k + 1}</Num>
              </span>
              <span className="font-semibold text-ink">{done[k] !== undefined ? STEPS[done[k]] : ""}</span>
            </li>
          ))}
        </ol>
      </div>
      {finished && (
        <div className="mt-3">
          <Feedback ok>ترتيب علمي سليم: كاشف صافٍ ← تمرير الغاز ← مشاهدة التعكّر ← الاستنتاج.</Feedback>
        </div>
      )}
      <Btn variant="ghost" className="mt-3" onClick={() => setDone([])}>
        <RotateCcw size={15} /> من البداية
      </Btn>
    </Card>
  );
}

/* ---------------------------------------------------------------- إثراء: الإفراط */

function Excess() {
  const [t, setT] = useState(0);
  const milk = t < 10 ? 0 : t < 35 ? (t - 10) / 25 : t < 62 ? 1 : Math.max(0.04, 1 - (t - 62) / 28);
  const stage = t < 10 ? 0 : t < 62 ? 1 : 2;
  return (
    <Card>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <H3 icon={Microscope}>ماذا لو استمررنا بالتمرير طويلاً؟</H3>
        <EnrichTag>إثراء كيميائي</EnrichTag>
      </div>
      <p className="mb-4 leading-8 text-muted">
        مفاجأة: إذا استمر تمرير <Chem f="CO2" /> بكثرة يعود رائق الكلس <b>صافياً</b> من جديد! حرّك المؤشّر لتشاهد المراحل الثلاث.
      </p>
      <div className="grid items-start gap-6 lg:grid-cols-[1fr_1.1fr]">
        <Tube milk={milk} bubbling={t > 2 && t < 98} />
        <div className="space-y-4">
          <div>
            <input
              type="range"
              min={0}
              max={100}
              value={t}
              onChange={(e) => setT(Number(e.target.value))}
              aria-label="مدة تمرير الغاز"
              className="lab-range"
              style={{ ["--track-a" as string]: "#aedbe5", ["--track-b" as string]: "#2b7a50", ["--thumb" as string]: "#277088" }}
            />
            <div dir="ltr" className="mt-1 flex justify-between text-xs font-semibold text-muted">
              <span>قبل التمرير</span>
              <span>تمرير طويل جداً</span>
            </div>
          </div>
          <div className={cn("rounded-2xl border-2 p-4 leading-8 transition", stage === 1 ? "border-leaf-300 bg-white" : "border-lagoon-200 bg-lagoon-50")}>
            {stage === 0 && <p><b>المرحلة 0:</b> الرائق صافٍ — كاشف جاهز.</p>}
            {stage === 1 && (
              <>
                <p><b>المرحلة 1 — التعكّر:</b> يتفاعل <Chem f="CO2" /> مع الرائق فيتكوّن راسب أبيض من كربونات الكالسيوم.</p>
                <WordEq reactants={["رائق الكلس", "ثنائي أكسيد الكربون"]} products={["كربونات الكالسيوم (راسب)", "الماء"]} roles={false} />
              </>
            )}
            {stage === 2 && (
              <p>
                <b>المرحلة 2 — يعود صافياً:</b> فائض <Chem f="CO2" /> يحوّل الراسب إلى مادة تذوب في الماء (هيدروجين كربونات الكالسيوم).
              </p>
            )}
          </div>
          <div className="rounded-2xl bg-white p-3 text-center ring-1 ring-leaf-100">
            <p className="mb-1 text-xs font-bold text-muted">بالرموز (للاطلاع)</p>
            {stage !== 2 ? <Chem f="Ca(OH)2 + CO2 -> CaCO3 v + H2O" display /> : <Chem f="CaCO3 + CO2 + H2O -> Ca(HCO3)2" display />}
          </div>
        </div>
      </div>
      <Callout tone="tip" title="ولهذا نقول: «بضع» فقاعات" className="mt-4">
        للكشف المدرسي نمرّر كمية قليلة فنرى التعكّر بوضوح. الإفراط قد يُخفي النتيجة ويوهمنا بأن الغاز ليس ثنائي أكسيد الكربون!
      </Callout>
    </Card>
  );
}

export default function Co2Test() {
  return (
    <>
      <SectionHead
        icon={Beaker}
        kicker="ص 24 و29 · الكشف عن ثنائي أكسيد الكربون"
        title="كاشف الكلس: كيف نُمسك بثنائي أكسيد الكربون؟"
        tags={
          <>
            <Tag tone="white">مختبر تفاعلي</Tag>
            <Tag tone="white">تحدّي الغاز المجهول</Tag>
            <Tag tone="white">إثراء كيميائي</Tag>
          </>
        }
      >
        غاز بلا لون يصعب رؤيته… لكن رائق الكلس يفضحه! جرّب غازات مختلفة، ثم حاول أن تتعرّف على الغاز المجهول بين ثلاث جرار.
      </SectionHead>
      <TestLab />
      <OrderSteps />
      <Excess />
      <Card>
        <H3 icon={TestTube}>اختبر فهمك</H3>
        <div className="mt-4 space-y-4">
          <Choice
            prompt="كيف يُكشف عن غاز ثنائي أكسيد الكربون تجريبياً؟"
            options={["بإمراره في رائق الكلس فيتعكّر ويظهر راسب أبيض", "بإمراره في الماء فيتلوّن", "بتقريب عود ثقاب مشتعل فينفجر", "بشمّه لأن له رائحة نفّاذة"]}
            answer={0}
            cols={2}
            why="رائق الكلس هو الكاشف المعتمد: يتعكّر بوجود ثنائي أكسيد الكربون بسبب تكوّن راسب أبيض."
          />
          <Choice
            prompt={
              <>
                غازان: <Chem f="CO" /> و<Chem f="CO2" />. أيّهما يعكّر رائق الكلس؟
              </>
            }
            options={[<Chem key="a" f="CO" />, <Chem key="b" f="CO2" />, "كلاهما", "لا أحد منهما"]}
            answer={1}
            cols={4}
            why={
              <>
                ثنائي أكسيد الكربون <Chem f="CO2" /> وحده. أما أحادي أكسيد الكربون <Chem f="CO" /> فلا يعكّر رائق الكلس — وهو خطير لأنك لا تراه ولا تشمّه.
              </>
            }
          />
        </div>
        <p className="mt-4 text-sm text-muted">
          <BookTag p="29" label="سؤال الكتاب" /> وجدت إجابة السؤال الخامس: بإمرار الغاز في رائق الكلس وملاحظة التعكّر.
        </p>
      </Card>
    </>
  );
}
