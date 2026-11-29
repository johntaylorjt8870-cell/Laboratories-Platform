import { useState } from "react";
import { M, Num } from "../components/Math";
import { Badge, Button, Callout, Card, SectionTitle, Slider, Step } from "../components/ui";
import { ArrowH, Charge, Cloth, Defs, Rod, Tag } from "../components/svg";
import { DeepDive, KeyIdeas, Misconceptions } from "../components/Explain";

type Sign = -1 | 0 | 1;
const SIGN_LABEL: Record<Sign, string> = { [-1]: "سالبة (−)", 0: "معتدلة", 1: "موجبة (+)" };

function HangingBalls({ q1, q2, m1, m2 }: { q1: Sign; q2: Sign; m1: number; m2: number }) {
  const product = q1 * q2;
  const strength = (m1 * m2) / 25;
  const deflect = product === 0 ? 0 : product > 0 ? 26 * strength : -20 * strength;
  const L = 150;
  const ax = 170, bx = 250, top = 48;
  const a = (deflect * Math.PI) / 180;
  const x1 = ax - Math.sin(a) * L, y1 = top + Math.cos(a) * L;
  const x2 = bx + Math.sin(a) * L, y2 = y1;
  const r1 = 14 + m1 * 1.4, r2 = 14 + m2 * 1.4;
  const fill = (s: Sign) => (s > 0 ? "url(#gPos)" : s < 0 ? "url(#gNeg)" : "url(#gNeu)");
  const sgn = (s: Sign): "+" | "-" | "0" => (s > 0 ? "+" : s < 0 ? "-" : "0");
  const color = product > 0 ? "#b91c1c" : "#1d4ed8";
  const len = 22 + 46 * strength;
  const dir = product > 0 ? -1 : 1;
  const beads = (cx: number, cy: number, r: number, s: Sign, k: number) =>
    s === 0 ? null : Array.from({ length: 3 + k }).map((_, i) => {
      const t = (i / (3 + k)) * Math.PI * 2;
      return <Charge key={i} x={cx + Math.cos(t) * r * 0.55} y={cy + Math.sin(t) * r * 0.55} sign={sgn(s)} r={4.5} />;
    });
  return (
    <svg viewBox="0 0 420 300" className="w-full" role="img" aria-label="كرتان معلقتان مشحونتان">
      <Defs />
      <rect width="420" height="300" fill="url(#pGrid)" opacity="0.5" />
      {/* stand */}
      <rect x="30" y="268" width="360" height="14" rx="4" fill="url(#gWood)" filter="url(#fSoft)" />
      <rect x="44" y="40" width="10" height="230" fill="url(#gWood)" />
      <rect x="44" y="36" width="340" height="12" rx="4" fill="url(#gWood)" filter="url(#fSoft)" />
      <Tag x={120} y={30} size={9} fill="#5e3a18">حامل معزول</Tag>
      {/* insulating hooks */}
      {[ax, bx].map((x) => <rect key={x} x={x - 4} y={44} width="8" height="10" rx="2" fill="#e5e7eb" stroke="#9ca3af" />)}
      {/* threads */}
      <line x1={ax} y1={top + 6} x2={x1} y2={y1} stroke="#475569" strokeWidth="1.3" style={{ transition: "all .5s" }} />
      <line x1={bx} y1={top + 6} x2={x2} y2={y2} stroke="#475569" strokeWidth="1.3" style={{ transition: "all .5s" }} />
      {/* plumb reference */}
      {deflect !== 0 && (
        <g stroke="#94a3b8" strokeDasharray="3 4">
          <line x1={ax} y1={top + 6} x2={ax} y2={top + L} />
          <line x1={bx} y1={top + 6} x2={bx} y2={top + L} />
        </g>
      )}
      {/* balls */}
      <g style={{ transition: "all .5s" }} filter="url(#fShadow)">
        <circle cx={x1} cy={y1} r={r1} fill={fill(q1)} stroke="#0f2118" strokeWidth="0.8" />
        <ellipse cx={x1 - r1 * 0.3} cy={y1 - r1 * 0.35} rx={r1 * 0.3} ry={r1 * 0.18} fill="#fff" opacity="0.5" />
        <circle cx={x2} cy={y2} r={r2} fill={fill(q2)} stroke="#0f2118" strokeWidth="0.8" />
        <ellipse cx={x2 - r2 * 0.3} cy={y2 - r2 * 0.35} rx={r2 * 0.3} ry={r2 * 0.18} fill="#fff" opacity="0.5" />
      </g>
      {beads(x1, y1, r1, q1, m1)}
      {beads(x2, y2, r2, q2, m2)}
      {/* force arrows */}
      {product !== 0 && (
        <g style={{ transition: "all .5s" }}>
          <ArrowH x={x1 + dir * r1} y={y1} length={dir * len} color={color} />
          <ArrowH x={x2 - dir * r2} y={y2} length={-dir * len} color={color} />
          <foreignObject x={x1 - 90} y={y1 + r1 + 4} width="80" height="24"><div dir="ltr" className="text-center text-[11px] font-bold" style={{ color }}><M tex="\vec{F}_{2/1}" /></div></foreignObject>
          <foreignObject x={x2 + 10} y={y2 + r2 + 4} width="80" height="24"><div dir="ltr" className="text-center text-[11px] font-bold" style={{ color }}><M tex="\vec{F}_{1/2}" /></div></foreignObject>
        </g>
      )}
      <Tag x={210} y={292} size={12} fill={product > 0 ? "#b91c1c" : product < 0 ? "#1d4ed8" : "#64748b"}>
        {product > 0 ? "تنافر: شحنتان متماثلتان" : product < 0 ? "تجاذب: شحنتان مختلفتان" : "لا تأثير متبادل: إحدى الكرتين معتدلة"}
      </Tag>
    </svg>
  );
}

function BookExperimentFigure({ step }: { step: number }) {
  // 0: ball rubbed; 1: plastic rod repels; 2: glass rod attracts
  const dx = step === 1 ? -26 : step === 2 ? 22 : 0;
  return (
    <svg viewBox="0 0 300 200" className="w-full" role="img" aria-label="تجربة الكتاب">
      <Defs />
      <rect x="20" y="180" width="260" height="10" rx="3" fill="url(#gWood)" />
      <rect x="30" y="20" width="8" height="160" fill="url(#gWood)" />
      <rect x="30" y="18" width="150" height="8" rx="3" fill="url(#gWood)" />
      <line x1="150" y1="26" x2={150 + dx} y2="130" stroke="#475569" strokeWidth="1.3" style={{ transition: "all .5s" }} />
      <g style={{ transition: "all .5s", transform: `translate(${150 + dx}px, 144px)` }} filter="url(#fShadow)">
        <circle r="16" fill="url(#gNeg)" />
        {[0, 1, 2, 3].map((i) => <Charge key={i} x={Math.cos(i * 1.57) * 8} y={Math.sin(i * 1.57) * 8} sign="-" r={3.8} />)}
      </g>
      {step === 0 && <Cloth x={210} y={150} kind="wool" label="صوف" />}
      {step === 1 && <Rod x={238} y={120} angle={-20} kind="plastic" sign="-" length={120} />}
      {step === 2 && <Rod x={238} y={120} angle={-20} kind="glass" sign="+" length={120} />}
      {step === 1 && <ArrowH x={128} y={144} length={-34} color="#b91c1c" width={3} />}
      {step === 2 && <ArrowH x={190} y={144} length={30} color="#1d4ed8" width={3} />}
      <Tag x={150} y={196} size={10} fill="#1f3b2b">{step === 0 ? "الكرة تُدلك بالصوف → تصبح سالبة" : step === 1 ? "ساق بلاستيك سالبة → تنافر" : "ساق زجاج موجبة → تجاذب"}</Tag>
    </svg>
  );
}

export default function InteractionTab() {
  const [q1, setQ1] = useState<Sign>(-1);
  const [q2, setQ2] = useState<Sign>(-1);
  const [m1, setM1] = useState(3);
  const [m2, setM2] = useState(3);
  const [bookStep, setBookStep] = useState(1);

  const SignPicker = ({ value, onChange, label }: { value: Sign; onChange: (s: Sign) => void; label: string }) => (
    <div>
      <p className="mb-1 text-sm font-semibold text-moss-900">{label}</p>
      <div className="flex gap-1.5">
        {([-1, 0, 1] as Sign[]).map((s) => (
          <button key={s} type="button" onClick={() => onChange(s)} className={`flex-1 rounded-xl px-2 py-2 text-sm font-bold transition ${value === s ? (s > 0 ? "bg-clay-500 text-white" : s < 0 ? "bg-moss-700 text-white" : "bg-slate-500 text-white") : "border border-moss-200 bg-white text-moss-800"}`}>
            {SIGN_LABEL[s]}
          </button>
        ))}
      </div>
    </div>
  );

  const bookExperiment = [
    { step: "أعلّق الكرة البلاستيكية على حامل معزول وأدلكها بقطعة الصوف.", result: "الكرة الآن سالبة الشحنة.", set: () => { setQ1(-1); setQ2(0); setBookStep(0); } },
    { step: "أدلك ساق البلاستيك بقطعة أخرى من الصوف وأقرّب طرفها المدلوك من الكرة.", result: "تبتعد الكرة عن الساق (تنافر): كلاهما سالب.", set: () => { setQ1(-1); setQ2(-1); setBookStep(1); } },
    { step: "أدلك الساق الزجاجية بقطعة الحرير وأقرّبها من كرة البلاستيك المدلوكة بالصوف.", result: "تنجذب الكرة نحو الساق (تجاذب): الزجاج موجب والكرة سالبة.", set: () => { setQ1(-1); setQ2(1); setBookStep(2); } },
  ];

  return (
    <div className="space-y-6">
      <SectionTitle
        kicker="الفكرة الرابعة"
        title="الأفعال المتبادلة: تجاذب أم تنافر؟"
        description="قاعدتان بسيطتان تحكمان عالم الشحنات كله: المتماثلات تتنافر، والمختلفات تتجاذب. جرّبها بنفسك في ساحة الكرات المعلّقة."
      />
      <KeyIdeas
        items={[
          <>الشحنات نوعان فقط: موجبة (+) وسالبة (−).</>,
          <>متماثلتان ⇒ <strong>تنافر</strong>؛ مختلفتان ⇒ <strong>تجاذب</strong>.</>,
          <>القوتان المتبادلتان <strong>متساويتان</strong> في الشدة ومتعاكستان في الجهة دائماً.</>,
          <>التنافر هو الدليل القاطع على أن جسمين مشحونان (التجاذب قد يحدث مع جسم معتدل).</>,
        ]}
      />

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3" title="ساحة الكرات المعلّقة" icon="🎱" badge={<Badge tone="lab">محاكاة تفاعلية</Badge>} tone="lab">
          <div className="rounded-2xl bg-white p-2"><HangingBalls q1={q1} q2={q2} m1={m1} m2={m2} /></div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="space-y-3 rounded-2xl border border-moss-200 bg-white/70 p-3">
              <SignPicker label="الكرة اليسرى — نوع الشحنة" value={q1} onChange={setQ1} />
              <Slider label="مقدار شحنتها" min={1} max={5} value={m1} onChange={setM1} display={<Num>{"●".repeat(m1)}</Num>} />
            </div>
            <div className="space-y-3 rounded-2xl border border-moss-200 bg-white/70 p-3">
              <SignPicker label="الكرة اليمنى — نوع الشحنة" value={q2} onChange={setQ2} />
              <Slider label="مقدار شحنتها" min={1} max={5} value={m2} onChange={setM2} display={<Num>{"●".repeat(m2)}</Num>} />
            </div>
          </div>
          <Callout tone="enrich" icon="👀" title="لاحظ وجرّب">
            <ul className="list-disc space-y-1 ps-5">
              <li>اجعل شحنة كرة كبيرة والأخرى صغيرة: السهمان يبقيان <strong>متساويين</strong>! (القانون الثالث لنيوتن).</li>
              <li>الخطوط المتقطعة تمثل وضع الخيط الشاقولي؛ زاوية الانحراف تكبر بزيادة القوة.</li>
              <li>الكرة المعتدلة لا تتأثر في هذا النموذج المبسّط، لكنها في الواقع تنجذب قليلاً بالتأثير.</li>
            </ul>
          </Callout>
        </Card>

        <div className="space-y-6 lg:col-span-2">
          <Card title="تجربة الكتاب خطوة بخطوة" icon="📖" badge={<Badge>ص 77</Badge>} tone="book">
            <p className="text-sm text-moss-800"><strong>الأدوات:</strong> كرة بلاستيكية – قطع صوف – ساق زجاج – ساق بلاستيك – قطعة حرير.</p>
            <div className="mt-2 rounded-2xl bg-white p-1"><BookExperimentFigure step={bookStep} /></div>
            <ol className="mt-3 space-y-3">
              {bookExperiment.map((x, i) => (
                <li key={i} className={`rounded-2xl p-3 ${bookStep === i ? "bg-moss-100 ring-1 ring-moss-300" : "bg-white"}`}>
                  <Step n={i + 1}>
                    <p>{x.step}</p>
                    <p className="mt-1 text-sm text-moss-700"><strong>النتيجة:</strong> {x.result}</p>
                    <Button variant="soft" className="mt-2" onClick={x.set}>▶ مثّل هذه الخطوة</Button>
                  </Step>
                </li>
              ))}
            </ol>
            <Callout tone="book" icon="✅" title="أستنتج">
              <ul className="list-disc space-y-1 ps-5">
                <li>الشحنات الكهربائية نوعان: سالبة (−) وموجبة (+).</li>
                <li>الأفعال المتبادلة بين الشحنات الساكنة: تجاذب أو تنافر.</li>
                <li>الشحنات المتماثلة تتنافر، والشحنات المختلفة تتجاذب.</li>
              </ul>
            </Callout>
          </Card>
        </div>
      </div>

      <DeepDive
        sections={[
          {
            icon: "❓",
            title: "كيف عرفنا أن هناك نوعين فقط من الشحنة، لا ثلاثة ولا واحداً؟",
            body: (
              <>
                <p>بالتجربة: كل جسم مشحون في الطبيعة إمّا أن يتصرّف مثل «الزجاج المدلوك بالحرير» أو مثل «البلاستيك المدلوك بالصوف». لم يُعثر قط على جسم يتنافر مع كليهما أو ينجذب إلى كليهما. لو وُجد نوع ثالث لاحتجنا سلوكاً ثالثاً، ولم يحدث.</p>
                <p>ولو كان هناك نوع واحد فقط لما رأينا إلا التنافر (أو إلا التجاذب)، لكننا نرى الاثنين. إذن: نوعان بالضبط، وسُمّيا اصطلاحاً موجباً وسالباً.</p>
              </>
            ),
          },
          {
            icon: "⚖️",
            title: "لماذا القوتان متساويتان حتى لو اختلفت الشحنتان؟",
            body: (
              <>
                <p>القوة الكهربائية <strong>فعل متبادل</strong>: الشحنة الأولى تؤثر في الثانية بقوة، والثانية تردّ بقوة مساوية ومعاكسة (قانون نيوتن الثالث). ومن قانون كولوم نفسه: <M tex="F = K\frac{q_1 q_2}{d^2}" /> وحاصل الضرب <M tex="q_1 q_2" /> هو نفسه مهما كانت أيّهما أكبر.</p>
                <p>الفرق يظهر في <strong>الحركة</strong>، لا في القوة: الكرة الأخف أو الأقل تثبيتاً تتحرك أكثر. لذلك عندما تقرّب ساقاً ثقيلة من كرة خفيفة، تتحرك الكرة وتبدو الساق ساكنة، مع أن القوتين متساويتان.</p>
              </>
            ),
          },
          {
            icon: "🕵️",
            title: "لماذا التنافر دليل أقوى من التجاذب؟",
            body: (
              <>
                <p>الجسم <strong>المعتدل</strong> ينجذب إلى أي جسم مشحون بسبب التأثير (الاستقطاب). فإذا رأيت تجاذباً، فأمامك احتمالان: إمّا شحنتان مختلفتان، أو جسم مشحون مع جسم معتدل. أمّا <strong>التنافر</strong> فلا يحدث أبداً مع جسم معتدل؛ فهو يثبت أن الجسمين مشحونان <strong>وبالنوع نفسه</strong>.</p>
                <p>قاعدة المختبر: «للتأكد أن جسماً مشحون، ابحث عن تنافر».</p>
              </>
            ),
          },
          {
            icon: "📜",
            title: "قصة التسمية: لماذا الإلكترون سالب؟",
            body: (
              <>
                <p>اختار بنجامين فرانكلين في القرن الثامن عشر تسمية شحنة الزجاج المدلوك «موجبة» وشحنة الكهرمان «سالبة» بشكل اعتباطي، قبل اكتشاف الإلكترون بأكثر من <Num>100</Num> سنة. عندما اكتُشف الإلكترون عام <Num>1897</Num> تبيّن أنه يحمل شحنة من نوع الكهرمان، فصار «سالباً». لو اختار فرانكلين العكس لكان الإلكترون موجباً اليوم. الاسم اصطلاح، أمّا السلوك (تنافر/تجاذب) فحقيقة طبيعية.</p>
                <div className="mt-2 rounded-2xl bg-white p-3 text-center">
                  <M display tex="q_1 \cdot q_2 > 0 \;\Rightarrow\; \text{repulsion} \qquad q_1 \cdot q_2 < 0 \;\Rightarrow\; \text{attraction}" />
                  <p className="text-xs text-moss-700">إشارة حاصل الضرب تخبرك بنوع التأثير: موجب = تنافر، سالب = تجاذب.</p>
                </div>
              </>
            ),
          },
        ]}
      />

      <Misconceptions
        items={[
          { wrong: <>«الجسم الأكبر شحنة يؤثر بقوة أكبر على الأصغر.»</>, right: <>القوتان متساويتان دائماً؛ ما يختلف هو استجابة كل جسم للحركة.</> },
          { wrong: <>«إذا انجذب جسم إلى ساق سالبة فهو موجب حتماً.»</>, right: <>قد يكون موجباً، وقد يكون <strong>معتدلاً</strong> انجذب بالتأثير. التنافر وحده دليل قاطع.</> },
          { wrong: <>«إذا تدافع جسمان فشحنتاهما موجبتان.»</>, right: <>متماثلتان فقط: إمّا موجبتان معاً أو سالبتان معاً (سؤال الكتاب ص 84).</> },
        ]}
      />

      <Card title="من الحياة الواقعية" icon="🌍" badge={<Badge tone="life">تجارب حقيقية</Badge>} tone="life">
        <div className="grid gap-3 md:grid-cols-3">
          {[
            { e: "🙆", t: "الشعر الواقف على مولّد فان دي غراف", d: "عندما تضع يدك على الكرة المعدنية تنتقل الشحنة لجسمك كله، فتصبح كل شعرة مشحونة بالنوع نفسه وتتنافر الشعرات فتقف منتصبة!" },
            { e: "👔", t: "الملابس الملتصقة بعد المجفف", d: "الاحتكاك داخل المجفف يشحن الأقمشة المختلفة بشحنات مختلفة فتتجاذب وتلتصق. أوراق التنعيم تقلل ذلك بتغليف الألياف بطبقة ناقلة قليلاً." },
            { e: "🎈🎈", t: "بالونان متنافران", d: "ادلك بالونين بشعرك وعلّقهما بخيطين متجاورين: سيبتعدان عن بعضهما لأن كليهما سالب. قرّب يدك بينهما وسينجذبان نحوها (يدك معتدلة → تأثير)!" },
          ].map((x) => (
            <div key={x.t} className="flex gap-3 rounded-2xl bg-white/80 p-3">
              <span className="text-3xl">{x.e}</span>
              <div><h4 className="font-bold text-moss-900">{x.t}</h4><p className="text-sm leading-relaxed text-moss-800">{x.d}</p></div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
