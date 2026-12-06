import { useState } from "react";
import { M, L } from "@/lib/Math";
import {
  Callout,
  Deeper,
  FlowDots,
  Gauge,
  Lab,
  Reveal,
  SectionHead,
  SliderRow,
  Step,
} from "@/components/ui";
import { IconBolt, IconFlow, IconShield, IconWarn } from "@/components/icons";

const PRESETS = [
  { t: "مصباح LED", q: 0.5, tt: 20 },
  { t: "مروحة صغيرة", q: 4.5, tt: 15 },
  { t: "تلفاز", q: 5, tt: 10 },
  { t: "مكواة", q: 8, tt: 2 },
  { t: "سخّان", q: 30, tt: 3 },
];

function IntensityLab() {
  const [q, setQ] = useState(12);
  const [t, setT] = useState(4);
  const I = q / t;
  const dur = Math.min(14, Math.max(1.1, 9 / I));
  const dotR = 3.5 + Math.min(3.5, q * 0.09);

  return (
    <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
      <div className="space-y-5">
        <SliderRow label="الشحنة المارة Q" value={q} onChange={setQ} min={0.5} max={30} step={0.5} unit="C" color="sky" />
        <SliderRow label="الزمن t" value={t} onChange={setT} min={0.5} max={20} step={0.5} unit="s" color="volt" />

        <Gauge value={I} max={12} unit="A" label="شدة التيار I" color={I > 9 ? "danger" : "forest"} />

        <div>
          <p className="mb-2 text-xs font-bold text-forest-700">جرّب سيناريوهات حقيقية:</p>
          <div className="flex flex-wrap gap-1.5">
            {PRESETS.map((p) => (
              <button
                key={p.t}
                type="button"
                onClick={() => {
                  setQ(p.q);
                  setT(p.tt);
                }}
                className="rounded-full border border-forest-200 bg-white px-3 py-1 text-xs font-bold text-forest-700 transition-all hover:border-forest-500 hover:bg-forest-50"
              >
                {p.t}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-4">
        <div className="rounded-2xl border border-forest-100 bg-paper bg-papergrid p-2">
          <svg viewBox="0 0 460 130" className="w-full">
            <text x="230" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1c5a3e" fontFamily="IBM Plex Sans Arabic">
              مقطع في ناقل معدني — كل نقطة إلكترون، وحجمها يمثّل كمية الشحنة Q
            </text>
            <rect x="28" y="50" width="404" height="40" rx="20" fill="#e3ece6" stroke="#9fb5a7" strokeWidth="2" />
            <ellipse cx="30" cy="70" rx="7" ry="20" fill="#c8d6cc" stroke="#9fb5a7" strokeWidth="2" />
            <FlowDots d="M42 70 H418" n={10} dur={dur} r={dotR} color="#3f97d6" reverse />
            <path d="M420 100 h-60 m0 0 8 -5 m-8 5 8 5" stroke="#c97f14" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <text x="330" y="118" textAnchor="middle" fontSize="11" fill="#a05f10" fontFamily="IBM Plex Sans Arabic">اتجاه الإلكترونات</text>
          </svg>
        </div>

        <div className="rounded-2xl border border-volt-300 bg-volt-100 p-4">
          <p className="mb-1 text-xs font-bold text-volt-700">التعويض الحيّ — تُكتب العمليات من اليسار إلى اليمين:</p>
          <M block tex={`I=\\dfrac{Q}{t}=\\dfrac{${q}\\ \\mathrm{C}}{${t}\\ \\mathrm{s}}=${I.toFixed(2)}\\ \\mathrm{A}`} />
          <p className="mt-1 text-[13px] leading-6 text-ink/75">
            مرّ عبر المقطع شحنة <L>{q} C</L> خلال <L>{t} s</L>، أي يعبر المقطع كل ثانية{" "}
            <b className="text-volt-700">{I.toFixed(2)} كولوم</b> من الشحنات.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center text-xs font-bold">
          <div className="rounded-xl border border-forest-200 bg-white p-2.5">
            <p className="text-forest-500">الشحنة</p>
            <M tex="Q" className="text-base text-forest-800" />
            <p className="font-mono text-forest-700">C كولوم</p>
          </div>
          <div className="rounded-xl border border-forest-200 bg-white p-2.5">
            <p className="text-forest-500">الزمن</p>
            <M tex="t" className="text-base text-forest-800" />
            <p className="font-mono text-forest-700">s ثانية</p>
          </div>
          <div className="rounded-xl border border-volt-300 bg-volt-100 p-2.5">
            <p className="text-volt-600">الشدة</p>
            <M tex="I" className="text-base text-volt-700" />
            <p className="font-mono text-volt-700">A أمبير</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const DEVICES: { t: string; i: number }[] = [
  { t: "سماعة أذن", i: 0.01 },
  { t: "مصباح LED", i: 0.02 },
  { t: "مروحة", i: 0.3 },
  { t: "تلفاز", i: 0.5 },
  { t: "حاسوب محمول", i: 1.5 },
  { t: "برّاد", i: 2 },
  { t: "مكواة", i: 4 },
  { t: "سخّان كهربائي", i: 10 },
];

function DeviceLadder() {
  return (
    <div className="space-y-2">
      {DEVICES.map((d) => {
        const pct = Math.min(100, Math.max(6, ((Math.log10(d.i) + 3) / 4) * 100));
        return (
          <div key={d.t} className="group flex items-center gap-3">
            <span className="w-24 shrink-0 text-left text-xs font-bold text-forest-800">{d.t}</span>
            <div className="h-5 flex-1 overflow-hidden rounded-full bg-forest-100">
              <div
                className="flex h-full items-center justify-end rounded-full bg-gradient-to-l from-forest-600 via-forest-500 to-volt-400 pl-2 transition-all duration-500 group-hover:brightness-110"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span dir="ltr" className="w-16 shrink-0 font-mono text-xs font-semibold text-forest-700">
              {d.i} A
            </span>
          </div>
        );
      })}
      <p className="pt-1 text-[11px] text-forest-500">* الأطوال نسبية (سلم لوغاريتمي) — لاحظ الفارق الهائل بين سماعة الأذن والسخّان: ألف ضعف!</p>
    </div>
  );
}

export function StationIntensity() {
  return (
    <div className="space-y-10">
      <Reveal>
        <Callout tone="def" title="شدة التيار الكهربائي">
          <b>شدة التيار</b> هي كمية الشحنة الكهربائية المارة في مقطع ناقل خلال وحدة الزمن. كلما ازداد
          عدد الإلكترونات العابرة كل ثانية، ازدادت الشدة — تماماً كازدياد غزارة النهر حين يكثر ماؤه.
        </Callout>
      </Reveal>

      <Reveal>
        <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
          <Callout tone="law" title="قانون شدة التيار" className="h-full">
            <M block tex="I=\\dfrac{Q}{t}" />
            <p className="mt-2 text-sm leading-7">
              حيث <M tex="I" /> شدة التيار بالأمبير <L>A</L>، و<M tex="Q" /> الشحنة بالكولوم <L>C</L>،
              و<M tex="t" /> الزمن بالثواني <L>s</L>. ومنه:
            </p>
            <M block tex="1\\ \\mathrm{A}=1\\ \\dfrac{\\mathrm{C}}{\\mathrm{s}}" />
          </Callout>
          <div className="rounded-2xl border border-forest-200 bg-white p-4">
            <p className="mb-2 text-sm font-bold text-forest-800">مضاعفات الأمبير وأجزاؤه</p>
            <div className="space-y-1.5 font-mono text-sm text-forest-700">
              <div className="flex justify-between rounded-lg bg-forest-50 px-3 py-1.5"><M tex="1\\ \\mathrm{kA}=10^{3}\\ \\mathrm{A}" /><span className="text-xs text-forest-500">كيلو أمبير</span></div>
              <div className="flex justify-between rounded-lg bg-forest-50 px-3 py-1.5"><M tex="1\\ \\mathrm{mA}=10^{-3}\\ \\mathrm{A}" /><span className="text-xs text-forest-500">ميلي أمبير</span></div>
              <div className="flex justify-between rounded-lg bg-forest-50 px-3 py-1.5"><M tex="1\\ \\mu\\mathrm{A}=10^{-6}\\ \\mathrm{A}" /><span className="text-xs text-forest-500">ميكرو أمبير</span></div>
            </div>
            <p className="mt-3 text-[13px] leading-6 text-ink/70">
              سُمّيت الوحدة تكريماً للعالم الفرنسي <b>أندري ماري أمبير</b> — وسنتعرف إليه في المحطة القادمة.
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal>
        <Lab icon={<IconFlow className="size-5" />} title="المختبر 1 · ولّاد الشدة: حرّك Q و t">
          <IntensityLab />
        </Lab>
      </Reveal>

      <Reveal>
        <Lab icon={<IconBolt className="size-5" />} title="المختبر 2 · سلّم التيارات في الأجهزة المنزلية" badge="من الواقع">
          <DeviceLadder />
        </Lab>
      </Reveal>

      <Reveal>
        <Callout tone="warn" icon={<IconShield className="size-5" />} title="لماذا يهمّنا رقم الشدة؟ لأن الجسم البشري موصل!">
          يمرّ في الأجهزة تيار «يخدمنا»، لكن إن مرّ في جسم الإنسان فقد يؤذيه: تيار{" "}
          <M tex="0.01\\ \\mathrm{A}" /> يشعره بالوخز، و<M tex="0.05\\ \\mathrm{A}" /> قد يوقف القلب!
          لهذا تُصنع مقابض الأدوات من البلاستيك والعوازل، وتُركَّب القواطع والفيوزات التي تفصل الدارة
          فور تجاوز الشدة حدّها الآمن.
        </Callout>
      </Reveal>

      <Reveal>
        <div>
          <SectionHead icon={<IconWarn className="size-5 rotate-180" />} title="مثال محلُول خطوة بخطوة" desc="اعتمد هذا التنظيم في حلّ كل مسائل الدرس" />
          <div className="rounded-2xl border border-forest-200 bg-white p-5">
            <p className="mb-4 rounded-xl bg-forest-50 p-3 font-bold text-forest-900">
              تمرّ شحنة مقدارها <M tex="12\\ \\mathrm{C}" /> في سلك مصباح خلال <M tex="4\\ \\mathrm{s}" />. احسب شدة التيار المار في المصباح.
            </p>
            <div className="space-y-3">
              <Step n={1}><b>المعطيات:</b> <M tex="Q=12\\ \\mathrm{C}" /> ، <M tex="t=4\\ \\mathrm{s}" /> — <b>المطلوب:</b> <M tex="I=?\\ \\mathrm{A}" /></Step>
              <Step n={2}><b>القانون:</b> <M tex="I=\\dfrac{Q}{t}" /></Step>
              <Step n={3}><b>التعويض:</b> <M tex="I=\\dfrac{12}{4}" /></Step>
              <Step n={4}><b>النتيجة:</b> <M tex="I=3\\ \\mathrm{A}" /> — أي يعبر مقطع الفتيلة كل ثانية <M tex="3\\ \\mathrm{C}" /> من الشحنات.</Step>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal>
        <Deeper title="كم إلكتروناً في الكولوم الواحد؟ رقمٌ يصعب تخيّله!">
          <p className="leading-8">
            شحنة الإلكترون الواحد ضئيلة جداً: <M tex="e=1.6\\times10^{-19}\\ \\mathrm{C}" />. لذلك
            يحتوي الكولوم الواحد على نحو <M tex="6.24\\times10^{18}" /> إلكترون — أي أكثر من ستة
            مليارات مليار إلكترون! وحين يخبرك العدّاد أن الشدة <M tex="1\\ \\mathrm{A}" /> فاعلم أن{" "}
            <b>ستة quintillion إلكتروناً</b> تعبر المقطع كل ثانية. الفيزياء أرقامها فلكية… ومع ذلك
            نحسبها بسهولة بفضل قانون صغير مثل <M tex="I=Q/t" />.
          </p>
        </Deeper>
      </Reveal>
    </div>
  );
}
