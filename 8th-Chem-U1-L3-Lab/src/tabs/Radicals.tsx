import { useState } from "react";
import { Hexagon, Scissors, RotateCcw, EyeOff, Eye } from "lucide-react";
import { Ball, BallDefs, RadicalSvg } from "@/components/art";
import { Callout, Lab, MiniQuiz, SectionTitle, SubTitle, Tag, Triage } from "@/components/ui";
import { C, M, MB, P, Rich } from "@/lib/tex";
import { RADICAL_TABLE, sp } from "@/data/chem";
import { cn } from "@/utils/cn";

const minus = (v: number) => `${v === 1 ? "" : v}−`;
const CHARGE_LABEL: Record<string, string> = {
  NO3: minus(1),
  HCOO: minus(1),
  SO4: minus(2),
  CH3COO: minus(1),
  CO3: minus(2),
  OH: minus(1),
  PO4: minus(3),
  NH4: "+",
};

/* ---------------------------------------------------------------------------
   مختبر التأيّن: الجذر يبقى وحدة واحدة
   ------------------------------------------------------------------------ */
type Ioniz = {
  id: string;
  ce: string;
  ar: string;
  cat: "H" | "Na" | "NH4";
  n: number;
  rad: string;
  v: number;
  eq: string;
};

const IONIZ: Ioniz[] = [
  { id: "HNO3", ce: "HNO3", ar: "حمض النتريك", cat: "H", n: 1, rad: "NO3", v: 1, eq: "HNO3 -> H+ + NO3-" },
  { id: "H2SO4", ce: "H2SO4", ar: "حمض الكبريت", cat: "H", n: 2, rad: "SO4", v: 2, eq: "H2SO4 -> 2H+ + SO4^2-" },
  { id: "H3PO4", ce: "H3PO4", ar: "حمض الفوسفور", cat: "H", n: 3, rad: "PO4", v: 3, eq: "H3PO4 -> 3H+ + PO4^3-" },
  { id: "NaOH", ce: "NaOH", ar: "هيدروكسيد الصوديوم", cat: "Na", n: 1, rad: "OH", v: 1, eq: "NaOH -> Na+ + OH-" },
  { id: "NH4OH", ce: "NH4OH", ar: "هيدروكسيد الأمونيوم", cat: "NH4", n: 1, rad: "OH", v: 1, eq: "NH4OH -> NH4+ + OH-" },
];

function IonizationLab() {
  const [id, setId] = useState("H2SO4");
  const [split, setSplit] = useState(false);
  const [guess, setGuess] = useState<number | null>(null);
  const c = IONIZ.find((x) => x.id === id)!;
  const radX = split ? 425 : 355;
  const catX = split ? 100 : 240;
  const catY = (i: number) => 140 + (i - (c.n - 1) / 2) * 52;

  const pick = (k: string) => {
    setId(k);
    setSplit(false);
    setGuess(null);
  };

  const catIon = c.cat === "NH4" ? "NH4^+" : `${c.cat}^+`;

  return (
    <Lab title="مختبر التأيّن: من أين تأتي الجذور؟" hint="فكّك المركّب وراقب ما يبقى متماسكًا">
      <div className="mb-3"><Tag kind="book">ألاحظ معادلات التأيّن الآتية · ص20</Tag></div>
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="اختر المركّب">
        {IONIZ.map((x) => (
          <button key={x.id} type="button" aria-pressed={id === x.id} onClick={() => pick(x.id)} className="chip">
            <C f={x.ce} /> <span className="hidden sm:inline">{x.ar}</span>
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-white via-leaf-50 to-pos-50/40 ring-1 ring-leaf-100">
        <svg viewBox="0 0 540 280" className="diagram w-full" role="img" aria-label="تفكّك المركّب إلى أيونات">
          <BallDefs />
          {/* خطوط الربط قبل التفكّك */}
          {Array.from({ length: c.n }).map((_, i) => (
            <line
              key={i}
              x1={catX}
              y1={catY(i)}
              x2={radX - 62}
              y2={140}
              stroke="#9fb0a5"
              strokeWidth={5}
              strokeLinecap="round"
              strokeDasharray="2 9"
              style={{ opacity: split ? 0 : 1, transition: "opacity .5s" }}
            />
          ))}
          {/* الأيونات الموجبة */}
          {Array.from({ length: c.n }).map((_, i) => (
            <g key={i} style={{ transform: `translate(${catX}px, ${catY(i)}px)`, transition: `transform 1s cubic-bezier(.25,.8,.25,1) ${i * 0.07}s` }}>
              {c.cat === "NH4" ? (
                <RadicalSvg id="NH4" chargeLabel="+" x={-62} y={-52} width={124} height={104} capsule animate={false} />
              ) : (
                <>
                  <Ball x={0} y={0} r={c.cat === "H" ? 21 : 29} el={c.cat} fs={c.cat === "H" ? 20 : 22} fillId={split ? "ball-pos" : undefined} />
                  <g style={{ opacity: split ? 1 : 0, transition: "opacity .6s .5s" }}>
                    <circle cx={c.cat === "H" ? 17 : 24} cy={c.cat === "H" ? -17 : -22} r={11} fill="#2f86a3" stroke="#fff" strokeWidth={2} />
                    <text x={c.cat === "H" ? 17 : 24} y={c.cat === "H" ? -17 : -22} textAnchor="middle" dominantBaseline="central" fontFamily="KaTeX_Main" fontSize={13} fontWeight={700} fill="#fff">+</text>
                  </g>
                </>
              )}
            </g>
          ))}
          {/* الجذر */}
          <g style={{ transform: `translate(${radX}px, 140px)`, transition: "transform 1s cubic-bezier(.25,.8,.25,1)" }}>
            <RadicalSvg id={c.rad} chargeLabel={CHARGE_LABEL[c.rad]} x={-95} y={-86} width={190} height={172} animate />
          </g>
          {/* سهم التفكّك */}
          <g style={{ opacity: split ? 1 : 0, transition: "opacity .5s .4s" }}>
            <path d="M300 250h-50" stroke="#8ea096" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M255 244l-9 6 9 6" fill="none" stroke="#8ea096" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M310 250h50" stroke="#8ea096" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M355 244l9 6-9 6" fill="none" stroke="#8ea096" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-[1fr_1fr]">
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn btn-primary" onClick={() => setSplit((s) => !s)}>
              {split ? <><RotateCcw size={16} /> أعد التركيب</> : <><Scissors size={16} /> فكّك المركّب</>}
            </button>
          </div>
          <div className="rounded-2xl bg-white p-3 ring-1 ring-leaf-100">
            <div className="mb-1 text-center text-[0.82rem] font-semibold text-muted">معادلة التأيّن (من اليسار إلى اليمين)</div>
            <MB t={split ? `\\ce{${c.eq}}` : `\\ce{${c.ce}}`} />
          </div>
        </div>

        <div className="rounded-2xl bg-white p-4 ring-1 ring-leaf-100">
          <div className="mb-2 text-[1rem] font-bold text-leaf-800">مهام الكتاب الثلاث</div>
          <ol className="space-y-2.5 text-[0.98rem] leading-[1.9]">
            <li className="flex items-start gap-2">
              <span className="num mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-leaf-600 text-[0.8rem] font-bold text-white">1</span>
              <span>
                <strong>الأيونات الناتجة:</strong>{" "}
                {split ? (
                  <span className="fade-up inline-flex flex-wrap items-center gap-2">
                    <span className="rounded-lg bg-pos-100 px-2 py-0.5 text-pos-700"><C f={`${c.n > 1 ? c.n : ""}${catIon}`} /></span>
                    <span className="rounded-lg bg-neg-100 px-2 py-0.5 text-neg-700"><C f={`${c.rad}^${c.v === 1 ? "" : c.v}-`} /></span>
                  </span>
                ) : (
                  <span className="text-muted">فكّك المركّب أولًا</span>
                )}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="num mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-leaf-600 text-[0.8rem] font-bold text-white">2</span>
              <span>
                <strong>المجموعة الذرّية (الجذر):</strong>{" "}
                {split ? <span className="fade-up"><C f={`${c.rad}^${c.v === 1 ? "" : c.v}-`} /> — بقيت متماسكة داخل الكبسولة المنقّطة</span> : <span className="text-muted">—</span>}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="num mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-leaf-600 text-[0.8rem] font-bold text-white">3</span>
              <span className="w-full">
                <strong>تكافؤ الجذر:</strong>
                <span className="mt-1.5 flex flex-wrap items-center gap-2">
                  {[1, 2, 3].map((v) => (
                    <button
                      key={v}
                      type="button"
                      disabled={!split}
                      onClick={() => setGuess(v)}
                      className={cn(
                        "num h-10 w-10 rounded-xl border-2 text-[1.15rem] font-bold transition disabled:opacity-40",
                        guess === v ? (v === c.v ? "border-leaf-500 bg-leaf-100 text-leaf-800" : "shake border-neg-400 bg-neg-50 text-neg-700") : "border-leaf-200 bg-white hover:bg-leaf-50"
                      )}
                    >
                      {v}
                    </button>
                  ))}
                  {guess !== null && (
                    <span className={cn("fade-up text-[0.92rem] font-semibold", guess === c.v ? "text-leaf-700" : "text-neg-600")}>
                      {guess === c.v ? "صحيح: تكافؤ الجذر = شحنته" : "تلميح: انظر إلى شحنة الجذر"}
                    </span>
                  )}
                </span>
              </span>
            </li>
          </ol>
        </div>
      </div>

      {split && (
        <div className="fade-up mt-4 rounded-2xl bg-leaf-50 p-4 text-[1rem] leading-[1.95] text-leaf-900 ring-1 ring-leaf-200">
          <Rich>{c.cat === "H" ? `خرج من الحمض **${c.n}** من أيونات الهيدروجين الموجبة، وبقي الجذر $ce:${c.rad}^${c.v === 1 ? "" : c.v}-$ كوحدة واحدة. لاحظ أن عدد $H^+$ الخارجة يساوي تكافؤ الجذر ($${c.n}$)، فيتعادل المجموع: $(+1)\\times ${c.n}+(-${c.v})=0$.` : `خرج من الأساس الأيون الموجب $ce:${catIon}$ وبقي الجذر $ce:OH^-$ كوحدة واحدة، وتكافؤه $1$. ${c.cat === "NH4" ? "ولاحظ أن **الأمونيوم نفسه جذر**: خرج كوحدة موجبة متماسكة." : ""}`}</Rich>
        </div>
      )}
    </Lab>
  );
}

/* ---------------------------------------------------------------------------
   جدول الجذور (ص21) + معرض الجذور
   ------------------------------------------------------------------------ */
function RadicalGallery() {
  const [hide, setHide] = useState(false);
  const [shown, setShown] = useState<string[]>([]);
  const toggle = (id: string) => setShown((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  return (
    <Lab title="معرض الجذور الثمانية: نموذج كل جذر" hint="فعّل «الاختبار الذاتي» لتُخفى الصيغة والتكافؤ">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <Tag kind="book">جدول الجذور الكيميائية وتكافؤاتها · ص21</Tag>
        <button type="button" onClick={() => { setHide((h) => !h); setShown([]); }} className="btn btn-soft">
          {hide ? <><Eye size={16} /> أظهر الكل</> : <><EyeOff size={16} /> اختبار ذاتي</>}
        </button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {RADICAL_TABLE.map((r, i) => {
          const s = sp(r.id);
          const atoms = Object.values(s.atoms).reduce((a, b) => a + b, 0);
          const covered = hide && !shown.includes(r.id);
          return (
            <button
              key={r.id}
              type="button"
              onClick={() => hide && toggle(r.id)}
              className="fade-up group card relative flex flex-col items-center gap-1 overflow-hidden p-3 text-center transition hover:-translate-y-1 hover:shadow-lift"
              style={{ animationDelay: `${i * 50}ms` }}
              aria-label={`جذر ${r.ar}`}
            >
              <div className="h-[110px] w-full"><RadicalSvg id={r.id} chargeLabel={CHARGE_LABEL[r.id]} className="h-full w-full" /></div>
              <div className="text-[1.02rem] font-bold text-leaf-900">{r.ar}</div>
              <div className={cn("relative w-full rounded-xl bg-leaf-50 py-1.5 transition", covered && "select-none")}>
                <div className={cn("transition", covered && "blur-md")}>
                  <div className="text-[1.2rem] text-leaf-950"><C f={r.ce} /></div>
                  <div className="text-[0.88rem] text-muted">التكافؤ <span className="num font-bold text-leaf-800">{r.valence}</span> · <span className="num">{atoms}</span> ذرّات</div>
                </div>
                {covered && <div className="absolute inset-0 grid place-items-center text-[0.85rem] font-semibold text-leaf-700">اضغط للكشف</div>}
              </div>
            </button>
          );
        })}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-4 text-[0.88rem] text-muted">
        <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded-full" style={{ background: "#5b8bd0" }} /> نتروجين</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded-full" style={{ background: "#dd7866" }} /> أكسجين</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded-full border border-slate-300" style={{ background: "#f4f7f4" }} /> هيدروجين</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded-full" style={{ background: "#5d6b63" }} /> كربون</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded-full" style={{ background: "#e3c25a" }} /> كبريت</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded-full" style={{ background: "#eaa65a" }} /> فوسفور</span>
      </div>
    </Lab>
  );
}

/* ---------------------------------------------------------------------------
   الصفحة
   ------------------------------------------------------------------------ */
export default function Radicals() {
  return (
    <div className="space-y-9">
      <SectionTitle
        kicker="ص20–21 · بعض الجذور الكيميائية وتكافؤاتها"
        title="الجذور الكيميائية: فريق ذرّات يتصرّف كوحدة"
        sub="بعض المجموعات الذرّية تبقى معًا في التفاعلات وتحمل شحنة واحدة، فنعاملها كأنها أيون واحد."
        icon={<Hexagon size={22} />}
      />

      <div className="grid gap-5 md:grid-cols-2">
        <Callout tone="book" title="تعرّف (نصّ الكتاب ص20)">
          <p><Rich>**الجذر الكيميائي:** مجموعة ذرّات مترابطة بقوّة تسلك سلوك أيون أو ذرّة عنصر.</Rich></p>
        </Callout>
        <Callout tone="book" title="تعلّمتُ (نصّ الكتاب ص22)">
          <p><Rich>**الجذر الكيميائي:** مجموعة ذرّية مترابطة تسلك سلوك ذرّة واحدة.</Rich></p>
        </Callout>
      </div>

      <div className="card p-5 sm:p-6">
        <SubTitle>ماذا يعني «تسلك سلوك ذرّة واحدة»؟</SubTitle>
        <div className="grid items-center gap-5 md:grid-cols-[1fr_1.2fr]">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-pos-50 p-3 text-center ring-1 ring-pos-100">
              <div className="mx-auto h-[100px] w-[100px]">
                <svg viewBox="0 0 100 100" className="diagram h-full w-full"><BallDefs /><Ball x={50} y={50} r={34} el="Cl" fs={28} fillId="ball-neg" /></svg>
              </div>
              <div className="text-[0.92rem] font-semibold text-neg-700">أيون ذرّي بسيط</div>
              <div className="text-leaf-900"><C f="Cl^-" /></div>
            </div>
            <div className="rounded-2xl bg-neg-50 p-3 text-center ring-1 ring-neg-100">
              <div className="mx-auto h-[100px] w-[130px]"><RadicalSvg id="SO4" chargeLabel="2−" className="h-full w-full" /></div>
              <div className="text-[0.92rem] font-semibold text-neg-700">جذر (<span className="num">5</span> ذرّات)</div>
              <div className="text-leaf-900"><C f="SO4^2-" /></div>
            </div>
          </div>
          <div className="space-y-2">
            <P>جذر الكبريتات فيه **خمس ذرّات** (كبريت وأربع أكسجين)، لكنه يدخل المركّبات ويحمل شحنته ويتبادل التكافؤ **كما يفعل أيون مفرد** تمامًا.</P>
            <P>لذلك نعطيه «تكافؤًا» واحدًا يساوي مقدار شحنته: $ce:SO4^2-$ تكافؤه $2$، و$ce:PO4^3-$ تكافؤه $3$، و$ce:NO3^-$ تكافؤه $1$.</P>
            <p className="text-[0.9rem] text-muted"><Rich>وهذا يشرح لماذا يُكتب الجذر بترتيب ذرّاته نفسه كل مرة ولا يُفكَّك داخل الصيغة.</Rich></p>
          </div>
        </div>
      </div>

      <IonizationLab />

      <div>
        <SubTitle>جدول الجذور الكيميائية وتكافؤاتها (ص21)</SubTitle>
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[560px] text-center text-[0.98rem]">
            <thead className="bg-leaf-100 text-leaf-900">
              <tr>
                <th className="px-3 py-2.5">الجذر</th>
                <th className="px-3 py-2.5">الصيغة</th>
                <th className="px-3 py-2.5">التكافؤ</th>
                <th className="px-3 py-2.5">الجذر</th>
                <th className="px-3 py-2.5">الصيغة</th>
                <th className="px-3 py-2.5">التكافؤ</th>
              </tr>
            </thead>
            <tbody className="[&_td]:px-3 [&_td]:py-2 [&_tr]:border-t [&_tr]:border-leaf-100">
              {[0, 2, 4, 6].map((i) => {
                const a = RADICAL_TABLE[i];
                const b = RADICAL_TABLE[i + 1];
                return (
                  <tr key={a.id}>
                    <td className="font-semibold text-leaf-800">{a.ar}</td>
                    <td><C f={a.ce} /></td>
                    <td><M t={String(a.valence)} /></td>
                    <td className="font-semibold text-leaf-800">{b.ar}</td>
                    <td><C f={b.ce} /></td>
                    <td><M t={String(b.valence)} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <ul className="mt-3 space-y-1 text-[0.97rem] text-ink/90">
          <li><Rich>• الجذور الخمسة في معادلات التأيّن: النترات والكبريتات والفوسفات والهيدروكسيل والأمونيوم، ويُضاف إليها في الجدول الكربونات والفورمات والخلّات.</Rich></li>
          <li><Rich>• **جذر الأمونيوم هو الجذر الموجب الوحيد** في الجدول، وكل الباقي سالب.</Rich></li>
        </ul>
      </div>

      <RadicalGallery />

      <div className="grid gap-5 lg:grid-cols-[1fr_1fr]">
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-2"><SubTitle>جذر أم أيون ذرّي بسيط؟</SubTitle><Tag kind="game" /></div>
          <Triage
            idPrefix="rad-triage"
            prompt="صنّف التعبير:"
            cats={[
              { id: "rad", label: "جذر (مجموعة ذرّات)" },
              { id: "ion", label: "أيون ذرّي بسيط" },
            ]}
            items={[
              { id: "so4", content: "$ce:SO4^2-$", cat: "rad", why: "كبريت وأربع أكسجين مترابطة وتحمل شحنة $2-$: جذر الكبريتات." },
              { id: "cl", content: "$ce:Cl^-$", cat: "ion", why: "ذرّة واحدة اكتسبت إلكترونًا: أيون ذرّي بسيط." },
              { id: "nh4", content: "$ce:NH4^+$", cat: "rad", why: "نتروجين وأربع هيدروجين: جذر الأمونيوم، الجذر الموجب الوحيد." },
              { id: "na", content: "$ce:Na^+$", cat: "ion", why: "ذرّة صوديوم واحدة فقدت إلكترونًا." },
              { id: "oh", content: "$ce:OH^-$", cat: "rad", why: "أكسجين وهيدروجين معًا بشحنة واحدة سالبة: جذر الهيدروكسيل." },
              { id: "ca", content: "$ce:Ca^2+$", cat: "ion", why: "ذرّة كالسيوم واحدة فقدت إلكترونين." },
              { id: "co3", content: "$ce:CO3^2-$", cat: "rad", why: "كربون وثلاث أكسجين: جذر الكربونات." },
              { id: "o", content: "$ce:O^2-$", cat: "ion", why: "ذرّة أكسجين واحدة اكتسبت إلكترونين: أيون الأكسيد البسيط." },
            ]}
          />
        </div>
        <div className="space-y-4">
          <Callout tone="enrich" title="إثراء: روابط من نوعين في مركّب واحد">
            <p><Rich>داخل الجذر ترتبط الذرّات **بروابط مشتركة** (مثل الأكسجين والهيدروجين في $ce:OH^-$). وبين الجذر والفلزّ يرتبط **أيونيًا** بالتجاذب الكهربائي. فمركّب مثل $ce:NaOH$ يجمع النوعين معًا:</Rich></p>
            <MB t="\ce{Na+}\;\longleftrightarrow\;\ce{OH-}" />
          </Callout>
          <Callout tone="enrich" title="جذور من حياتنا اليومية">
            <ul className="list-disc space-y-1 ps-5">
              <li><Rich>**النترات** $ce:NO3^-$: عنصر غذائي للنبات في الأسمدة.</Rich></li>
              <li><Rich>**الكربونات** $ce:CO3^2-$: في الرخام وأصداف البحر وقشر البيض.</Rich></li>
              <li><Rich>**الفوسفات** $ce:PO4^3-$: في العظام والأسمدة وجزيء DNA.</Rich></li>
              <li><Rich>**الخلّات** $ce:CH3COO^-$: ينتج عن حمض الخل في الخلّ.</Rich></li>
              <li><Rich>**الأمونيوم** $ce:NH4^+$: في أسمدة مثل كبريتات الأمونيوم.</Rich></li>
            </ul>
          </Callout>
        </div>
      </div>

      <div>
        <SubTitle>تحقّق من فهمك</SubTitle>
        <div className="grid gap-4 lg:grid-cols-2">
          <MiniQuiz
            id="rad-q1"
            q="ما تكافؤ جذر الفوسفات $ce:PO4^3-$؟"
            options={["$1$", "$2$", "$3$", "$4$"]}
            answer={2}
            explain="تكافؤ الجذر يساوي مقدار شحنته: $PO_4^{3-}$ ⇒ $3$."
            hint="انظر إلى الشحنة المكتوبة أعلى يمين الجذر."
            source="جدول ص21"
          />
          <MiniQuiz
            id="rad-q2"
            q="عند تأيّن $ce:H3PO4$ يخرج أيون الهيدروجين $ce:H+$ بعدد:"
            options={["$1$", "$2$", "$3$", "$4$"]}
            answer={2}
            explain="الجذر $PO_4^{3-}$ شحنته $3-$ فيلزمه $3$ أيونات $H^+$ لتعادل شحنته: $ce:H3PO4 -> 3H+ + PO4^3-$."
            hint="عدد $H^+$ يساوي تكافؤ الجذر."
          />
          <MiniQuiz
            id="rad-q3"
            q="أيّ هذه الجذور موجب الشحنة؟"
            options={["$ce:OH^-$", "$ce:NH4^+$", "$ce:NO3^-$", "$ce:CO3^2-$"]}
            answer={1}
            explain="الأمونيوم $ce:NH4^+$ هو الجذر الموجب الوحيد في الجدول؛ ولذلك يقترن بالهيدروكسيل السالب في $ce:NH4OH$."
            hint="ابحث عن الإشارة $+$."
          />
          <MiniQuiz
            id="rad-q4"
            q="كم ذرّة في جذر الكربونات $ce:CO3^2-$؟"
            options={["$3$", "$4$", "$5$", "$2$"]}
            answer={1}
            explain="ذرّة كربون واحدة وثلاث ذرّات أكسجين: $1+3=4$ ذرّات."
            hint="اجمع الأرقام السفلية: الكربون $1$ والأكسجين $3$."
          />
        </div>
      </div>
    </div>
  );
}
