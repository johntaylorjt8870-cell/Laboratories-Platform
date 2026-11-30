import { useState, type ReactNode } from "react";
import { Check, X } from "lucide-react";
import { LewisPlayer, LewisSvg } from "../components/LewisScene";
import { TransferScene } from "../components/TransferScene";
import { Callout, Eq, MCQ, P, Reveal, Section } from "../components/ui";
import { R, Tex } from "../components/Tex";
import { IONICS, molById } from "../lib/chem";
import { useProgress } from "../lib/progress";

/* ---------- معالج خطوات: كل خطوة صحيحة تفتح التي بعدها ---------- */
interface Step {
  q: string;
  options: string[];
  correct: number;
  explain: string;
}

function Wizard({ id, steps, children }: { id: string; steps: Step[]; children: ReactNode }) {
  const { award } = useProgress();
  const [idx, setIdx] = useState(0);
  const [sel, setSel] = useState<number | null>(null);
  const done = idx >= steps.length;
  const st = steps[Math.min(idx, steps.length - 1)];

  return (
    <div className="space-y-3">
      <div className="flex gap-1.5" dir="ltr">
        {steps.map((_, i) => (<span key={i} className={`h-2 flex-1 rounded-full transition-all ${i < idx ? "bg-ok" : i === idx ? "bg-sand-400" : "bg-g-200"}`} />))}
      </div>
      {!done && (
        <div key={idx} className="rounded-2xl border border-g-200 bg-white/80 p-4 anim-fade-up">
          <div className="text-xs font-bold text-g-600 mb-1">الخطوة <Tex c={`${idx + 1}`} /> من <Tex c={`${steps.length}`} /></div>
          <div className="font-semibold mb-3 leading-[1.9]"><R>{st.q}</R></div>
          <div className="grid sm:grid-cols-2 gap-2">
            {st.options.map((o, i) => {
              const isSel = sel === i;
              const cls = isSel ? (i === st.correct ? "border-ok bg-[#e1f3e8]" : "border-bad bg-[#fbe9e6] anim-shake") : "border-g-200 bg-white hover:bg-g-50";
              return (
                <button key={i} onClick={() => { if (sel === st.correct) return; setSel(i); }} className={`text-start rounded-xl border-2 px-3 py-2.5 text-[15px] cursor-pointer transition flex items-center gap-2 ${cls}`}>
                  {isSel && (i === st.correct ? <Check size={16} className="text-ok" /> : <X size={16} className="text-bad" />)}
                  <R>{o}</R>
                </button>
              );
            })}
          </div>
          {sel !== null && (
            <div className="mt-3 text-[14.5px] leading-[1.9] anim-fade-up">
              {sel === st.correct ? (
                <>
                  <strong className="text-ok">صحيح! </strong><R>{st.explain}</R>
                  <div className="mt-2">
                    <button className="btn btn-primary" onClick={() => { if (idx === steps.length - 1) award(id, 12); setIdx(idx + 1); setSel(null); }}>{idx === steps.length - 1 ? "اعرض الرسم الكامل" : "الخطوة التالية"}</button>
                  </div>
                </>
              ) : (
                <span className="text-bad font-semibold">فكّر مجدداً وجرّب خياراً آخر.</span>
              )}
            </div>
          )}
        </div>
      )}
      {done && <div className="anim-fade-up">{children}</div>}
    </div>
  );
}

/* ---------- السؤال الرابع: أيون O²⁻ ---------- */
function IonCalc() {
  const { award } = useProgress();
  const [v, setV] = useState({ p: "", n: "", e: "" });
  const [chk, setChk] = useState(false);
  const ok = { p: v.p === "8", n: v.n === "8", e: v.e === "10" };
  const all = ok.p && ok.n && ok.e;
  const field = (k: "p" | "n" | "e", label: string) => (
    <label className="block">
      <span className="text-sm font-bold text-g-800">{label}</span>
      <input
        inputMode="numeric"
        dir="ltr"
        value={v[k]}
        onChange={(e) => { setV({ ...v, [k]: e.target.value.replace(/\D/g, "") }); setChk(false); }}
        className={`mt-1 w-full rounded-xl border-2 px-3 py-2 text-center text-xl kx font-bold outline-none focus:border-g-500 ${chk ? (ok[k] ? "border-ok bg-[#e1f3e8]" : "border-bad bg-[#fbe9e6]") : "border-g-200 bg-white"}`}
        placeholder="؟"
      />
    </label>
  );
  return (
    <div className="space-y-3">
      <div className="rounded-2xl bg-gradient-to-b from-g-50 to-white border border-g-200 p-4 text-center">
        <Tex c="{}^{16}_{\ 8}\mathrm{O}^{2-}" d />
        <div className="text-sm text-g-700"><R>العدد الكتلي $16$ · العدد الذري $8$ · الشحنة $2-$</R></div>
      </div>
      <div className="grid sm:grid-cols-3 gap-3">
        {field("p", "عدد البروتونات")}
        {field("n", "عدد النيوترونات")}
        {field("e", "عدد الإلكترونات")}
      </div>
      <div className="flex items-center gap-3 flex-wrap">
        <button className="btn btn-primary" onClick={() => { setChk(true); if (all) award("book-q4", 12); }}>تحقّق</button>
        {chk && (all ? <span className="text-ok font-bold">إجابة كاملة وصحيحة!</span> : <span className="text-bad font-semibold">راجع الحقول الملوّنة بالأحمر.</span>)}
      </div>
      <Reveal label="الحل خطوة بخطوة">
        <ol className="list-decimal ps-5 space-y-1.5 text-[14.5px] leading-[1.9]">
          <li><R>البروتونات = العدد الذري = $8$.</R></li>
          <li><R>النيوترونات = العدد الكتلي − العدد الذري = $16-8=8$.</R></li>
          <li><R>الشحنة $2-$ تعني أن الذرّة اكتسبت إلكترونين: $8+2=10$ إلكترونات.</R></li>
        </ol>
        <Eq c="q = N_p - N_e = 8 - 10 = -2 \;\checkmark" />
      </Reveal>
    </div>
  );
}

/* ---------- إجابات الصفحتين 13 و15–16 ---------- */
function Static({ id }: { id: string }) {
  return (
    <div className="max-w-md mx-auto rounded-xl overflow-hidden border border-g-200">
      <LewisSvg mol={molById(id)} stage={3} mode="dots" />
    </div>
  );
}

export function BookTab() {
  return (
    <div className="space-y-6">
      <Section kicker="الكتاب ص17" title="أختبر نفسي: الأسئلة الخمسة بالتفاعل">
        <P>هذه أسئلة الكتاب كما وردت، لكن بطريقة تفاعلية: ستبني الحل خطوة خطوة ثم ترى الرسم الكامل. حاول بنفسك قبل أن تفتح أيّ حل.</P>

        <div className="rounded-2xl border-2 border-sand-200 bg-sand-50/60 p-4 mb-5">
          <div className="font-bold text-sand-600 mb-2">السؤال الأول: اختر الإجابة الصحيحة</div>
          <MCQ id="book-q1a" q="الرّابطة في جزيء الهيدروجين:" options={["مشتركة.", "أيونيّة.", "معدنيّة.", "هيدروجينيّة."]} correct={0} explain="جزيء $\ce{H2}$ من ذرّتَي **لافلزّ** متماثلتين، لا مانح ولا آخذ، فتتشاركان بزوج إلكترونات. الأيونية تحتاج فلزّاً يفقد، والمعدنية تخصّ الفلزّات." />
          <MCQ id="book-q1b" q="الرّابطة الأيونيّة هي قوى تجاذب:" options={["مغناطيسي.", "نووي.", "كهرطيسي.", "كهربائي."]} correct={3} explain="الرابطة الأيونية **قوى تجاذب كهربائية ساكنة** بين أيون موجب وأيون سالب. المغناطيسي للأقطاب، والنووي داخل النواة، والكهرطيسي لا يصف التجاذب الساكن." />
        </div>

        <div className="rounded-2xl border-2 border-sand-200 bg-sand-50/60 p-4 mb-5">
          <div className="font-bold text-sand-600 mb-2">السؤال الثاني</div>
          <Callout kind="book" page="17" title="نصّ السؤال">
            {"وضّح بالرّسم وفق تمثيل لويس آليّة تشكّل الرابطة المشتركة في جزيء الكلور ([[Cl2]])، حيث أنّ $_{17}\\text{Cl}$."}
          </Callout>
          <Wizard
            id="book-q2"
            steps={[
              { q: "التوزيع الإلكتروني للكلور $2\\text{-}8\\text{-}7$. كم إلكتروناً في سطح ذرّة الكلور؟", options: ["$5$", "$7$", "$8$", "$17$"], correct: 1, explain: "آخر رقم في التوزيع هو $7$." },
              { q: "كم إلكتروناً ينقص كل ذرّة كلور لتكمل الثمانية؟", options: ["$1$", "$2$", "$7$", "لا ينقصها شيء"], correct: 0, explain: "$8-7=1$ إلكترون واحد." },
              { q: "كم زوجاً من الإلكترونات تتشاركه الذرّتان؟", options: ["زوج واحد", "زوجان", "ثلاثة أزواج", "لا تتشاركان"], correct: 0, explain: "تساهم كل ذرّة بإلكترونها الناقص فيتكوّن زوج مشترك واحد: رابطة وحيدة." },
              { q: "كم زوجاً غير مشترك يبقى حول كل ذرّة كلور؟", options: ["$1$", "$2$", "$3$", "$7$"], correct: 2, explain: "تبقى $7-1=6$ إلكترونات أي $3$ أزواج غير مشتركة. تحقّق: $6+2=8$." },
            ]}
          >
            <LewisPlayer molId="cl2" pickable={false} startStage={3} />
            <Callout kind="tip" title="الإجابة النموذجية">تقترب ذرّتا الكلور فتساهم كل ذرّة بإلكترونها الناقص، ويتكوّن زوج مشترك واحد (رابطة وحيدة [[Cl-Cl]])، ويبقى حول كل ذرّة ثلاثة أزواج غير مشتركة، فيصير لكل ذرّة $8$ إلكترونات سطحية وتتحقّق قاعدة الثمانية.</Callout>
          </Wizard>
        </div>

        <div className="rounded-2xl border-2 border-sand-200 bg-sand-50/60 p-4 mb-5">
          <div className="font-bold text-sand-600 mb-2">السؤال الثالث</div>
          <Callout kind="book" page="17" title="نصّ السؤال">
            {"وضّح بالرسم وفق تمثيل لويس آليّة تشكّل الرابطة الأيونيّة في جزيء كلوريد المغنزيوم [[MgCl2]]. علماً أنّ ($_{12}\\text{Mg}$، $_{17}\\text{Cl}$)."}
          </Callout>
          <Wizard
            id="book-q3"
            steps={[
              { q: "التوزيع الإلكتروني للمغنزيوم $2\\text{-}8\\text{-}2$. ماذا تفعل ذرّته مع الكلور؟", options: ["تفقد إلكترونين", "تكتسب إلكترونين", "تفقد $8$ إلكترونات", "تتشارك بزوجين"], correct: 0, explain: "فلزّ سطحه $2$ فوق سوية مكتملة $2\\text{-}8$، فيفقد إلكترونيه ويصير $\\ce{Mg^2+}$." },
              { q: "كل ذرّة كلور تحتاج إلكتروناً واحداً. كم ذرّة كلور لازمة لاستقبال إلكترونَي المغنزيوم؟", options: ["$1$", "$2$", "$3$", "$4$"], correct: 1, explain: "$2\\div 1=2$ ذرّتا كلور، فالنسبة $1:2$." },
              { q: "ما شحنة كل أيون ناتج؟", options: ["$\\ce{Mg^2+}$ و$\\ce{Cl-}$", "$\\ce{Mg+}$ و$\\ce{Cl^2-}$", "$\\ce{Mg^2-}$ و$\\ce{Cl+}$", "$\\ce{Mg^2+}$ و$\\ce{Cl^2-}$"], correct: 0, explain: "$12-10=+2$ للمغنزيوم، و$17-18=-1$ لكل كلور." },
              { q: "كيف نتحقّق من تعادل المركّب؟", options: ["$(+2)+(-1)+(-1)=0$", "$(+2)+(-1)=+1$", "$(+2)\\times(-1)=-2$", "$2+1+1=4$"], correct: 0, explain: "المجموع الجبري للشحنات صفر: المركّب متعادل كهربائياً." },
            ]}
          >
            <TransferScene spec={IONICS.find((x) => x.id === "mgcl2")!} />
            <Callout kind="tip" title="الإجابة النموذجية">{"تفقد ذرّة [[Mg]] إلكترونيها السطحيين فتصير [[Mg^2+]] (توزيع $2\\text{-}8$)، وتكتسب كل ذرّة [[Cl]] إلكتروناً فتصير [[Cl-]] (توزيع $2\\text{-}8\\text{-}8$)، ثم تتجاذب الأيونات الثلاثة كهربائياً بنسبة $1:2$ لتكوّن [[MgCl2]]."}</Callout>
          </Wizard>
        </div>

        <div className="rounded-2xl border-2 border-sand-200 bg-sand-50/60 p-4 mb-5">
          <div className="font-bold text-sand-600 mb-2">السؤال الرابع</div>
          <Callout kind="book" page="17" title="نصّ السؤال">
            {"حدّد عدد الإلكترونات والبروتونات والنيوترونات في أيون ($\\ce{O^2-}$) حيث أنّ $^{16}_{8}\\text{O}$."}
          </Callout>
          <IonCalc />
        </div>

        <div className="rounded-2xl border-2 border-sand-200 bg-sand-50/60 p-4">
          <div className="font-bold text-sand-600 mb-2">السؤال الخامس: اختر المختلف ثم علّل</div>
          <MCQ id="book-q5a" q="اختر المختلف: a. [[MgO]]  b. [[AlCl3]]  c. [[CH4]]  d. [[NaCl]]" options={["a. $\\ce{MgO}$", "b. $\\ce{AlCl3}$", "c. $\\ce{CH4}$", "d. $\\ce{NaCl}$"]} correct={2} explain="[[CH4]] من لافلزّين ([[C]] و[[H]]) فرابطته **مشتركة**. أمّا [[MgO]] و[[AlCl3]] و[[NaCl]] فكلٌّ منها فلزّ مع لافلزّ فرابطته **أيونية**." />
          <MCQ id="book-q5b" q="اختر المختلف: a. [[Cl2]]  b. [[H2]]  c. [[F2]]  d. [[N2]]" options={["a. $\\ce{Cl2}$", "b. $\\ce{H2}$", "c. $\\ce{F2}$", "d. $\\ce{N2}$"]} correct={3} explain="[[N2]] بين ذرّتيه **رابطة ثلاثية** (ثلاثة أزواج مشتركة)، أمّا [[Cl2]] و[[H2]] و[[F2]] فبين ذرّتي كلٍّ منها **رابطة وحيدة** (زوج واحد). (ملاحظة: لو علّلتَ باختيار [[H2]] لأنه يكتمل بإلكترونين لا ثمانية، فتعليلك صحيح علمياً أيضاً.)" />
        </div>
      </Section>

      <Section kicker="الأنشطة المطبوعة ص13–16" title="إجابات الأنشطة: افتحها بعد أن تحاول">
        <Reveal label="ص13: أُسمّي المواد المعبّر عنها بالرموز">
          <div className="text-[14.5px] leading-[1.95]"><R>[[O2]] الأكسجين · [[NaCl]] كلوريد الصوديوم (ملح الطعام) · [[C]] الكربون (الفحم) · [[H2O]] الماء.</R></div>
        </Reveal>
        <Reveal label="ص13: أُحدّد الذرّات التي تتكوّن منها كل مادة">
          <ul className="space-y-1 text-[14.5px] leading-[1.9]">
            <li><R>[[H2O]]: ذرّتا هيدروجين وذرّة أكسجين.</R></li>
            <li><R>[[C]]: ذرّات كربون فقط.</R></li>
            <li><R>[[NaCl]]: ذرّة صوديوم وذرّة كلور.</R></li>
            <li><R>[[O2]]: ذرّتا أكسجين.</R></li>
          </ul>
        </Reveal>
        <Reveal label="ص15: نشاط جزيء الهيدروجين">
          <ul className="space-y-1 text-[14.5px] leading-[1.9] mb-3">
            <li><R>الإلكترونات المشتركة: $2$ (زوج واحد).</R></li>
            <li><R>الإلكترونات السطحية لكل ذرّة بعد الارتباط: $2$.</R></li>
            <li><R>التمثيل بالرابطة الوحيدة: [[H-H]].</R></li>
          </ul>
          <Static id="h2" />
        </Reveal>
        <Reveal label="ص16: الأكسجين (رابطة مضاعفة)">
          <ul className="space-y-1 text-[14.5px] leading-[1.9] mb-3">
            <li><R>أزواج مشتركة: $2$ (أي $4$ إلكترونات).</R></li>
            <li><R>الإلكترونات السطحية لكل ذرّة بعد الترابط: $8$ (زوجان مشتركان $+$ زوجان غير مشتركين).</R></li>
            <li><R>التمثيل: [[O=O]].</R></li>
          </ul>
          <Static id="o2" />
        </Reveal>
        <Reveal label="ص16: النيتروجين (رابطة ثلاثية)">
          <ul className="space-y-1 text-[14.5px] leading-[1.9] mb-3">
            <li><R>أزواج مشتركة: $3$ (أي $6$ إلكترونات).</R></li>
            <li><R>الإلكترونات السطحية لكل ذرّة بعد الترابط: $8$ (ثلاثة أزواج مشتركة $+$ زوج غير مشترك).</R></li>
            <li><R>التمثيل: [[N#N]].</R></li>
          </ul>
          <Static id="n2" />
        </Reveal>
        <Reveal label="ص16: أُقارن ثم أُفسّر وفق قاعدة الثمانية">
          <div className="text-[14.5px] leading-[1.95]">
            <R>**المقارنة:** [[H2]] زوج واحد، [[O2]] زوجان، [[N2]] ثلاثة أزواج؛ يزداد عدد الأزواج المشتركة بازدياد نقص السطح.</R>
            <div className="mt-2"><R>**التفسير:** كل ذرّة تسعى لإكمال سطحها إلى $8$ (أو $2$ للهيدروجين)؛ الهيدروجين ينقصه $1$، والأكسجين $2$، والنيتروجين $3$، فيتشارك كل جزيء بعدد أزواج مساوٍ للنقص.</R></div>
          </div>
        </Reveal>
      </Section>
    </div>
  );
}
