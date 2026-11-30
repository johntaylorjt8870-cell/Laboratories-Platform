import { useMemo, useState } from "react";
import { Dices, Flame, Trophy } from "lucide-react";
import { AtomSvg } from "../components/AtomSvg";
import { Callout, Eq, Legend, MCQ, P, PeriodicPicker, Pill, Section, Stat } from "../components/ui";
import { R, Tex } from "../components/Tex";
import { bySym, cfgTex, kindAr, kindColor, shellsFor, targetOf, valenceOf, type El } from "../lib/chem";
import { useProgress } from "../lib/progress";

/** رمز لويس للذرّة: نقاط حول الرمز */
function LewisSymbol({ el }: { el: El }) {
  const v = valenceOf(el);
  const sides = [-90, 0, 90, 180];
  const counts = [0, 0, 0, 0];
  for (let k = 0; k < v; k++) counts[k % 4]++;
  const seen = [0, 0, 0, 0];
  const dots: { x: number; y: number }[] = [];
  for (let k = 0; k < v; k++) {
    const s = k % 4;
    const a = (sides[s] * Math.PI) / 180;
    const off = counts[s] === 2 ? (seen[s]++ === 0 ? -5.5 : 5.5) : 0;
    dots.push({ x: 33 * Math.cos(a) - Math.sin(a) * off, y: 33 * Math.sin(a) + Math.cos(a) * off });
  }
  return (
    <svg viewBox="-60 -60 120 120" className="w-28 h-28">
      <rect x="-56" y="-56" width="112" height="112" rx="18" fill="#f7fbf8" stroke="#cde3d3" />
      <text y="9" textAnchor="middle" className="kx" fontSize="30" fontWeight="700" fill="#1d3b2b">{el.sym}</text>
      {dots.map((d, i) => (<circle key={i} cx={d.x} cy={d.y} r="4.6" fill="#f0b429" stroke="#b4821a" strokeWidth=".8" />))}
    </svg>
  );
}

function AtomStudio() {
  const [sym, setSym] = useState("Na");
  const [vac, setVac] = useState(false);
  const [only, setOnly] = useState(false);
  const [spin, setSpin] = useState(true);
  const el = bySym(sym);
  const shells = shellsFor(el.z);
  const v = valenceOf(el);
  const target = targetOf(el);
  const col = kindColor[el.kind];
  const behaviour =
    el.kind === "metal"
      ? `تميل إلى **فقد** إلكترونات سطحها الـ$${v}$ فتصير أيوناً موجباً.`
      : el.kind === "nonmetal"
        ? `ينقصها $${target}-${v}=${target - v}$ لتكتمل: **تكتسب** مع الفلزّ، أو **تشارك** مع اللافلزّ.`
        : el.kind === "noble"
          ? "سطحها **مكتمل** فهي مستقرة ولا تكوّن روابط عادةً."
          : "عنصر انتقالي بين الفلزّ واللافلزّ (خارج حدود درسنا).";

  return (
    <div className="grid lg:grid-cols-[1.05fr_1fr] gap-5">
      <div>
        <div className="rounded-2xl border border-g-200 bg-gradient-to-b from-white to-g-50 p-3 relative">
          <div className="absolute top-3 start-3 flex flex-col gap-1.5 z-10">
            <Pill on={vac} onClick={() => setVac(!vac)}>الأماكن الشاغرة</Pill>
            <Pill on={only} onClick={() => setOnly(!only)}>السطح فقط</Pill>
            <Pill on={spin} onClick={() => setSpin(!spin)}>الدوران</Pill>
          </div>
          <div className="flex justify-center">
            <AtomSvg z={el.z} size={310} showVacancies={vac} valenceOnly={only} spin={spin} />
          </div>
          <div className="absolute bottom-3 end-3 text-center">
            <div className="text-4xl font-bold kx" style={{ color: col.fg }}>{el.sym}</div>
            <div className="text-sm font-semibold text-g-800">{el.ar}</div>
          </div>
          <div className="absolute bottom-3 start-3 flex items-center gap-3 text-[11.5px] text-g-700">
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-[#f0b429] border border-[#b4821a]" /> السطح</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-[#5c9a76]" /> داخلية</span>
          </div>
        </div>
        <div className="mt-3"><PeriodicPicker value={sym} onChange={setSym} /></div>
        <div className="mt-2"><Legend /></div>
      </div>

      <div className="space-y-3">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          <Stat label="العدد الذري (البروتونات)" value={<Tex c={`Z=${el.z}`} />} />
          <Stat label="العدد الكتلي" value={<Tex c={`A=${el.a}`} />} />
          <Stat label="النيوترونات" value={<Tex c={`${el.a}-${el.z}=${el.a - el.z}`} />} />
          <Stat label="الإلكترونات (ذرّة متعادلة)" value={<Tex c={`N_e=${el.z}`} />} />
          <Stat tone="sand" label="التوزيع الإلكتروني" value={<Tex c={cfgTex(shells)} />} />
          <Stat tone="cat" label="إلكترونات السطح" value={<Tex c={`${v}`} />} />
        </div>
        <div className="rounded-xl border px-3 py-2.5 flex items-center justify-between gap-2" style={{ background: col.bg, borderColor: col.ring, color: col.fg }}>
          <span className="font-bold">{kindAr[el.kind]}</span>
          <span className="text-[13px] font-semibold">{el.ar} <Tex c={`\\ce{${el.sym}}`} /></span>
        </div>
        <div className="rounded-xl border border-g-200 bg-white p-3 text-[14.5px] leading-[1.95]">
          <div className="font-bold text-g-800 mb-1">ماذا يعني هذا لسلوك الذرّة؟</div>
          <R>{behaviour}</R>
        </div>
        <div className="flex items-center gap-4 rounded-xl border border-g-200 bg-white p-3">
          <LewisSymbol el={el} />
          <div className="text-[14px] leading-[1.9]">
            <div className="font-bold text-g-800">رمز لويس للذرّة</div>
            <R>{`نرسم حول الرمز نقطة لكل إلكترون سطحي: هنا $${v}$ نقاط. ستحتاج هذه الصورة في تمثيل لويس للجزيئات.`}</R>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- تحدّي عدّ السطح ---------------- */
const POOL = ["H", "C", "N", "O", "F", "Na", "Mg", "Al", "Cl", "Ca", "Ne", "Ar", "K", "S", "Li"];
const BEH = ["يميل إلى فقد إلكترونات سطحه", "يكتسب مع الفلزّ ويشارك مع اللافلزّ", "مستقر ولا يكوّن روابط عادةً"];

function Challenge() {
  const { award } = useProgress();
  const [seed, setSeed] = useState(0);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [beh, setBeh] = useState<number | null>(null);

  const el = useMemo(() => bySym(POOL[Math.floor(Math.random() * POOL.length)]), [seed]);
  const v = valenceOf(el);
  const shells = shellsFor(el.z);
  const okV = pick === v;
  const correctBeh = el.kind === "metal" ? 0 : el.kind === "nonmetal" ? 1 : 2;
  const okB = beh === correctBeh;

  const next = () => {
    setSeed(seed + 1);
    setPick(null);
    setBeh(null);
  };

  const choose = (n: number) => {
    if (pick !== null) return;
    setPick(n);
    if (n === v) {
      award("atomq-v-" + el.sym, 3);
    } else setStreak(0);
  };
  const chooseB = (n: number) => {
    if (beh !== null) return;
    setBeh(n);
    if (n === correctBeh) {
      award("atomq-b-" + el.sym, 3);
      const s = streak + 1;
      setStreak(s);
      setBest(Math.max(best, s));
    } else setStreak(0);
  };

  return (
    <div className="rounded-2xl border border-g-200 bg-white/80 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="font-bold text-g-800 flex items-center gap-2"><Dices size={18} /> تحدّي عدّ السطح</div>
        <div className="flex gap-2 text-sm">
          <span className="chip bg-sand-100 text-sand-600"><Flame size={14} /> سلسلة: <Tex c={String(streak)} /></span>
          <span className="chip bg-g-100 text-g-700"><Trophy size={14} /> أفضل: <Tex c={String(best)} /></span>
        </div>
      </div>
      <div className="grid sm:grid-cols-[auto_1fr] gap-4 items-center">
        <div className="rounded-2xl border border-g-200 bg-g-50 p-4 text-center min-w-40">
          <div className="text-5xl font-bold kx text-g-900">{el.sym}</div>
          <div className="text-sm text-g-700 mt-1">{el.ar}</div>
          <div className="mt-2 text-sm"><Tex c={`Z=${el.z}`} /></div>
          <div className="mt-1 text-sm"><Tex c={cfgTex(shells)} /></div>
        </div>
        <div>
          <div className="font-semibold mb-2">كم إلكتروناً في سطح هذه الذرّة؟</div>
          <div className="flex flex-wrap gap-2 mb-3">
            {Array.from({ length: 8 }).map((_, i) => {
              const n = i + 1;
              const cls = pick === null ? "btn-soft" : n === v ? "!bg-[#e1f3e8] !border-ok" : n === pick ? "!bg-[#fbe9e6] !border-bad" : "btn-soft opacity-60";
              return (
                <button key={n} onClick={() => choose(n)} className={`btn !w-11 !h-11 !p-0 border-2 ${cls}`}><Tex c={String(n)} /></button>
              );
            })}
          </div>
          {pick !== null && (
            <div className="anim-fade-up">
              <div className={`text-sm mb-2 ${okV ? "text-ok" : "text-bad"} font-bold`}>
                {okV ? "صحيح!" : "الصحيح:"} <span className="text-g-900 font-medium"><R>{`آخر رقم في التوزيع $${cfgTex(shells)}$ هو $${v}$.`}</R></span>
              </div>
              <div className="font-semibold mb-2">وما السلوك المتوقّع لذرّتها؟</div>
              <div className="grid gap-2">
                {BEH.map((b, i) => {
                  const cls = beh === null ? "border-g-200 bg-white hover:bg-g-50" : i === correctBeh ? "border-ok bg-[#e1f3e8]" : i === beh ? "border-bad bg-[#fbe9e6]" : "border-g-200 bg-white opacity-60";
                  return (<button key={i} onClick={() => chooseB(i)} className={`text-start rounded-xl border-2 px-3 py-2 text-[14.5px] cursor-pointer transition ${cls}`}>{b}</button>);
                })}
              </div>
              {beh !== null && (
                <div className="mt-3 flex items-center gap-3 anim-fade-up">
                  <span className={`font-bold ${okB ? "text-ok" : "text-bad"}`}>{okB ? "أحسنت!" : "راجع تصنيف العنصر: " + kindAr[el.kind]}</span>
                  <button className="btn btn-primary" onClick={next}>سؤال جديد</button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- التبويب ---------------- */
export function AtomTab() {
  return (
    <div className="space-y-6">
      <Section kicker="تأسيس 1" title="مكوّنات الذرّة: من يشارك في الرابطة؟">
        <P>قبل أن نفهم الرابطة يجب أن نعرف **من أين تأتي**. الذرّة نواة صغيرة في الوسط تحيط بها إلكترونات تدور في **سويّات** (مدارات) بعضها خارج بعض.</P>
        <div className="overflow-x-auto rounded-xl border border-g-200">
          <table className="w-full text-[14.5px]">
            <thead className="bg-g-100 text-g-800">
              <tr><th className="p-2.5 text-start">الجسيم</th><th className="p-2.5 text-start">مكانه</th><th className="p-2.5 text-start">شحنته</th><th className="p-2.5 text-start">دوره في الرابطة</th></tr>
            </thead>
            <tbody className="[&>tr:nth-child(even)]:bg-g-50/60">
              <tr><td className="p-2.5 font-bold">البروتون <Tex c="p^+" /></td><td className="p-2.5">النواة</td><td className="p-2.5"><Tex c="+1" /></td><td className="p-2.5">ثابت؛ عدده هو العدد الذري <Tex c="Z" /> الذي يحدّد هوية العنصر</td></tr>
              <tr><td className="p-2.5 font-bold">النيوترون <Tex c="n" /></td><td className="p-2.5">النواة</td><td className="p-2.5"><Tex c="0" /></td><td className="p-2.5">ثابت ولا يشارك في الروابط</td></tr>
              <tr><td className="p-2.5 font-bold">الإلكترون <Tex c="e^-" /></td><td className="p-2.5">السويّات حول النواة</td><td className="p-2.5"><Tex c="-1" /></td><td className="p-2.5">إلكترونات <strong>السوية الأخيرة</strong> وحدها تدخل في الروابط</td></tr>
            </tbody>
          </table>
        </div>
        <Callout kind="tip">إلكترونات السطح (التكافؤ) = إلكترونات **السوية الخارجية الأخيرة** = آخر رقم في التوزيع الإلكتروني. هي واجهة الذرّة التي تلتقي بالذرّات الأخرى.</Callout>
        <P>سعة السويّة رقم $n$ تحسب بالعلاقة التالية، وفي عناصر درسنا (حتى الكالسيوم) لا تتجاوز السوية الأخيرة $8$ إلكترونات:</P>
        <Eq c="y = 2n^{2}\;\Rightarrow\; n=1:\ 2\times 1^{2}=2 \qquad n=2:\ 2\times 2^{2}=8" />
      </Section>

      <Section kicker="مختبر 1" title="استوديو الذرّة: اختر أيّ عنصر من العناصر العشرين الأولى">
        <AtomStudio />
        <Callout kind="lab">جرّب: **الأماكن الشاغرة** تُظهر كم إلكتروناً ينقص السطح ليصل إلى $8$ (أو $2$ في الهيدروجين). قارن [[Na]] مع [[Cl]] ثم [[Ne]].</Callout>
      </Section>

      <Section kicker="تحدٍّ" title="هل أتقنتَ قراءة التوزيع الإلكتروني؟">
        <Challenge />
        <MCQ
          id="atom-q1"
          q="ذرّة توزيعها الإلكتروني $2\text{-}8\text{-}6$. كم إلكتروناً في سطحها، وكم ينقصها لتصل إلى الثمانية؟"
          options={["$6$ في السطح وينقصها $2$", "$8$ في السطح وينقصها $0$", "$2$ في السطح وينقصها $6$", "$16$ في السطح وينقصها $2$"]}
          correct={0}
          explain="السطح هو آخر رقم في التوزيع: $6$. ينقصها $8-6=2$ لتكتمل. (هذه ذرّة الكبريت $\ce{S}$ ويشبهها الأكسجين $2\text{-}6$.)"
        />
        <MCQ
          id="atom-q2"
          q="لماذا يُرسم في تمثيل لويس إلكترونات **السطح** فقط؟"
          options={["لأن الإلكترونات الداخلية لا وجود لها", "لأن الداخلية في سويّات مكتملة قريبة من النواة فلا تدخل في الرابطة", "لأن السطح فقط يحمل شحنة سالبة", "لأن النواة هي التي تتشارك"]}
          correct={1}
          explain="الإلكترونات الداخلية موجودة لكنها تقع في سويّات مكتملة قريبة من النواة؛ الذرّات المتجاورة تتلامس عبر **السطح** وحده."
        />
      </Section>
    </div>
  );
}
