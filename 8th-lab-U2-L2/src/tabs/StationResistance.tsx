import { useState } from "react";
import { M, L } from "@/lib/Math";
import { Callout, Deeper, FlowDots, Lab, Reveal, SectionHead, Seg, SliderRow } from "@/components/ui";
import { IconResistor, IconShield, IconThermo, IconWarn } from "@/components/icons";

const MATERIALS = [
  { id: "cu", name: "نحاس", rho: 1.7e-8, color: "#c97f14", note: "ملك التمديدات: مقاومية منخفضة جداً وسعر معقول." },
  { id: "al", name: "ألمنيوم", rho: 2.8e-8, color: "#8d9ba5", note: "أخف من النحاس — يُستخدم في خطوط النقل الهوائية." },
  { id: "fe", name: "حديد", rho: 1.0e-7, color: "#5b7083", note: "مقاوميته أعلى بستة أضعاف من النحاس — رديء كسلك توصيل." },
  { id: "ni", name: "كروم نيكل", rho: 1.1e-6, color: "#96382a", note: "مقاومية عالية ويتحمّل الاحمرار دون أن يحترق — بطل السخّانات." },
] as const;

type MatId = (typeof MATERIALS)[number]["id"];

function fmtR(R: number) {
  if (R >= 1) return `${R.toFixed(2)} Ω`;
  if (R >= 0.01) return `${(R * 1000).toFixed(1)} mΩ`;
  return `${Math.round(R * 1e6)} µΩ`;
}

function ResistanceLab() {
  const [mat, setMat] = useState<MatId>("cu");
  const [len, setLen] = useState(5);
  const [area, setArea] = useState(1.5);
  const [hot, setHot] = useState<"normal" | "hot">("normal");
  const m = MATERIALS.find((x) => x.id === mat)!;
  const heatF = hot === "hot" ? 1.8 : 1;
  const R = (m.rho * len) / (area * 1e-6) * heatF;

  const wireLen = 70 + ((len - 0.5) / 19.5) * 310;
  const wireH = 10 + ((area - 0.5) / 5.5) * 26;
  const dur = Math.min(26, Math.max(1.6, R * 1.4));
  const pct = Math.min(100, Math.max(4, ((Math.log10(R) + 3.5) / 5.5) * 100));

  return (
    <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
      <div className="space-y-4">
        <div>
          <p className="mb-2 text-sm font-bold text-forest-800">مادة الناقل</p>
          <div className="grid grid-cols-2 gap-1.5">
            {MATERIALS.map((x) => (
              <button
                key={x.id}
                type="button"
                onClick={() => setMat(x.id)}
                className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 text-xs font-bold transition-all ${
                  mat === x.id ? "border-forest-600 bg-forest-50 text-forest-900 shadow-panel" : "border-forest-200 bg-white text-forest-600 hover:bg-forest-50"
                }`}
              >
                <span className="size-3.5 rounded-full" style={{ background: x.color }} />
                {x.name}
              </button>
            ))}
          </div>
          <p className="mt-2 rounded-lg bg-forest-50 p-2 text-[11px] leading-5 text-forest-700">{m.note}</p>
        </div>
        <SliderRow label="طول الناقل L" value={len} onChange={setLen} min={0.5} max={20} step={0.5} unit="m" color="forest" />
        <SliderRow label="مساحة المقطع A" value={area} onChange={setArea} min={0.5} max={6} step={0.25} unit="mm²" color="sky" />
        <div>
          <p className="mb-1.5 text-sm font-bold text-forest-800">درجة الحرارة</p>
          <Seg
            value={hot}
            onChange={setHot}
            options={[
              { id: "normal", label: "عادية 20°C" },
              { id: "hot", label: "ساخن 220°C 🔥" },
            ]}
          />
        </div>
      </div>

      <div className="space-y-4">
        <div className="rounded-2xl border border-forest-100 bg-paper bg-papergrid p-2">
          <svg viewBox="0 0 460 130" className="w-full">
            <text x="230" y="20" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1c5a3e" fontFamily="IBM Plex Sans Arabic">
              السلك يتمدّد ويزداد سماكة أمام عينيك
            </text>
            <rect x="30" y={65 - wireH / 2} width={wireLen} height={wireH} rx={wireH / 2} fill={m.color} stroke="#17251e" strokeWidth="1.5" style={{ transition: "all .45s ease" }} />
            {hot === "hot" && (
              <rect x="30" y={65 - wireH / 2} width={wireLen} height={wireH} rx={wireH / 2} fill="#e89f22" opacity="0.45" style={{ animation: "heatglow 1.2s ease-in-out infinite", transition: "all .45s ease" }} />
            )}
            {/* أسهم الطول */}
            <g stroke="#58705f" strokeWidth="1.5">
              <line x1="30" y1="105" x2={30 + wireLen} y2="105" style={{ transition: "all .45s ease" }} />
              <path d={`M30 105 l6 -3.5 v7 Z`} fill="#58705f" />
              <path d={`M${30 + wireLen} 105 l-6 -3.5 v7 Z`} fill="#58705f" style={{ transition: "all .45s ease" }} />
            </g>
            <text x={30 + wireLen / 2} y="122" textAnchor="middle" fontSize="10.5" fill="#58705f" fontFamily="IBM Plex Mono">{len} m</text>
            <FlowDots d={`M36 65 H${30 + wireLen - 6}`} n={8} dur={dur} r={3.5} color="#9ed1f5" />
          </svg>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-volt-300 bg-volt-100 p-4 sm:flex-row">
          <div>
            <p className="text-xs font-bold text-volt-700">المقاومة المحسوبة (R = ρ·L / A):</p>
            <M block tex={`R=\\dfrac{\\rho\\, L}{A}=\\dfrac{${m.rho.toExponential(1)}\\times ${len}}{${area}\\times10^{-6}}${hot === "hot" ? "\\times 1.8" : ""}`} />
          </div>
          <div dir="ltr" className="rounded-xl bg-forest-950 px-5 py-3 font-mono text-2xl font-semibold text-volt-300">
            {fmtR(R)}
          </div>
        </div>

        <div>
          <div className="mb-1 flex justify-between text-xs font-bold text-forest-700">
            <span>موقعها على سلّم المقاومات (لوغاريتمي)</span>
            <span dir="ltr" className="font-mono">µΩ → MΩ</span>
          </div>
          <div className="h-4 overflow-hidden rounded-full bg-forest-100">
            <div className="h-full rounded-full bg-gradient-to-l from-danger-500 via-volt-400 to-forest-500 transition-all duration-500" style={{ width: `${pct}%` }} />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center">
          {[
            { t: "ضاعف L", d: "R تتضاعف ×2", on: false },
            { t: "ضاعف A", d: "R تنخفض ÷2", on: false },
            { t: "سخّن المعدن", d: "R تزداد ↑", on: hot === "hot" },
          ].map((c) => (
            <div key={c.t} className={`rounded-xl border p-2.5 transition-all ${c.on ? "border-volt-400 bg-volt-100" : "border-forest-200 bg-white"}`}>
              <p className="text-xs font-bold text-forest-800">{c.t}</p>
              <p dir="ltr" className="font-mono text-[11px] text-forest-600">{c.d}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ColorCode() {
  const bands = [
    { c: "#7a4a21", v: "1 (بنّي)" },
    { c: "#17251e", v: "0 (أسود)" },
    { c: "#c2543f", v: "×100 (أحمر)" },
    { c: "#d4a017", v: "±5% (ذهبي)" },
  ];
  return (
    <div className="grid items-center gap-4 sm:grid-cols-[auto_1fr]">
      <svg viewBox="0 0 220 80" className="w-full max-w-[240px]">
        <line x1="0" y1="40" x2="40" y2="40" stroke="#8d9ba5" strokeWidth="4" />
        <line x1="180" y1="40" x2="220" y2="40" stroke="#8d9ba5" strokeWidth="4" />
        <rect x="40" y="22" width="140" height="36" rx="18" fill="#e8dcc0" stroke="#a8996f" strokeWidth="2" />
        {bands.map((b, i) => (
          <rect key={i} x={62 + i * 26} y="22" width="12" height="36" fill={b.c} />
        ))}
      </svg>
      <div className="text-sm leading-7 text-ink/85">
        <p>
          تُطبع قيمة المقاومات الصغيرة بشيفرة ألوان عالمية: الحلقات الأربع تُقرأ{" "}
          <b>من اليسار إلى اليمين</b>: بنّي (1) + أسود (0) = <L>10</L>، ثم المضاعف الأحمر
          (×100): <M tex="10\\times100=1000\\ \\Omega=1\\ \\mathrm{k}\\Omega" />، والذهبي دقة{" "}
          <M tex="\\pm5\\%" />.
        </p>
      </div>
    </div>
  );
}

export function StationResistance() {
  return (
    <div className="space-y-10">
      <Reveal>
        <Callout tone="def" title="المقاومة الكهربائية">
          <b>المقاومة</b> هي ممانعة الناقل لمرور التيار، وتُحسب من قانون أوم: <M tex="R=\tfrac{V}{I}" />.
          وحدتها <b>الأوم</b> <L>Ω</L> (ومضاعفاتها <M tex="\mathrm{k}\Omega" /> و<M tex="\mathrm{M}\Omega" />).
          سببها تصادم الإلكترونات المتحركة بذرّات المعدن المهتزة — فتتحول جزء من الطاقة إلى حرارة.
        </Callout>
      </Reveal>

      <Reveal>
        <Callout tone="law" title="قانون العوامل: المقاومية">
          <M block tex="R=\\rho\\,\\dfrac{L}{A}" />
          <p className="text-sm leading-7">
            المقاومة تزداد مع <b>الطول</b> <M tex="L" /> وتقلّ مع <b>مساحة المقطع</b> <M tex="A" />،
            وتعتمد على طبيعة المادة عبر ثابت يسمى <b>المقاومية</b> <M tex="\rho" /> (بوحدة{" "}
            <M tex="\Omega\cdot\mathrm{m}" />).
          </p>
        </Callout>
      </Reveal>

      <Reveal>
        <Lab icon={<IconResistor className="size-5" />} title="المختبر 1 · مصنع المقاومات: غيّر كل شيء وشاهد R">
          <ResistanceLab />
        </Lab>
      </Reveal>

      <Reveal>
        <div>
          <SectionHead icon={<IconThermo className="size-5" />} title="الحرارة والمقاومة: علاقة ذات وجهين" />
          <div className="grid gap-4 lg:grid-cols-2">
            <Callout tone="warn" title="في المعادن: تزداد المقاومة بالحرارة">
              عندما يسخن المعدن تهتزّ ذرّاته بعنف أكبر فتكثر تصادمات الإلكترونات — لهذا ترتفع مقاومة
              الفتيلة المتوهجة أضعاف مقاومتها وهي باردة، ولهذا «يشيخ» السلك المسخَّن.
            </Callout>
            <Callout tone="tip" title="إثراء: ليس دائماً!">
              في الفحم والمحلول الكهربائي <b>تقلّ</b> المقاومة بالحرارة (تتحرر شحنات إضافية)،
              وتوجد سبائك خاصة (كونستانتان) مقاومتها شبه ثابتة — تُصنع منها المقاومات الدقيقة
              لأجهزة القياس.
            </Callout>
          </div>
        </div>
      </Reveal>

      <Reveal>
        <div>
          <SectionHead icon={<IconShield className="size-5" />} title="المقاومة في حياتك: من السخّان إلى الفيوز" />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { t: "سخّان ومكواة", d: "سلك كروم نيكل بمقاومية عالية يتوهج احمراراً ويحوّل الكهرباء حرارة." },
              { t: "تمديدات المنزل", d: "نحاس بمقاومية ضئيلة حتى لا «تضيع» الطاقة سخونةً في الجدران." },
              { t: "فتيلة المصباح", d: "تنغستن: مقاومة عالية + انصهار عند 3422°C فيتوهج أبيض دون أن يذوب." },
              { t: "الفيوز (الصهيرة)", d: "سلك رصاصي دقيق يقاوم قليلاً… فإذا تجاوزت الشدة حدّها انصهر وقطع الدارة." },
            ].map((c) => (
              <div key={c.t} className="card-hover rounded-2xl border border-forest-200 bg-white p-4">
                <p className="mb-1 font-bold text-forest-900">{c.t}</p>
                <p className="text-[13px] leading-6 text-ink/70">{c.d}</p>
              </div>
            ))}
          </div>
          <Callout tone="warn" icon={<IconWarn className="size-5" />} title="خطأ قاتل شائع" className="mt-4">
            لا تُستبدل الصهيرة المحترقة أبداً بسلك نحاسي سميك! السلك السميك مقاومته ضئيلة فلن
            ينصهر عند ارتفاع الشدة… وستحترق التمديدات نفسها بدلاً منه. الصهيرة «حارس» يُختار
            بعناية، والحارس لا يُستبدل بمزوّق.
          </Callout>
        </div>
      </Reveal>

      <Reveal>
        <Lab icon={<IconResistor className="size-5" />} title="المختبر 2 · شيفرة ألوان المقاومات" badge="مهارة عملية">
          <ColorCode />
        </Lab>
      </Reveal>

      <Reveal>
        <Deeper title="لماذا خطوط النقل عالية التوتر؟ الجواب عند المقاومة">
          <p className="leading-8">
            الأسلاك لها مقاومة، والحرارة الضائعة فيها تساوي <M tex="P=R\,I^{2}" /> — لاحظ أن
            الضياع يتناسب مع <b>مربع الشدة</b>! لذلك تُنقل الطاقة بين المدن بتوتر عالٍ جداً (400kV)
            وشدة منخفضة جداً، فتقل الخسارة مئات المرات وتكفي أسلاك أرفع. عند أطراف المدن تخفض
            المحولات التوتر وترفع الشدة تدريجياً حتى تصل إلى بيتك 220V. فيزياء أوم… تضيء بلاداً
            كاملة.
          </p>
        </Deeper>
      </Reveal>
    </div>
  );
}
