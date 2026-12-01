import { useEffect, useState } from "react";
import { Brush, CircleDot, Eye, FlaskConical, Flame, Lightbulb, Lock, Plus, RotateCcw, Wind } from "lucide-react";
import { cn } from "@/utils/cn";
import { useLab } from "@/state";
import { FlameShape, Stage } from "@/components/art";
import { Choice } from "@/components/Choice";
import { BookQuote, BookTag, Btn, Callout, Card, Chem, H3, Ltr, Num, SectionHead, Tag } from "@/components/ui";

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const smooth = (e0: number, e1: number, x: number) => {
  const t = clamp((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};

/** موقد بنزن: air من 0 (مغلق) إلى 100 (مفتوح). */
export function BurnerScene({ air, plate, soot, label }: { air: number; plate: boolean; soot: number; label: string }) {
  const a = air / 100;
  const blue = smooth(0.4, 0.8, a);
  const yellow = 1 - smooth(0.25, 0.7, a);
  const shutter = 26 * (1 - a);
  return (
    <Stage viewBox="0 0 520 380" label={label}>
      <rect width="520" height="380" fill="#f4faf6" />
      <rect x="0" y="338" width="520" height="42" fill="url(#bench-g)" />
      <rect x="0" y="335" width="520" height="6" fill="#cdbb8f" />
      <ellipse cx="260" cy="338" rx="120" ry="6" fill="#0d2418" opacity="0.1" />

      {/* اللهب */}
      <g style={{ opacity: yellow, transition: "opacity .25s" }}>
        <FlameShape x={260} y={208} scale={1.28} fill="url(#flame-yellow-g)" glowColor="url(#glow-warm)" />
      </g>
      <g style={{ opacity: blue, transition: "opacity .25s" }}>
        <FlameShape x={260} y={208} scale={0.82} fill="url(#flame-blue-g)" glow={false} inner />
      </g>

      {/* الموقد */}
      <path d="M200 340Q200 322 260 322T320 340Z" fill="#4c5c55" />
      <rect x="246" y="206" width="28" height="118" rx="4" fill="url(#metal-g)" stroke="#8e9a95" />
      <rect x="241" y="258" width="38" height="38" rx="5" fill="#74837c" stroke="#55655e" />
      <rect x="254" y="264" width="12" height="26" rx="3" fill="#0d2418" />
      <rect x="250" y="263" width="20" height={shutter + 0.5} fill="#aeb9b4" stroke="#8e9a95" strokeWidth="0.8" />
      <path d="M246 322v-6h28v6" fill="none" stroke="#8e9a95" />
      <path d="M205 334H140Q120 334 120 312" fill="none" stroke="#55655e" strokeWidth="9" strokeLinecap="round" />
      <text x="105" y="298" fontSize="13" fontWeight="700" fill="#55655e" textAnchor="middle">غاز</text>

      {/* سهم الهواء */}
      <g style={{ opacity: a, transition: "opacity .25s" }}>
        <path d="M168 277H238" stroke="#4aa5bd" strokeWidth="4" strokeLinecap="round" strokeDasharray="6 8" className="animate-dash" />
        <path d="M236 268l12 9-12 9z" fill="#4aa5bd" />
        <text x="164" y="263" fontSize="13" fontWeight="700" fill="#277088" textAnchor="middle">هواء</text>
      </g>

      {/* صحن الخزف */}
      <g style={{ opacity: plate ? 1 : 0, transform: plate ? "translateY(0)" : "translateY(-34px)", transition: "all .5s ease" }}>
        <path d="M335 98L452 78" stroke="#55655e" strokeWidth="6" strokeLinecap="round" />
        <rect x="185" y="92" width="150" height="14" rx="7" fill="url(#ceramic-g)" stroke="#bfae86" strokeWidth="1.6" />
        <ellipse cx="260" cy="106" rx={14 + soot * 52} ry={3 + soot * 3.5} fill="#141414" opacity={soot} />
        <rect x="204" y="94" width="40" height="3" rx="1.5" fill="#fff" opacity="0.7" />
      </g>
      <text x="472" y="100" fontSize="13" fontWeight="700" fill="#55655e" textAnchor="middle" style={{ opacity: plate ? 1 : 0 }}>
        ملقط
      </text>
    </Stage>
  );
}

export default function Burner() {
  const { setFlag } = useLab();
  const [air, setAir] = useState(100);
  const [plate, setPlate] = useState(false);
  const [soot, setSoot] = useState(0);
  const [sawBlue, setSawBlue] = useState(true);
  const [sawYellow, setSawYellow] = useState(false);

  const a = air / 100;
  const state: "blue" | "mid" | "yellow" = a >= 0.66 ? "blue" : a > 0.4 ? "mid" : "yellow";

  useEffect(() => {
    if (state === "blue") setSawBlue(true);
    if (state === "yellow") setSawYellow(true);
  }, [state]);

  useEffect(() => {
    if (!plate || a >= 0.55) return;
    const t = setInterval(() => setSoot((s) => Math.min(1, s + (0.55 - a) * 0.045)), 120);
    return () => clearInterval(t);
  }, [plate, a]);

  const unlocked = sawBlue && sawYellow && soot >= 0.3;
  useEffect(() => {
    if (unlocked) setFlag("burner-lab", true);
  }, [unlocked, setFlag]);

  const reset = () => {
    setAir(100);
    setPlate(false);
    setSoot(0);
    setSawYellow(false);
  };

  const info = {
    blue: { color: "أزرق هادئ", plate: soot > 0.1 ? "عليه بقايا سابقة" : "نظيف", type: "احتراق تام", tone: "text-lagoon-700", prod: <Ltr><Chem f="CO2" /> + <Chem f="H2O" /></Ltr> },
    mid: { color: "أزرق مائل للأصفر", plate: soot > 0.1 ? "بدأت تظهر طبقة" : "يكاد يكون نظيفاً", type: "مرحلة انتقالية", tone: "text-sun-700", prod: <>تبدأ نواتج جديدة بالظهور</> },
    yellow: { color: "أصفر مضيء", plate: soot > 0.15 ? "طبقة سوداء (سخام)" : "ينتظر ترسّب السخام…", type: "احتراق غير تام", tone: "text-clay-600", prod: <><Chem f="CO" /> و/أو <Chem f="C" /> مع <Chem f="H2O" /></> },
  }[state];

  return (
    <>
      <SectionHead
        icon={FlaskConical}
        kicker="ص 26 · أجرّب وأستنتج: موقد بنزن"
        title="مختبر موقد بنزن: ماذا يفعل ثقب الهواء؟"
        tags={
          <>
            <Tag tone="white">الحالة (1) و(2)</Tag>
            <Tag tone="white">لهب + صحن خزف</Tag>
            <Tag tone="white">أسئلة الكتاب الأربعة</Tag>
          </>
        }
      >
        موقد بنزن في المخبر له ثقب فوق الصمام يسمح بدخول الهواء. أنت المتحكّم: افتح الثقب أو أغلقه جزئياً، ضع صحن الخزف فوق اللهب، وسجّل ما تراه.
      </SectionHead>

      <Card>
        <div className="grid gap-3 md:grid-cols-2">
          <BookQuote p="26">موقد بنزن في المخبر له ثقب فوق الصمام يسمح بدخول الهواء – صحن خزف.</BookQuote>
          <BookQuote p="26">
            أشعل الموقد كما في الحالة (1) وأضع فوق اللهب صحن الخزف، ماذا ألاحظ؟ ثم أغلق الثقب جزئياً في الحالة (2)، ماذا ألاحظ؟
          </BookQuote>
        </div>

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1.3fr_1fr]">
          <div className="space-y-3">
            <BurnerScene air={air} plate={plate} soot={soot} label="موقد بنزن بلهب يتغير لونه بحسب فتحة الهواء مع صحن خزف فوقه" />
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Tag tone={state === "blue" ? "lagoon" : "leaf"} icon={CircleDot}>
                {state === "blue" ? "الحالة (1): الثقب مفتوح" : state === "yellow" ? "الحالة (2): الثقب مغلق جزئياً" : "بين الحالتين"}
              </Tag>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border-2 border-lagoon-200 bg-lagoon-50 p-4">
              <p className="mb-2 flex items-center gap-2 font-bold text-ink">
                <Wind size={18} className="text-lagoon-600" /> فتحة الهواء
              </p>
              <input
                type="range"
                min={0}
                max={100}
                value={air}
                onChange={(e) => setAir(Number(e.target.value))}
                aria-label="فتحة الهواء في موقد بنزن"
                className="lab-range"
                style={{ ["--track-a" as string]: "#f6b21f", ["--track-b" as string]: "#4aa5bd", ["--thumb" as string]: "#277088" }}
              />
              <div dir="ltr" className="mt-1 flex justify-between text-xs font-semibold text-muted">
                <span>مغلق</span>
                <span>مفتوح كلياً</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <Btn size="sm" variant="ghost" onClick={() => setAir(100)}>
                  الحالة <Num>(1)</Num>: ثقب مفتوح
                </Btn>
                <Btn size="sm" variant="ghost" onClick={() => setAir(28)}>
                  الحالة <Num>(2)</Num>: أغلق جزئياً
                </Btn>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Btn variant={plate ? "soft" : "primary"} onClick={() => setPlate((p) => !p)}>
                <Plus size={16} /> {plate ? "ارفع صحن الخزف" : "ضع صحن الخزف فوق اللهب"}
              </Btn>
              <Btn variant="ghost" onClick={() => setSoot(0)} disabled={soot === 0}>
                <Brush size={16} /> امسح الصحن
              </Btn>
              <Btn variant="ghost" onClick={reset}>
                <RotateCcw size={16} /> أعد
              </Btn>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-sm">
              {[
                ["لون اللهب", info.color],
                ["صحن الخزف", info.plate],
                ["نوع الاحتراق", info.type],
              ].map(([k, v]) => (
                <div key={k} className="rounded-2xl bg-white p-3 ring-1 ring-leaf-100">
                  <p className="text-xs font-bold text-muted">{k}</p>
                  <p className={cn("font-bold", info.tone)}>{v}</p>
                </div>
              ))}
              <div className="rounded-2xl bg-white p-3 ring-1 ring-leaf-100">
                <p className="text-xs font-bold text-muted">النواتج</p>
                <p className={cn("font-bold", info.tone)}>{info.prod}</p>
              </div>
            </div>
            <p className="rounded-2xl bg-sand-50 p-3 text-sm leading-7 text-sand-700 ring-1 ring-sand-200">
              {!sawYellow
                ? "أغلق الثقب جزئياً (الحالة 2) وضع الصحن فوق اللهب، وانتظر لحظات."
                : soot < 0.3
                  ? "جيّد! ضع الصحن فوق اللهب الأصفر وانتظر حتى تتشكّل طبقة سوداء."
                  : "ممتاز! لاحظت الحالتين. أجب الآن عن أسئلة الكتاب أدناه."}
            </p>
          </div>
        </div>
      </Card>

      <Card>
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <H3 icon={Eye}>مرجع الشكل: الحالتان (1) و(2)</H3>
          <BookTag p="26" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <figure className="rounded-3xl border-2 border-lagoon-200 bg-lagoon-50 p-3">
            <BurnerScene air={100} plate soot={0} label="الحالة 1: لهب أزرق وصحن نظيف" />
            <figcaption className="mt-2 text-center font-bold text-lagoon-700">
              (<Num>1</Num>) لهب أزرق — الصحن نظيف
            </figcaption>
          </figure>
          <figure className="rounded-3xl border-2 border-sun-200 bg-sun-50 p-3">
            <BurnerScene air={22} plate soot={0.95} label="الحالة 2: لهب أصفر وطبقة سوداء على الصحن" />
            <figcaption className="mt-2 text-center font-bold text-sun-700">
              (<Num>2</Num>) لهب أصفر — طبقة سوداء على الصحن
            </figcaption>
          </figure>
        </div>
      </Card>

      <Card>
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <H3 icon={Lightbulb}>أسئلة الكتاب الأربعة</H3>
          <BookTag p="26" label="أجرّب وأستنتج" />
        </div>
        {!unlocked ? (
          <p className="flex items-center gap-2 rounded-2xl bg-sand-100 p-3 text-sand-700">
            <Lock size={16} /> جرّب الحالتين وشاهد الطبقة السوداء على الصحن في الحالة (2) لتفتح الأسئلة.
          </p>
        ) : (
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="space-y-2">
              <BookQuote p="26">أميّز لون اللهب في كل من الحالتين (1) و(2).</BookQuote>
              <Choice
                bare
                cols={1}
                options={[
                  <span key="1">
                    الحالة <Num>1</Num>: أزرق — الحالة <Num>2</Num>: أصفر
                  </span>,
                  <span key="2">
                    الحالة <Num>1</Num>: أصفر — الحالة <Num>2</Num>: أزرق
                  </span>,
                  <span key="3">اللهب في الحالتين بنفس اللون</span>,
                ]}
                answer={0}
                why="صحيح: الثقب مفتوح ← لهب أزرق (الحالة 1)، والثقب مغلق جزئياً ← لهب أصفر (الحالة 2)."
              />
            </div>
            <div className="space-y-2">
              <BookQuote p="26">أفسّر سبب تغيّر لون اللهب.</BookQuote>
              <Choice
                bare
                cols={1}
                options={["إغلاق الثقب يقلل دخول الهواء (الأكسجين) فيتغيّر اللهب إلى أصفر", "زادت كمية الوقود فقط", "تغيّر لون الصحن", "صار الموقد أبرد"]}
                answer={0}
                why="التفسير: قلّة الهواء تعني قلّة الأكسجين، فيتغيّر نمط الاحتراق ولون اللهب."
              />
            </div>
            <div className="space-y-2">
              <BookQuote p="26">أفسّر تشكّل طبقة سوداء على صحن الخزف في الحالة (2).</BookQuote>
              <Choice
                bare
                cols={1}
                options={["ترسّب دقائق الكربون (السخام) الناتجة عن الاحتراق غير التام", "تكاثف بخار الماء", "صدأ الصحن", "ذوبان الخزف"]}
                answer={0}
                why={
                  <>
                    مع نقص الأكسجين لا يحترق كل الكربون في الوقود فيتحرّر على شكل دقائق سوداء (سخام) <Chem f="C" /> تترسب على الصحن البارد.
                  </>
                }
              />
            </div>
            <div className="space-y-2">
              <BookQuote p="26">أقارن نواتج الاحتراق بين الحالة (1) والحالة (2).</BookQuote>
              <Choice
                bare
                cols={1}
                options={[
                  <span key="1">
                    (<Num>1</Num>): ثنائي أكسيد الكربون والماء — (<Num>2</Num>): أحادي أكسيد الكربون و/أو كربون مع الماء
                  </span>,
                  <span key="2">
                    (<Num>1</Num>): كربون فقط — (<Num>2</Num>): ماء فقط
                  </span>,
                  <span key="3">النواتج واحدة في الحالتين</span>,
                ]}
                answer={0}
                why={<>في الاحتراق التام (الحالة 1) ينتج <Chem f="CO2" /> والماء؛ وفي غير التام (الحالة 2) ينتج <Chem f="CO" /> السام و/أو الكربون (السخام) إلى جانب الماء.</>}
              />
            </div>
          </div>
        )}
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Callout tone="enrich" title="لماذا اللهب الأصفر مضيء؟">
          جسيمات الكربون الصغيرة (السخام) تسخن في اللهب حتى تتوهج فتعطي الضوء الأصفر — مثل جمرة صغيرة. أما اللهب الأزرق فلا سخام فيه فيكون خافتاً.
        </Callout>
        <Callout tone="enrich" title="اللهب الأزرق أكثر حرارة">
          عند الاحتراق التام تتحرر طاقة أكبر. لذلك نفتح ثقب الهواء حين نريد تسخيناً قوياً ونظيفاً، ونتجنّب اللهب الأصفر الذي يُسوّد الأواني.
        </Callout>
      </div>
      <p className="flex items-center gap-2 text-sm text-muted">
        <Flame size={14} /> بعد أن لاحظت الحالتين، تعمّق في مقارنة التام وغير التام في المحطة التالية.
      </p>
    </>
  );
}
