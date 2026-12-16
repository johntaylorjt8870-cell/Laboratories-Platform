import { useState } from "react";
import { ArrowRightLeft } from "lucide-react";
import { M, MB, SvgMath, fmt } from "@/components/Math";
import { Callout, Card, H3, P, Predict, SectionHead, Slider, Stage } from "@/components/ui";
import { cn } from "@/utils/cn";
import type { TabProps } from "./types";

const PRESETS = [
  { n: "رافعة النوع الثالث", ma: 0.5 },
  { n: "بكرة ثابتة", ma: 1 },
  { n: "بكرة متحركة (فرعان)", ma: 2 },
  { n: "مستوى مائل $L=4h$", ma: 4 },
  { n: "عجلة ومحور $R/r=4$", ma: 4 },
  { n: "مجموعة $4$ فروع", ma: 4 },
];

export default function GoldenRule({ no, total }: TabProps) {
  const [ma, setMa] = useState(2);
  const [eta, setEta] = useState(100);
  const e = eta / 100;
  const W = 400;
  const h = 1;
  const FE = W / (ma * e);
  const sE = h * ma;
  const ux = 430 / Math.max(1, ma);
  const uy = 190 / Math.max(1, 1 / (ma * e));
  const aR = W * h;
  const aE = FE * sE;

  return (
    <>
      <SectionHead
        no={no}
        total={total}
        icon={ArrowRightLeft}
        title="المقايضة الذهبية: لا شيء مجاني"
        lead="كل آلة بسيطة تعرض عليك صفقة: تقليل القوة مقابل زيادة المسافة، أو العكس. هذه الصفقة هي القاعدة التي تجمع كل ما تعلّمناه في الدرس، ومن يفهمها يفهم الآلات كلها."
        goals={["القوة × المسافة = العمل", "لماذا لا تعطينا الآلة عملاً مجانياً", "أثر الاحتكاك"]}
      />

      <Callout kind="enrich" title="إثراء ممتع — قاعدة الميكانيك الذهبية">
        في الآلة المثالية (بلا احتكاك) يكون الشغل الذي <strong>نبذله</strong> مساوياً للشغل الذي <strong>تنجزه</strong> الآلة:
        <MB t={String.raw`F_E\times s_E=F_R\times s_R`} />
        فإذا قلّت قوة الجهد <M t="F_E" /> زادت مسافة حركته <M t="s_E" /> بالنسبة نفسها. الآلة لا «تُنتج» عملاً؛ إنها «تُحوّل» شكله فقط.
      </Callout>

      <div className="grid items-start gap-6 lg:grid-cols-[1.8fr_1fr]">
        <Card className="space-y-4">
          <H3 icon={ArrowRightLeft}>مستطيلا العمل</H3>
          <Stage caption="الارتفاع = القوة · العرض = المسافة">
            <svg viewBox="0 0 640 300" role="img" aria-label="مستطيلان متساويا المساحة يمثلان الشغل المبذول والشغل المنجز">
              <line x1="60" y1="250" x2="620" y2="250" stroke="#6d817a" strokeWidth="2.500" markerEnd="url(#ah-ink)" />
              <line x1="60" y1="250" x2="60" y2="20" stroke="#6d817a" strokeWidth="2.500" markerEnd="url(#ah-ink)" />
              <text x="620" y="272" textAnchor="end" fontSize="13" fontWeight="700" fill="#3b7859">المسافة</text>
              <text x="52" y="22" textAnchor="end" fontSize="13" fontWeight="700" fill="#3b7859">القوة</text>
              {/* العمل المبذول */}
              <rect x="60" y={250 - uy / (ma * e) / 1} width={ux * ma} height={uy / (ma * e)} fill="#d98a2b" fillOpacity=".28" stroke="#d98a2b" strokeWidth="3" strokeDasharray={e < 1 ? "0" : "0"} />
              {/* العمل المنجز */}
              <rect x="60" y={250 - uy} width={ux} height={uy} fill="#c4553f" fillOpacity=".32" stroke="#c4553f" strokeWidth="3" />
              <SvgMath x={60 + ux / 2} y={250 - uy / 2} tex={`F_R=${fmt(W)}\\,\\mathrm{N}`} w={120} h={24} size={14} color="#7a2a1b" bold />
              <SvgMath x={60 + ux / 2} y={250 - uy / 2 + 26} tex={`s_R=${fmt(h)}\\,\\mathrm{m}`} w={120} h={24} size={14} color="#7a2a1b" bold />
              <SvgMath x={60 + (ux * ma) / 2 + (ma > 1 ? ux / 2 : 0)} y={250 - uy / (ma * e) - 16} tex={`F_E=${fmt(FE, 0)}\\,\\mathrm{N}\\;\\;s_E=${fmt(sE, 2)}\\,\\mathrm{m}`} w={230} h={26} size={14} color="#6b410a" bold />
              <SvgMath x={330} y={288} tex={`\\text{المنجز}=${fmt(aR)}\\,\\mathrm{J}\\qquad \\text{المبذول}=${fmt(aE, 0)}\\,\\mathrm{J}`} w={420} h={24} size={14} color="#2f5f48" bold />
            </svg>
          </Stage>
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button key={p.n} type="button" onClick={() => setMa(p.ma)} className={cn("rounded-full px-3.5 py-1.5 text-sm font-semibold ring-1 transition", Math.abs(ma - p.ma) < 1e-6 ? "bg-moss-700 text-white ring-moss-700" : "bg-white text-moss-800 ring-moss-300 hover:bg-moss-100")}>
                {p.n.split("$").map((x, i) => (i % 2 ? <M key={i} t={x} /> : <span key={i}>{x}</span>))}
              </button>
            ))}
          </div>
        </Card>

        <div className="space-y-6">
          <Card tone="soft">
            <H3>اختر صفقتك</H3>
            <Slider label="الفائدة الآلية المثالية" value={ma} min={0.25} max={8} step={0.25} decimals={2} color="var(--color-moss-600)" onChange={setMa} />
            <Slider label="المردود (غياب الاحتكاك = 100)" value={eta} min={50} max={100} step={5} unit="\%" color="var(--color-resist)" onChange={setEta} />
          </Card>
          <Card>
            <h4 className="mb-2 font-bold text-moss-900">اقرأ الصفقة</h4>
            <ul className="space-y-2 text-[0.95rem] leading-7 text-moss-800">
              <li>• الجهد: <M t={`${fmt(FE, 0)}\\,\\mathrm{N}`} /> بدلاً من <M t={`${fmt(W)}\\,\\mathrm{N}`} />.</li>
              <li>• مسافة الجهد: <M t={`${fmt(sE, 2)}\\,\\mathrm{m}`} /> بدلاً من <M t={`${fmt(h)}\\,\\mathrm{m}`} />.</li>
              <li>
                {ma > 1 ? "ربحنا في القوة وخسرنا في المسافة." : ma < 1 ? "خسرنا في القوة وربحنا في المسافة (كصنارة السمك)." : "لا ربح ولا خسارة في الشدة؛ وقد نربح في الجهة."}
              </li>
              {eta < 100 && <li className="font-semibold text-resist">الاحتكاك يهدر <M t={`${fmt(aE - aR, 0)}\\,\\mathrm{J}`} /> على شكل حرارة: المساحة البرتقالية أكبر من الحمراء.</li>}
            </ul>
          </Card>
        </div>
      </div>

      <Card>
        <H3>كل آلات الدرس في جدول واحد</H3>
        <p className="mb-3 text-moss-700">حمل <M t="400\,\mathrm{N}" /> يُرفع <M t="1\,\mathrm{m}" /> في النموذج المثالي:</p>
        <div className="overflow-x-auto rounded-2xl border border-moss-200">
          <table className="w-full min-w-[34rem] text-[0.95rem]">
            <thead className="bg-moss-700 text-white">
              <tr><th className="p-3 text-start">الآلة</th><th className="p-3 text-start">الفائدة</th><th className="p-3 text-start">الجهد</th><th className="p-3 text-start">مسافة الجهد</th><th className="p-3 text-start">الشغل</th></tr>
            </thead>
            <tbody className="[&_td]:border-t [&_td]:border-moss-100 [&_td]:p-3">
              {PRESETS.map((p, i) => (
                <tr key={p.n} className={i % 2 ? "bg-moss-50" : ""}>
                  <td>{p.n.split("$").map((x, j) => (j % 2 ? <M key={j} t={x} /> : <span key={j}>{x}</span>))}</td>
                  <td><M t={fmt(p.ma, 2)} /></td>
                  <td><M t={`${fmt(W / p.ma, 0)}\\,\\mathrm{N}`} /></td>
                  <td><M t={`${fmt(p.ma, 2)}\\,\\mathrm{m}`} /></td>
                  <td className="font-bold text-moss-700"><M t={`${fmt(W)}\\,\\mathrm{J}`} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <P className="mt-3">لاحظ العمود الأخير: <strong>ثابت دائماً</strong>. تغيّرت الآلة وتغيّرت القوة والمسافة، أما الشغل المنجز فلم يتغير.</P>
        <Predict
          q="بكرة متحركة بفرعين ترفع حملاً ارتفاعه $h$. كم تسحب الحبل في النموذج المثالي؟"
          options={["$h$ فقط", "$2h$", "$h/2$"]}
          correct={1}
          explain="الجهد نصف المقاومة، فالمسافة ضعف ارتفاع الحمل: $F_E\,s_E=F_R\,h \Rightarrow s_E=2h$."
        />
        <Callout kind="tip" title="لماذا يهمّنا هذا؟">
          لهذا نقول إن «الآلة لا تعطيك قوة مجاناً»: ما تدفعه من مسافة إضافية هو ثمن القوة التي وفّرتها. والآلة الحقيقية تأخذ أكثر قليلاً بسبب الاحتكاك.
        </Callout>
      </Card>
    </>
  );
}
