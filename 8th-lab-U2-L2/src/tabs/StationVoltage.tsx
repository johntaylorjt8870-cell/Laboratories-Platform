import { useState } from "react";
import { M, L } from "@/lib/Math";
import { Callout, Deeper, Lab, Reveal, SectionHead, Step } from "@/components/ui";
import { IconBattery, IconBolt, IconStar } from "@/components/icons";

const DEVICES = [
  { name: "بطارية ساعة", v: 1.5, d: "بطارية جافة صغيرة للساعات والريموت كنترول — توتر منخفض آمن يناسب الأجهزة الدقيقة." },
  { name: "هاتف ذكي", v: 3.7, d: "بطارية ليثيوم-أيون: تعمل حول 3.7V وتُشحن حتى 4.2V — قلب هاتفك النابض." },
  { name: "بطارية مربعة", v: 9, d: "بطارية 9V في أجهزة القياس والمايكروفونات — بداخلها ست خلايا 1.5V متسلسلة!" },
  { name: "بطارية سيارة", v: 12, d: "ست خلايا رصاصية (كل واحدة 2V) تشغّل بدء التشغيل والأنوار وحاسوب السيارة." },
  { name: "مأخذ منزلي", v: 220, d: "توتر الشبكة المنزلية في سوريا (متناوب 50Hz). خطِر جداً — ينقل طاقة الأجهزة الكبيرة." },
  { name: "خط توزيع حي", v: 20000, d: "خطوط التوزيع بين المحولات والأحياء (20kV)، تُخفَّض إلى 220V قبل دخول البيوت." },
  { name: "خط نقل رئيسي", v: 400000, d: "خطوط النقل بين المدن (400kV): التوتر العالي جداً يقلّل ضياع الطاقة في الأسلاك الطويلة." },
];

function VoltageScale() {
  const [sel, setSel] = useState(3);
  const x = (v: number) => 34 + (Math.log10(v) / 6) * 652;
  const ticks = [
    { v: 1, l: "1 V" }, { v: 10, l: "10 V" }, { v: 100, l: "100 V" },
    { v: 1000, l: "1 kV" }, { v: 10000, l: "10 kV" }, { v: 100000, l: "100 kV" }, { v: 1000000, l: "1 MV" },
  ];
  return (
    <div>
      <div className="overflow-x-auto rounded-2xl border border-forest-100 bg-paper bg-papergrid p-2">
        <svg viewBox="0 0 720 150" className="min-w-[640px]">
          <line x1="34" y1="104" x2="686" y2="104" stroke="#1c5a3e" strokeWidth="3" strokeLinecap="round" />
          {ticks.map((t) => (
            <g key={t.v}>
              <line x1={x(t.v)} y1="98" x2={x(t.v)} y2="110" stroke="#1c5a3e" strokeWidth="2" />
              <text x={x(t.v)} y="128" textAnchor="middle" fontSize="11" fill="#58705f" fontFamily="IBM Plex Mono">{t.l}</text>
            </g>
          ))}
          {DEVICES.map((d, i) => {
            const on = i === sel;
            return (
              <g key={d.name} className="cursor-pointer" onClick={() => setSel(i)}>
                <circle cx={x(d.v)} cy={104} r="18" fill="transparent" />
                <line x1={x(d.v)} y1="100" x2={x(d.v)} y2={on ? 52 : 62} stroke={on ? "#e89f22" : "#8bc8a6"} strokeWidth="2.5" style={{ transition: "all .3s" }} />
                <circle cx={x(d.v)} cy={on ? 46 : 56} r={on ? 11 : 7.5} fill={on ? "#e89f22" : "#22704c"} stroke="#fff" strokeWidth="2.5" style={{ transition: "all .3s" }} />
                <text x={x(d.v)} y={on ? 24 : 34} textAnchor="middle" fontSize="10.5" fontWeight={on ? 800 : 600} fill={on ? "#a05f10" : "#58705f"} fontFamily="IBM Plex Sans Arabic" style={{ transition: "all .3s" }}>
                  {d.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {DEVICES.map((d, i) => (
          <button key={d.name} type="button" onClick={() => setSel(i)}
            className={`rounded-full px-3 py-1 text-xs font-bold transition-all ${i === sel ? "bg-volt-500 text-white shadow" : "border border-forest-200 bg-white text-forest-700 hover:bg-forest-50"}`}>
            {d.name}
          </button>
        ))}
      </div>

      <div className="mt-4 flex flex-col items-start gap-3 rounded-2xl border border-volt-300 bg-volt-100 p-4 sm:flex-row sm:items-center">
        <span dir="ltr" className="rounded-xl bg-forest-950 px-4 py-2 font-mono text-2xl font-semibold text-volt-300">
          {DEVICES[sel].v.toLocaleString("en-US")} V
        </span>
        <p className="text-sm font-semibold leading-7 text-ink/85">{DEVICES[sel].d}</p>
      </div>
    </div>
  );
}

export function StationVoltage() {
  return (
    <div className="space-y-10">
      <Reveal>
        <Callout tone="def" title="التوتر الكهربائي (فرق الكمون)">
          <b>التوتر</b> هو «الضغط الكهربائي» الذي يدفع الشحنات على الحركة: شغلٌ يبذله المولد لنقل
          شحنة بين قطبيه. لولا فرق الكمون لبقيت الإلكترونات تتجول عشوائياً بلا تيار — هو <b>السبب</b>،
          والتيار <b>النتيجة</b>.
        </Callout>
      </Reveal>

      <Reveal>
        <div className="grid gap-4 lg:grid-cols-2">
          <Callout tone="law" title="قانون التوتر" className="h-full">
            <M block tex="V=\\dfrac{W}{Q}" />
            <p className="mt-2 text-sm leading-7">
              حيث <M tex="V" /> التوتر بالفولط <L>V</L>، و<M tex="W" /> الشغل (الطاقة) بالجول <L>J</L>،
              و<M tex="Q" /> الشحنة المنقولة بالكولوم <L>C</L>. ومنه:
            </p>
            <M block tex="1\\ \\mathrm{V}=1\\ \\dfrac{\\mathrm{J}}{\\mathrm{C}}" />
            <p className="text-sm leading-7">أي: فولط واحد = جول واحد لنقل كولوم واحد.</p>
          </Callout>
          <div className="space-y-3">
            <Callout tone="tip" title="تشبيه المضخة — اربطها بالمحطة الأولى">
              المولد <b>مضخة</b> ترفع الماء إلى ارتفاع (توتر)، والارتفاع يحدد قوة اندفاع الماء
              (الشدة) عبر الأنابيب. بطارية 9V «ترفع» الشحنات أعلى من بطارية 1.5V، فتدفع تياراً أقوى في
              الدارة نفسها.
            </Callout>
            <div className="grid grid-cols-3 gap-2 text-center text-xs font-bold">
              <div className="rounded-xl border border-forest-200 bg-white p-2.5"><p className="text-forest-500">الشغل</p><M tex="W" className="text-forest-800" /><p className="font-mono text-forest-700">J جول</p></div>
              <div className="rounded-xl border border-forest-200 bg-white p-2.5"><p className="text-forest-500">الشحنة</p><M tex="Q" className="text-forest-800" /><p className="font-mono text-forest-700">C كولوم</p></div>
              <div className="rounded-xl border border-volt-300 bg-volt-100 p-2.5"><p className="text-volt-600">التوتر</p><M tex="V" className="text-volt-700" /><p className="font-mono text-volt-700">V فولط</p></div>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal>
        <Lab icon={<IconBattery className="size-5" />} title="المختبر 1 · سلّم التوترات: من الساعة إلى خطوط النقل" badge="اضغط على العلامات">
          <VoltageScale />
        </Lab>
      </Reveal>

      <Reveal>
        <div>
          <SectionHead icon={<IconBolt className="size-5" />} title="مثال محلُول" />
          <div className="rounded-2xl border border-forest-200 bg-white p-5">
            <p className="mb-4 rounded-xl bg-forest-50 p-3 font-bold text-forest-900">
              يبذل مولد شغلاً مقداره <M tex="24\\ \\mathrm{J}" /> لنقل شحنة <M tex="4\\ \\mathrm{C}" /> بين قطبيه. احسب توتر المولد.
            </p>
            <div className="grid gap-3 sm:grid-cols-3">
              <Step n={1}><b>المعطيات:</b> <M tex="W=24\\ \\mathrm{J}" /> ، <M tex="Q=4\\ \\mathrm{C}" /></Step>
              <Step n={2}><b>القانون:</b> <M tex="V=\\dfrac{W}{Q}" /></Step>
              <Step n={3}><b>الناتج:</b> <M tex="V=\\dfrac{24}{4}=6\\ \\mathrm{V}" /></Step>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal>
        <div>
          <SectionHead icon={<IconStar className="size-5" />} title="من أين يأتي التوتر؟ مصادر فرق الكمون" />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { t: "البطارية", d: "تفاعلات كيميائية تفصل الشحنات بين قطبيها — طاقة كيميائية ← كهربائية." },
              { t: "المولّد اليدوي (الدينامو)", d: "تدوير ملف بين مغناطيسين يولّد توتراً — طاقة حركية ← كهربائية." },
              { t: "الخلية الشمسية", d: "الفوتونات تحرّر إلكترونات السيليكون — طاقة ضوئية ← كهربائية." },
              { t: "محطة التوليد", d: "توربينات بخارية أو مائية تدور فتولّد توتراً هائلاً يُنقل عبر البلاد." },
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
        <Callout tone="tip" title="لغز العصفور: لماذا لا يُصعق على سلك التوتر العالي؟">
          يقف العصفور برجليه على <b>السلك نفسه</b>، فلا يكاد يوجد فرق كمون بين رجليه (جزء من
          الألف من الفولط!)، وبالتالي لا يمرّ في جسمه تيار يُذكر. لكنه إن لمس سلكاً آخر أو عموداً
          معدنياً موصلاً للأرض في الوقت نفسه… اكتملت دارة قاتلة عبر جسمه. القاعدة الذهبية:{" "}
          <b>التيار يحتاج فرق كمون، والفرق يحتاج نقطتين مختلفتين</b>.
        </Callout>
      </Reveal>

      <Reveal>
        <Deeper title="فرق الكمون أم القوة المحركة؟ فرق دقيق يستحقه المتفوقون">
          <p className="leading-8">
            <b>القوة المحركة الكهربائية (ق.م.ك)</b> هي توتر المولد وهو <b>مفصول</b> (لا تيار): كامل
            قدرته على الدفع. أما عند وصل الدارة فيظهر أثر <b>المقاومة الداخلية</b> للبطارية، فيهبط
            التوتر بين القطبين قليلاً: بطارية جديدة 1.5V قد تقيس عليها 1.35V وهي تشغّل مصباحاً.
            كلما «تعبت» البطارية كبرت مقاومتها الداخلية — لهذا تخفت الألعاب القديمة تدريجياً.
          </p>
        </Deeper>
      </Reveal>
    </div>
  );
}
