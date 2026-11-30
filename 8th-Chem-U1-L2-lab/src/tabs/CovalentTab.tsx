import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { LewisPlayer } from "../components/LewisScene";
import { Callout, MCQ, P, Section } from "../components/ui";
import { F, R, Tex } from "../components/Tex";
import { bySym, cfgTex, shellsFor, targetOf, valenceOf } from "../lib/chem";

const BRIDGE = ["H", "F", "Cl", "O", "N"];
const orderWord = ["", "وحيدة", "مضاعفة", "ثلاثية"];
const bondChar = ["", "-", "=", "#"];

function OctetBridge() {
  const [sym, setSym] = useState("O");
  const [step, setStep] = useState(4);
  const el = bySym(sym);
  const v = valenceOf(el);
  const t = targetOf(el);
  const need = t - v;
  const nodes = [
    { h: "السطح", v: <Tex c={`${v}`} />, s: <R>{`آخر رقم في $${cfgTex(shellsFor(el.z))}$`}</R> },
    { h: "الناقص", v: <Tex c={`${t}-${v}=${need}`} />, s: <R>{el.z === 1 ? "الهدف $2$ (السوية الأولى)" : "الهدف $8$ (قاعدة الثمانية)"}</R> },
    { h: "الأزواج المشتركة", v: <Tex c={`${need}`} />, s: <span>كل ذرّة تساهم بما ينقصها</span> },
    { h: "رتبة الرابطة", v: <span>{orderWord[need]}</span>, s: <Tex c={`\\ce{${sym}${bondChar[need]}${sym}}`} /> },
    { h: "الصيغة", v: <Tex c={`\\ce{${sym}2}`} />, s: <span>جزيء ثنائي الذرّة</span> },
  ];
  return (
    <div className="rounded-2xl border border-g-200 bg-white/80 p-4">
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <span className="font-bold text-g-800 me-2">اختر الذرّة:</span>
        {BRIDGE.map((s) => (
          <button key={s} onClick={() => { setSym(s); setStep(4); }} className={`btn !px-3.5 border ${s === sym ? "pill-on" : "btn-soft"}`}><Tex c={`\\ce{${s}}`} /></button>
        ))}
        <button className="btn btn-ghost me-auto" onClick={() => { setStep(-1); [0, 1, 2, 3, 4].forEach((i) => setTimeout(() => setStep(i), 500 * (i + 1))); }}>تشغيل السلسلة</button>
      </div>
      <div className="grid gap-2 sm:grid-cols-5">
        {nodes.map((n, i) => (
          <div key={i} className="relative">
            <button onClick={() => setStep(i)} className={`w-full h-full text-center rounded-2xl border-2 px-2 py-3 transition cursor-pointer ${i <= step ? "bg-gradient-to-b from-g-100 to-white border-g-500 shadow-sm" : "bg-white border-g-200 opacity-50"}`}>
              <div className="text-[12px] font-bold text-g-600 mb-1">{n.h}</div>
              <div className="text-lg font-bold text-g-900 min-h-8 flex items-center justify-center">{n.v}</div>
              <div className="text-[12px] text-g-700 mt-1 leading-[1.7]">{n.s}</div>
            </button>
            {i < 4 && <ArrowLeft size={18} className={`hidden sm:block absolute top-1/2 -translate-y-1/2 -left-3.5 z-10 transition ${i < step ? "text-g-600" : "text-g-300"}`} />}
          </div>
        ))}
      </div>
      <p className="text-[13.5px] text-g-700 mt-3 leading-[1.9]">
        هذه السلسلة تصلح للجزيئات <strong>المتماثلة ثنائية الذرّة</strong> فقط ({" "}<F c="H2" />، <F c="F2" />، <F c="Cl2" />، <F c="O2" />، <F c="N2" />). أمّا في الجزيئات الأخرى كالماء والنشادر فنرسم تمثيل لويس ونعدّ الأزواج حول كل ذرّة.
      </p>
    </div>
  );
}

export function CovalentTab({ go }: { go: (id: string) => void }) {
  return (
    <div className="space-y-6">
      <Section kicker="الرابطة الثانية · الكتاب ص15" title="2 - الرابطة المشتركة: متى تتشارك الذرّات؟">
        <Callout kind="book" page="15" title="أُلاحِظُ وأستنتجُ">
          الجزيئات الآتية الممثّلة وفق لويس: [[H2]] و[[O2]] و[[N2]].
        </Callout>
        <P>حين يلتقي **لافلزّان** لا يوجد مانح يفقد إلكتروناته بسهولة، فلا تتكوّن أيونات. هنا تحلّ الذرّات مشكلتها بطريقة مختلفة: **تتشارك** بزوج إلكترونات أو أكثر، فيُحسَب الزوج المشترك لكلتا الذرّتين وتكتمل سويّتاهما. جرّب بنفسك: اختر جزيئاً وتحرّك بين المراحل الأربع.</P>
        <LewisPlayer molId="h2" />
        <Callout kind="tip" title="كيف تقرأ تمثيل لويس؟">
          كل **نقطة** إلكترون سطحي. النقطتان بين الرمزين **زوج مشترك** (يمثّله خط واحد). النقطتان حول رمز واحد **زوج غير مشترك**. اعدّ حول كل ذرّة: الأزواج غير المشتركة $\times 2$ مع المشترك يجب أن تصل إلى $8$ (أو $2$ للهيدروجين).
        </Callout>
      </Section>

      <Section kicker="الربط والاستنتاج" title="من السطح إلى رتبة الرابطة: سلسلة الاستنتاج">
        <P>لماذا يشترك الهيدروجين بزوج واحد، والأكسجين بزوجين، والنيتروجين بثلاثة؟ الجواب يأتي من حساب بسيط: **كم ينقص السطح؟**</P>
        <OctetBridge />
        <Callout kind="book" page="16" title="أُقارن وأُفسّر">
          أُقارن بين عدد الأزواج الإلكترونات المشتركة في كل جزيء من الجزيئات السابقة. ماذا أستنتج؟ — أُفسّر اختلاف عدد الأزواج المشتركة بين أنواع الجزيئات السّابقة وذلك وفق قاعدة الثمانية.
        </Callout>
        <Callout kind="tip" title="خلاصة المقارنة">
          كلّما **زاد النقص** في سطح الذرّة **زاد عدد الأزواج المشتركة**: [[H2]] زوج واحد (رابطة وحيدة)، [[O2]] زوجان (مضاعفة)، [[N2]] ثلاثة أزواج (ثلاثية)، وكل ذلك بهدف الوصول إلى سطح مكتمل.
        </Callout>
        <Callout kind="warn" title="حدود قاعدة الثمانية">
          قاعدة الثمانية **نموذج تعليمي** ممتاز يفسّر معظم العناصر الممثّلة التي ندرسها، لكنها ليست قانوناً مطلقاً: الهيدروجين يكتفي بإلكترونين لأن سويّته الأولى تتّسع لهما فقط.
        </Callout>
      </Section>

      <Section kicker="الاستنتاج · الكتاب ص16" title="الرابطة المشتركة وخواص مركّباتها">
        <Callout kind="book" page="16" title="أستنتج">الرابطة المشتركة: اشتراك ذرّتين بزوج من الإلكترونات أو أكثر.</Callout>
        <Callout kind="book" page="16" title="إضاءة">المركّبات ذات الرابطة المشتركة معظمها غازات وغير ناقلة للتيار الكهربائي ودرجات غليانها منخفضة.</Callout>
        <P>اربط هذه الخواص بالبنية: الرابطة المشتركة تعطي **جزيئات متعادلة مستقلّة**، لا شبكة أيونات مشحونة. قوى التجاذب **بين** الجزيء والآخر ضعيفة فتنخفض درجات الغليان ويكون معظمها غازات (وبعضها سوائل كالماء). ولا توجد أيونات حرّة فلا ينقل التيار.</P>
        <button className="btn btn-primary" onClick={() => go("props")}>شاهدها في مختبر الخواص <ArrowLeft size={16} /></button>
      </Section>

      <Section kicker="تحقّق" title="اختبر فهمك للرابطة المشتركة">
        <MCQ id="cov-q1" q="كم زوجاً من الإلكترونات يتشاركه ذرّتا النيتروجين $\ce{N}$ (التوزيع $2\text{-}5$) في الجزيء $\ce{N2}$؟" options={["زوج واحد", "زوجان", "ثلاثة أزواج", "أربعة أزواج"]} correct={2} explain="ينقص كل ذرّة نيتروجين $8-5=3$ فتتشارك الذرّتان بـ$3$ أزواج: رابطة **ثلاثية**، ويبقى على كل ذرّة زوج غير مشترك." />
        <MCQ id="cov-q2" q="لماذا لا يوجد أي زوج غير مشترك في جزيء الهيدروجين $\ce{H2}$؟" options={["لأن الهيدروجين غاز", "لأن إلكترونَي الجزيء كلاهما مشتركان وسوية الهيدروجين الأولى تكتمل بإلكترونين", "لأن الهيدروجين فلزّ", "لأن الهيدروجين يملك ثمانية إلكترونات"]} correct={1} explain="لكل ذرّة هيدروجين إلكترون واحد، يتشاركان فيصير لكل ذرّة إلكترونان (سوية أولى مكتملة)، فلا يبقى شيء غير مشترك." />
        <MCQ id="cov-q3" q="في جزيء الماء $\ce{H2O}$ كم زوجاً غير مشترك على ذرّة الأكسجين؟" options={["لا شيء", "زوج واحد", "زوجان", "ثلاثة أزواج"]} correct={2} explain="الأكسجين سطحه $6$ يشارك بإلكترونين (مع ذرّتي $\ce{H}$) ويبقى له $4$ إلكترونات أي **زوجان**. تحقّق: $4+2\times 2=8$." />
      </Section>
    </div>
  );
}
