import { useEffect, useMemo, useState } from "react";
import { Link2, RotateCcw, Wand2, Plus } from "lucide-react";
import { Ball, BallDefs } from "@/components/art";
import { Callout, Lab, MiniQuiz, SectionTitle, SubTitle, Tag } from "@/components/ui";
import { C, M, MB, P, Rich } from "@/lib/tex";
import { atomColor } from "@/data/chem";
import { cn } from "@/utils/cn";

/* ---------------------------------------------------------------------------
   مصنع الجزيئات
   ------------------------------------------------------------------------ */
type Center = "C" | "N" | "O" | "Cl";

const CENTERS: Record<
  Center,
  { ar: string; valence: number; r: number; angles: number[]; formula: string; name: string; surface: number }
> = {
  C: { ar: "الكربون", valence: 4, r: 34, angles: [-135, -45, 45, 135], formula: "CH4", name: "الميتان", surface: 4 },
  N: { ar: "النتروجين", valence: 3, r: 34, angles: [-90, 30, 150], formula: "NH3", name: "النشادر (الأمونيا)", surface: 5 },
  O: { ar: "الأكسجين", valence: 2, r: 35, angles: [42, 138], formula: "H2O", name: "الماء", surface: 6 },
  Cl: { ar: "الكلور", valence: 1, r: 37, angles: [0], formula: "HCl", name: "كلوريد الهيدروجين", surface: 7 },
};

const CX = 210;
const CY = 140;
const DIST = 104;

const slotPos = (deg: number) => ({
  x: CX + DIST * Math.cos((deg * Math.PI) / 180),
  y: CY + DIST * Math.sin((deg * Math.PI) / 180),
});

function MoleculeLab() {
  const [center, setCenter] = useState<Center>("O");
  const [placed, setPlaced] = useState<boolean[]>([false, false]);
  const cfg = CENTERS[center];

  useEffect(() => {
    setPlaced(Array(CENTERS[center].valence).fill(false));
  }, [center]);

  const k = placed.filter(Boolean).length;
  const complete = k === cfg.valence;

  const placeNext = () => {
    const i = placed.findIndex((p) => !p);
    if (i === -1) return;
    setPlaced((p) => p.map((v, j) => (j === i ? true : v)));
  };
  const toggleSlot = (i: number) => setPlaced((p) => p.map((v, j) => (j === i ? !v : v)));
  const fillAll = () => setPlaced(Array(cfg.valence).fill(true));
  const reset = () => setPlaced(Array(cfg.valence).fill(false));

  const partialTex = useMemo(() => {
    const sym = center === "Cl" ? "Cl" : center;
    if (k === 0) return `\\mathrm{${sym}}`;
    if (center === "Cl") return `\\mathrm{HCl}`;
    return `\\mathrm{${sym}H}${k > 1 ? `_{${k}}` : ""}`;
  }, [center, k]);

  return (
    <Lab title="مصنع الجزيئات: كم يدًا تمدّ الذرّة؟" hint="انقر على الأيدي الفارغة أو زرّ «أضف هيدروجين»">
      <div className="mb-4 flex flex-wrap items-center gap-2" role="group" aria-label="اختر الذرّة المركزية">
        <span className="text-[0.95rem] font-semibold text-leaf-800">الذرّة المركزية:</span>
        {(Object.keys(CENTERS) as Center[]).map((c) => (
          <button key={c} type="button" aria-pressed={center === c} onClick={() => setCenter(c)} className="chip">
            <C f={c} /> {CENTERS[c].ar}
            {c === "Cl" && <span className="rounded-full bg-pos-100 px-1.5 text-[0.7rem] text-pos-700">إثراء</span>}
          </button>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <div className="overflow-hidden rounded-2xl bg-gradient-to-b from-white to-leaf-50 ring-1 ring-leaf-100">
          <svg viewBox="0 0 420 300" className="diagram w-full" role="img" aria-label="نموذج الجزيء">
            <BallDefs />
            {/* الروابط */}
            {cfg.angles.map((a, i) => {
              const p = slotPos(a);
              const len = DIST;
              const mx = (CX + p.x) / 2;
              const my = (CY + p.y) / 2;
              const nx = -Math.sin((a * Math.PI) / 180) * 7;
              const ny = Math.cos((a * Math.PI) / 180) * 7;
              return (
                <g key={`bond${i}`}>
                  <line
                    x1={CX}
                    y1={CY}
                    x2={p.x}
                    y2={p.y}
                    stroke="#9fb0a5"
                    strokeWidth={8}
                    strokeLinecap="round"
                    strokeDasharray={len}
                    strokeDashoffset={placed[i] ? 0 : len}
                    style={{ transition: "stroke-dashoffset .7s ease .15s" }}
                  />
                  <g style={{ opacity: placed[i] ? 1 : 0, transition: "opacity .5s ease .6s" }}>
                    <circle cx={mx + nx} cy={my + ny} r={4.2} fill="#2f86a3" stroke="#fff" strokeWidth={1.2} />
                    <circle cx={mx - nx} cy={my - ny} r={4.2} fill="#cf6450" stroke="#fff" strokeWidth={1.2} />
                  </g>
                </g>
              );
            })}

            {/* الفتحات الفارغة (الأيدي) */}
            {cfg.angles.map((a, i) => {
              const p = slotPos(a);
              return (
                <g
                  key={`slot${i}`}
                  role="button"
                  tabIndex={0}
                  aria-label={placed[i] ? "أزل ذرّة الهيدروجين" : "أضف ذرّة هيدروجين"}
                  onClick={() => toggleSlot(i)}
                  onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), toggleSlot(i))}
                  style={{ cursor: "pointer", outline: "none" }}
                >
                  <circle cx={p.x} cy={p.y} r={30} fill="rgba(255,255,255,.01)" />
                  {!placed[i] && (
                    <>
                      <circle cx={p.x} cy={p.y} r={22} fill="#fdf1ee" stroke="#e0836f" strokeWidth={2.4} strokeDasharray="5 5" className="dash-flow" />
                      <path d={`M${p.x - 7} ${p.y}h14M${p.x} ${p.y - 7}v14`} stroke="#cf6450" strokeWidth={2.6} strokeLinecap="round" />
                    </>
                  )}
                </g>
              );
            })}

            {/* ذرّات الهيدروجين: تنتقل من الصينية إلى مكانها */}
            {cfg.angles.map((a, i) => {
              const p = slotPos(a);
              const trayX = 210 - ((cfg.valence - 1) * 52) / 2 + i * 52;
              const x = placed[i] ? p.x : trayX;
              const y = placed[i] ? p.y : 268;
              return (
                <g
                  key={`h${i}`}
                  style={{
                    transform: `translate(${x}px, ${y}px)`,
                    transition: "transform .8s cubic-bezier(.25,.8,.25,1)",
                    pointerEvents: "none",
                  }}
                >
                  <Ball x={0} y={0} r={placed[i] ? 21 : 17} el="H" fs={placed[i] ? 20 : 16} />
                </g>
              );
            })}

            {/* الذرّة المركزية */}
            <g style={{ filter: complete ? "drop-shadow(0 0 14px rgba(74,148,98,.55))" : undefined, transition: "filter .5s" }}>
              <Ball x={CX} y={CY} r={cfg.r} el={center} fs={32} />
            </g>
            <text x="210" y="298" textAnchor="middle" className="ar" fontSize="11" fill="#5c7164" opacity={k === cfg.valence ? 0 : 1}>
              صينية الهيدروجين
            </text>
          </svg>
        </div>

        <div className="flex flex-col gap-3.5">
          <div className="rounded-2xl bg-white p-4 ring-1 ring-leaf-100">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[0.95rem] font-semibold text-leaf-800">الروابط المشتركة المتشكّلة</span>
              <span className="num rounded-full bg-leaf-100 px-3 py-0.5 font-bold text-leaf-800">{k} / {cfg.valence}</span>
            </div>
            <div className="flex gap-1.5">
              {Array.from({ length: cfg.valence }).map((_, i) => (
                <div key={i} className={cn("h-3 flex-1 rounded-full transition-all duration-500", i < k ? "bg-leaf-500" : "bg-leaf-100")} />
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" onClick={placeNext} disabled={complete} className="btn btn-primary"><Plus size={16} /> أضف هيدروجين</button>
              <button type="button" onClick={fillAll} disabled={complete} className="btn btn-soft"><Wand2 size={16} /> أكمل</button>
              <button type="button" onClick={reset} disabled={k === 0} className="btn btn-ghost"><RotateCcw size={16} /> إعادة</button>
            </div>
          </div>

          <div className={cn("grid place-items-center rounded-2xl p-4 ring-1 transition", complete ? "bg-leaf-100 ring-leaf-300" : "bg-white ring-leaf-100")}>
            <div className="mb-1 text-[0.82rem] font-semibold text-muted">{complete ? "الجزيء مكتمل" : "الجسيم الحالي"}</div>
            <div className="tex-lg text-leaf-950" key={partialTex}><M t={partialTex} className="pop-in" /></div>
            {complete && <div className="mt-1 text-[1.02rem] font-bold text-leaf-800">{cfg.name}</div>}
          </div>

          <div className={cn("rounded-2xl p-4 text-[0.99rem] leading-[1.95] ring-1", complete ? "bg-leaf-50 text-leaf-900 ring-leaf-200" : "bg-sand-50 text-ink/90 ring-sand-200")} aria-live="polite">
            {complete ? (
              <Rich>{`**الاستنتاج:** شكّل ${cfg.ar} **${cfg.valence}** روابط مشتركة، إذن تكافؤه $${cfg.valence}$. وكل هيدروجين شكّل رابطة واحدة، فتكافؤه $1$.`}</Rich>
            ) : (
              <Rich>{k === 0 ? `لـ${cfg.ar} **${cfg.valence}** أيدٍ فارغة (تظهر دوائر منقّطة). املأها بذرّات الهيدروجين.` : `بقي **${cfg.valence - k}** من الأيدي فارغًا، والجسيم لا يزال غير مستقر.`}</Rich>
            )}
          </div>
        </div>
      </div>

      {complete && (
        <div className="fade-up mt-4 grid place-items-center rounded-2xl bg-white p-3 ring-1 ring-leaf-100">
          <MB t={`V_{\\ce{${center}}} = ${cfg.valence}\\;\\Longrightarrow\\;\\ce{${cfg.formula}}`} />
        </div>
      )}

      <p className="mt-3 text-[0.88rem] text-muted">
        <Rich>ملاحظة: الرسم ثنائي الأبعاد للتوضيح؛ شكل الجزيئات الحقيقي ثلاثي الأبعاد. النقطتان الملوّنتان على كل رابطة تمثّلان **زوج الإلكترونات المشترك**.</Rich>
      </p>
    </Lab>
  );
}

/* ---------------------------------------------------------------------------
   حلقة الثمانية: الرصيد مقابل النقص
   ------------------------------------------------------------------------ */
type RingAtom = { el: string; ar: string; n: number; goal: number };
const RING_ATOMS: RingAtom[] = [
  { el: "H", ar: "الهيدروجين", n: 1, goal: 2 },
  { el: "C", ar: "الكربون", n: 4, goal: 8 },
  { el: "N", ar: "النتروجين", n: 5, goal: 8 },
  { el: "O", ar: "الأكسجين", n: 6, goal: 8 },
  { el: "Cl", ar: "الكلور", n: 7, goal: 8 },
];

function RingLab() {
  const [idx, setIdx] = useState(3);
  const [shared, setShared] = useState(false);
  const a = RING_ATOMS[idx];
  const need = a.goal - a.n;
  const slots = a.goal;
  const R = 84;
  const col = atomColor(a.el);

  return (
    <Lab title="الرصيد أم النقص؟ لماذا لا يساوي التكافؤ عدد إلكترونات السطح" hint="اختر ذرّة ثم اضغط «شارك بالأزواج»">
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="اختر الذرّة">
        {RING_ATOMS.map((x, i) => (
          <button key={x.el} type="button" aria-pressed={idx === i} onClick={() => { setIdx(i); setShared(false); }} className="chip">
            <C f={x.el} /> {x.ar}
          </button>
        ))}
      </div>

      <div className="grid items-center gap-5 md:grid-cols-[auto_1fr]">
        <div className="mx-auto w-[min(100%,300px)] rounded-full bg-gradient-to-b from-white to-leaf-50 p-2 ring-1 ring-leaf-100">
          <svg viewBox="0 0 260 260" className="diagram w-full" role="img" aria-label={`إلكترونات سطح ${a.ar}`}>
            <BallDefs />
            <circle cx="130" cy="130" r={R} fill="none" stroke="#c6e3cd" strokeWidth="2" strokeDasharray="4 6" />
            {Array.from({ length: slots }).map((_, i) => {
              const ang = a.goal === 2 ? (i === 0 ? 180 : 0) : -90 + (360 / slots) * i;
              const x = 130 + R * Math.cos((ang * Math.PI) / 180);
              const y = 130 + R * Math.sin((ang * Math.PI) / 180);
              const own = i < a.n;
              const fillShared = !own && shared;
              return (
                <g key={i}>
                  <circle
                    cx={x}
                    cy={y}
                    r={12}
                    fill={own ? "#4a9462" : fillShared ? "#2f86a3" : "#fdf1ee"}
                    stroke={own ? "#2f6141" : fillShared ? "#1f566b" : "#e0836f"}
                    strokeWidth={2.2}
                    strokeDasharray={own || fillShared ? undefined : "4 4"}
                    style={{ transition: "fill .5s, stroke .5s" }}
                  />
                  {(own || fillShared) && <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontFamily="KaTeX_Main" fontSize="13" fontWeight="700" fill="#fff">−</text>}
                </g>
              );
            })}
            <Ball x={130} y={130} r={36} el={a.el} fs={30} />
            <circle cx="130" cy="130" r={44} fill="none" stroke={col.stroke} strokeOpacity={0.25} strokeWidth="2" />
          </svg>
        </div>

        <div className="space-y-3.5">
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-2xl bg-leaf-50 p-3 ring-1 ring-leaf-100">
              <div className="text-[0.82rem] font-semibold text-leaf-700">إلكترونات السطح (الرصيد)</div>
              <div className="num text-[1.8rem] font-bold text-leaf-800">{a.n}</div>
            </div>
            <div className="rounded-2xl bg-neg-50 p-3 ring-1 ring-neg-100">
              <div className="text-[0.82rem] font-semibold text-neg-600">الناقص لإكمال السوية</div>
              <div className="num text-[1.8rem] font-bold text-neg-600">{need}</div>
            </div>
            <div className="rounded-2xl bg-pos-50 p-3 ring-1 ring-pos-100">
              <div className="text-[0.82rem] font-semibold text-pos-600">التكافؤ (الروابط)</div>
              <div className="num text-[1.8rem] font-bold text-pos-600">{need}</div>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-3 ring-1 ring-leaf-100">
            <MB t={`\\ce{${a.el}}:\\quad ${a.goal} - ${a.n} = ${need}\\;\\Rightarrow\\; V = ${need}`} />
          </div>

          <button type="button" onClick={() => setShared((s) => !s)} className="btn btn-primary">
            {shared ? "إلغاء المشاركة" : "شارك بالأزواج"}
          </button>
          <p className="text-[0.97rem] leading-[1.9]" aria-live="polite">
            <Rich>
              {shared
                ? `ملأت الإلكترونات الزرقاء (القادمة من الشركاء) **${need}** خانة ناقصة، فتكوّنت **${need}** روابط مشتركة.`
                : a.n === need
                ? `هنا يتساوى الرصيد والنقص ($${a.n}=${need}$)، وهذه **مصادفة** خاصة بالكربون، فلا تعمّمها.`
                : `سطح ${a.ar} فيه $${a.n}$ إلكترونات لكن التكافؤ $${need}$: التكافؤ يقيس **ما ينقص** لا ما تملك.`}
            </Rich>
          </p>
        </div>
      </div>

      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[480px] overflow-hidden rounded-2xl text-center text-[0.97rem] ring-1 ring-leaf-100">
          <thead className="bg-leaf-100 text-leaf-900">
            <tr>
              <th className="px-3 py-2">الذرّة</th>
              <th className="px-3 py-2">إلكترونات السطح</th>
              <th className="px-3 py-2">الناقص (التكافؤ)</th>
              <th className="px-3 py-2">هل يتساويان؟</th>
            </tr>
          </thead>
          <tbody className="bg-white [&_td]:px-3 [&_td]:py-2 [&_tr]:border-t [&_tr]:border-leaf-100">
            {RING_ATOMS.map((x) => (
              <tr key={x.el} className={x.el === a.el ? "bg-leaf-50" : ""}>
                <td><C f={x.el} /></td>
                <td><M t={String(x.n)} /></td>
                <td><M t={String(x.goal - x.n)} /></td>
                <td>{x.n === x.goal - x.n ? <span className="font-bold text-sand-700">نعم (مصادفة)</span> : <span className="text-neg-600">لا</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Lab>
  );
}

/* ---------------------------------------------------------------------------
   الصفحة
   ------------------------------------------------------------------------ */
export default function Covalent() {
  return (
    <div className="space-y-9">
      <SectionTitle
        kicker="ص19 · التَّكافُؤُ الكيميائِيُّ — أُلاحِظُ وأستنتجُ"
        title="التكافؤ في المركّبات ذات الروابط المشتركة"
        sub="الذرّات في الجزيئات تتشارك أزواجًا من الإلكترونات. عدد الأزواج التي تشارك بها الذرّة هو تكافؤها."
        icon={<Link2 size={22} />}
      />

      <div className="grid gap-5 lg:grid-cols-[1.25fr_1fr]">
        <div className="card p-5 sm:p-6">
          <div className="mb-3 flex flex-wrap items-center gap-2"><Tag kind="book">ألاحظ وأستنتج · ص19</Tag></div>
          <P>يعرض الكتاب ثلاثة نماذج: **الكربون** شكّل أربع روابط مشتركة مع أربع ذرّات هيدروجين في جزيء الميتان، و**النتروجين** شكّل ثلاث روابط مع ثلاث ذرّات هيدروجين في جزيء النشادر، و**الأكسجين** شكّل رابطتين مع ذرّتي هيدروجين في جزيء الماء. وكل هيدروجين شكّل رابطة واحدة.</P>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {[
              { f: "CH4", n: "الميتان", v: 4, a: "C" },
              { f: "NH3", n: "النشادر", v: 3, a: "N" },
              { f: "H2O", n: "الماء", v: 2, a: "O" },
            ].map((x) => (
              <div key={x.f} className="rounded-2xl bg-leaf-50 p-3 text-center ring-1 ring-leaf-100">
                <div className="tex-lg text-leaf-950"><C f={x.f} /></div>
                <div className="text-[0.92rem] font-semibold text-leaf-800">{x.n}</div>
                <div className="mt-1 text-[0.9rem] text-muted"><M t={`V_{\\ce{${x.a}}}=${x.v}`} /></div>
              </div>
            ))}
          </div>
        </div>
        <Callout tone="book" title="أستنتج (نصّ الكتاب)">
          <p>
            <Rich>**التكافؤ الكيميائي في المركّبات ذات الروابط المشتركة:** عدد الأزواج الإلكترونية التي اشتركت بها الذرّة مع ذرّة أخرى.</Rich>
          </p>
          <p className="text-[0.9rem] text-muted"><Rich>(من خلاصة «تعلّمتُ» ص22)</Rich></p>
        </Callout>
      </div>

      <MoleculeLab />

      <div>
        <SubTitle>لماذا ليس التكافؤ هو عدد إلكترونات السطح؟</SubTitle>
        <P>السبب أن الذرّات تسعى إلى سوية خارجية مكتملة (ثمانية إلكترونات، واثنان للهيدروجين). فالكربون سطحه $4$ وينقصه $4$، والأكسجين سطحه $6$ وينقصه $2$. التكافؤ هو الترجمة العددية **للنقص** لا للرصيد.</P>
      </div>

      <RingLab />

      <div className="grid gap-5 lg:grid-cols-2">
        <Callout tone="warn" title="خطأ شائع">
          <p><Rich>«التكافؤ = عدد إلكترونات السطح» تنجح مع الكربون فقط. الأكسجين سطحه $6$ وتكافؤه $2$، والنتروجين سطحه $5$ وتكافؤه $3$. من يحفظ هذه القاعدة يخطئ في معظم الجدول.</Rich></p>
        </Callout>
        <Callout tone="enrich" title="إثراء: الروابط المتعددة">
          <p><Rich>قد تتشارك ذرّتان **أكثر من زوج** واحد. في ثنائي أكسيد الكربون ترتبط كل ذرّة أكسجين بالكربون برابطة **مزدوجة** (زوجان مشتركان):</Rich></p>
          <MB t="\ce{O=C=O}" />
          <p><Rich>الكربون يشارك بـ $2+2=4$ أزواج، فتكافؤه $4$ كما في الميتان. العبرة دائمًا: **عدد الأزواج المشتركة**، لا عدد الخطوط المرسومة وحده.</Rich></p>
        </Callout>
      </div>

      <div>
        <SubTitle>تحقّق من فهمك</SubTitle>
        <div className="grid gap-4 lg:grid-cols-2">
          <MiniQuiz
            id="cov-q1"
            q="كم ذرّة هيدروجين ترتبط بذرّة الكربون الواحدة في الميتان، ولماذا؟"
            options={["$2$ لأن سطحه $2$", "$4$ لأن تكافؤه $4$", "$6$ لأن عدد بروتوناته $6$", "$1$ لأن الهيدروجين $1$"]}
            answer={1}
            explain="تكافؤ الكربون $4$، فيشكّل أربع روابط مشتركة، ويلزمه أربع ذرّات هيدروجين لأن تكافؤ كل منها $1$."
            hint="ابحث عن عدد الروابط حول الكربون في النموذج."
          />
          <MiniQuiz
            id="cov-q2"
            q="سطح ذرّة الأكسجين فيه $6$ إلكترونات. ما تكافؤه في الماء؟"
            options={["$6$", "$8$", "$2$", "$4$"]}
            answer={2}
            explain="ينقصه $8-6=2$ إلكترون لإكمال سويّته، فيشارك بزوجين ويشكّل رابطتين: تكافؤه $2$."
            hint="التكافؤ = ما ينقص الذرّة لتصل إلى $8$ إلكترونات."
          />
          <MiniQuiz
            id="cov-q3"
            q="سطح الكلور فيه $7$ إلكترونات. كم ذرّة هيدروجين ترتبط بذرّة كلور واحدة في $ce:HCl$؟"
            options={["$7$", "$1$", "$3$", "$8$"]}
            answer={1}
            explain="ينقص الكلور $8-7=1$ إلكترون فقط، فتكافؤه $1$ ويرتبط بهيدروجين واحد."
            hint="احسب النقص: $8-7$."
          />
          <MiniQuiz
            id="cov-q4"
            q="ما صيغة المركّب المتكوّن من النتروجين (تكافؤه $3$) والهيدروجين (تكافؤه $1$)؟"
            options={["$ce:NH$", "$ce:N3H$", "$ce:NH3$", "$ce:N2H3$"]}
            answer={2}
            explain="النتروجين يلزمه $3$ أيدٍ، وكل هيدروجين يمدّ يدًا واحدة، فيلزم $3$ ذرّات هيدروجين: $ce:NH3$."
            hint="كم يدًا تحتاج ذرّة النتروجين الواحدة؟"
          />
        </div>
      </div>
    </div>
  );
}
