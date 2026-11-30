import { useState, type ReactNode } from "react";
import { Flame, HeartPulse, Layers, Snowflake, Sparkles, Waves, Zap } from "lucide-react";
import { ParticleBox } from "../components/ParticleBox";
import { Callout, Eq, MCQ, P, Pill, Section } from "../components/ui";
import { F, R, Tex } from "../components/Tex";
import { bySym } from "../lib/chem";
import { useProgress } from "../lib/progress";

/* ---------------- السالبية الكهربائية ---------------- */
const EN_EL = ["H", "C", "N", "O", "F", "Na", "Mg", "Al", "Cl", "Ca"];
const QUICK: { f: string; a: string; b: string }[] = [
  { f: "NaCl", a: "Na", b: "Cl" },
  { f: "MgO", a: "Mg", b: "O" },
  { f: "AlCl3", a: "Al", b: "Cl" },
  { f: "HCl", a: "H", b: "Cl" },
  { f: "H2O", a: "H", b: "O" },
  { f: "NH3", a: "H", b: "N" },
  { f: "CH4", a: "H", b: "C" },
  { f: "Cl2", a: "Cl", b: "Cl" },
];

function Electroneg() {
  const [a, setA] = useState("H");
  const [b, setB] = useState("Cl");
  const { award } = useProgress();
  const A = bySym(a);
  const B = bySym(b);
  const ea = A.en!;
  const eb = B.en!;
  const d = Math.abs(ea - eb);
  const zone = d < 0.4 ? "nonpolar" : d < 1.7 ? "polar" : "ionic";
  const name = { nonpolar: "مشتركة غير قطبية (الإلكترونات موزّعة بالتساوي تقريباً)", polar: "مشتركة قطبية (الإلكترونات أقرب إلى الأعلى سالبية)", ionic: "أيونية في الغالب (شبه انتقال كامل)" }[zone];
  // موضع سحابة الإلكترونات بين الذرّتين
  const frac = Math.min(0.97, Math.max(0.03, eb / (ea + eb)));
  const cloudX = 130 + (330 - 130) * (zone === "ionic" ? (eb > ea ? 0.92 : 0.08) : frac);
  const bigIsB = eb >= ea;
  const X = (v: number) => 20 + (v / 3.3) * 500;
  const pk = (x: string, y: string) => {
    setA(x);
    setB(y);
    award("en-" + x + y, 2);
  };
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {QUICK.map((q) => (
          <button key={q.f} onClick={() => pk(q.a, q.b)} className={`btn border !px-3 ${q.a === a && q.b === b ? "pill-on" : "btn-soft"}`}><F c={q.f} /></button>
        ))}
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        {[{ v: a, s: setA, t: "الذرّة الأولى" }, { v: b, s: setB, t: "الذرّة الثانية" }].map((x, i) => (
          <div key={i} className="rounded-xl border border-g-200 bg-white/80 p-2.5">
            <div className="text-xs font-bold text-g-700 mb-1.5">{x.t}</div>
            <div className="flex flex-wrap gap-1.5">
              {EN_EL.map((s) => (<Pill key={s} on={x.v === s} onClick={() => x.s(s)}><Tex c={`\\ce{${s}}`} /></Pill>))}
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-g-200 bg-white overflow-hidden">
        <svg viewBox="0 0 540 330" className="w-full h-auto" role="img" aria-label="سحابة الإلكترونات المشتركة">
          <rect width="540" height="330" fill="#f7fbf8" />
          <defs>
            <radialGradient id="cloud" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#f0b429" stopOpacity=".85" />
              <stop offset="100%" stopColor="#f0b429" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="spec" x1="0" x2="1">
              <stop offset="0%" stopColor="#4d9468" />
              <stop offset="12%" stopColor="#8dc49f" />
              <stop offset="50%" stopColor="#e6c36a" />
              <stop offset="100%" stopColor="#d4812c" />
            </linearGradient>
          </defs>
          {/* الذرّتان */}
          <circle cx="130" cy="90" r={bigIsB ? 34 : 44} fill="#e3f0e7" stroke="#4d9468" strokeWidth="2" style={{ transition: "r .4s" }} />
          <circle cx="330" cy="90" r={bigIsB ? 44 : 34} fill="#e3f0e7" stroke="#4d9468" strokeWidth="2" style={{ transition: "r .4s" }} />
          <ellipse cx={cloudX} cy="90" rx="60" ry="34" fill="url(#cloud)" style={{ transition: "all .6s cubic-bezier(.4,0,.2,1)" }} />
          <text x="130" y="97" textAnchor="middle" className="kx" fontSize="22" fontWeight="700" fill="#1d3b2b">{a}</text>
          <text x="330" y="97" textAnchor="middle" className="kx" fontSize="22" fontWeight="700" fill="#1d3b2b">{b}</text>
          {zone !== "nonpolar" && (
            <g className="kx" fontWeight="700" fontSize="17">
              <text x={bigIsB ? 130 : 330} y="148" textAnchor="middle" fill="#b86a1b">{zone === "ionic" ? "+" : <><tspan className="kxi">δ</tspan>+</>}</text>
              <text x={bigIsB ? 330 : 130} y="148" textAnchor="middle" fill="#2a6a88">{zone === "ionic" ? "\u2212" : <><tspan className="kxi">δ</tspan>{"\u2212"}</>}</text>
            </g>
          )}
          <text x="130" y="38" textAnchor="middle" fontSize="13" fill="#2e5f43" className="kx"><tspan className="kxi">χ</tspan>{` = ${ea.toFixed(2)}`}</text>
          <text x="330" y="38" textAnchor="middle" fontSize="13" fill="#2e5f43" className="kx"><tspan className="kxi">χ</tspan>{` = ${eb.toFixed(2)}`}</text>

          {/* المقياس */}
          <text x="20" y="196" fontSize="13" fontWeight="700" fill="#2e5f43">فرق السالبية الكهربائية</text>
          <rect x="20" y="210" width="500" height="22" rx="11" fill="url(#spec)" />
          <line x1={X(0.4)} y1="205" x2={X(0.4)} y2="238" stroke="#fff" strokeWidth="2" />
          <line x1={X(1.7)} y1="205" x2={X(1.7)} y2="238" stroke="#fff" strokeWidth="2" />
          <text x={X(0.2)} y="256" textAnchor="middle" fontSize="11.5" fill="#2e5f43">مشتركة</text>
          <text x={X(1.05)} y="256" textAnchor="middle" fontSize="11.5" fill="#6a5a15">مشتركة قطبية</text>
          <text x={X(2.5)} y="256" textAnchor="middle" fontSize="11.5" fill="#9a5a14">أيونية</text>
          <g style={{ transform: `translateX(${X(d)}px)`, transition: "transform .6s cubic-bezier(.4,0,.2,1)" }}>
            <path d="M0,204 l-9,-14 h18 z" fill="#1d3b2b" />
            <circle cx="0" cy="221" r="11" fill="#fff" stroke="#1d3b2b" strokeWidth="3" />
          </g>
          <text x="270" y="300" textAnchor="middle" className="kx" fontSize="17" fill="#1d3b2b" fontWeight="700"><tspan>{"\u0394"}</tspan><tspan className="kxi">χ</tspan>{` = |${ea.toFixed(2)} \u2212 ${eb.toFixed(2)}| = ${d.toFixed(2)}`}</text>
        </svg>
        <div className="px-4 py-3 border-t border-g-100 text-[14.5px] leading-[1.95]">
          <strong className="text-g-800">التصنيف المبسّط: </strong> {name}.
        </div>
      </div>
      <Callout kind="enrich">هذه قاعدة **تقريبية** تُستخدم في المراحل المتقدّمة؛ فالطبيعة تدرّج بين الأيونية والمشتركة وليست حدّاً قاطعاً. لاحظ أن [[AlCl3]] يقع قرب الحدّ، وهذا ما يفسّر ملاحظة الأمانة العلمية في الدرس.</Callout>
    </div>
  );
}

/* ---------------- الغليان لا يكسر الرابطة ---------------- */
function BoilDemo() {
  const [hot, setHot] = useState(false);
  const liquid = [[70, 205], [120, 215], [170, 200], [220, 218], [95, 245], [150, 248]];
  const gas = [[60, 60], [150, 100], [240, 50], [300, 120], [90, 150], [200, 150]];
  const mols = (hot ? gas : liquid).map(([x, y]) => ({ x, y }));
  return (
    <div className="rounded-2xl border border-g-200 bg-white/80 p-3">
      <svg viewBox="0 0 360 280" className="w-full h-auto" role="img" aria-label="الغليان لا يكسر الروابط داخل جزيء الماء">
        <rect width="360" height="280" rx="14" fill={hot ? "#fdf3e4" : "#eaf4f9"} style={{ transition: "fill .6s" }} />
        <rect x="14" y="14" width="332" height="252" rx="10" fill="none" stroke="#9db4c0" strokeDasharray="5 5" />
        {mols.map((m, i) => (
          <g key={i} style={{ transform: `translate(${m.x}px,${m.y}px) rotate(${hot ? i * 40 : 0}deg)`, transition: `transform ${0.9 + i * 0.12}s cubic-bezier(.4,0,.2,1)` }}>
            <line x1="0" y1="0" x2="-15" y2="13" stroke="#6b7a72" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="0" y1="0" x2="15" y2="13" stroke="#6b7a72" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="-15" cy="13" r="7" fill="#f1f5f2" stroke="#8b98a3" />
            <circle cx="15" cy="13" r="7" fill="#f1f5f2" stroke="#8b98a3" />
            <circle r="11" fill="#d65f52" stroke="#a63e33" />
            <text y="4.5" textAnchor="middle" className="kx" fontSize="12" fontWeight="700" fill="#fff">O</text>
          </g>
        ))}
        <text x="180" y="270" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#2e5f43">{hot ? "بخار الماء: الجزيئات متباعدة وكل جزيء ما زال " : "ماء سائل: الجزيئات متقاربة"}
          {hot && <tspan className="kx">H<tspan dy="3" fontSize="9">2</tspan><tspan dy="-3">O</tspan></tspan>}</text>
      </svg>
      <div className="flex items-center gap-3 mt-2">
        <button className={`btn ${hot ? "btn-soft border" : "btn-primary"}`} onClick={() => setHot(!hot)}>{hot ? <Snowflake size={16} /> : <Flame size={16} />} {hot ? "برّد" : "سخّن إلى الغليان"}</button>
        <p className="text-[13.5px] leading-[1.85] flex-1">الروابط **داخل** الجزيء (بين [[O]] و[[H]]) لم تنكسر! الذي تغلّبنا عليه هو التجاذب **بين** الجزيئات.</p>
      </div>
    </div>
  );
}

const FACTS: { icon: ReactNode; t: string; d: string }[] = [
  { icon: <Flame size={22} />, t: "لماذا لا ينصهر ملح الطعام في قدر الطبخ؟", d: "حرارة القلي تبلغ نحو $200\\,^{\\circ}\\mathrm{C}$ فقط، بينما يحتاج ملح الطعام إلى $801\\,^{\\circ}\\mathrm{C}$ ليصهر. أمّا السكر (رابطته مشتركة) فيبدأ بالانصهار عند نحو $186\\,^{\\circ}\\mathrm{C}$ ولذلك يتحوّل إلى كراميل بسهولة." },
  { icon: <Layers size={22} />, t: "الألماس: استثناء ذهبي", d: "الألماس كربون صرف تتّصل ذرّاته كلها بروابط **مشتركة** في شبكة ضخمة، فهو أصلب مادة طبيعية! لذلك نقول في الكتاب: «**معظم** المركّبات المشتركة غازات» وليس كلها." },
  { icon: <Waves size={22} />, t: "ماء البحر يوصل الكهرباء والمقطّر لا", d: "الماء النقي جزيئات متعادلة، أمّا ماء البحر ففيه أيونات ملح الطعام الحرّة [[Na+]] و[[Cl-]] تحمل التيار. لهذا يُحذَّر من الأجهزة الكهربائية قرب الماء المالح." },
  { icon: <HeartPulse size={22} />, t: "أيونات تتحرّك في جسمك", d: "الأعصاب والعضلات تعمل بحركة أيونات مثل [[Na+]] و[[K+]] و[[Ca^2+]] عبر الأغشية؛ ولهذا تحتوي مشروبات الرياضيين على أملاح (إلكتروليتات)." },
  { icon: <Zap size={22} />, t: "أكسيد المغنزيوم يبطّن الأفران", d: "[[MgO]] ينصهر عند نحو $2852\\,^{\\circ}\\mathrm{C}$، وهذا يجعله عازلاً ممتازاً للحرارة في الأفران الصناعية. هو مثال رائع على متانة الشبكة الأيونية." },
  { icon: <Sparkles size={22} />, t: "الغرافيت يوصل لأنه استثناء", d: "الغرافيت أيضاً كربون برابط مشترك لكنه ينقل الكهرباء لأن في بنيته إلكترونات حرّة الحركة بين الطبقات؛ وهو الاستثناء المذكور في خواص اللافلزّات." },
];

export function EnrichTab() {
  const [field, setField] = useState(false);
  return (
    <div className="space-y-6">
      <Callout kind="enrich" title="هذا التبويب خارج منهج الكتاب">
        مادّة إثرائية لتوسيع فهمك. لن تُسأل عنها في أسئلة الكتاب، لكنها تجعل الصورة أوضح وتجيب عن أسئلة الفضوليين.
      </Callout>

      <Section kicker="إثراء 1" title="لماذا يوجد بين الأيونية والمشتركة تدرّج؟ السالبية الكهربائية">
        <P>بعض الذرّات «أقوى» من غيرها في **جذب** إلكترونات الرابطة نحوها. نقيس هذه القدرة بـ**السالبية الكهربائية** ونرمز لها بـ $\chi$ (حرف «خاي»). كلما كبُر **الفرق** بين ذرّتين زاد ميل الإلكترونات إلى جهة واحدة، حتى يصل إلى انتقال شبه كامل (أيونية).</P>
        <Eq c="\Delta\chi = |\chi_{A} - \chi_{B}|" />
        <Electroneg />
        <MCQ id="en-q1" q="في جزيء $\ce{HCl}$ تنجذب إلكترونات الرابطة نحو ذرّة الكلور أكثر. ماذا يعني ذلك؟" options={["الكلور أقلّ سالبية من الهيدروجين", "الكلور أعلى سالبية فيحمل شحنة جزئية سالبة $\\delta-$", "الرابطة صارت أيونية كاملة", "الهيدروجين صار غازاً نبيلاً"]} correct={1} explain="الكلور ($3.16$) أعلى سالبية من الهيدروجين ($2.20$) فيجذب الزوج المشترك نحوه ويحمل شحنة جزئية سالبة، لكن الرابطة تبقى **مشتركة قطبية** ولا يحدث انتقال كامل." />
      </Section>

      <Section kicker="إثراء 2" title="الرابطة المعدنية: ما الذي يمسك ذرّات الفلزّ؟">
        <P>وردت كلمة «معدنية» في خيارات سؤال الكتاب (ص17) كخيار خاطئ لجزيء الهيدروجين. فما هي؟ في الفلزّ تفقد الذرّات إلكترونات سطحها فتبقى **أيونات موجبة** مرتّبة في شبكة، تسبح بينها **بحر من الإلكترونات الحرّة** يمسك الجميع معاً. هذا يفسّر **بريق** الفلزّ و**توصيله** للكهرباء وقابليته للطرق.</P>
        <div className="grid md:grid-cols-[1.4fr_1fr] gap-4 items-start">
          <div>
            <ParticleBox mode="metal" field={field} height={230} />
            <div className="flex items-center gap-3 mt-2">
              <button className={`btn ${field ? "btn-primary" : "btn-soft border"}`} onClick={() => setField(!field)}><Zap size={16} /> {field ? "الجهد مطبّق: الإلكترونات تنساب" : "طبّق فرق جهد"}</button>
              <span className="text-xs text-g-600 flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-[#f0b429]" /> إلكترونات حرّة</span>
            </div>
          </div>
          <div className="rounded-xl border border-g-200 bg-white p-3 text-[14.5px] leading-[1.95]">
            <div className="font-bold text-g-800 mb-1">الفلزّ مقابل البلّورة الأيونية</div>
            عند <strong>طرق الفلزّ</strong> تنزلق الطبقات فوق بعضها والبحر الإلكتروني يملأ الفراغ فيبقى متماسكاً <strong>(قابل للطرق)</strong>. أمّا البلّورة الأيونية فعند انزلاق طبقة تتنافر الشحنات المتماثلة فتتحطّم <strong>(هشّة)</strong>، كما رأيت في تبويب الرابطة الأيونية.
          </div>
        </div>
      </Section>

      <Section kicker="إثراء 3" title="الغليان لا يكسر الرابطة: داخل الجزيء مقابل بين الجزيئات">
        <P>سؤال يحيّر كثيرين: الماء يغلي عند $100$ درجة فقط، فهل كُسرت الرابطة بين الأكسجين والهيدروجين؟ **لا**! جرّب بنفسك:</P>
        <BoilDemo />
        <Callout kind="tip">لهذا السبب تغلي المواد المشتركة عند درجات منخفضة: التجاذب **بين** جزيئاتها ضعيف. بينما في المواد الأيونية التجاذب بين الأيونات هو **نفسه الرابطة** وهو قويّ، فتنصهر عند درجات مرتفعة جداً.</Callout>
      </Section>

      <Section kicker="إثراء 4" title="الكيمياء من حولك: ستّ حقائق مدهشة">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {FACTS.map((f, i) => (
            <div key={i} className="rounded-2xl border border-g-200 bg-white p-4 hover:shadow-md hover:-translate-y-0.5 transition">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-g-100 to-sand-100 text-g-700 grid place-items-center mb-3">{f.icon}</div>
              <div className="font-bold text-g-900 mb-1.5 leading-snug">{f.t}</div>
              <div className="text-[14px] leading-[1.9] text-g-900/85"><R>{f.d}</R></div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
