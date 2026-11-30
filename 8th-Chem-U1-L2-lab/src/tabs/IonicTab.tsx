import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, Hammer, RotateCcw } from "lucide-react";
import { TransferScene } from "../components/TransferScene";
import { Callout, Eq, MCQ, P, Section } from "../components/ui";
import { R, Tex } from "../components/Tex";
import { IONICS, bySym, gainOf, ionTex, lcm, lossOf } from "../lib/chem";
import { useProgress } from "../lib/progress";

/* ---------------- مختبر النسبة ---------------- */
const METALS = ["Li", "Na", "K", "Mg", "Ca", "Al"];
const NONMETALS = ["F", "Cl", "O", "S", "N"];

function RatioLab() {
  const [m, setM] = useState("Mg");
  const [n, setN] = useState("Cl");
  const { award } = useProgress();
  const M = bySym(m);
  const N = bySym(n);
  const lose = lossOf(M);
  const gain = gainOf(N);
  const L = lcm(lose, gain);
  const nm = L / lose;
  const nn = L / gain;
  const formula = `\\ce{${m}${nm > 1 ? nm : ""}${n}${nn > 1 ? nn : ""}}`;

  useEffect(() => {
    award("ratio-" + m + n, 2);
  }, [m, n, award]);

  return (
    <div className="rounded-2xl border border-g-200 bg-white/80 p-4 space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <div className="text-sm font-bold text-g-800 mb-1.5">اختر فلزّاً (يفقد)</div>
          <div className="flex flex-wrap gap-1.5">
            {METALS.map((s) => (
              <button key={s} onClick={() => setM(s)} className={`btn !px-3 !py-1.5 border ${m === s ? "pill-on" : "btn-soft"}`}><Tex c={`\\ce{${s}}`} /></button>
            ))}
          </div>
        </div>
        <div>
          <div className="text-sm font-bold text-g-800 mb-1.5">اختر لافلزّاً (يكتسب)</div>
          <div className="flex flex-wrap gap-1.5">
            {NONMETALS.map((s) => (
              <button key={s} onClick={() => setN(s)} className={`btn !px-3 !py-1.5 border ${n === s ? "pill-on" : "btn-soft"}`}><Tex c={`\\ce{${s}}`} /></button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-3 text-[14.5px]">
        <div className="rounded-xl border border-[#efc99b] bg-[#fbefe0] p-3">
          <div className="font-bold text-cat mb-1">الفلزّ <Tex c={`\\ce{${m}}`} /> ({M.ar})</div>
          <R>{`سطحه $${lose}$ فيفقدها كلها ويصير `}</R><Tex c={ionTex(m, lose)} />
        </div>
        <div className="rounded-xl border border-[#a9cfdb] bg-[#e6f1f6] p-3">
          <div className="font-bold text-an mb-1">اللافلزّ <Tex c={`\\ce{${n}}`} /> ({N.ar})</div>
          <R>{`ينقصه $${gain}$ ليكمل الثمانية فيصير `}</R><Tex c={ionTex(n, -gain)} />
        </div>
        <div className="rounded-xl border border-g-300 bg-g-50 p-3">
          <div className="font-bold text-g-800 mb-1">تساوي المنقول</div>
          <R>{`نبحث عن أصغر عدد مشترك: $\\operatorname{lcm}(${lose},${gain})=${L}$ إلكتروناً منقولاً.`}</R>
        </div>
      </div>

      {/* الحبيبات */}
      <div className="rounded-2xl bg-gradient-to-b from-white to-g-50 border border-g-200 p-4">
        <div className="flex flex-wrap items-center justify-center gap-2" dir="ltr">
          {Array.from({ length: nm }).map((_, i) => (
            <span key={"m" + i} className="px-3 py-2 rounded-full bg-[#fbefe0] border-2 border-cat text-cat font-bold anim-pop" style={{ animationDelay: `${i * 80}ms` }}><Tex c={ionTex(m, lose)} /></span>
          ))}
          <span className="text-2xl text-g-400 px-1">+</span>
          {Array.from({ length: nn }).map((_, i) => (
            <span key={"n" + i} className="px-3 py-2 rounded-full bg-[#e6f1f6] border-2 border-an text-an font-bold anim-pop" style={{ animationDelay: `${(i + nm) * 80}ms` }}><Tex c={ionTex(n, -gain)} /></span>
          ))}
        </div>
        <Eq c={`${nm}\\times(+${lose}) + ${nn}\\times(-${gain}) = ${nm * lose} - ${nn * gain} = 0`} />
        <div className="flex items-center justify-center gap-3 text-lg font-bold">
          <span className="text-g-700 text-sm font-semibold">الوحدة المتعادلة كهربائياً:</span>
          <span className="rounded-xl bg-white border-2 border-g-400 px-4 py-1.5 text-2xl"><Tex c={formula} /></span>
          <span className="text-sm font-semibold text-g-700">نسبة <Tex c={`${nm}:${nn}`} /></span>
        </div>
      </div>
      <p className="text-[13px] text-g-700">القاعدة: **مجموع الإلكترونات المفقودة = مجموع الإلكترونات المكتسبة**، والمجموع الجبري للشحنات يساوي صفراً. (كتابة الصيغ بالتفصيل موضوع الدرس التالي.)</p>
    </div>
  );
}

/* ---------------- البلّورة تتحطّم ---------------- */
function Lattice() {
  const [stage, setStage] = useState(0);
  const timers = useRef<number[]>([]);
  const COLS = 8;
  const ROWS = 5;
  const S = 46;
  const ox = 36;
  const oy = 30;

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const hit = () => {
    if (stage !== 0) return;
    setStage(1);
    timers.current.push(window.setTimeout(() => setStage(2), 1500));
  };
  const reset = () => {
    timers.current.forEach(clearTimeout);
    setStage(0);
  };

  const cells: ReactNode[] = [];
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++) {
      const q = (r + c) % 2 === 0 ? 1 : -1;
      const top = r < 2;
      const dx = top && stage >= 1 ? S : 0;
      const dy = top && stage === 2 ? -26 : !top && stage === 2 ? 8 : 0;
      const x = ox + c * S;
      const y = oy + r * S;
      cells.push(
        <g key={`${r}-${c}`} style={{ transform: `translate(${x + dx}px,${y + dy}px)`, transition: "transform .9s cubic-bezier(.4,0,.2,1)" }}>
          <circle r={q > 0 ? 12 : 16.5} fill={q > 0 ? "#d4812c" : "#357e9e"} stroke="#fff" strokeWidth="1.5" />
          <text y="5" textAnchor="middle" className="kx" fontSize="15" fontWeight="700" fill="#fff">{q > 0 ? "+" : "\u2212"}</text>
        </g>,
      );
    }

  // علامات التنافر عند خط القصّ
  const marks: ReactNode[] = [];
  if (stage >= 1) {
    for (let c = 0; c < COLS; c++) {
      const xTop = ox + c * S + S;
      if (xTop > ox + (COLS - 1) * S) continue;
      marks.push(
        <g key={c} className="anim-blink" style={{ transform: `translate(${xTop}px,${oy + 1.5 * S + (stage === 2 ? -9 : 0)}px)` }}>
          <path d="M-8,-9 L0,0 L-8,9 M8,-9 L0,0 L8,9" stroke="#c75a4b" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>,
      );
    }
  }

  return (
    <div className="rounded-2xl border border-g-200 bg-white/80 p-3 sm:p-4">
      <svg viewBox="0 0 440 290" className="w-full h-auto" role="img" aria-label="تحطّم البلّورة الأيونية عند الطرق">
        <rect width="440" height="290" rx="14" fill="#f7fbf8" />
        {stage === 2 && <path d={`M${ox - 22},${oy + 1.5 * S - 4} l30,10 l30,-12 l30,12 l30,-10 l30,12 l30,-10 l30,12 l30,-12 l30,10`} stroke="#c75a4b" strokeWidth="2.5" fill="none" strokeDasharray="5 4" opacity=".9" />}
        {cells}
        {marks}
        {stage === 0 && (
          <g>
            <path d={`M${ox + 3.5 * S},${oy - 10} v-8`} stroke="#8b98a3" />
          </g>
        )}
      </svg>
      <div className="flex flex-wrap items-center gap-3 mt-2">
        <button className="btn btn-primary" disabled={stage !== 0} onClick={hit}><Hammer size={16} /> اطرق البلّورة</button>
        <button className="btn btn-ghost" onClick={reset}><RotateCcw size={15} /> إعادة</button>
        <div className="text-[14.5px] leading-[1.9] flex-1 min-w-60">
          {stage === 0 && <span>كل أيون موجب محاط بأيونات سالبة وبالعكس، فالتجاذب قويّ في كل الاتجاهات.</span>}
          {stage === 1 && <span className="text-bad font-semibold">انزلقت طبقة بمقدار أيون واحد: صارت الأيونات المتشابهة الشحنة متقابلة فتتنافر!</span>}
          {stage === 2 && <span className="text-bad font-semibold">التنافر يشقّ البلّورة وتتفتّت. لذلك المركّبات الأيونية صلبة لكنها **هشّة**.</span>}
        </div>
      </div>
    </div>
  );
}

/* ---------------- التبويب ---------------- */
export function IonicTab({ go }: { go: (id: string) => void }) {
  const [sel, setSel] = useState("nacl");
  const spec = IONICS.find((x) => x.id === sel)!;

  return (
    <div className="space-y-6">
      <Section kicker="الرابطة الأولى · الكتاب ص14" title="1 - الرابطة الأيونية: رحلة الإلكترون من [[Na]] إلى [[Cl]]">
        <Callout kind="book" page="14" title="أُلاحِظُ التوزّع الإلكتروني لذرّتي الصّوديوم والكلور">
          حتّى تتحقّق قاعدة الثمانيّة نُلاحظُ أنّ ذرّة الصّوديوم [[Na]] تميل إلى **فقدان** إلكترونها السطحي وذرّة الكلور [[Cl]] تميل إلى **اكتساب** إلكترون.
        </Callout>
        <P>اختر مركّباً ثم تابع المراحل الأربع بنفسك، أو اضغط «تشغيل». راقب كيف يحافظ المجموع **الجبري** للشحنات على الصفر في الوحدة النهائية.</P>
        <div className="flex flex-wrap gap-2 mb-3">
          {IONICS.map((x) => (
            <button key={x.id} onClick={() => setSel(x.id)} className={`btn border ${sel === x.id ? "pill-on" : "btn-soft"}`}>
              <Tex c={x.tex} /> <span className="text-xs opacity-80">{x.name}</span>
            </button>
          ))}
        </div>
        <TransferScene spec={spec} />
        <Callout kind="book" page="14" title="كما في الكتاب">
          عند ارتباط الصّوديوم مع الكلور تفقد ذرّة الصّوديوم إلكترونًا واحدًا متحوّلةً إلى أيون الصّوديوم [[Na+]] بينما تكسب ذرّة الكلور ذلك الإلكترون متحوّلةً إلى أيون الكلوريد [[Cl-]] وتتحقّق بذلك قاعدة الثمانية لكليهما.
        </Callout>
        <Callout kind="book" page="15" title="أستنتج">
          الرابطة الأيونيّة: قوى تجاذب كهربائيّة ساكنة بين أيون موجب وأيون سالب.
        </Callout>
        <Callout kind="tip" title="دقّة الكلمات الثلاث في التعريف">
          **تجاذب** (شدّ متبادل) · **كهربائية** (بين شحنتين متعاكستين) · **ساكنة** (الأيونات مستقرّة في مواقعها داخل البلّورة). وانتبه: **انتقال الإلكترون** هو الذي يصنع الأيونين، أمّا **الرابطة** نفسها فهي التجاذب بين الأيونين الناتجين.
        </Callout>
        <MCQ id="ionic-q1" q="ما الذي يُسمّى «الرابطة الأيونية» بدقّة؟" options={["انتقال الإلكترون من الصوديوم إلى الكلور", "التجاذب الكهربائي الساكن بين الأيون الموجب والأيون السالب", "اشتراك ذرّتين بزوج إلكترونات", "تجاذب بين نواتين"]} correct={1} explain="الانتقال هو **كيفية تكوّن الأيونين**، أمّا الرابطة الأيونية فهي **قوى التجاذب الكهربائية الساكنة** بين الأيونين المتعاكسين." />
      </Section>

      <Section kicker="مثال محلول" title="لماذا تختلف النسبة؟ مختبر الأيونات المتعادلة">
        <P>في [[NaCl]] و[[MgO]] و[[CaO]] كانت النسبة $1:1$ لأن ما يفقده الفلزّ يساوي ما يكتسبه اللافلزّ. لكن في [[MgCl2]] و[[Na2O]] لا يتساوى الفقد والاكتساب فنحتاج أكثر من ذرّة من أحد الطرفين. اختر أي فلزّ ولافلزّ واكتشف النسبة بنفسك.</P>
        <RatioLab />
        <Callout kind="think" title="جرّب هذه التحدّيات">
          اختر [[Al]] مع [[O]]: كم ذرّة من كل منهما؟ ولماذا؟ ثم اختر [[Al]] مع [[N]]: لماذا عادت النسبة $1:1$؟
        </Callout>
        <MCQ id="ionic-q2" q="لماذا تحتاج ذرّة أكسجين واحدة إلى ذرّتي صوديوم لتكوين $\ce{Na2O}$؟" options={["لأن الأكسجين يفقد إلكتروناً", "لأن الأكسجين ينقصه إلكترونان وكل صوديوم يعطي إلكتروناً واحداً فقط", "لأن الصوديوم يكتسب إلكترونين", "لأن الأكسجين فلزّ"]} correct={1} explain="$\ce{O}$ ينقصه $2$ ليصل إلى $8$، و$\ce{Na}$ يعطي $1$ فقط، فنحتاج $1+1=2$ ذرّة صوديوم: $2\times(+1)+(-2)=0$." />
      </Section>

      <Section kicker="خواص المركّبات الأيونية · الكتاب ص15" title="الشبكة البلّورية: سرّ الصلابة والهشاشة">
        <Callout kind="book" page="15" title="إضاءة">
          المركبات ذات الرابطة الأيونية صلبة في الدرجة العادية من الحرارة، ولا تنقل التيار الكهربائي في حالتها الصلبة بينما محاليلها ومصاهيرها تنقل التيار الكهربائي ودرجات غليانها وانصهارها مرتفعة.
        </Callout>
        <P>لا تحفظ هذه الخواص كجمل منفصلة، فكلّها نتائج لحقيقة واحدة: **الشبكة البلّورية**؛ حول كل أيون موجب أيونات سالبة من جميع الجهات والعكس. جرّب أن تطرق البلّورة:</P>
        <Lattice />
        <div className="overflow-x-auto rounded-xl border border-g-200 mt-4">
          <table className="w-full text-[14.5px]">
            <thead className="bg-g-100 text-g-800"><tr><th className="p-2.5 text-start">الخاصية</th><th className="p-2.5 text-start">السبب في البنية البلّورية</th></tr></thead>
            <tbody className="[&>tr:nth-child(even)]:bg-g-50/60">
              <tr><td className="p-2.5 font-bold">صلبة في الدرجة العادية</td><td className="p-2.5">التجاذب الكهربائي قويّ جداً فيثبّت الأيونات في مواضع منتظمة متقاربة.</td></tr>
              <tr><td className="p-2.5 font-bold">انصهار وغليان مرتفعان</td><td className="p-2.5">الصهر يحتاج طاقة كبيرة للتغلّب على ملايين قوى التجاذب المتشابكة.</td></tr>
              <tr><td className="p-2.5 font-bold">لا تنقل التيار صلبة</td><td className="p-2.5">الأيونات مقيّدة فلا توجد شحنات حرّة الحركة.</td></tr>
              <tr><td className="p-2.5 font-bold">محاليلها ومصاهيرها تنقل التيار</td><td className="p-2.5">تتفكّك الشبكة فتتحرّر الأيونات وتحمل التيار.</td></tr>
            </tbody>
          </table>
        </div>
        <Callout kind="warn" title="احذر البتر في الامتحان!">
          عبارة «المركّبات الأيونية لا تنقل التيار» **ناقصة**. الصواب: لا تنقله وهي **صلبة**، وتنقله في **محاليلها ومصاهيرها**.
        </Callout>
        <button className="btn btn-primary" onClick={() => go("props")}>اختبر ذلك في مختبر الخواص <ArrowLeft size={16} /></button>
      </Section>
    </div>
  );
}
