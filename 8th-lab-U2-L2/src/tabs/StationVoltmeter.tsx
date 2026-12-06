import { useState } from "react";
import { L } from "@/lib/Math";
import {
  BulbGlyph,
  Callout,
  CellRow,
  Deeper,
  FlowDots,
  Gauge,
  Lab,
  MeterCircle,
  Reveal,
  SectionHead,
  Seg,
  SliderRow,
} from "@/components/ui";
import { IconVoltmeter } from "@/components/icons";

const LOOP = "M90 70 H370 V230 H90 Z";

function VoltmeterLab() {
  const [cells, setCells] = useState(2);
  const [target, setTarget] = useState<"src" | "bulb">("src");
  const [conn, setConn] = useState<"par" | "ser">("par");
  const V = cells * 1.5;
  const wrong = conn === "ser";
  const reading = V;

  return (
    <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
      <div className="space-y-4">
        <div>
          <p className="mb-1.5 text-xs font-bold text-forest-700">ماذا يقيس الفولطمتر؟</p>
          <Seg
            value={target}
            onChange={setTarget}
            options={[
              { id: "src", label: "توتر المولد" },
              { id: "bulb", label: "توتر المصباح" },
            ]}
          />
        </div>
        <div>
          <p className="mb-1.5 text-xs font-bold text-forest-700">طريقة الربط — جرّب الخطأ بأمان!</p>
          <Seg
            value={conn}
            onChange={setConn}
            options={[
              { id: "par", label: "توازي ✓" },
              { id: "ser", label: "تسلسل ✗" },
            ]}
          />
        </div>
        <SliderRow label="عدد عناصر المولد" value={cells} onChange={setCells} min={1} max={4} step={1} unit="خلية" color="volt" />
        <Gauge value={reading} max={6} unit="V" label={wrong ? "القراءة ≈ توتر المولد!" : `قراءة الفولطمتر — ${target === "src" ? "المولد" : "المصباح"}`} color="volt" />
        <div dir="ltr" className="rounded-xl bg-forest-950 p-3 text-center font-mono text-sm text-forest-100">
          V = {cells} × 1.5 = <span className="text-volt-300">{V.toFixed(1)} V</span>
        </div>
      </div>

      <div className="rounded-2xl border border-forest-100 bg-paper bg-papergrid p-2">
        <svg viewBox="0 0 460 300" className="w-full">
          <path d={LOOP} fill="none" stroke="#1c5a3e" strokeWidth="3.5" strokeLinejoin="round" />

          {/* المصباح */}
          <rect x={wrong ? 118 : 198} y="50" width="64" height="40" fill="#f2f7f1" />
          <BulbGlyph cx={wrong ? 150 : 230} cy={70} r={16} level={wrong ? 0.04 : 1} />
          <text x={wrong ? 150 : 230} y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1c5a3e" fontFamily="IBM Plex Sans Arabic">مصباح</text>

          {/* الفولطمتر */}
          {!wrong ? (
            <>
              {/* أقطاب الربط على التوازي */}
              {target === "src" ? (
                <path d="M160 230 V150 H204 M256 150 H300 V230" fill="none" stroke="#22704c" strokeWidth="2.5" strokeDasharray="7 5" />
              ) : (
                <path d={`M185 70 V150 H204 M256 150 H275 V70`} fill="none" stroke="#22704c" strokeWidth="2.5" strokeDasharray="7 5" />
              )}
              <MeterCircle cx={230} cy={150} r={20} letter="V" color="#c97f14" />
              <text x="230" y="196" textAnchor="middle" fontSize="12" fontWeight="700" fill="#a05f10" fontFamily="IBM Plex Sans Arabic">
                يقيس توتر {target === "src" ? "المولد" : "المصباح"} — على التوازي
              </text>
            </>
          ) : (
            <>
              <rect x="234" y="44" width="52" height="52" fill="#f2f7f1" />
              <path d="M234 70 h5 M281 70 h9" stroke="#1c5a3e" strokeWidth="3.5" />
              <MeterCircle cx={260} cy={70} r={20} letter="V" color="#c2543f" />
              <text x="300" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="#c2543f" fontFamily="IBM Plex Sans Arabic">ربط تسلسلي — خطأ!</text>
            </>
          )}

          {/* المولد */}
          <rect x={230 - (cells * 26) / 2 - 20} y="220" width={cells * 26 + 40} height="20" fill="#f2f7f1" />
          <CellRow x={230 - (cells * 26) / 2} y={230} n={cells} />
          <text x="230" y="268" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1c5a3e" fontFamily="IBM Plex Sans Arabic">مولد ({V.toFixed(1)} V)</text>

          <FlowDots d={LOOP} n={10} dur={wrong ? 26 : 7} r={4.5} color="#3f97d6" reverse running opacity={wrong ? 0.35 : 1} />
        </svg>
      </div>
    </div>
  );
}

const CMP: { k: string; a: string; v: string }[] = [
  { k: "الرمز", a: "دائرة فيها A", v: "دائرة فيها V" },
  { k: "الكمية المقاسة", a: "شدة التيار I (أمبير)", v: "التوتر V (فولط)" },
  { k: "طريقة الربط", a: "على التسلسل", v: "على التوازي" },
  { k: "المقاومة الداخلية", a: "صغيرة جداً ≈ 0", v: "كبيرة جداً" },
  { k: "السبب", a: "حتى لا يُضعف التيار", v: "حتى لا يسحب تياراً يُذكر" },
  { k: "عند الربط الخاطئ", a: "توازي ← دارة قصر وتلف!", v: "تسلسل ← تنطفئ الدارة تقريباً" },
];

export function StationVoltmeter() {
  return (
    <div className="space-y-10">
      <Reveal>
        <Callout tone="def" title="الفولطمتر (Voltmeter)">
          جهازٌ يقيس <b>فرق الكمون (التوتر)</b> بين نقطتين في الدارة، ورمزه دائرة بداخلها{" "}
          <L className="font-bold text-forest-700">V</L>. يُربط <b>على التوازي</b> مع العنصر المراد
          قياس توتره، لأن التوتر يُقاس «بين» نقطتين لا «في» نقطة.
        </Callout>
      </Reveal>

      <Reveal>
        <Callout tone="story" title="فولتا… ومعموديته الشهيرة">
          الإيطالي <b>أليساندرو فولتا</b> (1745 – 1827) اخترع عام 1800 أول مصدر توتر متواصل في
          التاريخ: «العمود الفولطي» — أقراص زنك ونحاس متناوبة تفصلها قطع قماش مبللة بماء مالح. أثبت
          أن الكهرباء تُصنع كيميائياً، وخلّد نابليون اسمه، وخلّدت الفيزياء اسمه في وحدة التوتر.
        </Callout>
      </Reveal>

      <Reveal>
        <Lab icon={<IconVoltmeter className="size-5" />} title="المختبر 1 · قِس التوتر بنفسك: بدّل الهدف والربط">
          <VoltmeterLab />
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Callout tone="tip" title="لماذا على التوازي؟">
              مقاومته الكبيرة جداً تجعله يسحب تياراً شبه معدوم من الدارة — «ينظر» إلى فرق الكمون
              دون أن يغيّر شيئاً، كالترمومتر الذي يقيس حرارة الماء دون أن يبرّده.
            </Callout>
            <Callout tone="warn" title="وماذا لو ربطته تسلسلياً؟">
              مقاومته الضخمة ستخنق التيار: المصباح ينطفئ تقريباً، بينما يقرأ الفولطمتر كامل توتر
              المولد (لأن هبوط التوتر كله يقع عليه). لن يحترق… لكن دارتك لن تعمل!
            </Callout>
          </div>
        </Lab>
      </Reveal>

      <Reveal>
        <div>
          <SectionHead icon={<IconVoltmeter className="size-5" />} title="جدول المقارنة الذهبي: أمبيرمتر ↔ فولطمتر" desc="أكثر ما يأتي في الامتحانات — احفظه بالفهم لا بالتلقين" />
          <div className="overflow-x-auto rounded-2xl border border-forest-200 shadow-panel">
            <table className="w-full min-w-[520px] border-collapse bg-white text-sm">
              <thead>
                <tr className="bg-forest-950 text-forest-50">
                  <th className="px-4 py-3 text-right font-bold">وجه المقارنة</th>
                  <th className="px-4 py-3 text-right font-bold text-volt-300">الأمبيرمتر A</th>
                  <th className="px-4 py-3 text-right font-bold text-skyel-300">الفولطمتر V</th>
                </tr>
              </thead>
              <tbody>
                {CMP.map((r, i) => (
                  <tr key={r.k} className={`transition-colors hover:bg-volt-100 ${i % 2 ? "bg-forest-50/60" : ""}`}>
                    <td className="border-t border-forest-100 px-4 py-2.5 font-bold text-forest-800">{r.k}</td>
                    <td className="border-t border-forest-100 px-4 py-2.5 text-ink/80">{r.a}</td>
                    <td className="border-t border-forest-100 px-4 py-2.5 text-ink/80">{r.v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Reveal>

      <Reveal>
        <div>
          <SectionHead icon={<IconVoltmeter className="size-5" />} title="الفولطمتر حولك" />
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { t: "المنظّم (ستابيليزر)", d: "شاشته تعرض توتر المأخذ لحظياً: 220V؟ منخفض؟ مرتفع؟ — فولطمتر يحمي برادك وغسالتك." },
              { t: "فاحص بطارية السيارة", d: "بطارية سليمة تقرأ 12.6V وهي ساكنة، وأقل من 12V إنذار بأنها تحتاج شحن أو تبديل." },
              { t: "الملتيميتر", d: "بوضع V يقيس التوتر المتواصل ⎓ والمتناوب ⏦ — أداة كل مهندس وفنّي." },
            ].map((c) => (
              <div key={c.t} className="card-hover rounded-2xl border border-forest-200 bg-white p-4">
                <p className="mb-1 font-bold text-forest-900">{c.t}</p>
                <p className="text-[13px] leading-6 text-ink/70">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal>
        <Deeper title="كيف يقرأ الفولطمتر دون أن يسحب التيار؟">
          <p className="leading-8">
            في الفولطمتر التناظري: مقاومة كبيرة جداً (عشرات الكيلو أومات) على التسلسل مع ملف
            القياس، فلا يمرّ إلا تيار ضئيل يتناسب مع التوتر. أما الرقمي الحديث فيستخدم مضخّم
            إلكتروني مقاومته ملايين الأومات — يقيس الفرق ويحوّله رقماً بشاشة LCD. لذلك يقرأ
            الفولطمتر الرقمي توتر البطارية أدقّ من التناظري: لا يكاد «يمسّ» الدارة.
          </p>
        </Deeper>
      </Reveal>
    </div>
  );
}
