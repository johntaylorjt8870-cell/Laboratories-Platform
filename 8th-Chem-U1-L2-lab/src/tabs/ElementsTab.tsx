import { useState } from "react";
import { Check, RotateCcw, X } from "lucide-react";
import { Callout, Legend, MCQ, P, PeriodicPicker, Section, Stat } from "../components/ui";
import { R, Tex } from "../components/Tex";
import { bySym, cfgTex, gainOf, ionTex, kindAr, kindColor, lossOf, shellsFor, valenceOf } from "../lib/chem";
import { useProgress } from "../lib/progress";

const CARDS: { t: string; a: "metal" | "nonmetal"; why: string }[] = [
  { t: "لامع ببريق معدني", a: "metal", why: "البريق المعدني من أبرز خواص الفلزّات (الحديد والنحاس والألمنيوم)." },
  { t: "جيّد التوصيل للكهرباء والحرارة", a: "metal", why: "ولهذا تُصنع منها أسلاك الكهرباء والأواني." },
  { t: "يمكن طرقه صفائح وسحبه أسلاكاً", a: "metal", why: "قابلية الطرق والسحب خاصية الفلزّات؛ رقائق الألمنيوم مثال." },
  { t: "الصلب منه هشّ يتفتّت عند الطرق", a: "nonmetal", why: "كالكبريت الأصفر والفحم: يتفتّتان ولا يتشكّلان صفائح." },
  { t: "رديء التوصيل للكهرباء (عدا الغرافيت)", a: "nonmetal", why: "معظم اللافلزّات عوازل، والغرافيت (شكل من الكربون) استثناء مهم." },
  { t: "سطح ذرّته غالباً من 1 إلى 3 إلكترونات فوق سوية مكتملة", a: "metal", why: "مثل [[Na]] $2\\text{-}8\\text{-}1$ و[[Mg]] $2\\text{-}8\\text{-}2$ و[[Al]] $2\\text{-}8\\text{-}3$: يسهل فقدها." },
  { t: "سطح ذرّته غالباً 4 إلى 7 إلكترونات", a: "nonmetal", why: "مثل [[C]] و[[N]] و[[O]] و[[F]] و[[Cl]]: ينقصها القليل لتكتمل فتكتسب أو تشارك." },
  { t: "يعطي أيوناً موجباً عند اتحاده مع لافلزّ", a: "metal", why: "الفلزّ يفقد إلكتروناته فيصير أيوناً موجباً: [[Na+]] و[[Ca^2+]]." },
  { t: "عنصر يوجد منه غازات مثل [[O2]] و[[N2]] و[[Cl2]]", a: "nonmetal", why: "الغازات الثنائية الذرّة كلها لافلزّات." },
  { t: "الزئبق [[Hg]]: الفلزّ الوحيد السائل في الدرجة العادية", a: "metal", why: "الزئبق فلزّ سائل، استثناء معروف من صلابة الفلزّات." },
];

function Sorter() {
  const { award } = useProgress();
  const [i, setI] = useState(0);
  const [ans, setAns] = useState<("metal" | "nonmetal" | null)[]>(Array(CARDS.length).fill(null));
  const c = CARDS[i];
  const score = ans.filter((a, k) => a === CARDS[k].a).length;
  const finished = ans.every((a) => a !== null);

  const pick = (a: "metal" | "nonmetal") => {
    if (ans[i]) return;
    const n = [...ans];
    n[i] = a;
    setAns(n);
    if (a === c.a) award("sorter-" + i, 2);
  };

  return (
    <div className="rounded-2xl border border-g-200 bg-white/80 p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="font-bold text-g-800">فلزّ أم لافلزّ؟ صنّف الخاصّية</div>
        <div className="chip bg-g-100 text-g-700">الدرجة <Tex c={`${score}/${CARDS.length}`} /></div>
      </div>
      <div className="flex gap-1.5 mb-4" dir="ltr">
        {CARDS.map((_, k) => (
          <button key={k} onClick={() => setI(k)} aria-label={`بطاقة ${k + 1}`} className={`h-2.5 flex-1 rounded-full transition ${k === i ? "ring-2 ring-g-700 ring-offset-1" : ""} ${ans[k] === null ? "bg-g-200" : ans[k] === CARDS[k].a ? "bg-ok" : "bg-bad"}`} />
        ))}
      </div>

      <div key={i} className="anim-fade-up rounded-2xl border-2 border-dashed border-g-300 bg-gradient-to-b from-sand-50 to-white p-6 text-center">
        <div className="text-xs font-bold text-sand-600 mb-2">الخاصّية <Tex c={`${i + 1}`} /> من <Tex c={`${CARDS.length}`} /></div>
        <div className="text-xl font-bold text-g-900 leading-[1.8]"><R>{c.t}</R></div>
        <div className="mt-5 flex justify-center gap-3">
          {(["metal", "nonmetal"] as const).map((k) => {
            const chosen = ans[i] === k;
            const right = ans[i] && c.a === k;
            return (
              <button key={k} onClick={() => pick(k)} className={`btn !px-7 !py-3 !text-base border-2 ${chosen ? (c.a === k ? "!bg-[#e1f3e8] !border-ok" : "!bg-[#fbe9e6] !border-bad anim-shake") : right ? "!bg-[#e1f3e8] !border-ok" : "btn-soft"}`} style={!ans[i] ? { background: kindColor[k].bg, color: kindColor[k].fg, borderColor: kindColor[k].ring } : undefined}>
                {chosen && (c.a === k ? <Check size={17} /> : <X size={17} />)}
                {kindAr[k]}
              </button>
            );
          })}
        </div>
        {ans[i] && <div className="mt-4 text-[14.5px] leading-[1.9] text-g-900 anim-fade-up"><R>{c.why}</R></div>}
      </div>
      <div className="mt-3 flex justify-between">
        <button className="btn btn-ghost" disabled={i === 0} onClick={() => setI(i - 1)}>السابقة</button>
        {finished ? (
          <button className="btn btn-soft" onClick={() => { setAns(Array(CARDS.length).fill(null)); setI(0); }}><RotateCcw size={15} /> أعد الجولة</button>
        ) : null}
        <button className="btn btn-primary" disabled={i === CARDS.length - 1} onClick={() => setI(i + 1)}>التالية</button>
      </div>
    </div>
  );
}

function Explorer() {
  const [sym, setSym] = useState("Mg");
  const el = bySym(sym);
  const sh = shellsFor(el.z);
  const v = valenceOf(el);
  const col = kindColor[el.kind];
  const loss = lossOf(el);
  const gain = gainOf(el);
  const ion = loss ? ionTex(el.sym, loss) : gain ? ionTex(el.sym, -gain) : null;
  return (
    <div className="grid lg:grid-cols-[1.2fr_1fr] gap-5">
      <div>
        <PeriodicPicker value={sym} onChange={setSym} />
        <div className="mt-3"><Legend /></div>
        <p className="text-[13px] text-g-700 mt-2">لاحظ: الفلزّات (يسار الجدول) تملك سطحاً صغيراً <Tex c="1" />–<Tex c="3" />، واللافلزّات (يمينه) سطحاً كبيراً <Tex c="4" />–<Tex c="7" />، والغازات النبيلة سطحاً مكتملاً.</p>
      </div>
      <div className="rounded-2xl border-2 p-4 space-y-3" style={{ background: col.bg + "88", borderColor: col.ring }}>
        <div className="flex items-center gap-3">
          <div className="w-16 h-16 rounded-2xl grid place-items-center text-3xl font-bold kx border-2 bg-white" style={{ color: col.fg, borderColor: col.ring }}>{el.sym}</div>
          <div>
            <div className="text-lg font-bold text-g-900">{el.ar}</div>
            <div className="text-sm font-semibold" style={{ color: col.fg }}>{kindAr[el.kind]}</div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <Stat label="العدد الذري" value={<Tex c={String(el.z)} />} />
          <Stat label="التوزيع" value={<Tex c={cfgTex(sh)} />} tone="sand" />
          <Stat label="السطح" value={<Tex c={String(v)} />} tone="cat" />
        </div>
        <div className="text-[14.5px] leading-[1.95] bg-white/70 rounded-xl p-3">
          {ion ? (
            <>
              <R>{loss ? `يفقد $${loss}$ فيصير الأيون ` : `يكتسب $${gain}$ فيصير الأيون `}</R>
              <Tex c={ion} />
              <R>{loss ? " عند اتحاده مع لافلزّ." : " عند اتحاده مع فلزّ، ويشارك عند اتحاده مع لافلزّ."}</R>
            </>
          ) : el.kind === "noble" ? (
            <R>سطحه مكتمل فلا يميل إلى تكوين روابط.</R>
          ) : (
            <R>شبه فلزّ: خارج نطاق قواعد هذا الدرس.</R>
          )}
        </div>
      </div>
    </div>
  );
}

export function ElementsTab() {
  return (
    <div className="space-y-6">
      <Section kicker="تأسيس 3 و4" title="الفلزّات واللافلزّات: من تكون الذرّة؟">
        <P>لمعرفة نوع الرابطة يجب أن نعرف أولاً **نوع العنصرين**: فلزّ أم لافلزّ. الفلزّات (المعادن) كالحديد والنحاس والألمنيوم والصوديوم تتميّز بالبريق وتوصيل الكهرباء والطرق والسحب. أمّا اللافلزّات كالأكسجين والنيتروجين والكلور والكربون والكبريت فخواصها مختلفة، ومنها غازات ومنها صلب هشّ.</P>
        <Sorter />
        <Callout kind="warn" title="دقّة علمية لا غنى عنها">
          لا تحفظ «ما دام السطح $1$–$3$ فهو فلزّ دائماً»! **الهيدروجين** سطحه $1$ لكنه **لافلزّ** (غاز)، وعمله مع اللافلزّات هو المشاركة. العبرة بهوية العنصر وخواصه الفيزيائية، والتوزيع الإلكتروني دليل يعزّزها.
        </Callout>
      </Section>

      <Section kicker="مختبر 3" title="الجدول الدوري المصغّر: اضغط أي عنصر من الأول إلى العشرين">
        <Explorer />
        <Callout kind="tip" title="القاعدة الذهبية: اللافلزّ لا يكتسب دائماً!">
          ذرّة اللافلزّ (كالأكسجين أو الكلور) لها سلوكان بحسب شريكها: مع **فلزّ** تكتسب إلكترونات فتصير أيوناً سالباً (رابطة أيونية)، ومع **لافلزّ آخر** تشارك بالإلكترونات (رابطة مشتركة).
        </Callout>
        <MCQ id="el-q1" q="الهيدروجين يملك إلكتروناً واحداً في سطحه. لماذا لا نعدّه فلزّاً؟" options={["لأنه غاز لا فلزّ بخواص اللافلزّات ويميل إلى المشاركة", "لأن عدده الذري كبير", "لأنه يملك ثمانية إلكترونات", "لأنه يشبه النيون"]} correct={0} explain="الهيدروجين غاز عديم البريق ولا ينقل الكهرباء، أي أنه **لافلزّ**، وسويته الأولى تتّسع لإلكترونين فيميل إلى الاشتراك لا إلى تكوين بلّورة أيونية." />
        <MCQ id="el-q2" q="العنصر ذو التوزيع $2\text{-}8\text{-}2$ هو غالباً:" options={["لافلزّ يكتسب إلكترونين", "فلزّ يفقد إلكترونين", "غاز نبيل", "لافلزّ يشارك بأربعة"]} correct={1} explain="الرقم الأخير $2$ قليل فوق سوية مكتملة $2\text{-}8$، وهذا توزيع المغنزيوم $\ce{Mg}$ الفلزّ الذي يفقد إلكترونين فيصير $\ce{Mg^2+}$." />
      </Section>
    </div>
  );
}
