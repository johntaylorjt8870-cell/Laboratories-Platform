import { useState } from "react";
import { M, L } from "@/lib/Math";
import {
  BulbGlyph,
  Callout,
  Deeper,
  Gauge,
  Lab,
  Reveal,
  SectionHead,
  SliderRow,
  Step,
} from "@/components/ui";
import { IconBolt, IconBulb, IconOhm } from "@/components/icons";

/* ---------------- مثلث أوم التفاعلي ---------------- */
function OhmTriangle() {
  const [hidden, setHidden] = useState<"V" | "R" | "I">("V");
  const formulas = {
    V: "V=R\\times I",
    R: "R=\\dfrac{V}{I}",
    I: "I=\\dfrac{V}{R}",
  } as const;
  const region = (id: "V" | "R" | "I", d: string, tx: number, ty: number, label: string) => (
    <g onClick={() => setHidden(id)} className="cursor-pointer">
      <path d={d} fill={hidden === id ? "#e89f22" : "#123a2a"} opacity={hidden === id ? 1 : 0.92} style={{ transition: "fill .3s" }} />
      <text x={tx} y={ty} textAnchor="middle" fontSize="26" fontWeight="700" fill={hidden === id ? "#0a2419" : "#f8d078"} fontFamily="IBM Plex Mono" style={{ transition: "fill .3s" }}>
        {label}
      </text>
      {hidden === id && (
        <line x1={tx - 16} y1={ty - 8} x2={tx + 16} y2={ty - 8} stroke="#0a2419" strokeWidth="3" strokeLinecap="round" />
      )}
    </g>
  );
  return (
    <div className="grid items-center gap-6 sm:grid-cols-2">
      <svg viewBox="0 0 300 240" className="mx-auto w-full max-w-[300px]">
        <path d="M150 18 L282 222 H18 Z" fill="none" stroke="#0a2419" strokeWidth="3" strokeLinejoin="round" />
        {region("V", "M150 22 L214 120 H86 Z", 150, 96, "V")}
        {region("R", "M84 124 H148 V218 H23 Z", 85, 186, "R")}
        {region("I", "M152 124 H216 L277 218 H152 Z", 215, 186, "I")}
        <line x1="86" y1="122" x2="214" y2="122" stroke="#0a2419" strokeWidth="3" />
        <line x1="150" y1="124" x2="150" y2="218" stroke="#0a2419" strokeWidth="3" />
      </svg>
      <div>
        <p className="mb-2 text-sm font-bold text-forest-800">
          اضغط أي كمّية «لتغطيتها» — يظهر قانونها فوراً:
        </p>
        <div className="rounded-2xl border border-volt-300 bg-volt-100 p-4">
          <M block tex={formulas[hidden]} className="text-xl" />
        </div>
        <p className="mt-3 text-[13px] leading-6 text-ink/70">
          حيلة الحفظ: غطِّ المطلوب بإصبعك، وما يتبقى هو القانون. <M tex="V" /> فوق الخط
          (بسط)، و<M tex="R" /> و<M tex="I" /> تحته متجاوران (ضرب).
        </p>
      </div>
    </div>
  );
}

/* ---------------- مختبر أوم الكامل ---------------- */
function OhmLab() {
  const [V, setV] = useState(6);
  const [R, setR] = useState(6);
  const I = V / R;
  const level = Math.min(1, I / 1.2);

  // الرسم البياني
  const MX = 42, MY0 = 208, PW = 252, PH = 186;
  const gx = (v: number) => MX + (v / 12) * PW;
  const gy = (i: number) => MY0 - (i / 3) * PH;
  const vEnd = Math.min(12, 3 * R);
  const ghosts = [4, 8, 12];

  return (
    <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
      <div className="space-y-5">
        <SliderRow label="توتر المولد V" value={V} onChange={setV} min={0} max={12} step={0.5} unit="V" color="volt" />
        <SliderRow label="المقاومة R" value={R} onChange={setR} min={1} max={24} step={1} unit="Ω" color="forest" />
        <Gauge value={I} max={3} unit="A" label="الشدة الناتجة I = V/R" color={I > 2.5 ? "danger" : "sky"} />
        <div className="rounded-2xl border border-volt-300 bg-volt-100 p-3">
          <p className="mb-1 text-[11px] font-bold text-volt-700">التعويض الحيّ:</p>
          <M block tex={`I=\\dfrac{V}{R}=\\dfrac{${V}}{${R}}=${I.toFixed(2)}\\ \\mathrm{A}`} />
        </div>
      </div>

      <div className="space-y-4">
        {/* دارة المصباح */}
        <div className="rounded-2xl border border-forest-100 bg-paper bg-papergrid p-2">
          <svg viewBox="0 0 460 150" className="w-full">
            <path d="M60 75 H170 M230 75 H400 V40 H60 V75" fill="none" stroke="#1c5a3e" strokeWidth="3.5" strokeLinejoin="round" />
            {/* المولد المتغير */}
            <rect x="170" y="55" width="60" height="40" rx="8" fill="#123a2a" />
            <text x="200" y="72" textAnchor="middle" fontSize="12" fontWeight="700" fill="#f8d078" fontFamily="IBM Plex Mono">{V.toFixed(1)} V</text>
            <text x="200" y="87" textAnchor="middle" fontSize="9" fill="#8bc8a6" fontFamily="IBM Plex Sans Arabic">مولد متغير</text>
            {/* المقاومة */}
            <rect x="300" y="63" width="52" height="24" rx="4" fill="#fff" stroke="#1c5a3e" strokeWidth="2.5" />
            <text x="326" y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1c5a3e" fontFamily="IBM Plex Mono">{R} Ω</text>
            {/* المصباح */}
            <BulbGlyph cx={60} cy={40} r={17} level={level} />
            {/* إلكترونات */}
            {V > 0 && (
              <g>
                {[0, 1, 2, 3, 4, 5].map((k) => (
                  <circle key={k} r="4" fill="#3f97d6" stroke="#0a2419" strokeWidth="0.5">
                    <animateMotion
                      dur={`${Math.max(1.2, 10 / Math.max(I, 0.05))}s`}
                      repeatCount="indefinite"
                      path="M60 75 H400 V40 H60 V75 Z"
                      begin={`${(-k * 10) / 6}s`}
                    />
                  </circle>
                ))}
              </g>
            )}
            <text x="118" y="110" textAnchor="middle" fontSize="11" fontWeight="700" fill={level > 0.3 ? "#a05f10" : "#8aa091"} fontFamily="IBM Plex Sans Arabic">
              {V === 0 ? "لا توتر… لا تيار — المصباح مطفأ" : level > 0.8 ? "تيار قوي — سطوع كامل!" : level > 0.3 ? "تيار متوسط — توهّج واضح" : "تيار ضعيف — خيوط بصيص"}
            </text>
          </svg>
        </div>

        {/* الرسم البياني V-I */}
        <div className="rounded-2xl border border-forest-100 bg-white p-3">
          <div className="mb-1 flex items-center justify-between">
            <p className="text-sm font-bold text-forest-800">منحنى أوم: الشدة بدالة التوتر (لثبات R)</p>
            <span dir="ltr" className="font-mono text-xs text-forest-500">R = {R} Ω</span>
          </div>
          <svg viewBox="0 0 320 230" className="w-full">
            {/* شبكة */}
            {[1, 2, 3].map((i) => (
              <g key={i}>
                <line x1={MX} y1={gy(i)} x2={MX + PW} y2={gy(i)} stroke="#dcebe2" strokeWidth="1" />
                <text x={MX - 8} y={gy(i) + 3} textAnchor="end" fontSize="9.5" fill="#58705f" fontFamily="IBM Plex Mono">{i}</text>
              </g>
            ))}
            {[3, 6, 9, 12].map((v) => (
              <g key={v}>
                <line x1={gx(v)} y1={MY0} x2={gx(v)} y2={MY0 - PH} stroke="#dcebe2" strokeWidth="1" />
                <text x={gx(v)} y={MY0 + 14} textAnchor="middle" fontSize="9.5" fill="#58705f" fontFamily="IBM Plex Mono">{v}</text>
              </g>
            ))}
            <line x1={MX} y1={MY0} x2={MX + PW} y2={MY0} stroke="#1c5a3e" strokeWidth="2" />
            <line x1={MX} y1={MY0} x2={MX} y2={MY0 - PH} stroke="#1c5a3e" strokeWidth="2" />
            <text x={MX + PW - 4} y={MY0 + 16} textAnchor="end" fontSize="10" fill="#1c5a3e" fontFamily="IBM Plex Mono">V</text>
            <text x={MX + 4} y={MY0 - PH - 4} fontSize="10" fill="#1c5a3e" fontFamily="IBM Plex Mono">I (A)</text>

            {/* خطوط شبحية */}
            {ghosts.map((r) => (
              <g key={r}>
                <line x1={gx(0)} y1={gy(0)} x2={gx(Math.min(12, 3 * r))} y2={gy(Math.min(3, 12 / r))}
                  stroke="#8bc8a6" strokeWidth="1.5" strokeDasharray="5 5" opacity={r === R ? 0 : 0.6} />
                <text x={gx(Math.min(12, 3 * r)) + 2} y={gy(Math.min(3, 12 / r)) - 3} fontSize="8.5" fill="#8bc8a6" fontFamily="IBM Plex Mono" opacity={r === R ? 0 : 0.9}>
                  {r}Ω
                </text>
              </g>
            ))}

            {/* خط R الحالي */}
            <line x1={gx(0)} y1={gy(0)} x2={gx(vEnd)} y2={gy(Math.min(3, 12 / R))} stroke="#22704c" strokeWidth="3" strokeLinecap="round" style={{ transition: "all .4s ease" }} />

            {/* نقطة العمل */}
            <line x1={gx(V)} y1={MY0} x2={gx(V)} y2={gy(Math.min(3, I))} stroke="#e89f22" strokeWidth="1.5" strokeDasharray="4 4" style={{ transition: "all .4s ease" }} />
            <line x1={MX} y1={gy(Math.min(3, I))} x2={gx(V)} y2={gy(Math.min(3, I))} stroke="#e89f22" strokeWidth="1.5" strokeDasharray="4 4" style={{ transition: "all .4s ease" }} />
            <circle cx={gx(V)} cy={gy(Math.min(3, I))} r="6" fill="#e89f22" stroke="#fff" strokeWidth="2.5" style={{ transition: "all .4s ease" }} />
          </svg>
          <p className="mt-1 text-center text-[11px] text-forest-500">
            لاحظ: الخط المستقيم يمرّ بنقطة الأصل — ميله يساوي <M tex="\tfrac{1}{R}" />. كلما كبرت R قلّ الميل (انخفض الخط).
          </p>
        </div>
      </div>
    </div>
  );
}

export function StationOhm() {
  return (
    <div className="space-y-10">
      <Reveal>
        <Callout tone="story" title="معلم مدرسة غيّر العالم">
          الألماني <b>غيورغ سيمون أوم</b> (1789 – 1854) كان معلماً بسيطاً في ثانوية، أجرى تجاربه
          بأدوات صنعها بيده، ونشر عام 1827 قانونه الذي قوبل بالسخرية أولاً! صبر 14 عاماً حتى
          اعترف به العالم، فمُنح ميدالية كوبلي الملكية، وسُمّيت وحدة المقاومة باسمه. العبرة؟{" "}
          <b>الحقيقة الفيزيائية تنتصر مهما تأخرت.</b>
        </Callout>
      </Reveal>

      <Reveal>
        <Callout tone="law" title="قانون أوم — عمود الكهرباء">
          <M block tex="V=R\\times I" />
          <p className="text-sm leading-7">
            التوتر بين طرفي ناقل يساوي جداء مقاومته في شدة التيار المار فيه. وحدة المقاومة{" "}
            <b>الأوم</b> <L>Ω</L> حيث <M tex="1\\ \\Omega=1\\ \\tfrac{\\mathrm{V}}{\\mathrm{A}}" />.
            وبصيغ القانون الثلاث نحسب أي مجهول: <M tex="I=\tfrac{V}{R}" /> و<M tex="R=\tfrac{V}{I}" />.
          </p>
        </Callout>
      </Reveal>

      <Reveal>
        <Lab icon={<IconOhm className="size-5" />} title="المختبر 1 · مثلث أوم السحري" badge="اضغط المثلث">
          <OhmTriangle />
        </Lab>
      </Reveal>

      <Reveal>
        <Lab icon={<IconBolt className="size-5" />} title="المختبر 2 · مختبر أوم الكامل: V و R تحت سيطرتك">
          <OhmLab />
        </Lab>
      </Reveal>

      <Reveal>
        <div>
          <SectionHead icon={<IconBulb className="size-5" />} title="مثال محلُول" />
          <div className="rounded-2xl border border-forest-200 bg-white p-5">
            <p className="mb-4 rounded-xl bg-forest-50 p-3 font-bold text-forest-900">
              مصباح مقاومته <M tex="3\\ \\Omega" /> يصل بمولد توتره <M tex="6\\ \\mathrm{V}" />. احسب شدة التيار المار فيه.
            </p>
            <div className="grid gap-3 sm:grid-cols-3">
              <Step n={1}><b>المعطيات:</b> <M tex="V=6\\ \\mathrm{V}" /> ، <M tex="R=3\\ \\Omega" /></Step>
              <Step n={2}><b>القانون:</b> <M tex="I=\\dfrac{V}{R}" /></Step>
              <Step n={3}><b>الناتج:</b> <M tex="I=\\dfrac{6}{3}=2\\ \\mathrm{A}" /></Step>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal>
        <div className="grid gap-4 lg:grid-cols-2">
          <Callout tone="tip" title="ناقل أومي أم غير أومي؟ (إثراء)">
            الناقل <b>الأومي</b> (المعادن بثبات الحرارة) يعطي خطاً مستقيماً بيانياً: ضاعفتَ التوتر
            تضاعفت الشدة. أما فتيلة المصباح فحين تسخن ترتفع مقاومتها فينحني المنحنى — لذلك لا
            يتضاعف تيار المصباح تماماً مع التوتر.
          </Callout>
          <Callout tone="real" title="لماذا يهمّك قانون أوم في الحياة؟">
            به يختار المهندس سماكة السلك وقيمة الفيوز، وبه يُصمَّم «دايمر» تخفيت الضوء ومنظّم سرعة
            المروحة، وبه يحسب فني الكهرباء لماذا يهبط توتر المنزل حين يعمل السخّان. قانون واحد…
            خلف كل جهاز تلمسه.
          </Callout>
        </div>
      </Reveal>

      <Reveal>
        <Deeper title="برهان التشبيه المائي لقانون أوم">
          <p className="leading-8">
            في تشبيه الماء: الغزارة = الشدة <M tex="I" />، ارتفاع الخزان = التوتر <M tex="V" />،
            ضيق الأنبوب = المقاومة <M tex="R" />. العلاقة <M tex="V=R\times I" /> تقول بالضبط:
            لتدفع الماء أكثر (I أكبر) عبر أنبوب أضيق (R أكبر) تحتاج خزاناً أعلى (V أكبر). والمقاومة
            «تستهلك» التوتر كما يستهلك الأنبوب الضيق ضغط الماء — هذا «هبوط التوتر» الذي سيقيسه
            الفولطمتر في المحطة السابقة!
          </p>
        </Deeper>
      </Reveal>
    </div>
  );
}
