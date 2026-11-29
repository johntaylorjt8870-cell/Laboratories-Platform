import { useEffect, useRef, useState } from "react";
import { M, Num } from "../components/Math";
import { Badge, Button, Callout, Card, SectionTitle, Slider, Step } from "../components/ui";
import { Charge, Defs, Tag } from "../components/svg";
import { DeepDive, KeyIdeas, Misconceptions } from "../components/Explain";

function StormScene({ rod, charge, strike }: { rod: boolean; charge: number; strike: boolean }) {
  const n = Math.round(charge / 10);
  const boltMain = rod ? "M250,112 L262,142 L246,164 L270,190 L300,150 L330,122 L345,96" : "M250,112 L262,142 L246,164 L270,190 L256,214 L278,250";
  const boltBranch1 = "M246,164 L226,184 L232,206";
  const boltBranch2 = rod ? "M270,190 L292,204 L300,226" : "M256,214 L236,236";
  return (
    <svg viewBox="0 0 520 320" className="w-full rounded-2xl" role="img" aria-label="مشهد عاصفة رعدية">
      <Defs />
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1220" /><stop offset="0.6" stopColor="#1e293b" /><stop offset="1" stopColor="#334155" /></linearGradient>
        <linearGradient id="cloudG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cbd5e1" /><stop offset="0.5" stopColor="#64748b" /><stop offset="1" stopColor="#1e293b" /></linearGradient>
        <linearGradient id="cloudTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f1f5f9" /><stop offset="1" stopColor="#94a3b8" /></linearGradient>
        <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2b593d" /><stop offset="1" stopColor="#142a1c" /></linearGradient>
        <radialGradient id="flashG" cx="50%" cy="30%" r="60%"><stop offset="0" stopColor="#fff" stopOpacity="0.9" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="520" height="320" fill="url(#sky)" />
      {/* city skyline */}
      <g fill="#0f172a" opacity="0.9">
        {[[0, 200, 40, 70], [46, 215, 30, 55], [82, 190, 36, 80], [124, 220, 24, 50], [430, 205, 40, 65], [476, 190, 44, 80]].map(([x, y, w, h], i) => (
          <g key={i}>
            <rect x={x} y={y} width={w} height={h} />
            {Array.from({ length: Math.floor(h / 14) }).map((_, r) => Array.from({ length: Math.floor(w / 12) }).map((_, c) => <rect key={`${r}${c}`} x={x + 4 + c * 12} y={y + 5 + r * 14} width="5" height="7" fill="#fde68a" opacity={(r + c) % 3 === 0 ? 0.7 : 0.15} />))}
          </g>
        ))}
      </g>
      {/* rain */}
      <g stroke="#93c5fd" strokeOpacity="0.35" strokeWidth="1.2">
        {Array.from({ length: 26 }).map((_, i) => <line key={i} x1={40 + i * 18} y1={120 + (i % 4) * 20} x2={34 + i * 18} y2={140 + (i % 4) * 20} />)}
      </g>
      {/* ground */}
      <rect x="0" y="262" width="520" height="58" fill="url(#ground)" />
      <ellipse cx="260" cy="262" rx="300" ry="8" fill="#1f3b2b" />
      {/* tree */}
      <g transform="translate(110 200)">
        <rect x="-5" y="34" width="10" height="30" fill="url(#gWood)" />
        <circle cx="0" cy="14" r="28" fill="#2f6b45" />
        <circle cx="-16" cy="24" r="18" fill="#3b7a52" />
        <circle cx="16" cy="26" r="16" fill="#3b7a52" />
      </g>
      {/* house */}
      <g transform="translate(300 178)" filter="url(#fShadow)">
        <rect x="0" y="34" width="100" height="50" fill="#d6c7a8" />
        <polygon points="-8,34 50,-12 108,34" fill="#9f5b3c" />
        <rect x="70" y="-2" width="12" height="22" fill="#6b4423" />
        <rect x="40" y="56" width="20" height="28" fill="#6b4423" />
        <rect x="10" y="46" width="18" height="14" fill="#fde68a" opacity="0.9" />
        <rect x="72" y="46" width="18" height="14" fill="#fde68a" opacity="0.9" />
        {rod && (
          <g>
            <line x1="50" y1="-12" x2="50" y2="-44" stroke="#f3d27a" strokeWidth="3" />
            <polygon points="46,-44 54,-44 50,-56" fill="#f3d27a" />
            <path d="M50 -12 L 104 10 L 104 92" stroke="#f3d27a" strokeWidth="2.5" fill="none" />
            <rect x="99" y="90" width="10" height="8" fill="#f3d27a" />
            <path d="M94 100 h20 M98 104 h12 M102 108 h4" stroke="#f3d27a" strokeWidth="2" />
          </g>
        )}
      </g>
      {rod && <Tag x={430} y={160} size={9} fill="#854d0e">مانعة صواعق موصولة بالأرض</Tag>}
      {/* clouds */}
      <g filter="url(#fShadow)">
        <ellipse cx="270" cy="92" rx="170" ry="40" fill="url(#cloudG)" />
        <circle cx="180" cy="80" r="42" fill="url(#cloudG)" />
        <circle cx="250" cy="56" r="52" fill="url(#cloudTop)" />
        <circle cx="330" cy="66" r="46" fill="url(#cloudTop)" />
        <circle cx="390" cy="88" r="34" fill="url(#cloudG)" />
        <ellipse cx="270" cy="105" rx="150" ry="24" fill="#1e293b" opacity="0.7" />
      </g>
      {/* charges in cloud */}
      {Array.from({ length: Math.min(9, n) }).map((_, i) => <Charge key={`p${i}`} x={190 + i * 20} y={46 + (i % 2) * 8} sign="+" r={6} />)}
      {Array.from({ length: Math.min(11, n) }).map((_, i) => <Charge key={`n${i}`} x={170 + i * 20} y={112 - (i % 2) * 6} sign="-" r={6.5} />)}
      {/* induced ground charges */}
      {Array.from({ length: Math.min(11, n) }).map((_, i) => <Charge key={`g${i}`} x={170 + i * 20} y={270} sign="+" r={6} />)}
      {n > 2 && <Tag x={270} y={296} size={10} fill="#1f3b2b">الأرض تتكهرب بالتأثير: شحنات موجبة تحت السحابة</Tag>}
      {/* strike */}
      {strike && (
        <g className="animate-fade-in">
          <rect width="520" height="320" fill="url(#flashG)" className="animate-flash" style={{ animationDuration: "1.2s", animationIterationCount: 1 }} />
          <g filter="url(#fGlowStrong)" fill="none" strokeLinejoin="round" strokeLinecap="round">
            <path d={boltMain} stroke="#fde68a" strokeWidth="7" opacity="0.6" />
            <path d={boltBranch1} stroke="#fde68a" strokeWidth="3" opacity="0.6" />
            <path d={boltBranch2} stroke="#fde68a" strokeWidth="3" opacity="0.6" />
            <path d={boltMain} stroke="#fff" strokeWidth="2.5" />
            <path d={boltBranch1} stroke="#fff" strokeWidth="1.2" />
            <path d={boltBranch2} stroke="#fff" strokeWidth="1.2" />
          </g>
          {!rod && <text x="270" y="256" fontSize="24" textAnchor="middle" className="animate-spark">💥</text>}
        </g>
      )}
    </svg>
  );
}

function ChargeSeparationFigure() {
  return (
    <svg viewBox="0 0 320 180" className="w-full" role="img" aria-label="فصل الشحنات داخل السحابة">
      <Defs />
      <rect width="320" height="180" fill="#0f172a" rx="12" />
      <path d="M40 150 q 30 -120 60 -60 q 20 -70 60 -40 q 30 -60 60 -10 q 30 -20 60 40 v 80z" fill="#334155" opacity="0.7" />
      {/* up draft arrows */}
      {[90, 160, 230].map((x) => (
        <g key={x} stroke="#7dd3fc" strokeWidth="2" fill="#7dd3fc">
          <line x1={x} y1="160" x2={x} y2="110" strokeDasharray="4 3" />
          <polygon points={`${x},104 ${x - 5},114 ${x + 5},114`} />
        </g>
      ))}
      {/* ice crystals (light, go up, positive) */}
      {[[120, 50], [170, 40], [220, 56], [150, 66]].map(([x, y], i) => (
        <g key={i}><path d={`M${x - 7} ${y} h14 M${x} ${y - 7} v14 M${x - 5} ${y - 5} l10 10 M${x + 5} ${y - 5} l-10 10`} stroke="#e0f2fe" strokeWidth="1.5" /><Charge x={x + 10} y={y - 8} sign="+" r={4.5} /></g>
      ))}
      {/* graupel (heavy, falls, negative) */}
      {[[110, 125], [165, 132], [215, 122], [250, 134]].map(([x, y], i) => (
        <g key={i}><circle cx={x} cy={y} r="7" fill="#cbd5e1" /><Charge x={x + 9} y={y + 7} sign="-" r={4.5} /></g>
      ))}
      <Tag x={60} y={30} size={9} fill="#0369a1" anchor="start">بلّورات جليد خفيفة ↑ (+)</Tag>
      <Tag x={60} y={168} size={9} fill="#1f4a30" anchor="start">حبيبات بَرَد ثقيلة ↓ (−)</Tag>
      <Tag x={290} y={95} size={9} fill="#334155" anchor="end">تيار هوائي صاعد</Tag>
    </svg>
  );
}

export default function LightningTab() {
  const [rod, setRod] = useState(false);
  const [charge, setCharge] = useState(0);
  const [strike, setStrike] = useState(false);
  const [autoBuild, setAutoBuild] = useState(false);
  const timer = useRef<number | null>(null);
  useEffect(() => {
    if (!autoBuild) return;
    timer.current = window.setInterval(() => {
      setCharge((c) => {
        if (c >= 100) {
          setStrike(true);
          window.setTimeout(() => { setStrike(false); setCharge(0); }, 1300);
          return 100;
        }
        return c + 4;
      });
    }, 120);
    return () => { if (timer.current) window.clearInterval(timer.current); };
  }, [autoBuild]);

  const [seconds, setSeconds] = useState(6);
  const dist = 340 * seconds;
  const [counting, setCounting] = useState(false);
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!counting) return;
    const id = window.setInterval(() => setCount((c) => c + 0.1), 100);
    return () => window.clearInterval(id);
  }, [counting]);

  return (
    <div className="space-y-6">
      <SectionTitle
        kicker="الفكرة السابعة"
        title="البرق والصاعقة: أعظم تفريغ كهربائي في الطبيعة"
        description="السحابة الرعدية هي أكبر «آلة دلك» على وجه الأرض: اصطدام قطرات الماء وبلّورات الجليد يفصل شحنات هائلة، وعندما يعجز الهواء عن حجزها… يحدث البرق."
      />
      <KeyIdeas
        items={[
          <>داخل السحابة الرعدية: شحنات <strong>سالبة أسفلها</strong> وموجبة أعلاها.</>,
          <>قاعدة السحابة السالبة تُكهرب سطح الأرض <strong>بالتأثير</strong> فيصبح موجباً.</>,
          <><strong>البرق</strong>: تفريغ بين سحابتين. <strong>الصاعقة</strong>: تفريغ بين السحابة والأرض.</>,
          <>مانعة الصواعق لا تمنع الصاعقة، بل تمنحها <strong>طريقاً آمناً</strong> إلى الأرض.</>,
        ]}
      />

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3" title="محاكاة العاصفة" icon="⛈️" badge={<Badge tone="lab">محاكاة تفاعلية</Badge>} tone="lab">
          <StormScene rod={rod} charge={charge} strike={strike} />
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <Slider label="تراكم الشحنة في السحابة" min={0} max={100} value={charge} onChange={(v) => { setAutoBuild(false); setCharge(v); }} display={<Num>{charge}%</Num>} />
            <div className="flex flex-wrap items-end gap-2">
              <Button onClick={() => setAutoBuild((v) => !v)}>{autoBuild ? "⏸ إيقاف العاصفة" : "▶ شغّل العاصفة"}</Button>
              <Button variant={rod ? "primary" : "ghost"} onClick={() => setRod((v) => !v)}>{rod ? "✅ مانعة الصواعق مركّبة" : "ركّب مانعة صواعق"}</Button>
              <Button variant="soft" onClick={() => { setStrike(true); window.setTimeout(() => { setStrike(false); setCharge(0); }, 1300); }} disabled={charge < 60}>⚡ أطلق الصاعقة</Button>
            </div>
          </div>
          <div className="mt-3 rounded-2xl border border-moss-200 bg-white/80 p-4 text-sm leading-relaxed text-moss-900">
            {charge < 30 && "السحابة بدأت تتشكّل. تيارات الهواء الصاعدة تحمل قطرات الماء والجليد وتصطدم ببعضها فتنفصل الشحنات: السالبة أسفل السحابة والموجبة أعلاها."}
            {charge >= 30 && charge < 70 && "الشحنة السالبة في قاعدة السحابة بدأت تؤثّر على الأرض: تُدفع الإلكترونات بعيداً فتظهر شحنة موجبة على سطح الأرض وعلى الأشياء المرتفعة (تكهرب بالتأثير). لاحظ أن الأشجار والمباني العالية أقرب إلى السحابة."}
            {charge >= 70 && !strike && "الفرق بين الشحنتين أصبح هائلاً (مئات ملايين الفولطات). الهواء العازل على وشك الانهيار وتحوّله إلى ناقل… الصاعقة وشيكة!"}
            {strike && rod && "ضربت الصاعقة مانعة الصواعق! الطرف المدبّب جذب التفريغ وسارت الشحنات عبر السلك النحاسي السميك إلى الأرض بأمان. المبنى سليم."}
            {strike && !rod && "ضربت الصاعقة المبنى مباشرة! من دون مسار ناقل آمن، مرّ التيار عبر الجدران والأنابيب وقد يسبّب حريقاً أو تصدّعاً."}
          </div>
        </Card>

        <div className="space-y-6 lg:col-span-2">
          <Card title="من الكتاب" icon="📖" badge={<Badge>ص 82</Badge>} tone="book">
            <p className="text-sm leading-relaxed text-moss-900">خلال عاصفة رعدية يرتفع الهواء مصحوباً بقطرات ماء وجليد داخل السحابة الرعدية، تتكوّن نتيجة لذلك شحنات سالبة أسفل السحابة وشحنات موجبة أعلاها. تحثّ الشحنة السالبة في أسفل السحابة شحنة موجبة على سطح الأرض، وينتج من الاختلاف الكبير بين الشحنتين تفريغ كهربائي سريع.</p>
            <div className="mt-3 rounded-2xl bg-white p-1"><ChargeSeparationFigure /></div>
            <Callout tone="book" icon="✅" title="أستنتج">
              <ul className="list-disc space-y-1 ps-5">
                <li>تنتج ظاهرة <strong>البرق</strong> عن التفريغ الكهربائي بين سحابتين مشحونتين.</li>
                <li>إذا تمّ تفريغ شحنة السحب مع سطح الأرض سُمّيت الظاهرة <strong>الصاعقة</strong>.</li>
              </ul>
            </Callout>
            <Callout tone="warn" icon="💡" title="إضاءة: مانعة الصواعق">
              سلك مدبّب من الطرفين يوضع في أعلى المباني ويصل إلى الأرض، فتتفرّغ الشحنات الكبيرة عبر السلك إلى الأرض، وبالتالي تُجنَّب الأبنية التصدّع والأضرار.
            </Callout>
          </Card>
        </div>
      </div>

      <DeepDive
        sections={[
          {
            icon: "🧊",
            title: "كيف تنفصل الشحنات داخل السحابة؟ (دلك على نطاق عملاق)",
            body: (
              <>
                <p>داخل السحابة الرعدية تيارات هوائية صاعدة عنيفة تحمل قطرات ماء فائقة البرودة وبلّورات جليد صغيرة إلى الأعلى، بينما تسقط حبيبات بَرَد ثقيلة (تسمّى الغرابيل) إلى الأسفل. عند تصادم البلّورات الخفيفة بالحبيبات الثقيلة تنتقل إلكترونات — تماماً كما في الدلك — فتصبح <strong>البلّورات الخفيفة موجبة</strong> وتصعد إلى القمة، و<strong>الحبيبات الثقيلة سالبة</strong> وتهبط إلى القاعدة.</p>
                <p>النتيجة بعد دقائق: قمة موجبة وقاعدة سالبة، والفرق بينهما قد يبلغ مئات ملايين الفولطات.</p>
              </>
            ),
          },
          {
            icon: "⬇️",
            title: "لماذا تُصبح الأرض موجبة تحت السحابة؟",
            body: (
              <>
                <p>هذا هو <strong>التكهرب بالتأثير</strong> الذي درسته مع الكاشف، لكن على نطاق كيلومترات. الأرض ناقل ضخم، فالقاعدة السالبة للسحابة تدفع إلكترونات سطح الأرض بعيداً، ويبقى تحت السحابة مباشرة فائض موجب يتحرك مع السحابة كظلّها. وتتركّز هذه الشحنة الموجبة أكثر على الأجسام المرتفعة والمدبّبة (أشجار، أبراج، قمم) — ولهذا هي الأكثر تعرّضاً للصواعق.</p>
              </>
            ),
          },
          {
            icon: "⚡",
            title: "ماذا يحدث في لحظة الصاعقة؟ (الهواء يصبح ناقلاً)",
            body: (
              <>
                <p>الهواء الجاف عازل جيد، لكن لكل عازل حدّ تحمّل يُسمّى <strong>شدة الانهيار</strong> (للهواء نحو <Num>3</Num> ملايين فولط لكل متر). عندما يتجاوز الفرق بين السحابة والأرض هذا الحدّ، تُنتزع الإلكترونات من جزيئات الهواء ويتحوّل إلى غاز متأيّن ناقل (بلازما).</p>
                <p>يمتدّ من السحابة «قائد متدرّج» غير مرئي نحو الأسفل على شكل خطوات، وعندما يقترب من الأرض يصعد لملاقاته «شعاع» من الأجسام المرتفعة. لحظة التقائهما يُغلق المسار ويتدفق عبره تيار هائل خلال أجزاء من الثانية: هذا هو الوميض الذي نراه. وتسخّن قناة الهواء إلى نحو <Num>30,000 °C</Num> فتتمدّد انفجارياً مُحدِثة صوت <strong>الرعد</strong>.</p>
              </>
            ),
          },
          {
            icon: "🗼",
            title: "كيف تعمل مانعة الصواعق فعلاً؟ ولماذا مدبّبة؟",
            body: (
              <>
                <p>تتألف من قضيب معدني مدبّب في أعلى المبنى، موصول بسلك نحاسي سميك إلى صفيحة مدفونة في الأرض الرطبة. دورها مزدوج:</p>
                <ol className="list-decimal space-y-1 ps-5">
                  <li><strong>تفريغ هادئ:</strong> الشحنة تتركّز بشدة عند الأطراف المدبّبة، فيتأيّن الهواء حولها ويتسرّب جزء من الشحنة باستمرار (ظاهرة «نار القديس إلمو»)، ما يقلّل احتمال الصاعقة.</li>
                  <li><strong>مسار آمن:</strong> إن حدثت الصاعقة، فإنها تختار أقصر وأسهل طريق ناقل: القضيب ثم السلك إلى الأرض، بعيداً عن الجدران والأنابيب والناس.</li>
                </ol>
                <p>الدقة العلمية: هي لا «تمنع» الصواعق كما قد يوحي اسمها، بل تحمي من أضرارها. ومن هنا سؤال الكتاب في «إضاءة».</p>
              </>
            ),
          },
          {
            icon: "🚗",
            title: "لماذا السيارة آمنة؟ (ليس بسبب الإطارات!)",
            body: (
              <>
                <p>الهيكل المعدني المغلق للسيارة يشكّل «قفص فاراداي»: تتوزّع الشحنات والتيار على السطح الخارجي وتسير حوله إلى الأرض عبر قوس في الهواء أو عبر الإطارات المبتلة، ولا يدخل أي تيار إلى الداخل. الإطارات المطاطية لا تستطيع عزل ملايين الفولطات التي عبرت كيلومترات من الهواء! الشرط: أن تكون السيارة بسقف معدني لا قماشي، وألّا تلمس الأجزاء المعدنية.</p>
              </>
            ),
          },
        ]}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="إثراء: كم يبعد البرق عنّي؟" icon="⏱️" badge={<Badge tone="enrich">حاسبة تفاعلية</Badge>} tone="enrich">
          <p className="text-sm leading-relaxed text-moss-900">الضوء يصل إليك فوراً تقريباً، أما الصوت (الرعد) فينتقل بسرعة <M tex="v \approx 340\ \mathrm{m/s}" />. إذن: عُدّ الثواني بين رؤية البرق وسماع الرعد، ثم:</p>
          <M display tex="d = v\cdot t = 340\times t" />
          <Slider label="الثواني بين البرق والرعد" min={1} max={30} value={seconds} onChange={setSeconds} display={<Num>{seconds} s</Num>} />
          <div className="mt-2 rounded-2xl bg-white p-3">
            <M display tex={`d = 340\\times${seconds} = ${dist}\\ \\mathrm{m} \\approx ${(dist / 1000).toFixed(1)}\\ \\mathrm{km}`} />
            <p className="text-center text-sm font-semibold" style={{ color: dist < 3000 ? "#b91c1c" : "#356f4a" }}>
              {dist < 3000 ? "⚠️ خطر! العاصفة قريبة جداً، احتمِ فوراً." : dist < 10000 ? "🟡 العاصفة قريبة، ابقَ داخل مبنى." : "🟢 العاصفة بعيدة نسبياً."}
            </p>
          </div>
          <div className="mt-3 flex items-center gap-3 rounded-2xl border border-dashed border-moss-300 p-3">
            <Button onClick={() => { if (counting) { setCounting(false); setSeconds(Math.max(1, Math.min(30, Math.round(count)))); } else { setCount(0); setCounting(true); } }}>
              {counting ? "🔊 سمعت الرعد!" : "⚡ رأيت البرق!"}
            </Button>
            <span className="num text-2xl font-bold text-moss-800"><Num>{count.toFixed(1)} s</Num></span>
            <span className="text-xs text-moss-700">مؤقّت حقيقي: اضغط عند البرق ثم عند الرعد.</span>
          </div>
        </Card>

        <Card title="من الحياة الواقعية: السلامة أثناء العاصفة" icon="🛡️" badge={<Badge tone="life">نصائح حياتية</Badge>} tone="life">
          <ol className="space-y-2">
            <Step n={1}><strong>ابتعد عن الأماكن المرتفعة والأشجار المنفردة:</strong> الصاعقة تبحث عن أقصر طريق إلى الأرض، والشجرة الطويلة في حقل مكشوف «مانعة صواعق» غير آمنة.</Step>
            <Step n={2}><strong>السيارة ملجأ آمن:</strong> بفضل هيكلها المعدني (قفص فاراداي) لا بفضل إطاراتها.</Step>
            <Step n={3}><strong>ابتعد عن الماء:</strong> السباحة أثناء العاصفة خطيرة لأن الماء ناقل يوصل التيار لمسافات بعيدة.</Step>
            <Step n={4}><strong>قاعدة 30/30:</strong> إذا كانت الثواني بين البرق والرعد أقل من <Num>30</Num> فاحتمِ، وابقَ في مأمن <Num>30</Num> دقيقة بعد آخر رعد.</Step>
            <Step n={5}><strong>داخل المنزل:</strong> ابتعد عن الحنفيات والهاتف السلكي والنوافذ؛ افصل الأجهزة الحساسة.</Step>
          </ol>
          <Callout tone="enrich" icon="🔢" title="أرقام مذهلة">
            تيار الصاعقة الواحدة يصل إلى <Num>30,000 A</Num>، وحرارة قناة البرق تبلغ <Num>30,000 °C</Num> أي خمسة أضعاف حرارة سطح الشمس! وتضرب الأرض نحو <Num>100</Num> صاعقة كل ثانية. أمّا الشحنة المنقولة في صاعقة نموذجية فنحو <Num>15 C</Num> فقط — صغيرة لكنها تمرّ في جزء من الألف من الثانية.
          </Callout>
        </Card>
      </div>

      <Misconceptions
        items={[
          { wrong: <>«مانعة الصواعق تمنع حدوث الصواعق.»</>, right: <>لا تمنعها، بل تجذب التفريغ وتوصله بأمان إلى الأرض عبر سلك ناقل.</> },
          { wrong: <>«الصاعقة لا تضرب المكان نفسه مرتين.»</>, right: <>خرافة! مبنى إمباير ستيت يُضرب نحو <Num>25</Num> مرة سنوياً، لأن المرتفعات المدبّبة هدف مفضّل دائم.</> },
          { wrong: <>«الإطارات المطاطية هي ما يحمي ركّاب السيارة.»</>, right: <>الهيكل المعدني هو الحامي (قفص فاراداي)؛ المطاط لا يعزل ملايين الفولطات.</> },
        ]}
      />

      <Card title="هل تعلم؟ بنجامين فرانكلين" icon="🪁" badge={<Badge>ص 83</Badge>} tone="book">
        <p className="text-sm leading-relaxed text-moss-900">بنجامين فرانكلين (<Num>1706–1790</Num>) عالم فيزياء أمريكي، اخترع أول مانعة صواعق وعدّاد المسافة، وهو أول من ابتكر كلمة <bdi dir="ltr" className="font-semibold">Electricity</bdi>.</p>
        <p className="mt-2 text-xs leading-relaxed text-moss-700"><strong>إثراء:</strong> تجربته الشهيرة بالطائرة الورقية عام <Num>1752</Num> أثبتت أن البرق كهرباء. لكنها كانت خطيرة للغاية؛ عالم آخر حاول تكرارها بعد عام وقُتل بالصاعقة. لا تحاول ذلك أبداً!</p>
      </Card>
    </div>
  );
}
