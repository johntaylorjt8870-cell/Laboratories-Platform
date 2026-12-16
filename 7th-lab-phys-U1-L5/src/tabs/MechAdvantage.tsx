import { useState } from "react";
import { Calculator, Equal, Minus, TrendingDown, TrendingUp } from "lucide-react";
import { M, MB, SvgMath, fmt } from "@/components/Math";
import { NumAnswer } from "@/components/NumAnswer";
import { Callout, Card, Example, H3, Legend, P, Predict, SectionHead, Slider, Stage } from "@/components/ui";
import { cn } from "@/utils/cn";
import type { TabProps } from "./types";

const PRESETS: { t: string; r: number; e: number }[] = [
  { t: "مثال الكتاب", r: 500, e: 100 },
  { t: "مستوى مائل", r: 400, e: 100 },
  { t: "بكرة ثابتة", r: 100, e: 100 },
  { t: "بكرة متحركة", r: 100, e: 50 },
  { t: "رافعة نوع ثالث", r: 40, e: 80 },
];

const S = 0.93;
const gx = (v: number) => 40 + ((Math.max(-3, Math.min(3, Math.log2(v))) + 3) / 6) * 560;

export default function MechAdvantage({ no, total }: TabProps) {
  const [R, setR] = useState(500);
  const [E, setE] = useState(100);
  const ma = R / E;
  const tiles = Math.floor(R / E + 1e-9);
  const rem = R - tiles * E;
  const state = Math.abs(ma - 1) < 1e-9 ? "eq" : ma > 1 ? "gt" : "lt";
  const px = gx(ma);

  return (
    <>
      <SectionHead
        no={no}
        total={total}
        icon={Calculator}
        title="الجهد والمقاومة والفائدة الآلية"
        lead="قوتان لكلٍّ منهما دور مختلف، ونسبة واحدة تُخبرنا كم مرة تغلّبنا على المقاومة بجهد أصغر: **الفائدة الآلية**. تعلّم أن تقرأها لا أن تحفظها فقط."
        goals={["التمييز بين الجهد والمقاومة", "حساب الفائدة الآلية", "تفسير كونها أكبر من 1 أو تساويه أو أصغر منه"]}
      />

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-effort/40" tone="sand">
          <H3>[[e:قوة الجهد]]</H3>
          <P>القوة التي **نطبّقها** على الآلة لأداء العمل. هي ما تبذله يدك أو عضلاتك.</P>
          <p className="rounded-xl bg-white/70 p-3 text-[0.95rem] leading-8">مثال المفك: ضغط اليد على المقبض. مثال الحبل: قوة سحبنا للحبل.</p>
        </Card>
        <Card className="border-resist/40" tone="white">
          <H3>[[r:قوة المقاومة]]</H3>
          <P>القوة التي **تتغلّب عليها** الآلة عند أداء العمل. هي ما يعاكس التحريك.</P>
          <p className="rounded-xl bg-resist-soft/60 p-3 text-[0.95rem] leading-8">مثال المفك: مقاومة الغطاء للفتح. مثال الحبل: ثقل الحمل (في النموذج المدروس).</p>
        </Card>
      </div>
      <Callout kind="warn" title="القاعدة الذهبية في التسمية">
        نحدّد الجهد والمقاومة بحسب **دور كل قوة في الموقف**، لا بحسب اسم الأداة وحده.
      </Callout>

      <Card>
        <H3 icon={Calculator}>القانون</H3>
        <MB t={String.raw`\text{الفائدة الآلية}=\frac{\text{شدة قوة المقاومة}}{\text{شدة قوة الجهد}}`} />
        <P>القوتان تُقاسان بالنيوتن <M t={String.raw`\mathrm{N}`} /> وبالوحدة نفسها، فتُلغى الوحدة عند القسمة: <strong>الفائدة الآلية عدد بلا وحدة</strong>.</P>
      </Card>

      <div className="grid items-start gap-6 lg:grid-cols-[1.6fr_1fr]">
        <Card className="space-y-4">
          <H3 icon={Calculator}>مختبر النسبة</H3>
          <Stage caption="كم جهداً يساوي المقاومة؟">
            <svg viewBox="0 0 640 275" role="img" aria-label="مقارنة طول المقاومة بطول الجهد ومقياس الفائدة الآلية">
              {/* المقاومة */}
              <text x="20" y="32" fontSize="15" fontWeight="700" fill="#9c3a27">قوة المقاومة</text>
              <SvgMath x={112} y={26} tex={`F_R=${fmt(R)}\\,\\mathrm{N}`} w={130} h={26} size={16} color="#9c3a27" anchor="start" bold />
              <rect x="20" y="40" width={R * S} height="36" rx="9" fill="url(#g-resist)" stroke="#7a2a1b" strokeWidth="2" filter="url(#soft-shadow)" />
              {/* الجهد: بلاطات */}
              <text x="20" y="108" fontSize="15" fontWeight="700" fill="#9a5d0e">قوة الجهد</text>
              <SvgMath x={100} y={102} tex={`F_E=${fmt(E)}\\,\\mathrm{N}`} w={130} h={26} size={16} color="#9a5d0e" anchor="start" bold />
              {Array.from({ length: tiles }).map((_, i) => (
                <g key={i}>
                  <rect x={20 + i * E * S + 1} y="116" width={Math.max(1, E * S - 2)} height="36" rx="7" fill="url(#g-effort)" stroke="#8a5412" strokeWidth="1.5" />
                  {E * S >= 26 && <SvgMath x={20 + i * E * S + (E * S) / 2} y={134} tex={String(i + 1)} w={30} h={22} size={14} color="#fff" bold />}
                </g>
              ))}
              {rem > 0.001 && (
                <rect x={20 + tiles * E * S + 1} y="116" width={Math.max(1, rem * S - 2)} height="36" rx="7" fill="#fcefd8" stroke="#d98a2b" strokeWidth="2" strokeDasharray="6 4" />
              )}
              <line x1={20 + R * S} y1="78" x2={20 + R * S} y2="154" stroke="#c4553f" strokeWidth="1.5" strokeDasharray="4 4" />

              {/* المقياس */}
              <rect x="40" y="206" width={gx(1) - 40} height="24" fill="#f7efd9" />
              <rect x={gx(1)} y="206" width={600 - gx(1)} height="24" fill="#cde3d3" />
              <text x={(40 + gx(1)) / 2} y="223" textAnchor="middle" fontSize="12.500" fontWeight="600" fill="#5b4410">الجهد أكبر من المقاومة</text>
              <text x={(600 + gx(1)) / 2} y="223" textAnchor="middle" fontSize="12.500" fontWeight="600" fill="#274c3b">المقاومة أكبر من الجهد</text>
              <rect x="40" y="206" width="560" height="24" rx="6" fill="none" stroke="#a6cdb2" strokeWidth="2" />
              {[-3, -2, -1, 0, 1, 2, 3].map((k) => {
                const x = 40 + ((k + 3) / 6) * 560;
                const labels = ["\\tfrac18", "\\tfrac14", "\\tfrac12", "1", "2", "4", "8"];
                return (
                  <g key={k}>
                    <line x1={x} y1="206" x2={x} y2="238" stroke={k === 0 ? "#1f6b66" : "#78b08c"} strokeWidth={k === 0 ? 3 : 1.5} />
                    <SvgMath x={x} y={252} tex={labels[k + 3]} w={40} h={24} size={14} color={k === 0 ? "#1f6b66" : "#3b7859"} bold={k === 0} />
                  </g>
                );
              })}
              <g style={{ transition: "transform .25s" }} transform={`translate(${px} 0)`}>
                <polygon points="-9,184 9,184 0,204" fill={state === "lt" ? "#d98a2b" : state === "eq" ? "#1f6b66" : "#2f5f48"} stroke="#fff" strokeWidth="2" />
                <rect x="-38" y="160" width="76" height="26" rx="13" fill={state === "lt" ? "#d98a2b" : state === "eq" ? "#1f6b66" : "#2f5f48"} />
                <SvgMath x={0} y={173} tex={fmt(ma, 2)} w={76} h={26} size={17} color="#fff" bold />
              </g>
            </svg>
          </Stage>
          <Legend items={["e", "r"]} />
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.t}
                type="button"
                onClick={() => {
                  setR(p.r);
                  setE(p.e);
                }}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-sm font-semibold ring-1 transition",
                  R === p.r && E === p.e ? "bg-moss-700 text-white ring-moss-700" : "bg-white text-moss-800 ring-moss-300 hover:bg-moss-100",
                )}
              >
                {p.t} <span className="opacity-70">(<M t={`${p.r}/${p.e}`} />)</span>
              </button>
            ))}
          </div>
        </Card>

        <div className="space-y-6">
          <Card tone="soft">
            <H3>تحكّم بالقوتين</H3>
            <Slider label="[[r:قوة المقاومة]]" value={R} min={10} max={600} step={10} unit="N" color="var(--color-resist)" onChange={setR} />
            <Slider label="[[e:قوة الجهد]]" value={E} min={10} max={600} step={10} unit="N" color="var(--color-effort)" onChange={setE} />
            <div className="mt-3 overflow-x-auto rounded-2xl bg-white p-3 ring-1 ring-moss-200">
              <MB t={String.raw`\frac{${fmt(R)}\,\cancel{\mathrm{N}}}{${fmt(E)}\,\cancel{\mathrm{N}}}=${fmt(ma, 2)}`} />
            </div>
          </Card>
          <Card className={cn("transition", state === "gt" ? "ring-2 ring-moss-400" : state === "eq" ? "ring-2 ring-fulcrum/60" : "ring-2 ring-effort/60")}>
            <div className="flex items-center gap-3">
              <span className={cn("grid h-12 w-12 place-items-center rounded-2xl text-white", state === "gt" ? "bg-moss-600" : state === "eq" ? "bg-fulcrum" : "bg-effort")}>
                {state === "gt" ? <TrendingUp size={24} /> : state === "eq" ? <Equal size={24} /> : <TrendingDown size={24} />}
              </span>
              <div>
                <div className="text-sm font-semibold text-moss-600">الاستنتاج</div>
                <div className="text-lg font-bold text-moss-900">
                  {state === "gt" ? "الفائدة أكبر من الواحد" : state === "eq" ? "الفائدة تساوي الواحد" : "الفائدة أصغر من الواحد"}
                </div>
              </div>
            </div>
            <p className="mt-3 leading-8 text-moss-800">
              {state === "gt" && (
                <>المقاومة تساوي <M t={fmt(ma, 2)} /> مثل الجهد. تقلّل الآلة <strong>مقدار قوة الجهد</strong> اللازمة.</>
              )}
              {state === "eq" && <>القوتان متساويتان. لا تضاعف الآلة الشدة، وقد تكون مفيدة بتغيير <strong>الجهة</strong> (كالبكرة الثابتة).</>}
              {state === "lt" && <>الجهد أكبر من المقاومة. لا تقلّل الآلة قوة الجهد، وقد نستفيد من زيادة <strong>مسافة حركة</strong> المقاومة (كصنارة السمك).</>}
            </p>
          </Card>
        </div>
      </div>

      <Card>
        <H3 icon={Minus}>ثلاث حالات… تفسير واحد</H3>
        <div className="overflow-hidden rounded-2xl border border-moss-200">
          <table className="w-full text-start text-[0.95rem]">
            <thead className="bg-moss-700 text-white">
              <tr>
                <th className="p-3 text-start">قيمة الفائدة الآلية</th>
                <th className="p-3 text-start">العلاقة بين القوتين</th>
                <th className="p-3 text-start">الاستنتاج</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["gt", "أكبر من الواحد", "المقاومة أكبر من الجهد", "تقلّل الآلة مقدار قوة الجهد اللازمة"],
                ["eq", "تساوي الواحد", "المقاومة تساوي الجهد", "لا تضاعف الآلة شدة القوة"],
                ["lt", "أصغر من الواحد", "الجهد أكبر من المقاومة", "لا تقلّل الآلة مقدار قوة الجهد اللازمة"],
              ].map(([k, a, b, c]) => (
                <tr key={k} className={cn("border-t border-moss-100 transition", state === k ? "bg-moss-100 font-semibold" : "bg-white")}>
                  <td className="p-3">{a}</td>
                  <td className="p-3">{b}</td>
                  <td className="p-3">{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Callout kind="mistake" title="خلط شائع">
          <strong>تغيير جهة القوة ليس هو الفائدة الآلية.</strong> الفائدة الآلية تقارن شدتي القوتين، أما تغيير الجهة فيصف اتجاه التأثير. البكرة الثابتة المثالية تغيّر الجهة وفائدتها الآلية <M t="1" /> فقط.
        </Callout>
        <Callout kind="mistake" title="خلط آخر">
          الفائدة الآلية <M t="5" /> لا تعني أن الآلة أنجزت العمل في خمس ثوانٍ؛ هي نسبة قوتين لا علاقة لها بالزمن (الزمن يخص الاستطاعة).
        </Callout>
      </Card>

      <Card>
        <H3 icon={Calculator}>أمثلة وتدريب</H3>
        <Example
          title="مثال الكتاب"
          source="ص 54"
          steps={[
            "المقاومة $500\\,\\mathrm{N}$ والجهد $100\\,\\mathrm{N}$.",
            { math: String.raw`\text{الفائدة الآلية}=\frac{500}{100}=5` },
            "المقاومة خمسة أمثال الجهد.",
          ]}
        />
        <Example
          title="تطبيق: المستوى المائل"
          steps={["جهد $100\\,\\mathrm{N}$ ومقاومة $400\\,\\mathrm{N}$.", { math: String.raw`\text{الفائدة الآلية}=\frac{400}{100}=4` }, "المقاومة أربعة أمثال الجهد."]}
        />
        <Predict
          q="آلة مقاومتها $80\,\mathrm{N}$ وجهدها $160\,\mathrm{N}$. ما فائدتها الآلية؟"
          options={["$2$ — تقلّل قوة الجهد إلى النصف", "$0.5$ — لا تقلّل قوة الجهد", "$80$ — بوحدة النيوتن"]}
          correct={1}
          explain="80 ÷ 160 = 0.5: النسبة أصغر من الواحد، لذلك لا تقلّل الآلة مقدار قوة الجهد. والفائدة الآلية بلا وحدة."
          tag="انتبه لترتيب القسمة"
        />
        <NumAnswer q="آلة مقاومتها $280\,\mathrm{N}$ وجهدها $70\,\mathrm{N}$. احسب فائدتها الآلية." answer={4} explain="$280\div70=4$. النسبة بلا وحدة." hint="قسمة المقاومة على الجهد، لا العكس." />
        <NumAnswer q="الفائدة الآلية لآلة تساوي $3$ ومقاومتها $600\,\mathrm{N}$. ما قوة الجهد اللازمة؟" unit="N" answer={200} explain="الجهد $=600\div3=200\,\mathrm{N}$." hint="من القانون: الجهد = المقاومة ÷ الفائدة الآلية." tag="تحدٍّ" />
        <Callout kind="enrich">
          في الواقع يوجد احتكاك ووزن للأجزاء المتحركة، فيحتاج الجهد إلى أن يكون <strong>أكبر</strong> مما نحسبه في النموذج المثالي؛ لذلك تكون الفائدة الآلية <strong>الفعلية</strong> أقل من <strong>المثالية</strong> التي ندرسها هنا. المهندسون يحسبون كليهما ثم يقارنون: نسبتهما تُسمّى <strong>المردود</strong> (الكفاءة).
        </Callout>
      </Card>
    </>
  );
}
