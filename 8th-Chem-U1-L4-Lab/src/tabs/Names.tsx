import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Award, ChevronLeft, Factory, Hash, RotateCcw, Tags } from "lucide-react";
import { cn } from "@/utils/cn";
import { useLab } from "@/state";
import { AtomBall, Stage } from "@/components/art";
import { Choice } from "@/components/Choice";
import { BookTag, Btn, Callout, Card, Chem, EnrichTag, Feedback, H3, Num, SectionHead, Segmented, Tag, Tex } from "@/components/ui";

interface Metal {
  id: string;
  sym: string;
  base: string;
  roman?: string;
  v: number;
}
interface NonMetal {
  id: string;
  sym: string;
  stem: string;
  elem: string;
  v: number;
}

const METALS: Metal[] = [
  { id: "na", sym: "Na", base: "الصوديوم", v: 1 },
  { id: "mg", sym: "Mg", base: "المغنزيوم", v: 2 },
  { id: "ca", sym: "Ca", base: "الكالسيوم", v: 2 },
  { id: "zn", sym: "Zn", base: "الزنك", v: 2 },
  { id: "al", sym: "Al", base: "الألمنيوم", v: 3 },
  { id: "fe2", sym: "Fe", base: "الحديد", roman: "II", v: 2 },
  { id: "fe3", sym: "Fe", base: "الحديد", roman: "III", v: 3 },
];
const NONMETALS: NonMetal[] = [
  { id: "o", sym: "O", stem: "أكسيد", elem: "الأكسجين", v: 2 },
  { id: "s", sym: "S", stem: "كبريتيد", elem: "الكبريت", v: 2 },
  { id: "cl", sym: "Cl", stem: "كلوريد", elem: "الكلور", v: 1 },
];

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
const sub = (n: number) => (n > 1 ? String(n) : "");

function nameOf(m: Metal, n: NonMetal): ReactNode {
  return (
    <>
      {n.stem} {m.base}
      {m.roman && (
        <>
          {" "}
          <bdi dir="ltr" className="num">
            {m.roman}
          </bdi>
        </>
      )}
    </>
  );
}

function Balls({ sym, n }: { sym: string; n: number }) {
  return (
    <div className="inline-block align-middle" style={{ width: Math.max(1, n) * 46 + 12 }}>
      <Stage viewBox={`0 0 ${Math.max(1, n) * 52 + 12} 56`} label={`${n} ذرات من ${sym}`}>
        <rect width={Math.max(1, n) * 52 + 12} height="56" fill="#f6fbf8" />
        {Array.from({ length: n }).map((_, i) => (
          <AtomBall key={i} x={32 + i * 52} y={28} el={sym} r={20} />
        ))}
      </Stage>
    </div>
  );
}

function Factory_() {
  const { setFlag } = useLab();
  const [mi, setMi] = useState("mg");
  const [ni, setNi] = useState("o");
  const [step, setStep] = useState(0);
  const [made, setMade] = useState<string[]>([]);
  const m = METALS.find((x) => x.id === mi)!;
  const n = NONMETALS.find((x) => x.id === ni)!;

  const calc = useMemo(() => {
    const a = n.v; // اشتراك الفلز
    const b = m.v; // اشتراك اللافلز
    const g = gcd(a, b);
    return { a, b, g, fa: a / g, fb: b / g };
  }, [m, n]);

  const final = `${m.sym}${sub(calc.fa)}${n.sym}${sub(calc.fb)}`;
  const steps: { t: ReactNode; math: string }[] = [
    { t: "أكتب رمز الفلز ثم رمز اللافلز.", math: `\\mathrm{${m.sym}}\\quad\\mathrm{${n.sym}}` },
    { t: "أضع التكافؤ فوق كل رمز.", math: `\\overset{${m.v}}{\\mathrm{${m.sym}}}\\quad\\overset{${n.v}}{\\mathrm{${n.sym}}}` },
    {
      t: "أبدّل التكافؤين (تكافؤ كل عنصر يصبح عدد ذرّات العنصر الآخر).",
      math: `\\mathrm{${m.sym}}_{${calc.a}}\\mathrm{${n.sym}}_{${calc.b}}`,
    },
    {
      t: calc.g > 1 ? "أختصر الرقمين بقسمتهما على القاسم المشترك." : "لا يوجد قاسم مشترك أكبر من 1، فلا اختصار.",
      math:
        calc.g > 1
          ? `\\mathrm{${m.sym}}_{${calc.a}}\\mathrm{${n.sym}}_{${calc.b}}\\;\\xrightarrow{\\;\\div ${calc.g}\\;}\\;\\mathrm{${m.sym}}_{${calc.fa}}\\mathrm{${n.sym}}_{${calc.fb}}`
          : `\\mathrm{${m.sym}}_{${calc.a}}\\mathrm{${n.sym}}_{${calc.b}}`,
    },
    { t: "أكتب الصيغة النهائية دون الرقم 1، وأتأكد من التعادل.", math: `(+${m.v})\\times ${calc.fa} \\;+\\; (-${n.v})\\times ${calc.fb} \\;=\\; ${m.v * calc.fa - n.v * calc.fb}` },
  ];

  const key = `${mi}-${ni}`;
  const done = step === steps.length - 1;
  useEffect(() => {
    if (done) {
      setMade((a) => (a.includes(key) ? a : [...a, key]));
    }
  }, [done, key]);
  useEffect(() => {
    setFlag("names-count", made.length);
  }, [made, setFlag]);

  const chip = (active: boolean, onClick: () => void, children: ReactNode) => (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-2 rounded-2xl border-2 px-3.5 py-2 font-bold transition hover:-translate-y-0.5",
        active ? "border-leaf-600 bg-leaf-700 text-white shadow-md" : "border-slate-200 bg-white text-ink hover:border-leaf-300",
      )}
    >
      {children}
    </button>
  );

  return (
    <Card>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <H3 icon={Factory}>مصنع المركّبات الثنائية</H3>
        <BookTag p="25" label="اشتقاق الصيغة" />
        <EnrichTag />
      </div>
      <p className="mb-5 leading-8 text-muted">
        اختر فلزاً ولافلزاً وشاهد كيف نستنتج <b>الصيغة</b> من تكافؤيهما، وكيف نركّب <b>الاسم</b>. هذه هي المهارة التي استخدمناها لاستنتاج <Chem f="MgO" /> في
        تجربة المغنزيوم.
      </p>
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="space-y-4">
          <div>
            <p className="mb-2 text-sm font-bold text-muted">1) اختر الفلز (التكافؤ بين قوسين):</p>
            <div className="flex flex-wrap gap-2">
              {METALS.map((x) =>
                chip(
                  x.id === mi,
                  () => {
                    setMi(x.id);
                    setStep(0);
                  },
                  <>
                    <Chem f={x.sym} />
                    <span className={cn("rounded-lg px-1.5 text-xs", x.id === mi ? "bg-white/25" : "bg-leaf-100 text-leaf-800")}>
                      <Num>{x.v}</Num>
                    </span>
                    {x.roman && <span className="text-xs opacity-80"><Num>{x.roman}</Num></span>}
                  </>,
                ),
              )}
            </div>
          </div>
          <div>
            <p className="mb-2 text-sm font-bold text-muted">2) اختر اللافلز:</p>
            <div className="flex flex-wrap gap-2">
              {NONMETALS.map((x) =>
                chip(
                  x.id === ni,
                  () => {
                    setNi(x.id);
                    setStep(0);
                  },
                  <>
                    <Chem f={x.sym} />
                    <span className="text-sm">{x.elem}</span>
                    <span className={cn("rounded-lg px-1.5 text-xs", x.id === ni ? "bg-white/25" : "bg-leaf-100 text-leaf-800")}>
                      <Num>{x.v}</Num>
                    </span>
                  </>,
                ),
              )}
            </div>
          </div>
          <ol className="space-y-2">
            {steps.slice(0, step + 1).map((s, i) => (
              <li key={`${key}-${i}`} className="animate-pop flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-leaf-100">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-leaf-700 text-sm font-bold text-white">
                  <Num>{i + 1}</Num>
                </span>
                <p className="min-w-0 flex-1 text-[15px] leading-7 text-ink">{s.t}</p>
                <div className="shrink-0 rounded-xl bg-leaf-50 px-2.5 py-1">
                  <Tex m={s.math} />
                </div>
              </li>
            ))}
          </ol>
          <div className="flex flex-wrap gap-2">
            {!done ? (
              <Btn onClick={() => setStep(step + 1)}>
                الخطوة التالية <ChevronLeft size={16} />
              </Btn>
            ) : (
              <Btn variant="ghost" onClick={() => setStep(0)}>
                <RotateCcw size={15} /> أعد الخطوات
              </Btn>
            )}
            {!done && (
              <Btn variant="soft" onClick={() => setStep(steps.length - 1)}>
                اعرض النتيجة
              </Btn>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-3xl bg-gradient-to-b from-leaf-50 to-white p-5 text-center ring-1 ring-leaf-200">
            <p className="mb-2 text-sm font-bold text-muted">المركّب الناتج</p>
            {done ? (
              <div className="animate-pop space-y-2">
                <p className="text-4xl font-bold text-leaf-800">
                  <Chem f={final} />
                </p>
                <p className="text-xl font-bold text-ink">{nameOf(m, n)}</p>
              </div>
            ) : (
              <p className="py-6 text-lg font-semibold text-leaf-400">أكمل الخطوات لتظهر الصيغة والاسم…</p>
            )}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3" dir="ltr">
              <Balls sym={m.sym} n={calc.fa} />
              <span className="text-xl font-bold text-leaf-600">+</span>
              <Balls sym={n.sym} n={calc.fb} />
            </div>
            <p className="mt-2 text-xs text-muted">نسبة الذرّات في المركّب: <Num>{calc.fa} : {calc.fb}</Num></p>
          </div>
          <div className="rounded-3xl bg-sun-50 p-4 ring-1 ring-sun-200">
            <p className="mb-2 flex items-center gap-2 font-bold text-sun-800">
              <Award size={18} /> مجموعتك من المركّبات (<Num>{made.length}</Num>)
            </p>
            <div className="flex flex-wrap gap-2">
              {made.length === 0 && <span className="text-sm text-muted">لم تصنع شيئاً بعد.</span>}
              {made.map((k) => {
                const [a, b] = k.split("-");
                const mm = METALS.find((x) => x.id === a)!;
                const nn = NONMETALS.find((x) => x.id === b)!;
                const f = `${mm.sym}${sub(nn.v / gcd(nn.v, mm.v))}${nn.sym}${sub(mm.v / gcd(nn.v, mm.v))}`;
                return (
                  <span key={k} className="animate-pop inline-flex items-center gap-2 rounded-xl bg-white px-2.5 py-1 text-sm font-semibold ring-1 ring-sun-200">
                    <Chem f={f} /> <span className="text-muted">{nameOf(mm, nn)}</span>
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

function Oxides() {
  const [k, setK] = useState<"1" | "2">("2");
  return (
    <Card>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <H3 icon={Hash}>متى نقول «أحادي» و«ثنائي»؟</H3>
        <BookTag p="27" label="CO و CO₂ في الكتاب" />
      </div>
      <p className="mb-4 leading-8 text-muted">
        الكربون والأكسجين يكوّنان مركّبين مختلفين! لنميّز بينهما نضيف بادئة عددية: <b>أحادي</b> (ذرة أكسجين واحدة) أو <b>ثنائي</b> (ذرتان).
      </p>
      <Segmented
        value={k}
        onChange={setK}
        options={[
          { id: "1", label: "ذرة أكسجين واحدة" },
          { id: "2", label: "ذرتا أكسجين" },
        ]}
      />
      <div key={k} className="animate-pop mt-4 grid items-center gap-4 rounded-3xl bg-gradient-to-b from-leaf-50 to-white p-5 ring-1 ring-leaf-100 md:grid-cols-[1fr_auto_1fr]">
        <div className="text-center" dir="ltr">
          <Balls sym="C" n={1} />
          <span className="mx-2 text-lg font-bold text-leaf-600">+</span>
          <Balls sym="O" n={Number(k)} />
        </div>
        <div className="text-center text-2xl font-bold text-leaf-700">←</div>
        <div className="text-center">
          <p className="text-3xl font-bold text-leaf-800">
            <Chem f={k === "1" ? "CO" : "CO2"} />
          </p>
          <p className="text-lg font-bold text-ink">{k === "1" ? "أحادي أكسيد الكربون" : "ثنائي أكسيد الكربون"}</p>
          <p className={cn("text-sm font-semibold", k === "1" ? "text-clay-600" : "text-lagoon-700")}>
            {k === "1" ? "ناتج الاحتراق غير التام — سام جداً" : "ناتج الاحتراق التام — يعكّر رائق الكلس"}
          </p>
        </div>
      </div>
      <Callout tone="tip" title="لماذا لا نقول «أحادي أكسيد المغنزيوم»؟" className="mt-4">
        لأن المغنزيوم والأكسجين يكوّنان مركّباً واحداً فقط (<Chem f="MgO" />)، فلا حاجة للبادئة. البادئة العددية تُستعمل حين يكوّن العنصران أكثر من مركّب.
      </Callout>
    </Card>
  );
}

export default function Names() {
  const [done, setDone] = useState(0);
  return (
    <>
      <SectionHead
        icon={Tags}
        kicker="جسر من الدرس الثالث · تسمية المركّبات وصيغها"
        title="مصنع الأسماء والصيغ: من التكافؤ إلى الاسم"
        tags={
          <>
            <Tag tone="white">تكافؤ ← صيغة</Tag>
            <Tag tone="white">اللافلز + «يد»</Tag>
            <Tag tone="white">الرقم الروماني</Tag>
          </>
        }
      >
        في هذا الدرس قرأنا أسماء مثل «أكسيد المغنزيوم» و«كبريتيد الحديد II» و«أكسيد الزنك». كيف تُبنى هذه الأسماء؟ وكيف نكتب صيغها؟ هنا تفتح المصنع.
      </SectionHead>

      <Card>
        <H3 icon={Tags}>قواعد التسمية في ثلاث جمل</H3>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl border border-leaf-200 bg-gradient-to-b from-white to-leaf-50 p-4">
            <p className="mb-2 font-bold text-leaf-900">1) المركّب الثنائي</p>
            <p className="leading-8 text-muted">يتكوّن من عنصرين فقط: فلز ولافلز، مثل MgO وZnS.</p>
          </div>
          <div className="rounded-3xl border border-leaf-200 bg-gradient-to-b from-white to-leaf-50 p-4">
            <p className="mb-2 font-bold text-leaf-900">2) الاسم</p>
            <p className="leading-8 text-muted">
              نبدأ باسم اللافلز بتحويل نهايته إلى «يد»: أكسجين ← <b>أكسيد</b>، كبريت ← <b>كبريتيد</b>، ثم نذكر اسم الفلز.
            </p>
          </div>
          <div className="rounded-3xl border border-leaf-200 bg-gradient-to-b from-white to-leaf-50 p-4">
            <p className="mb-2 font-bold text-leaf-900">3) الرقم الروماني</p>
            <p className="leading-8 text-muted">
              نكتبه بعد الفلز الذي له أكثر من تكافؤ (كالحديد: <Num>II</Num> أو <Num>III</Num>)، ولا نكتبه للمغنزيوم والزنك لأن تكافؤهما ثابت.
            </p>
          </div>
        </div>
      </Card>

      <Factory_ />
      <Oxides />

      <Card>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <H3 icon={Award}>اختبار سريع</H3>
          <span className="rounded-full bg-leaf-100 px-3 py-1 text-sm font-bold text-leaf-800">
            أنجزت <Num>{done}</Num> من <Num>3</Num>
          </span>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          <Choice
            prompt="ما صيغة أكسيد الزنك (تكافؤ الزنك 2)؟"
            cols={1}
            options={[
              <Chem key="a" f="ZnO" />,
              <Chem key="b" f="Zn2O" />,
              <Chem key="c" f="ZnO2" />,
              <Chem key="d" f="Zn2O2" />,
            ]}
            answer={0}
            onCorrect={() => setDone((d) => d + 1)}
            why="تكافؤ الزنك 2 وتكافؤ الأكسجين 2، فالنسبة 2:2 تُختصر إلى 1:1 فنكتب ZnO."
          />
          <Choice
            prompt={
              <>
                ما اسم <Chem f="FeS" /> الذي فيه الحديد ثنائي التكافؤ؟
              </>
            }
            cols={1}
            options={["أكسيد الحديد II", "كبريتيد الحديد II", "كبريتيد الحديد III", "كبريتيد الزنك"]}
            answer={1}
            onCorrect={() => setDone((d) => d + 1)}
            why="اللافلز كبريت ← كبريتيد، والفلز حديد ثنائي التكافؤ ← الحديد II."
          />
          <Choice
            prompt="لماذا نكتب الرقم الروماني بعد «الحديد»؟"
            cols={1}
            options={["لأن للحديد أكثر من تكافؤ ويجب تحديد أيّها", "لأنه فلز ثقيل", "لأنه لا يتفاعل مع الأكسجين", "للزينة فقط"]}
            answer={0}
            onCorrect={() => setDone((d) => d + 1)}
            why="الرقم الروماني يبيّن التكافؤ المستعمل في المركّب، فـ«الحديد II» غير «الحديد III»."
          />
        </div>
        {done === 3 && (
          <div className="mt-4">
            <Feedback ok>ممتاز! أصبحت تقرأ أسماء المركّبات الثنائية وتكتب صيغها بثقة.</Feedback>
          </div>
        )}
      </Card>
    </>
  );
}
