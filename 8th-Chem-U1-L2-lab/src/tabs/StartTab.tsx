import { useState, type ReactNode } from "react";
import { ArrowLeft, CheckCircle2, Circle, RotateCw } from "lucide-react";
import { Callout, MCQ, P, Section } from "../components/ui";
import { F, R, Tex } from "../components/Tex";
import { ParticleBox } from "../components/ParticleBox";
import { cpk, cpkText } from "../lib/chem";
import { useProgress } from "../lib/progress";

/* ---------------- رسوم المواد الأربع ---------------- */
const Tank = () => (
  <svg viewBox="0 0 90 90" className="w-full h-full">
    <rect x="30" y="22" width="30" height="58" rx="13" fill="#cfe3f3" stroke="#4f7fc4" strokeWidth="2" />
    <rect x="39" y="10" width="12" height="14" rx="3" fill="#8b98a3" stroke="#56616b" strokeWidth="1.5" />
    <rect x="34" y="6" width="22" height="6" rx="3" fill="#56616b" />
    <rect x="30" y="44" width="30" height="12" fill="#4f7fc4" opacity=".85" />
    <text x="45" y="53.5" textAnchor="middle" className="kx" fontSize="10" fontWeight="700" fill="#fff">O<tspan dy="2.6" fontSize="6.5">2</tspan></text>
    <path d="M60 14 q14 -2 16 10" fill="none" stroke="#56616b" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="78" cy="28" r="3" fill="#8b98a3" />
  </svg>
);
const Shaker = () => (
  <svg viewBox="0 0 90 90" className="w-full h-full">
    <path d="M28 30 h34 l5 46 a5 5 0 0 1 -5 5 h-34 a5 5 0 0 1 -5 -5 z" fill="#eef5f8" stroke="#8aa5b3" strokeWidth="2" />
    <path d="M28 30 h34 l-3 -12 h-28 z" fill="#b8c2c9" stroke="#7b8790" strokeWidth="2" />
    {[36, 45, 54].map((x) => (<circle key={x} cx={x} cy="23" r="1.6" fill="#56616b" />))}
    <rect x="31" y="56" width="28" height="22" rx="3" fill="#fff" opacity=".95" />
    {[[36, 90], [44, 94], [52, 91], [58, 96]].map(([x, y], i) => (<rect key={i} x={x - 20 + 8} y={y - 18} width="3.4" height="3.4" fill="#fff" stroke="#9db4c0" strokeWidth=".8" transform={`rotate(${i * 20} ${x} ${y})`}><animate attributeName="y" values={`${y - 18};${y + 2}`} dur={`${1.2 + i * 0.25}s`} repeatCount="indefinite" /></rect>))}
  </svg>
);
const Coal = () => (
  <svg viewBox="0 0 90 90" className="w-full h-full">
    <polygon points="14,70 24,44 42,38 52,56 46,76 26,78" fill="#3b4440" stroke="#1d2421" strokeWidth="2" />
    <polygon points="44,74 52,48 70,42 80,60 70,78" fill="#2f3834" stroke="#1d2421" strokeWidth="2" />
    <polygon points="30,40 38,22 56,20 62,36 50,44" fill="#434d48" stroke="#1d2421" strokeWidth="2" />
    <path d="M26 52 l8 -4 M56 28 l4 6 M60 56 l8 -4" stroke="#7c8a84" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);
const Water = () => (
  <svg viewBox="0 0 90 90" className="w-full h-full">
    <path d="M24 22 h42 l-5 54 a6 6 0 0 1 -6 5 h-20 a6 6 0 0 1 -6 -5 z" fill="#e6f4fb" stroke="#6fa8c4" strokeWidth="2" />
    <path d="M27 40 q9 -5 18 0 t18 0 l-3 36 h-30 z" fill="#8cc9e6" opacity=".85">
      <animateTransform attributeName="transform" type="translate" values="0 0;0 -1.6;0 0" dur="2.4s" repeatCount="indefinite" />
    </path>
    <rect x="33" y="43" width="12" height="12" rx="2.5" fill="#fff" opacity=".8" transform="rotate(-12 39 49)" />
    <rect x="47" y="48" width="11" height="11" rx="2.5" fill="#fff" opacity=".7" transform="rotate(10 52 53)" />
  </svg>
);

const SUBS: { id: string; f: string; name: string; icon: ReactNode; atoms: [string, number | null][]; text: string; caption: string }[] = [
  { id: "o2", f: "O2", name: "الأكسجين", icon: <Tank />, atoms: [["O", 2]], text: "ذرّتان من الأكسجين", caption: "أسطوانة أكسجين" },
  { id: "nacl", f: "NaCl", name: "كلوريد الصوديوم (ملح الطعام)", icon: <Shaker />, atoms: [["Na", 1], ["Cl", 1]], text: "ذرّة صوديوم وذرّة كلور", caption: "ملح الطعام" },
  { id: "c", f: "C", name: "الكربون (الفحم)", icon: <Coal />, atoms: [["C", null]], text: "ذرّات كربون فقط", caption: "قطع فحم" },
  { id: "h2o", f: "H2O", name: "الماء", icon: <Water />, atoms: [["H", 2], ["O", 1]], text: "ذرّتا هيدروجين وذرّة أكسجين", caption: "كوب ماء" },
];

const ATOMCOL: Record<string, string> = { ...cpk, Na: "#c9894a" };

function AtomBubble({ s, n }: { s: string; n: number | null }) {
  const count = n ?? 3;
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="w-9 h-9 rounded-full grid place-items-center text-[14px] font-bold kx border border-black/15 shadow-sm" style={{ background: ATOMCOL[s], color: cpkText[s] ?? "#fff" }}>
          {s}
        </span>
      ))}
      {n === null && <span className="text-g-700 text-lg">…</span>}
    </div>
  );
}

function FlipCard({ s }: { s: (typeof SUBS)[number] }) {
  const [on, setOn] = useState(false);
  const { award } = useProgress();
  return (
    <button
      onClick={() => {
        setOn(!on);
        award("flip-" + s.id, 2);
      }}
      className="relative h-56 cursor-pointer [perspective:900px] text-start"
      aria-label={`بطاقة ${s.name}`}
    >
      <div className="absolute inset-0 transition-transform duration-700 [transform-style:preserve-3d]" style={{ transform: on ? "rotateY(180deg)" : "none" }}>
        <div className="absolute inset-0 rounded-2xl border border-g-200 bg-gradient-to-b from-white to-g-50 p-3 flex flex-col items-center justify-between [backface-visibility:hidden] shadow-sm hover:shadow-md transition">
          <div className="w-24 h-24">{s.icon}</div>
          <div className="text-xs text-g-700">{s.caption}</div>
          <div className="text-2xl font-bold text-g-900"><F c={s.f} /></div>
          <div className="flex items-center gap-1 text-[11px] text-g-500"><RotateCw size={12} /> اضغط لتعرف مكوّناتها</div>
        </div>
        <div className="absolute inset-0 rounded-2xl border-2 border-g-400 bg-gradient-to-b from-g-100 to-white p-3 flex flex-col items-center justify-center gap-3 [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <div className="font-bold text-g-900 text-center text-[15px]">{s.name}</div>
          <div className="text-xl"><F c={s.f} /></div>
          <div className="flex flex-wrap gap-3 justify-center">
            {s.atoms.map(([sym, n]) => (<AtomBubble key={sym} s={sym} n={n} />))}
          </div>
          <div className="text-[13px] text-g-800 text-center"><R>{s.text}</R></div>
        </div>
      </div>
    </button>
  );
}

/* ---------------- وادي الطاقة (إثراء) ---------------- */
const E = (r: number) => Math.pow(1 - Math.exp(-2.2 * (r - 1)), 2) - 1;

function EnergyValley() {
  const [r, setR] = useState(2.4);
  const { award } = useProgress();
  const X = (v: number) => 50 + ((v - 0.55) / (3.2 - 0.55)) * 440;
  const Y = (e: number) => 22 + ((2.2 - e) / (2.2 + 1.25)) * 160;
  const pts: string[] = [];
  for (let v = 0.58; v <= 3.2; v += 0.03) pts.push(`${X(v).toFixed(1)},${Math.min(Y(E(v)), 182).toFixed(1)}`);
  const e = E(r);
  const d = r * 50;
  const state = r < 0.85 ? "bad" : r < 1.15 ? "ok" : r < 2 ? "pull" : "far";
  const msg = {
    bad: "قريبتان جداً: تتنافر النواتان وسحابتا الإلكترونات فترتفع الطاقة بسرعة.",
    ok: "هنا أدنى طاقة: التجاذب والتنافر في توازن. هذا هو موضع **الرابطة الكيميائية** وأقصى استقرار.",
    pull: "تجاذب واضح: الذرّتان تنجذبان إلى بعضهما فتنخفض الطاقة كلما اقتربتا نحو موضع التوازن.",
    far: "بعيدتان: التأثير بينهما ضعيف جداً، فلا رابطة.",
  }[state];
  const cx = 270;
  return (
    <div className="rounded-2xl border border-g-200 bg-white/70 p-3 sm:p-4">
      <svg viewBox="0 0 540 330" className="w-full h-auto" role="img" aria-label="منحنى طاقة الوضع بين ذرّتين">
        <rect width="540" height="330" fill="#f7fbf8" rx="14" />
        <line x1="50" y1="14" x2="50" y2="190" stroke="#4a6a58" strokeWidth="1.5" />
        <line x1="50" y1="190" x2="505" y2="190" stroke="#4a6a58" strokeWidth="1.5" />
        <line x1="50" y1={Y(0)} x2="505" y2={Y(0)} stroke="#b9d3c1" strokeDasharray="4 4" />
        <text x="14" y="30" className="kxi" fontSize="15" fill="#2e5f43">E</text>
        <text x="505" y="208" className="kxi" fontSize="15" fill="#2e5f43" textAnchor="end">r</text>
        <text x="56" y="209" fontSize="11.5" fill="#6b8577">المسافة بين النواتين ←</text>
        <text x="58" y="26" fontSize="11.5" fill="#6b8577">طاقة الوضع</text>
        <polyline points={pts.join(" ")} fill="none" stroke="#2e6f4a" strokeWidth="3" strokeLinejoin="round" />
        {/* قاع الوادي */}
        <circle cx={X(1)} cy={Y(-1)} r="5" fill="#f0b429" stroke="#a98625" />
        <text x={X(1) + 10} y={Y(-1) + 16} fontSize="12" fontWeight="700" fill="#8a6410">أدنى طاقة = رابطة</text>
        {/* المؤشر */}
        <line x1={X(r)} y1={Y(e) > 182 ? 182 : Y(e)} x2={X(r)} y2="190" stroke="#c9761f" strokeDasharray="3 3" />
        <circle cx={X(r)} cy={Math.min(Y(e), 182)} r="8" fill="#c9761f" stroke="#fff" strokeWidth="2.5" />

        {/* الذرّتان */}
        <g>
          <circle cx={cx - d / 2} cy="262" r="42" fill="rgba(119,176,138,.2)" stroke="#77b08a" strokeDasharray="4 4" />
          <circle cx={cx + d / 2} cy="262" r="42" fill="rgba(119,176,138,.2)" stroke="#77b08a" strokeDasharray="4 4" />
          {state === "ok" && <circle cx={cx} cy="262" r="10" fill="#f0b429" opacity=".6" className="anim-blink" />}
          <circle cx={cx - d / 2} cy="262" r="15" fill="#2e6f4a" />
          <circle cx={cx + d / 2} cy="262" r="15" fill="#2e6f4a" />
          <text x={cx - d / 2} y="267" textAnchor="middle" className="kx" fontSize="13" fill="#fff" fontWeight="700">+</text>
          <text x={cx + d / 2} y="267" textAnchor="middle" className="kx" fontSize="13" fill="#fff" fontWeight="700">+</text>
          {state === "pull" && (
            <g stroke="#2e6f4a" strokeWidth="2.5" fill="#2e6f4a">
              <path d={`M${cx - d / 2 + 22},262 L${cx - 6},262`} markerEnd="url(#vArr)" />
              <path d={`M${cx + d / 2 - 22},262 L${cx + 6},262`} markerEnd="url(#vArr)" />
            </g>
          )}
          {state === "bad" && (
            <g stroke="#c75a4b" strokeWidth="3" strokeLinecap="round">
              <path d={`M${cx - d / 2 - 22},262 l-18 0 m6 -6 l-6 6 l6 6`} fill="none" />
              <path d={`M${cx + d / 2 + 22},262 l18 0 m-6 -6 l6 6 l-6 6`} fill="none" />
            </g>
          )}
        </g>
        <defs>
          <marker id="vArr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" fill="#2e6f4a" />
          </marker>
        </defs>
      </svg>
      <input type="range" min={0.6} max={3.1} step={0.01} value={r} onChange={(ev) => { setR(+ev.target.value); if (Math.abs(+ev.target.value - 1) < 0.06) award("valley-min", 8); }} aria-label="المسافة بين الذرّتين" />
      <div className={`mt-2 rounded-xl px-3 py-2 text-[14.5px] leading-[1.9] ${state === "ok" ? "bg-[#fdf3dc] border border-sand-200" : state === "bad" ? "bg-[#fbeceb]" : "bg-g-50"}`}>
        <R>{msg}</R>
      </div>
      <p className="text-xs text-g-600 mt-2">حرّك المنزلق لتقريب الذرّتين وإبعادهما، ثم ابحث عن قاع الوادي.</p>
    </div>
  );
}

/* ---------------- التبويب ---------------- */
export function StartTab({ go }: { go: (id: string) => void }) {
  const [goals, setGoals] = useState<boolean[]>([false, false, false, false, false]);
  const goalsText = [
    "يتعرّف الرابطة الكيميائيّة.",
    "يتعرّف الرابطة الأيونية.",
    "يتعرّف الرابطة المشتركة.",
    "يرسم تمثيل لويس لبعض الجزيئات ذات رابطة مشتركة.",
    "يستنتج نوع الرابطة في أي مركّب جديد (هدف المختبر).",
  ];
  const { award } = useProgress();

  return (
    <div className="space-y-6">
      <Section kicker="الفكرة الأولى" title="لماذا يبقى الملح بلّورةً صلبة بينما الأكسجين يتطاير؟">
        <P>ملعقة **ملح الطعام** تسقط من المرشّة فتبقى حبيبات صلبة منتظمة، أمّا **غاز الأكسجين** فيملأ الغرفة كلّها بحرّية. كلتا المادتين مصنوعة من ذرّات... فما الذي يجعل تماسك الذرّات مختلفاً إلى هذا الحدّ؟</P>
        <div className="grid sm:grid-cols-2 gap-4 mt-2">
          <div>
            <div className="flex items-center justify-between mb-1.5"><span className="font-bold text-g-800">بلّورة ملح الطعام</span><span><F c="NaCl" /></span></div>
            <ParticleBox mode="lattice" height={210} />
            <p className="text-[13px] text-g-700 mt-1.5">الأيونات مثبّتة في مواضعها، تهتزّ ولا تغادرها.</p>
          </div>
          <div>
            <div className="flex items-center justify-between mb-1.5"><span className="font-bold text-g-800">غاز الأكسجين</span><span><F c="O2" /></span></div>
            <ParticleBox mode="gas" height={210} />
            <p className="text-[13px] text-g-700 mt-1.5">الجزيئات مستقلّة سريعة الحركة، قوى التجاذب بينها ضعيفة.</p>
          </div>
        </div>
        <Callout kind="think" title="لغز الدرس">الجواب يبدأ من النظر **داخل الذرّة**: سنكتشف أيّ جزء منها يصنع الرابطة، ولماذا ينتقل الإلكترون في مادة ويُشارَك في أخرى.</Callout>
      </Section>

      <Section kicker="الفكرة الثانية · الكتاب ص13" title="ألاحظ وأجيب: أربع موادّ أمامك">
        <P>اضغط كل بطاقة لتقلبها وتعرف **الذرّات** التي تتكوّن منها المادة. تقرأ الصور بالعربية من اليمين إلى اليسار.</P>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {SUBS.map((s) => (<FlipCard key={s.id} s={s} />))}
        </div>
        <Callout kind="tip" title="كيف تقرأ الصيغة؟">
          الحرف الكبير (أو الكبير متبوعاً بصغير مثل [[Na]] و[[Cl]]) يدلّ على **نوع الذرّة**، والرقم الصغير أسفله يدلّ على **عدد ذرّات ذلك العنصر**: في [[H2O]] ذرّتا هيدروجين وذرّة أكسجين واحدة.
        </Callout>
        <MCQ
          id="start-q3"
          q="أتساءل: ما الذي يربط ذرّات كل مادة مع بعضها لتبقى متماسكة؟"
          options={["مادة لاصقة بين الذرّات", "قوى تجاذب بين الذرّات", "قوة الجاذبية الأرضية", "حرارة الجوّ المحيط"]}
          correct={1}
          explain="تربط الذرّاتِ قوى تجاذب تنشأ بينها، نسمّيها **الروابط الكيميائية**. ليست مادة نضيفها، وليست الجاذبية الأرضية (أضعف بكثير)."
        />
        <Callout kind="book" page="14" title="أستنتج">
          هناك قوى تربط بين الذرّات المكوّنة للمادّة نسمّيها **روابط كيميائيّة**.
        </Callout>
        <Callout kind="book" page="14" title="تعريف">
          **الرابطة الكيميائيّة**: هي القوى التي تجذب الذرّات أو الأيونات أو الجزيئات إلى بعضها البعض.
        </Callout>
      </Section>

      <Section kicker="الفكرة الثالثة · إثراء" title="لماذا تتماسك الذرّات؟ رحلة إلى قاع وادي الطاقة">
        <P>تخيّل ذرّتين تقتربان. كلما اقتربتا **انجذبت** إلكترونات كل ذرّة نحو نواة الأخرى فتنخفض الطاقة، لكن إن اقتربتا أكثر من اللازم **تتنافر** النواتان. للطاقة نقطة دنيا واحدة تُسمّى قاع الوادي، وهناك تستقرّ الذرّتان معاً. الأنظمة تميل دائماً إلى **أقلّ طاقة**، تماماً كما تتدحرج كرة إلى قاع الوادي.</P>
        <Callout kind="enrich">الشكل مبسّط من نموذج فيزيائي معروف (منحنى مورس). الرقم المدرسي المطلوب منك هنا هو الفكرة: **التجاذب يقرّب، والتنافر يمنع الالتصاق، والرابطة عند أقل طاقة**.</Callout>
        <EnergyValley />
      </Section>

      <Section kicker="الأهداف · الكتاب ص13" title="ما الذي ستتقنه في نهاية هذا الدرس؟">
        <div className="grid sm:grid-cols-2 gap-2.5">
          {goalsText.map((g, i) => (
            <button key={i} onClick={() => { const n = [...goals]; n[i] = !n[i]; setGoals(n); if (n[i]) award("goal-" + i, 2); }} className={`flex items-start gap-3 text-start rounded-xl border-2 p-3 cursor-pointer transition ${goals[i] ? "border-g-500 bg-g-100" : "border-g-200 bg-white hover:bg-g-50"}`}>
              {goals[i] ? <CheckCircle2 className="text-g-600 shrink-0 mt-0.5" size={22} /> : <Circle className="text-g-300 shrink-0 mt-0.5" size={22} />}
              <div>
                <div className="text-[15px] font-semibold text-g-900"><R>{g}</R></div>
                <div className="text-[11.5px] mt-0.5 font-bold" style={{ color: i < 4 ? "#a98625" : "#1f5f78" }}>{i < 4 ? "من الكتاب" : "هدف إضافي من المختبر"}</div>
              </div>
            </button>
          ))}
        </div>
        <div className="mt-4 rounded-xl bg-sand-50 border border-sand-200 p-3 text-[14.5px]">
          <strong className="text-sand-600">الكلمات المفتاحية: </strong> رابطة كيميائيّة – رابطة أيونيّة – رابطة مشتركة.
        </div>
        <div className="mt-5 grid sm:grid-cols-3 gap-3 text-sm">
          {[
            ["atom", "1", "داخل الذرّة", "إلكترونات السطح"],
            ["ions", "2", "الأيونات", "فقد واكتساب"],
            ["ionic", "3", "الرابطتان", "انتقال أو مشاركة"],
          ].map(([id, n, t, s]) => (
            <button key={id} onClick={() => go(id)} className="group flex items-center gap-3 rounded-2xl border border-g-200 bg-white p-3 hover:border-g-500 hover:shadow-md transition cursor-pointer text-start">
              <span className="w-10 h-10 rounded-xl bg-g-100 text-g-700 grid place-items-center font-bold"><Tex c={n} /></span>
              <span className="flex-1"><span className="block font-bold text-g-900">{t}</span><span className="text-xs text-g-600">{s}</span></span>
              <ArrowLeft size={18} className="text-g-400 group-hover:-translate-x-1 transition" />
            </button>
          ))}
        </div>
      </Section>
    </div>
  );
}
