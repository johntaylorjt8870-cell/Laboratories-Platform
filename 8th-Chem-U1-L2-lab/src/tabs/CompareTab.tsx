import { useMemo, useState } from "react";
import { Flame, RotateCcw, Trophy } from "lucide-react";
import { Callout, MCQ, P, PeriodicPicker, Reveal, Section } from "../components/ui";
import { F, R, Tex } from "../components/Tex";
import { bySym, gainOf, ionTex, kindAr, kindColor, lcm, lossOf, targetOf, valenceOf, type El } from "../lib/chem";
import { useProgress } from "../lib/progress";

/* ---------------- رسم مقارنة متحرّك ---------------- */
function CompareAnim() {
  const dur = "6s";
  return (
    <svg viewBox="0 0 640 250" className="w-full h-auto rounded-2xl border border-g-200 bg-white" role="img" aria-label="مقارنة بين انتقال الإلكترون ومشاركته">
      <defs>
        <filter id="cmpGlow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="2.4" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <rect width="640" height="250" fill="#f7fbf8" />
      <line x1="320" y1="14" x2="320" y2="236" stroke="#cde3d3" strokeDasharray="5 6" />

      {/* لوحة أيونية (على اليمين لتوافق ترتيب الجدول RTL) */}
      <g transform="translate(320 0)">
      <text x="160" y="28" textAnchor="middle" fontSize="15" fontWeight="700" fill="#b86a1b">انتقال الإلكترون: رابطة أيونية</text>
      <g>
        <circle cx="70" cy="125" r="48" fill="rgba(212,129,44,.12)" stroke="#d4812c" strokeWidth="1.6" />
        <circle cx="70" cy="125" r="24" fill="rgba(212,129,44,.08)" stroke="#e0b484" />
        <circle cx="70" cy="125" r="12" fill="#2e6f4a" />
        <text x="70" y="130" textAnchor="middle" className="kx" fontSize="11" fill="#fff" fontWeight="700">Na</text>
        <circle cx="250" cy="125" r="48" fill="rgba(53,126,158,.12)" stroke="#357e9e" strokeWidth="1.6" />
        <circle cx="250" cy="125" r="24" fill="rgba(53,126,158,.08)" stroke="#8cb8cb" />
        <circle cx="250" cy="125" r="12" fill="#2e6f4a" />
        <text x="250" y="130" textAnchor="middle" className="kx" fontSize="11" fill="#fff" fontWeight="700">Cl</text>
        <circle r="6" fill="#f0b429" stroke="#a98625" filter="url(#cmpGlow)">
          <animateMotion dur={dur} repeatCount="indefinite" keyPoints="0;0;1;1" keyTimes="0;0.2;0.55;1" calcMode="linear" path="M118,125 Q184,70 202,125" />
        </circle>
        <g opacity="0">
          <animate attributeName="opacity" dur={dur} repeatCount="indefinite" values="0;0;1;1" keyTimes="0;0.55;0.62;1" />
          <text x="70" y="70" textAnchor="middle" className="kx" fontSize="26" fontWeight="700" fill="#b86a1b">Na<tspan dy="-9" fontSize="16">+</tspan></text>
          <text x="250" y="70" textAnchor="middle" className="kx" fontSize="26" fontWeight="700" fill="#2a6a88">Cl<tspan dy="-9" fontSize="16">{"\u2212"}</tspan></text>
          <path d="M122,125 H198" stroke="#2e6f4a" strokeWidth="3" strokeDasharray="6 5" className="flow-dash" />
        </g>
        <text x="160" y="205" textAnchor="middle" fontSize="13" fill="#2e5f43" fontWeight="600">فلزّ + لافلزّ</text>
        <text x="160" y="225" textAnchor="middle" fontSize="12.5" fill="#6b8577">الناتج: أيونان يتجاذبان كهربائياً</text>
      </g>

      </g>

      {/* لوحة مشتركة (على اليسار) */}
      <g transform="translate(-320 0)">
      <text x="480" y="28" textAnchor="middle" fontSize="15" fontWeight="700" fill="#1f5a3a">مشاركة الإلكترونات: رابطة مشتركة</text>
      <g>
        <circle cx="440" cy="125" r="46" fill="rgba(77,148,104,.13)" stroke="#4d9468" strokeWidth="1.6" strokeDasharray="5 4" />
        <circle cx="520" cy="125" r="46" fill="rgba(77,148,104,.13)" stroke="#4d9468" strokeWidth="1.6" strokeDasharray="5 4" />
        <clipPath id="cmpClip"><circle cx="440" cy="125" r="46" /></clipPath>
        <g clipPath="url(#cmpClip)"><circle cx="520" cy="125" r="46" fill="rgba(240,180,41,.3)" /></g>
        <circle cx="440" cy="125" r="13" fill="#2e6f4a" />
        <circle cx="520" cy="125" r="13" fill="#2e6f4a" />
        <text x="440" y="130" textAnchor="middle" className="kx" fontSize="12" fill="#fff" fontWeight="700">H</text>
        <text x="520" y="130" textAnchor="middle" className="kx" fontSize="12" fill="#fff" fontWeight="700">H</text>
        {[0, 1].map((k) => (
          <circle key={k} r="5.8" fill="#f0b429" stroke="#a98625" filter="url(#cmpGlow)">
            <animateMotion dur="3s" repeatCount="indefinite" begin={`${k * -1.5}s`} path="M480,125 m-14,0 a14,26 0 1,0 28,0 a14,26 0 1,0 -28,0" />
          </circle>
        ))}
        <text x="480" y="205" textAnchor="middle" fontSize="13" fill="#2e5f43" fontWeight="600">لافلزّ + لافلزّ</text>
        <text x="480" y="225" textAnchor="middle" fontSize="12.5" fill="#6b8577">الناتج: جزيء متعادل بزوج مشترك</text>
      </g>
      </g>
    </svg>
  );
}

/* ---------------- المتنبّئ بالرابطة ---------------- */
interface Pred {
  tone: "ionic" | "cov" | "none" | "metal" | "other";
  title: string;
  lines: string[];
  formula?: string;
}

function predict(a: El, b: El): Pred {
  const ks = [a.kind, b.kind];
  if (ks.includes("noble")) return { tone: "none", title: "لا رابطة عادةً", lines: ["أحد العنصرين غاز نبيل: سطحه **مكتمل** فهو مستقر ولا يميل إلى الفقد أو الاكتساب أو المشاركة."] };
  if (ks.includes("metalloid")) return { tone: "other", title: "خارج قواعد الدرس", lines: ["أشباه الفلزّات (مثل [[B]] و[[Si]]) سلوكها وسط بين الفلزّ واللافلزّ، وتُدرس في مراحل لاحقة."] };
  const M = ks.filter((k) => k === "metal").length;
  if (M === 2) return { tone: "metal", title: "فلزّ مع فلزّ", lines: ["لا يوجد لافلزّ يستقبل الإلكترونات، فلا تنشأ أيونات متعاكسة ولا اشتراك بأزواج.", "تتماسك ذرّات الفلزّ برابطة من نوع آخر تسمّى **الرابطة الفلزّية** (من خارج الدرس، انظر تبويب الإثراء)."] };
  if (M === 1) {
    const m = a.kind === "metal" ? a : b;
    const n = a.kind === "metal" ? b : a;
    const lose = lossOf(m);
    const gain = gainOf(n);
    const L = lcm(lose, gain);
    const nm = L / lose;
    const nn = L / gain;
    return {
      tone: "ionic",
      title: "رابطة أيونية",
      formula: `\\ce{${m.sym}${nm > 1 ? nm : ""}${n.sym}${nn > 1 ? nn : ""}}`,
      lines: [
        `فلزّ + لافلزّ ← **انتقال** إلكترونات من [[${m.sym}]] إلى [[${n.sym}]].`,
        `[[${m.sym}]] (سطحه $${lose}$) يفقد $${lose}$ ← $${ionTex(m.sym, lose)}$`,
        `[[${n.sym}]] ينقصه $${gain}$ ← $${ionTex(n.sym, -gain)}$`,
        `النسبة $${nm}:${nn}$ لأن $\\operatorname{lcm}(${lose},${gain})=${L}$ إلكتروناً منقولاً.`,
        ...(n.sym === "H" ? ["حالة خاصة: الهيدروجين مع الفلزّات النشطة يكوّن أيون الهيدريد [[H-]]، وهي مركّبات نادرة."] : []),
      ],
    };
  }
  // لافلزّان
  const lines = ["لافلزّ + لافلزّ ← لا مانح يفقد إلكتروناته بسهولة ← تتشارك الذرّتان بأزواج من الإلكترونات."];
  let formula: string | undefined;
  if (a.sym === b.sym) {
    const need = targetOf(a) - valenceOf(a);
    const ch = ["", "-", "=", "#"][need];
    formula = `\\ce{${a.sym}2}`;
    lines.push(`[[${a.sym}]] ينقصه $${need}$ فيتشارك الجزيء بـ $${need}$ ${need === 1 ? "زوج" : need === 2 ? "زوجين" : "أزواج"}: [[${a.sym}${ch}${a.sym}]].`);
  } else if (a.sym === "H" || b.sym === "H") {
    const x = a.sym === "H" ? b : a;
    const need = targetOf(x) - valenceOf(x);
    formula = `\\ce{${x.sym}H${need > 1 ? need : ""}}`;
    lines.push(`[[${x.sym}]] ينقصه $${need}$ فيشارك بـ $${need}$ أزواج مع ${need === 1 ? "ذرّة" : "ذرّات"} [[H]] (كل [[H]] يحتاج إلكتروناً واحداً).`);
  } else {
    lines.push("الصيغة تتحدّد بعدد الأزواج التي تحتاجها كل ذرّة (ستتعلّمها في الدرس التالي).");
  }
  return { tone: "cov", title: "رابطة مشتركة", lines, formula };
}

function Predictor() {
  const [a, setA] = useState("Na");
  const [b, setB] = useState("Cl");
  const { award } = useProgress();
  const A = bySym(a);
  const B = bySym(b);
  const p = useMemo(() => predict(A, B), [A, B]);
  const tones = {
    ionic: { bg: "#fbefe0", bd: "#efc99b", fg: "#9a5a14" },
    cov: { bg: "#e1f3e8", bd: "#9dd0b0", fg: "#1f6a40" },
    none: { bg: "#e6e8f6", bd: "#aeb4de", fg: "#3a3f7a" },
    metal: { bg: "#f3ecd2", bd: "#d6c27a", fg: "#6a5a15" },
    other: { bg: "#eee", bd: "#ccc", fg: "#555" },
  }[p.tone];
  const pick = (setter: (s: string) => void) => (s: string) => {
    setter(s);
    award("pred-" + [a, b, s].join(""), 1);
  };
  return (
    <div className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        {[
          { v: a, set: pick(setA), el: A, t: "العنصر الأول" },
          { v: b, set: pick(setB), el: B, t: "العنصر الثاني" },
        ].map((x, i) => (
          <div key={i} className="rounded-2xl border border-g-200 bg-white/80 p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-g-800 text-sm">{x.t}</span>
              <span className="chip border" style={{ background: kindColor[x.el.kind].bg, color: kindColor[x.el.kind].fg, borderColor: kindColor[x.el.kind].ring }}>{x.el.ar} · {kindAr[x.el.kind]}</span>
            </div>
            <PeriodicPicker value={x.v} onChange={x.set} />
          </div>
        ))}
      </div>
      <div className="rounded-2xl border-2 p-4 anim-fade-up" key={a + b} style={{ background: tones.bg, borderColor: tones.bd }}>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <div className="text-xl font-bold" style={{ color: tones.fg }}>{p.title}</div>
          <div className="flex items-center gap-2 text-2xl font-bold">
            <Tex c={`\\ce{${a}}`} /> <span className="text-g-400">+</span> <Tex c={`\\ce{${b}}`} />
            {p.formula && (<><span className="text-g-400">→</span><span className="rounded-xl bg-white/80 border px-3 py-0.5" style={{ borderColor: tones.bd }}><Tex c={p.formula} /></span></>)}
          </div>
        </div>
        <ul className="space-y-1.5 text-[14.5px] leading-[1.95]">
          {p.lines.map((l, i) => (<li key={i} className="flex gap-2"><span className="mt-2.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: tones.fg }} /><span><R>{l}</R></span></li>))}
        </ul>
      </div>
    </div>
  );
}

/* ---------------- المحقّق ---------------- */
const CASES: { f: string; type: "ionic" | "cov"; why: string }[] = [
  { f: "NaCl", type: "ionic", why: "[[Na]] فلزّ و[[Cl]] لافلزّ: ينتقل الإلكترون." },
  { f: "CH4", type: "cov", why: "[[C]] و[[H]] كلاهما لافلزّ: تتشارك الذرّات أزواجاً." },
  { f: "MgO", type: "ionic", why: "[[Mg]] فلزّ يفقد $2$، و[[O]] لافلزّ يكتسب $2$." },
  { f: "N2", type: "cov", why: "ذرّتا نيتروجين متماثلتان: ثلاثة أزواج مشتركة." },
  { f: "CaO", type: "ionic", why: "[[Ca]] فلزّ و[[O]] لافلزّ: أيونات [[Ca^2+]] و[[O^2-]]." },
  { f: "HCl", type: "cov", why: "[[H]] و[[Cl]] لافلزّان: زوج مشترك واحد." },
  { f: "AlCl3", type: "ionic", why: "[[Al]] فلزّ و[[Cl]] لافلزّ: ينتقل الإلكترون وفق قاعدة الدرس." },
  { f: "H2O", type: "cov", why: "[[H]] و[[O]] لافلزّان: زوجان مشتركان." },
  { f: "MgCl2", type: "ionic", why: "[[Mg]] فلزّ يعطي $2$ لذرّتي [[Cl]]، كل منهما يأخذ $1$." },
  { f: "Cl2", type: "cov", why: "ذرّتا كلور: زوج مشترك واحد." },
  { f: "Na2O", type: "ionic", why: "فلزّ [[Na]] مع لافلزّ [[O]]: النسبة $2:1$." },
  { f: "NH3", type: "cov", why: "[[N]] و[[H]] لافلزّان: ثلاثة أزواج مشتركة." },
  { f: "F2", type: "cov", why: "ذرّتا فلور: زوج مشترك واحد." },
  { f: "H2", type: "cov", why: "ذرّتا هيدروجين: زوج مشترك واحد، وكل منهما يكتمل بإلكترونين." },
];

function shuffle<T>(a: T[]) {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

function Detective() {
  const { award } = useProgress();
  const [run, setRun] = useState(0);
  const deck = useMemo(() => shuffle(CASES).slice(0, 8), [run]);
  const [i, setI] = useState(0);
  const [ans, setAns] = useState<("ionic" | "cov" | null)[]>(Array(8).fill(null));
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(0);
  const c = deck[i];
  const score = ans.filter((a, k) => a === deck[k].type).length;
  const done = ans.every((a) => a !== null);

  const pick = (t: "ionic" | "cov") => {
    if (ans[i]) return;
    const n = [...ans];
    n[i] = t;
    setAns(n);
    if (t === c.type) {
      award("det-" + c.f, 3);
      const s = streak + 1;
      setStreak(s);
      setBest(Math.max(best, s));
    } else setStreak(0);
  };
  const restart = () => {
    setRun(run + 1);
    setI(0);
    setAns(Array(8).fill(null));
    setStreak(0);
  };

  return (
    <div className="rounded-2xl border border-g-200 bg-white/80 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="font-bold text-g-800">المحقّق: ما نوع الرابطة؟</div>
        <div className="flex gap-2 text-sm">
          <span className="chip bg-sand-100 text-sand-600"><Flame size={14} /> <Tex c={String(streak)} /></span>
          <span className="chip bg-g-100 text-g-700"><Trophy size={14} /> <Tex c={`${score}/8`} /></span>
        </div>
      </div>
      <div className="flex gap-1.5 mb-4" dir="ltr">
        {deck.map((_, k) => (
          <span key={k} className={`h-2.5 flex-1 rounded-full ${k === i ? "ring-2 ring-g-700 ring-offset-1" : ""} ${ans[k] === null ? "bg-g-200" : ans[k] === deck[k].type ? "bg-ok" : "bg-bad"}`} />
        ))}
      </div>
      {!done || ans[i] ? (
        <div key={i + "-" + run} className="anim-fade-up rounded-2xl border-2 border-dashed border-g-300 bg-gradient-to-b from-sand-50 to-white p-6 text-center">
          <div className="text-xs font-bold text-g-600 mb-1">القضية <Tex c={`${i + 1}`} /></div>
          <div className="text-5xl font-bold text-g-900 my-3"><F c={c.f} /></div>
          <div className="flex justify-center gap-3 flex-wrap">
            {(["ionic", "cov"] as const).map((t) => {
              const chosen = ans[i] === t;
              const right = ans[i] && c.type === t;
              const base = t === "ionic" ? "!bg-[#fbefe0] !text-[#9a5a14] !border-[#efc99b]" : "!bg-[#e1f3e8] !text-[#1f6a40] !border-[#9dd0b0]";
              return (
                <button key={t} onClick={() => pick(t)} className={`btn !px-6 !py-3 !text-base border-2 ${ans[i] ? (chosen ? (c.type === t ? "!bg-[#c9ecd7] !border-ok !text-g-900" : "!bg-[#fbe9e6] !border-bad !text-g-900 anim-shake") : right ? "!bg-[#c9ecd7] !border-ok !text-g-900" : "btn-soft opacity-60") : base}`}>
                  {t === "ionic" ? "رابطة أيونية" : "رابطة مشتركة"}
                </button>
              );
            })}
          </div>
          {ans[i] && (
            <div className="mt-4 text-[14.5px] leading-[1.9] anim-fade-up">
              <strong className={ans[i] === c.type ? "text-ok" : "text-bad"}>{ans[i] === c.type ? "صحيح! " : "ليس تماماً. "}</strong>
              <R>{c.why}</R>
              {c.f === "AlCl3" && <div className="text-[12.5px] text-an mt-1">إثراء: في مراحل متقدّمة ستعرف أن لهذا المركّب طابعاً تساهمياً ملحوظاً؛ لكن إجابة صفّك هي الأيونية.</div>}
            </div>
          )}
        </div>
      ) : null}
      <div className="mt-3 flex justify-between items-center">
        <button className="btn btn-primary" disabled={!ans[i] || i === 7} onClick={() => setI(i + 1)}>القضية التالية</button>
        {done && (
          <div className="flex items-center gap-3 anim-pop">
            <span className="font-bold text-g-800">النتيجة النهائية: <Tex c={`${score}/8`} /> {score >= 7 ? "ممتاز، محقّق بارع!" : score >= 5 ? "جيد جداً!" : "حاول مجدداً"}</span>
            <button className="btn btn-soft border" onClick={restart}><RotateCcw size={15} /> جولة جديدة</button>
          </div>
        )}
        {!done && best > 0 && <span className="text-xs text-g-600">أفضل سلسلة: <Tex c={String(best)} /></span>}
      </div>
    </div>
  );
}

/* ---------------- التبويب ---------------- */
const RESEARCH = [
  { f: "NH3", n: "غاز النشادر", t: "cov", why: "[[N]] ($2\\text{-}5$) و[[H]] لافلزّان: يشارك [[N]] بثلاثة إلكترونات مع ثلاث ذرّات [[H]]." },
  { f: "H2O", n: "الماء", t: "cov", why: "[[O]] ($2\\text{-}6$) و[[H]] لافلزّان: يشارك [[O]] بإلكترونين مع ذرّتي [[H]]." },
  { f: "CH4", n: "غاز الميتان", t: "cov", why: "[[C]] ($2\\text{-}4$) و[[H]] لافلزّان: أربعة أزواج مشتركة." },
  { f: "CaO", n: "أكسيد الكالسيوم", t: "ionic", why: "[[Ca]] ($2\\text{-}8\\text{-}8\\text{-}2$) فلزّ يفقد $2$، و[[O]] لافلزّ يكتسب $2$." },
  { f: "AlCl3", n: "كلوريد الألمنيوم", t: "ionic", why: "[[Al]] ($2\\text{-}8\\text{-}3$) فلزّ يفقد $3$، وكل [[Cl]] ($2\\text{-}8\\text{-}7$) يكتسب $1$: ثلاث ذرّات كلور." },
] as const;

export function CompareTab() {
  return (
    <div className="space-y-6">
      <Section kicker="المواجهة" title="انتقال الإلكترون أم مشاركته؟">
        <P>الفرق كله في مصير **إلكترونات السطح**: في الأيونية تنتقل من ذرّة إلى أخرى فتتكوّن أيونات، وفي المشتركة تُشارَك بين ذرّتين فتتكوّن جزيئات متعادلة. شاهد المشهدين يتكرّران:</P>
        <CompareAnim />
        <div className="overflow-x-auto rounded-xl border border-g-200 mt-4">
          <table className="w-full text-[14.5px]">
            <thead className="bg-g-100 text-g-800">
              <tr><th className="p-2.5 text-start">وجه المقارنة</th><th className="p-2.5 text-start text-cat">الرابطة الأيونية</th><th className="p-2.5 text-start text-g-700">الرابطة المشتركة</th></tr>
            </thead>
            <tbody className="[&>tr:nth-child(even)]:bg-g-50/60 align-top">
              <tr><td className="p-2.5 font-bold">الطرفان</td><td className="p-2.5">فلزّ مع لافلزّ</td><td className="p-2.5">لافلزّ مع لافلزّ</td></tr>
              <tr><td className="p-2.5 font-bold">مصير إلكترونات السطح</td><td className="p-2.5">تنتقل من الفلزّ إلى اللافلزّ</td><td className="p-2.5">تُشارَك بين الذرّتين</td></tr>
              <tr><td className="p-2.5 font-bold">الجسيمات</td><td className="p-2.5">أيون موجب وأيون سالب</td><td className="p-2.5">ذرّات في جزيء متعادل</td></tr>
              <tr><td className="p-2.5 font-bold">قوّة الرابطة</td><td className="p-2.5">تجاذب كهربائي ساكن</td><td className="p-2.5">اشتراك زوج إلكترونات أو أكثر</td></tr>
              <tr><td className="p-2.5 font-bold">بنية المادة</td><td className="p-2.5">شبكة بلّورية من أيونات متناوبة</td><td className="p-2.5">جزيئات متعادلة منفصلة</td></tr>
              <tr><td className="p-2.5 font-bold">الخواص</td><td className="p-2.5">صلبة، انصهار وغليان مرتفعان، لا تنقل التيار صلبة وتنقله محاليلها ومصاهيرها</td><td className="p-2.5">معظمها غازات، غير ناقلة، غليان منخفض</td></tr>
              <tr><td className="p-2.5 font-bold">أمثلة</td><td className="p-2.5"><F c="NaCl" />، <F c="MgO" />، <F c="CaO" />، <F c="MgCl2" /></td><td className="p-2.5"><F c="H2" />، <F c="O2" />، <F c="N2" />، <F c="Cl2" />، <F c="H2O" />، <F c="CH4" /></td></tr>
            </tbody>
          </table>
        </div>
        <Callout kind="tip" title="كيف تحدّد نوع الرابطة في أيّ مركّب جديد؟ ثلاث خطوات">
          1) استخرج التوزيع الإلكتروني وحدّد نوع كل عنصر (فلزّ أم لافلزّ، مع تذكّر أن [[H]] لافلزّ). 2) فلزّ + لافلزّ ← الفلزّ يفقد واللافلزّ يكتسب ← **أيونية**. 3) لافلزّ + لافلزّ ← لا مانح ← تتشارك الذرّات ← **مشتركة**.
        </Callout>
      </Section>

      <div className="card p-5">
        <MCQ id="cmp-q1" q="أي المركّبات التالية رابطته **مشتركة**؟" options={["$\\ce{MgCl2}$", "$\\ce{Na2O}$", "$\\ce{CH4}$", "$\\ce{CaO}$"]} correct={2} explain="[[CH4]] يتكوّن من لافلزّين ([[C]] و[[H]]) فتتشارك ذرّاتهما. أمّا البقية فكلٌّ منها فلزّ مع لافلزّ فهي أيونية." />
      </div>

      <Section kicker="مختبر 6" title="المتنبّئ بالرابطة: اختر أيّ عنصرين">
        <P>اختر عنصرين من الجدول وسيقرأ المختبر نوعيهما ويكتب لك الاستنتاج خطوة بخطوة.</P>
        <Predictor />
      </Section>

      <Section kicker="لعبة" title="المحقّق الكيميائي: ثماني قضايا">
        <Detective />
      </Section>

      <Section kicker="الكتاب ص16" title="قضيّة للبحث: خمسة مركّبات من أعدادها الذرية">
        <Callout kind="book" page="16" title="قضيّة للبحث">
          {"ابحث مع مدرّسك عن نوع الروابط الكيميائيّة بين ذرّات كل من الجزيئات الآتية: غاز النشادر ([[NH3]])، الماء ([[H2O]])، غاز الميتان ([[CH4]])، أكسيد الكالسيوم ([[CaO]])، كلوريد الألمنيوم ([[AlCl3]]). حيث: $_{13}\\text{Al}$ و$_{20}\\text{Ca}$ و$_{6}\\text{C}$ و$_{1}\\text{H}$ و$_{8}\\text{O}$ و$_{7}\\text{N}$ و$_{17}\\text{Cl}$."}
        </Callout>
        <P>أجب بنفسك أولاً ثم اضغط كل مركّب لتتحقّق:</P>
        {RESEARCH.map((r) => (
          <Reveal key={r.f} label={`${r.n}`}>
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <span className="text-xl font-bold"><F c={r.f} /></span>
              <span className={`chip ${r.t === "ionic" ? "bg-[#fbefe0] text-[#9a5a14]" : "bg-[#e1f3e8] text-[#1f6a40]"}`}>{r.t === "ionic" ? "رابطة أيونية" : "رابطة مشتركة"}</span>
            </div>
            <div className="text-[14.5px] leading-[1.9]"><R>{r.why}</R></div>
          </Reveal>
        ))}
        <Callout kind="enrich" title="ملاحظة أمينة حول كلوريد الألمنيوم">
          وفق قاعدة الصف الثامن (فلزّ ألمنيوم + لافلزّ كلور) يُصنَّف [[AlCl3]] **أيونياً**، وهذا هو الجواب المعتمد. وفي صفوف أعلى ستعرف أن له طابعاً تساهمياً واضحاً؛ نذكر ذلك للأمانة العلمية دون تغيير قاعدة الكتاب.
        </Callout>
      </Section>
    </div>
  );
}
