import { useMemo, useState } from "react";
import { M, Num, sci, fmt } from "../components/Math";
import { Badge, Button, Callout, Card, ResultBox, SectionTitle, Step } from "../components/ui";
import { Defs, Tag } from "../components/svg";
import { DeepDive, KeyIdeas, Misconceptions } from "../components/Explain";

const E = 1.6e-19;
const PROTONS = 6;

function AtomModel({ electrons }: { electrons: number }) {
  const net = PROTONS - electrons;
  const aura = net > 0 ? "#e0885a" : net < 0 ? "#4f9668" : "#94a3b8";
  const orbits = [
    { rx: 62, ry: 24, rot: -30, count: Math.min(electrons, 2), dur: 7 },
    { rx: 100, ry: 40, rot: 25, count: Math.max(0, Math.min(electrons - 2, 6)), dur: 11 },
    { rx: 128, ry: 54, rot: -70, count: Math.max(0, electrons - 8), dur: 15 },
  ];
  return (
    <svg viewBox="0 0 320 320" className="mx-auto w-full max-w-[360px]" role="img" aria-label="نموذج ذرة تفاعلي">
      <Defs />
      <defs>
        <radialGradient id="aura" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor={aura} stopOpacity="0.35" />
          <stop offset="0.7" stopColor={aura} stopOpacity="0.08" />
          <stop offset="1" stopColor={aura} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="nucGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fde68a" stopOpacity="0.9" />
          <stop offset="1" stopColor="#f59e0b" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="320" height="320" fill="url(#pGrid)" opacity="0.6" />
      <circle cx="160" cy="160" r="150" fill="url(#aura)" style={{ transition: "all .5s" }} />
      {/* orbits */}
      {orbits.map((o, i) => (
        <ellipse key={i} cx="160" cy="160" rx={o.rx} ry={o.ry} transform={`rotate(${o.rot} 160 160)`} fill="none" stroke="#6aa87f" strokeWidth="1.2" strokeDasharray="2 5" opacity="0.9" />
      ))}
      {/* nucleus glow */}
      <circle cx="160" cy="160" r="42" fill="url(#nucGlow)" />
      {/* nucleons */}
      <g filter="url(#fSoft)">
        {Array.from({ length: PROTONS }).map((_, i) => {
          const a = (i / PROTONS) * Math.PI * 2 + 0.4;
          return <circle key={`n${i}`} cx={160 + Math.cos(a) * 13} cy={160 + Math.sin(a) * 13} r="10" fill="url(#gNeu)" />;
        })}
        {Array.from({ length: PROTONS }).map((_, i) => {
          const a = (i / PROTONS) * Math.PI * 2;
          const x = 160 + Math.cos(a) * 12,
            y = 160 + Math.sin(a) * 12;
          return (
            <g key={`p${i}`}>
              <circle cx={x} cy={y} r="10" fill="url(#gPos)" />
              <g stroke="#fff" strokeWidth="2" strokeLinecap="round">
                <line x1={x - 4} y1={y} x2={x + 4} y2={y} />
                <line x1={x} y1={y - 4} x2={x} y2={y + 4} />
              </g>
            </g>
          );
        })}
      </g>
      {/* electrons on tilted orbits */}
      {orbits.map((o, oi) =>
        Array.from({ length: o.count }).map((_, i) => {
          const phase = (i / Math.max(1, o.count)) * 360;
          return (
            <g key={`${oi}-${i}`} transform={`rotate(${o.rot} 160 160)`}>
              <g style={{ transformOrigin: "160px 160px", animation: `orbit${oi} ${o.dur}s linear ${-(phase / 360) * o.dur}s infinite` }}>
                <g transform={`translate(${160 + o.rx} 160)`}>
                  <circle r="9" fill="url(#gNeg)" filter="url(#fGlow)" />
                  <line x1="-4" y1="0" x2="4" y2="0" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
                </g>
              </g>
            </g>
          );
        })
      )}
      <style>{`
        @keyframes orbit0 { to { transform: rotate(360deg);} }
        @keyframes orbit1 { to { transform: rotate(-360deg);} }
        @keyframes orbit2 { to { transform: rotate(360deg);} }
      `}</style>
      <Tag x={160} y={118} size={10}>النواة: بروتونات (+) ونيوترونات</Tag>
      <Tag x={250} y={300} size={10} fill="#356f4a">إلكترون (−)</Tag>
      <Tag x={70} y={300} size={10} fill="#c9733f">بروتون (+)</Tag>
    </svg>
  );
}

function ChargeBalance({ electrons }: { electrons: number }) {
  const maxN = 14;
  const w = 220;
  return (
    <svg viewBox="0 0 260 90" className="w-full" role="img" aria-label="ميزان الشحنة">
      <Defs />
      <text x="250" y="22" textAnchor="end" fontSize="11" fill="#9a4a1f" fontFamily="IBM Plex Sans Arabic">بروتونات (+)</text>
      <rect x="10" y="12" width={w} height="12" rx="6" fill="#fbe7d9" />
      <rect x="10" y="12" width={(PROTONS / maxN) * w} height="12" rx="6" fill="url(#gPos)" />
      <text x="250" y="52" textAnchor="end" fontSize="11" fill="#1f4a30" fontFamily="IBM Plex Sans Arabic">إلكترونات (−)</text>
      <rect x="10" y="42" width={w} height="12" rx="6" fill="#dff0e4" />
      <rect x="10" y="42" width={(electrons / maxN) * w} height="12" rx="6" fill="url(#gNeg)" style={{ transition: "width .4s" }} />
      <line x1={10 + (PROTONS / maxN) * w} y1="8" x2={10 + (PROTONS / maxN) * w} y2="58" stroke="#1f3b2b" strokeDasharray="3 3" />
      <text x="130" y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1f3b2b" fontFamily="IBM Plex Sans Arabic">
        {electrons === PROTONS ? "متساويان → الذرة معتدلة" : electrons < PROTONS ? `نقص ${PROTONS - electrons} إلكترون → شحنة موجبة` : `زيادة ${electrons - PROTONS} إلكترون → شحنة سالبة`}
      </text>
    </svg>
  );
}

export default function ChargeTab() {
  const [electrons, setElectrons] = useState(PROTONS);
  const net = PROTONS - electrons;

  const [mode, setMode] = useState<"lost" | "gained">("lost");
  const [mant, setMant] = useState(20);
  const [exp, setExp] = useState(10);
  const q = mant * Math.pow(10, exp) * E * (mode === "lost" ? 1 : -1);

  const [qMant, setQMant] = useState(8);
  const [qExp, setQExp] = useState(-7);
  const qIn = qMant * Math.pow(10, qExp);
  const nOut = qIn / E;

  const [answer, setAnswer] = useState("");
  const [checked, setChecked] = useState<boolean | null>(null);
  const checkActivity = () => {
    const parsed = parseFloat(answer.replace(/[×x]10\^?/i, "e").replace(/\s/g, ""));
    setChecked(Number.isFinite(parsed) && Math.abs(parsed - 3.2e-8) / 3.2e-8 < 0.02);
  };

  const stateText = useMemo(() => {
    if (net === 0) return { t: "ذرة معتدلة كهربائياً", c: "text-slate-700", bg: "bg-slate-100" };
    if (net > 0) return { t: `أيون موجب: فقدت ${net} إلكترون`, c: "text-clay-500", bg: "bg-orange-50" };
    return { t: `أيون سالب: اكتسبت ${-net} إلكترون`, c: "text-moss-700", bg: "bg-moss-100" };
  }, [net]);

  return (
    <div className="space-y-6">
      <SectionTitle
        kicker="الفكرة الأولى"
        title="الشحنة الكهربائية: من أين تأتي؟"
        description="كل شيء حولك مصنوع من ذرات، وكل ذرة تحوي بروتونات موجبة في النواة وإلكترونات سالبة تدور حولها. الكهرباء الساكنة ببساطة هي قصة إلكترونات انتقلت من مكان إلى آخر!"
      />

      <KeyIdeas
        items={[
          <>الذرة معتدلة لأن عدد البروتونات (+) يساوي عدد الإلكترونات (−).</>,
          <>البروتونات حبيسة النواة ولا تتحرك؛ <strong>الإلكترونات فقط</strong> هي التي تنتقل.</>,
          <>فقدان إلكترونات ⇒ شحنة موجبة، اكتساب إلكترونات ⇒ شحنة سالبة.</>,
          <>مقدار الشحنة: <M tex="q = n\cdot e" /> حيث <M tex="e = 1.6\times10^{-19}\ \mathrm{C}" />.</>,
        ]}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="مختبر الذرة التفاعلي" icon="⚛️" badge={<Badge tone="lab">محاكاة تفاعلية</Badge>} tone="lab">
          <div className="rounded-2xl bg-white p-2">
            <AtomModel electrons={electrons} />
          </div>
          <div className={`mt-3 rounded-2xl ${stateText.bg} p-3 text-center`}>
            <p className={`font-bold ${stateText.c}`}>{stateText.t}</p>
            <p className="mt-1 text-sm text-moss-800">
              البروتونات: <Num>{PROTONS}</Num> · الإلكترونات: <Num>{electrons}</Num> · الشحنة الصافية:{" "}
              <M tex={net === 0 ? "q = 0" : `q = ${net > 0 ? "+" : "-"}${Math.abs(net)}e`} />
            </p>
          </div>
          <div className="mt-3 rounded-2xl bg-white p-2">
            <ChargeBalance electrons={electrons} />
          </div>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Button variant="danger" onClick={() => setElectrons((v) => Math.max(0, v - 1))}>انتزع إلكتروناً −</Button>
            <Button variant="soft" onClick={() => setElectrons(PROTONS)}>إعادة للحالة المعتدلة</Button>
            <Button onClick={() => setElectrons((v) => Math.min(14, v + 1))}>+ أضف إلكتروناً</Button>
          </div>
        </Card>

        <div className="space-y-6">
          <Card title="من الكتاب: كمّية الشحنة" icon="📖" badge={<Badge>من الكتاب · ص 76</Badge>} tone="book">
            <ul className="space-y-2 leading-relaxed text-moss-900">
              <li>إذا فقدت المادة إلكتروناً واحداً تصبح شحنتها: <M tex="q = +e" /></li>
              <li>إذا فقدت إلكترونين: <M tex="q = +2e" /></li>
              <li>إذا فقدت <M tex="n" /> إلكتروناً: <M tex="q = +ne" /></li>
              <li>وبالمثل إذا اكتسبت <M tex="n" /> إلكتروناً: <M tex="q = -ne" /></li>
            </ul>
            <div className="mt-3 rounded-2xl bg-white p-3">
              <p className="mb-1 text-sm font-semibold text-moss-700">شحنة الإلكترون (الشحنة العنصرية)</p>
              <M display tex="e = 1.6\times10^{-19}\ \mathrm{C}" />
              <p className="text-sm text-moss-800">الوحدة <Num>C</Num> تُقرأ «كولوم» نسبةً إلى العالم الفرنسي شارل كولوم.</p>
            </div>
          </Card>

          <DeepDive
            sections={[
              {
                icon: "🔬",
                title: "ماذا يوجد داخل الذرة؟ ولماذا هي معتدلة؟",
                body: (
                  <>
                    <p>الذرة تتألف من <strong>نواة</strong> صغيرة جداً وثقيلة في المركز تحوي <strong>بروتونات</strong> (شحنة موجبة <M tex="+e" />) و<strong>نيوترونات</strong> (بلا شحنة)، وحولها تدور <strong>إلكترونات</strong> خفيفة جداً (شحنة سالبة <M tex="-e" />) في مناطق تُسمّى المدارات أو السويّات.</p>
                    <p>في الذرة الطبيعية عدد الإلكترونات = عدد البروتونات، فمجموع الشحنات الموجبة يساوي مجموع السالبة تماماً، والمحصّلة صفر. نقول إن الذرة <strong>معتدلة</strong> — وليست «بلا شحنات»! فيها شحنات كثيرة لكنها متوازنة.</p>
                    <p>مثال: ذرة الكربون فيها <Num>6</Num> بروتونات و<Num>6</Num> إلكترونات. شحنتها الكلية: <M tex="(+6e) + (-6e) = 0" />.</p>
                  </>
                ),
              },
              {
                icon: "🏃",
                title: "لماذا الإلكترونات هي التي تنتقل وليس البروتونات؟",
                body: (
                  <>
                    <p>لسببين: <strong>الأول</strong> أن البروتونات مربوطة داخل النواة بقوة نووية هائلة، وتحريرها يحتاج طاقة تفوق طاقة الدلك بملايين المرات. <strong>الثاني</strong> أن الإلكترونات الخارجية بعيدة عن النواة وارتباطها بها ضعيف نسبياً، كما أن كتلة الإلكترون أصغر من كتلة البروتون بنحو <Num>1840</Num> مرة، فهو خفيف وسريع الاستجابة.</p>
                    <p>لذلك عندما نقول «جسم موجب» فإننا نعني دائماً أنه <strong>فقد إلكترونات</strong> لا أنه «اكتسب بروتونات».</p>
                  </>
                ),
              },
              {
                icon: "📏",
                title: "كيف نحسب مقدار الشحنة؟ (الشحنة مكمّاة)",
                body: (
                  <>
                    <p>لا يمكن للشحنة أن تأخذ أي قيمة؛ هي دائماً عدد صحيح مضروب في شحنة الإلكترون. نسمّي <M tex="e" /> «الشحنة العنصرية» لأنها أصغر وحدة بناء للشحنة. فإذا انتقل <M tex="n" /> إلكتروناً: <M tex="|q| = n\cdot e" />.</p>
                    <p>الإشارة نضيفها بعد التفكير: من فقد؟ (موجب) ومن اكتسب؟ (سالب). ولذلك الشحنة <Num>+1 C</Num> تعني فقدان <M tex="\frac{1}{1.6\times10^{-19}} = 6.25\times10^{18}" /> إلكتروناً — رقم ضخم؛ ولهذا الكولوم وحدة كبيرة جداً، ونستخدم عملياً أجزاءه: الميكروكولوم <M tex="1\ \mu\mathrm{C} = 10^{-6}\ \mathrm{C}" /> والنانوكولوم <M tex="1\ \mathrm{nC} = 10^{-9}\ \mathrm{C}" />.</p>
                  </>
                ),
              },
              {
                icon: "♻️",
                title: "قانون انحفاظ الشحنة",
                body: (
                  <>
                    <p>الشحنة لا تُخلق من العدم ولا تختفي؛ هي فقط <strong>تنتقل</strong>. عند دلك البلاستيك بالصوف، كل إلكترون يكسبه البلاستيك يكون الصوف قد فقده. فلو أصبح البلاستيك <M tex="-3.2\times10^{-8}\ \mathrm{C}" /> فإن الصوف أصبح بالضبط <M tex="+3.2\times10^{-8}\ \mathrm{C}" />، والمجموع قبل وبعد = صفر.</p>
                    <p>هذا القانون من أعمق قوانين الفيزياء، ولم تُرصد له أي مخالفة حتى اليوم.</p>
                  </>
                ),
              },
            ]}
          />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="حاسبة الشحنة: من عدد الإلكترونات إلى الشحنة" icon="🧮" badge={<Badge tone="lab">تفاعلي</Badge>} tone="lab">
          <div className="mb-4 flex gap-2">
            <button type="button" onClick={() => setMode("lost")} className={`flex-1 rounded-xl px-3 py-2 text-sm font-semibold transition ${mode === "lost" ? "bg-clay-500 text-white" : "bg-orange-50 text-clay-500"}`}>الجسم فقد إلكترونات</button>
            <button type="button" onClick={() => setMode("gained")} className={`flex-1 rounded-xl px-3 py-2 text-sm font-semibold transition ${mode === "gained" ? "bg-moss-700 text-white" : "bg-moss-100 text-moss-700"}`}>الجسم اكتسب إلكترونات</button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <label className="block text-sm font-medium text-moss-900">الجزء العددي
              <input type="number" dir="ltr" value={mant} min={1} max={99} onChange={(e) => setMant(parseFloat(e.target.value) || 0)} className="num mt-1 w-full rounded-xl border border-moss-300 bg-white px-3 py-2 text-left focus:border-moss-600 focus:outline-none" />
            </label>
            <label className="block text-sm font-medium text-moss-900">الأس (قوة العشرة)
              <input type="number" dir="ltr" value={exp} min={0} max={25} onChange={(e) => setExp(parseInt(e.target.value) || 0)} className="num mt-1 w-full rounded-xl border border-moss-300 bg-white px-3 py-2 text-left focus:border-moss-600 focus:outline-none" />
            </label>
          </div>
          <div className="mt-4 rounded-2xl bg-white p-4">
            <p className="mb-2 text-sm font-semibold text-moss-700">خطوات الحل</p>
            <M display tex={`n = ${mant}\\times10^{${exp}}`} />
            <M display tex={`q = ${mode === "lost" ? "+" : "-"}\\,n\\cdot e`} />
            <M display tex={`q = ${mode === "lost" ? "+" : "-"}\\,(${mant}\\times10^{${exp}})\\times(1.6\\times10^{-19})`} />
            <M display tex={`q = ${q >= 0 ? "+" : "-"}${sci(Math.abs(q))}\\ \\mathrm{C}`} className="font-bold" />
          </div>
        </Card>

        <Card title="حاسبة عكسية: من الشحنة إلى عدد الإلكترونات" icon="🔁" badge={<Badge tone="lab">تفاعلي</Badge>} tone="lab">
          <p className="mb-3 text-sm text-moss-800">فكرة التطبيق المحلول في الكتاب (ص 76): نعرف الشحنة ونريد عدد الإلكترونات.</p>
          <div className="grid grid-cols-2 gap-4">
            <label className="block text-sm font-medium text-moss-900">الجزء العددي للشحنة
              <input type="number" dir="ltr" value={qMant} step={0.1} onChange={(e) => setQMant(parseFloat(e.target.value) || 0)} className="num mt-1 w-full rounded-xl border border-moss-300 bg-white px-3 py-2 text-left focus:border-moss-600 focus:outline-none" />
            </label>
            <label className="block text-sm font-medium text-moss-900">الأس
              <input type="number" dir="ltr" value={qExp} onChange={(e) => setQExp(parseInt(e.target.value) || 0)} className="num mt-1 w-full rounded-xl border border-moss-300 bg-white px-3 py-2 text-left focus:border-moss-600 focus:outline-none" />
            </label>
          </div>
          <div className="mt-4 rounded-2xl bg-white p-4">
            <M display tex={`q = ${qMant}\\times10^{${qExp}}\\ \\mathrm{C}`} />
            <M display tex="q = n\cdot e \;\Rightarrow\; n = \dfrac{q}{e}" />
            <M display tex={`n = \\dfrac{${qMant}\\times10^{${qExp}}}{1.6\\times10^{-19}} = ${sci(nOut, 3)}`} className="font-bold" />
            <p className="text-sm text-moss-800">أي حوالي <Num>{fmt(nOut, 2)}</Num> إلكتروناً {qIn > 0 ? "فقدها" : "اكتسبها"} الجسم.</p>
          </div>
          <Callout tone="enrich" icon="🧠" title="حيلة الحساب الذهني">
            اقسم الأعداد أولاً (<Num>8 ÷ 1.6 = 5</Num>) ثم اطرح الأسس (<Num>−7 − (−19) = +12</Num>). النتيجة <M tex="5\times10^{12}" />.
          </Callout>
        </Card>
      </div>

      <Card title="نشاط الكتاب: جرّب بنفسك" icon="✏️" badge={<Badge>نشاط · ص 76</Badge>} tone="book">
        <p className="leading-relaxed text-moss-900">احسب الشحنة التي يكتسبها جسم معتدل إذا فقد <M tex="n = 20\times10^{10}" /> إلكتروناً. (<M tex="e = 1.6\times10^{-19}\ \mathrm{C}" />)</p>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <input dir="ltr" placeholder="مثال: 3.2e-8" value={answer} onChange={(e) => { setAnswer(e.target.value); setChecked(null); }} className="num w-56 rounded-xl border border-moss-300 bg-white px-3 py-2 text-left focus:border-moss-600 focus:outline-none" />
          <span className="text-sm text-moss-700">كولوم (C)</span>
          <Button onClick={checkActivity}>تحقق من الإجابة</Button>
        </div>
        <ResultBox ok={checked}>
          {checked ? (
            <div>
              <p className="font-bold">أحسنت! 🎉 إجابة صحيحة.</p>
              <ol className="mt-2 space-y-2">
                <Step n={1}>الجسم <strong>فقد</strong> إلكترونات فشحنته موجبة: <M tex="q = +ne" /></Step>
                <Step n={2}><M tex="q = (20\times10^{10})\times(1.6\times10^{-19}) = 32\times10^{-9}" /></Step>
                <Step n={3}><M tex="q = +3.2\times10^{-8}\ \mathrm{C}" /></Step>
              </ol>
            </div>
          ) : (
            <p>ليس بعد. تذكّر: <M tex="q = n\cdot e" />، اضرب الأعداد أولاً (<Num>20 × 1.6</Num>) ثم اجمع الأسس (<Num>10 + (−19)</Num>). الجسم فقد إلكترونات فالإشارة موجبة.</p>
          )}
        </ResultBox>
      </Card>

      <Misconceptions
        items={[
          { wrong: <>«الجسم المعتدل لا يحوي أي شحنات.»</>, right: <>الجسم المعتدل يحوي أعداداً هائلة من الشحنات الموجبة والسالبة، لكنها <strong>متساوية</strong> فتُلغي بعضها.</> },
          { wrong: <>«الجسم الموجب اكتسب بروتونات.»</>, right: <>البروتونات لا تغادر النواة. الجسم الموجب <strong>فقد إلكترونات</strong>.</> },
          { wrong: <>«الدلك يصنع شحنة جديدة.»</>, right: <>الدلك ينقل إلكترونات موجودة أصلاً من مادة لأخرى (انحفاظ الشحنة).</> },
        ]}
      />

      <Card title="من الحياة الواقعية" icon="🌍" badge={<Badge tone="life">تجارب حقيقية</Badge>} tone="life">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { e: "🚪⚡", t: "صعقة مقبض الباب", d: <>عندما تمشي على سجادة ثم تلمس مقبض الباب وتشعر بـ«قرصة»، فإن جسمك كان يحمل شحنة تقارب <Num>1 μC</Num>، أي ما يعادل انتقال نحو <M tex="6\times10^{12}" /> إلكترون في جزء من الثانية!</> },
            { e: "🧥✨", t: "شرارات الكنزة الصوفية", d: <>في ليالي الشتاء الجافة، اخلع كنزة صوفية في الظلام وراقب الشرارات الصغيرة واسمع الطقطقة. هذه إلكترونات تقفز عبر الهواء لتعيد التوازن بين جسمك والكنزة.</> },
            { e: "⛽🚫", t: "لماذا نلمس السيارة قبل التزوّد بالوقود؟", d: <>الخطر الحقيقي هو الشحنة الساكنة على جسمك عند الخروج من السيارة. لمس جسم السيارة المعدني أولاً يفرّغ الشحنة بأمان قبل الإمساك بمضخة الوقود.</> },
          ].map((x) => (
            <div key={x.t} className="rounded-2xl bg-white/80 p-4">
              <p className="text-3xl">{x.e}</p>
              <h4 className="mt-2 font-bold text-moss-900">{x.t}</h4>
              <p className="mt-1 text-sm leading-relaxed text-moss-800">{x.d}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
