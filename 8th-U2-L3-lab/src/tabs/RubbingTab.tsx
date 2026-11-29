import { useEffect, useState } from "react";
import { Num } from "../components/Math";
import { Badge, Button, Callout, Card, SectionTitle, Step } from "../components/ui";
import { Charge, Defs, Tag } from "../components/svg";
import { DeepDive, KeyIdeas, Misconceptions } from "../components/Explain";

type Shape = "hair" | "rod" | "cloth" | "balloon" | "sheet";
const MATERIALS = [
  { id: "hair", name: "شعر الإنسان", emoji: "💇", rank: 0, c1: "#8b5a2b", c2: "#4a2c12", shape: "hair" as Shape },
  { id: "glass", name: "زجاج", emoji: "🥛", rank: 1, c1: "#e0f2fe", c2: "#0284c7", shape: "rod" as Shape },
  { id: "wool", name: "صوف", emoji: "🧶", rank: 2, c1: "#fde8c8", c2: "#d9a86c", shape: "cloth" as Shape },
  { id: "silk", name: "حرير", emoji: "🎀", rank: 3, c1: "#fce7f3", c2: "#f472b6", shape: "cloth" as Shape },
  { id: "paper", name: "ورق", emoji: "📄", rank: 4, c1: "#ffffff", c2: "#d4d4d8", shape: "sheet" as Shape },
  { id: "cotton", name: "قطن", emoji: "👕", rank: 5, c1: "#f8fafc", c2: "#cbd5e1", shape: "cloth" as Shape },
  { id: "amber", name: "كهرمان", emoji: "🟠", rank: 6, c1: "#fcd34d", c2: "#b45309", shape: "rod" as Shape },
  { id: "rubber", name: "مطاط (بالون)", emoji: "🎈", rank: 7, c1: "#fca5a5", c2: "#b91c1c", shape: "balloon" as Shape },
  { id: "plastic", name: "بلاستيك", emoji: "📏", rank: 8, c1: "#4b5563", c2: "#030712", shape: "rod" as Shape },
  { id: "teflon", name: "تفلون", emoji: "🍳", rank: 9, c1: "#64748b", c2: "#1e293b", shape: "rod" as Shape },
];
type Mat = (typeof MATERIALS)[number];

function MaterialShape({ m, id }: { m: Mat; id: string }) {
  const g = `url(#${id})`;
  switch (m.shape) {
    case "rod":
      return (
        <g filter="url(#fShadow)">
          <rect x="-70" y="-14" width="140" height="28" rx="14" fill={g} />
          <rect x="-60" y="-9" width="120" height="5" rx="2.5" fill="#fff" opacity="0.35" />
        </g>
      );
    case "balloon":
      return (
        <g filter="url(#fShadow)">
          <ellipse cx="0" cy="-6" rx="46" ry="56" fill={g} />
          <ellipse cx="-16" cy="-30" rx="10" ry="18" fill="#fff" opacity="0.35" />
          <path d="M-5 50 l5 8 l5 -8z" fill={m.c2} />
          <path d="M0 58 q 6 14 -4 26" fill="none" stroke="#64748b" strokeWidth="1.5" />
        </g>
      );
    case "hair":
      return (
        <g filter="url(#fShadow)">
          <circle cx="0" cy="8" r="40" fill="url(#gSkin)" />
          <path d="M-42 4 q 0 -50 42 -50 q 42 0 42 50 q -8 -26 -42 -28 q -34 2 -42 28z" fill={g} />
          {[-28, -14, 0, 14, 28].map((x) => <path key={x} d={`M${x} -34 q 3 -16 ${x > 0 ? 8 : -8} -26`} fill="none" stroke={m.c2} strokeWidth="2.5" strokeLinecap="round" />)}
          <circle cx="-14" cy="8" r="3" fill="#1f2937" />
          <circle cx="14" cy="8" r="3" fill="#1f2937" />
          <path d="M-10 24 q 10 8 20 0" fill="none" stroke="#9a4a1f" strokeWidth="2" strokeLinecap="round" />
        </g>
      );
    case "sheet":
      return (
        <g filter="url(#fShadow)">
          <path d="M-50 -60 h 80 l 20 20 v 100 h -100z" fill={g} stroke="#a1a1aa" />
          <path d="M30 -60 v 20 h 20" fill="none" stroke="#a1a1aa" />
          {[-30, -10, 10, 30].map((y) => <line key={y} x1="-36" y1={y} x2="36" y2={y} stroke="#cbd5e1" strokeWidth="2" />)}
        </g>
      );
    default:
      return (
        <g filter="url(#fShadow)">
          <path d="M-62 -34 q 20 -22 50 -12 q 34 -12 62 10 q 14 26 -4 48 q -26 18 -56 10 q -34 10 -54 -12 q -14 -24 2 -44z" fill={g} stroke={m.c2} strokeWidth="1.2" />
          {[[-30, -8], [-8, 12], [14, -10], [32, 10], [-20, 20], [8, 28]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r="4" fill="none" stroke={m.c2} strokeWidth="1.2" opacity="0.5" />)}
        </g>
      );
  }
}

function RubScene({ a, b, rubbed, progress }: { a: Mat; b: Mat; rubbed: boolean; progress: number }) {
  const donor = a.rank < b.rank ? a : b;
  const leftIsDonor = donor === a;
  const strength = Math.abs(a.rank - b.rank);
  const n = Math.min(6, Math.max(1, strength));
  const transferred = Math.round(progress * n);
  const done = rubbed && progress >= 1;
  const rubbing = rubbed && progress < 1;
  const rubX = rubbing ? Math.sin(progress * Math.PI * 10) * 12 : 0;
  const slots = [[-34, -18], [0, -18], [34, -18], [-34, 18], [0, 18], [34, 18]];
  return (
    <svg viewBox="0 0 480 300" className="w-full" role="img" aria-label="محاكاة الدلك وانتقال الإلكترونات">
      <Defs />
      <defs>
        <linearGradient id="mA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a.c1} /><stop offset="1" stopColor={a.c2} /></linearGradient>
        <linearGradient id="mB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={b.c1} /><stop offset="1" stopColor={b.c2} /></linearGradient>
      </defs>
      <rect width="480" height="300" fill="url(#pGrid)" opacity="0.5" />
      {/* objects */}
      <g style={{ transition: "transform .3s", transform: `translate(${(rubbing ? 170 : 120) + rubX}px, 130px)` }}>
        <MaterialShape m={a} id="mA" />
      </g>
      <g style={{ transition: "transform .3s", transform: `translate(${(rubbing ? 290 : 360) - rubX}px, 130px)` }}>
        <MaterialShape m={b} id="mB" />
      </g>
      {/* charge pair panels (microscopic view) */}
      {[a, b].map((m, idx) => {
        const isDonor = m === donor;
        const lost = isDonor ? transferred : 0;
        const gained = !isDonor ? transferred : 0;
        const px = idx === 0 ? 120 : 360;
        return (
          <g key={m.id} transform={`translate(${px} 238)`}>
            <rect x="-62" y="-32" width="124" height="64" rx="12" fill="#fff" stroke="#c3dfca" />
            {slots.map(([sx, sy], i) => (
              <g key={i}>
                <Charge x={sx - 7} y={sy} sign="+" r={6} />
                {!(isDonor && i < lost) && <Charge x={sx + 7} y={sy} sign="-" r={6} />}
              </g>
            ))}
            {Array.from({ length: gained }).map((_, i) => <Charge key={`g${i}`} x={-50 + i * 17} y={34 - 6} sign="-" r={6} />)}
            <text x="0" y="-38" textAnchor="middle" fontSize="10" fill="#2b593d" fontFamily="IBM Plex Sans Arabic">مكبّر مجهري: {m.name}</text>
          </g>
        );
      })}
      {/* electrons flying */}
      {rubbing &&
        Array.from({ length: n }).map((_, i) => {
          const t = Math.min(1, Math.max(0, progress * n - i));
          if (t <= 0 || t >= 1) return null;
          const fromX = leftIsDonor ? 120 : 360;
          const toX = leftIsDonor ? 360 : 120;
          const x = fromX + (toX - fromX) * t;
          const y = 238 - Math.sin(t * Math.PI) * 60;
          return (
            <g key={i} filter="url(#fGlow)">
              <Charge x={x} y={y} sign="-" r={8} />
            </g>
          );
        })}
      {/* hand + sparks while rubbing */}
      {rubbing && (
        <g>
          <g style={{ transform: `translate(${230 + rubX * 1.5}px, 40px)` }}>
            <path d="M0 30 q0 -22 10 -22 q10 0 10 22 v22 q12 -4 20 4 q8 8 2 22 q-6 12 -20 14 h-20 q-12 -2 -12 -16 v-26 q0 -8 10 -8z" fill="url(#gSkin)" stroke="#c9733f" filter="url(#fSoft)" />
          </g>
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${225 + i * 10} 118 l 4 -8 l 3 8 l -4 7z`} fill="#fde047" className="animate-spark" style={{ animationDelay: `${i * 0.15}s` }} />
          ))}
          <Tag x={240} y={26} size={11} fill="#c9733f">دلك…</Tag>
        </g>
      )}
      {/* result tags */}
      {done && (
        <g className="animate-fade-in">
          <Tag x={120} y={60} size={12} fill={leftIsDonor ? "#c9733f" : "#356f4a"}>{leftIsDonor ? "أصبح موجباً (+)" : "أصبح سالباً (−)"}</Tag>
          <Tag x={360} y={60} size={12} fill={leftIsDonor ? "#356f4a" : "#c9733f"}>{leftIsDonor ? "أصبح سالباً (−)" : "أصبح موجباً (+)"}</Tag>
          <Tag x={240} y={292} size={10} fill="#1f3b2b">{`انتقل ${n === 1 ? "إلكترون واحد" : n + " إلكترونات"} (تمثيلياً) من ${donor.name} إلى ${donor === a ? b.name : a.name}`}</Tag>
        </g>
      )}
      {!rubbed && (
        <g>
          <Tag x={120} y={60} size={11} fill="#64748b">معتدل</Tag>
          <Tag x={360} y={60} size={11} fill="#64748b">معتدل</Tag>
        </g>
      )}
    </svg>
  );
}

function PaperBits({ charged }: { charged: boolean }) {
  return (
    <svg viewBox="0 0 320 170" className="w-full" role="img" aria-label="قصاصات الورق والساق">
      <Defs />
      <rect x="0" y="130" width="320" height="40" fill="url(#gWood)" />
      <rect x="0" y="126" width="320" height="6" fill="#c89a63" />
      <g style={{ transform: charged ? "translate(0,0)" : "translate(0,-10px)", transition: "transform .4s" }} filter="url(#fShadow)">
        <rect x="100" y="18" width="120" height="18" rx="9" fill="url(#gPlastic)" />
        <rect x="108" y="21" width="104" height="4" rx="2" fill="#fff" opacity="0.15" />
        {charged && [122, 142, 162, 182, 202].map((x) => <Charge key={x} x={x} y={27} sign="-" r={5.5} />)}
      </g>
      {[50, 90, 125, 160, 195, 230, 270].map((x, i) => {
        const near = Math.abs(x - 160) < 60;
        const lift = charged && near ? 78 - Math.abs(160 - x) * 0.7 : 0;
        const rot = ((i * 37) % 60) - 30;
        return (
          <g key={x} style={{ transform: `translate(${x}px, ${124 - lift}px) rotate(${lift > 0 ? rot : (i % 3) * 6 - 6}deg)`, transition: `transform .7s ${i * 0.07}s cubic-bezier(.34,1.3,.64,1)` }}>
            <rect x="-10" y="-6" width="20" height="12" fill="#fff" stroke="#9ca3af" strokeWidth="0.8" filter="url(#fSoft)" />
            {lift > 0 && (
              <>
                <Charge x={0} y={-10} sign="+" r={4} />
                <Charge x={0} y={10} sign="-" r={4} />
              </>
            )}
          </g>
        );
      })}
      <Tag x={160} y={160} size={10} fill={charged ? "#356f4a" : "#64748b"}>{charged ? "الساق المدلوكة تجذب القصاصات الخفيفة (استقطاب)" : "الساق غير المدلوكة: لا شيء يحدث"}</Tag>
    </svg>
  );
}

export default function RubbingTab() {
  const [aId, setAId] = useState("plastic");
  const [bId, setBId] = useState("wool");
  const [rubbed, setRubbed] = useState(false);
  const [progress, setProgress] = useState(0);
  const [paperCharged, setPaperCharged] = useState(true);
  const a = MATERIALS.find((m) => m.id === aId)!;
  const b = MATERIALS.find((m) => m.id === bId)!;
  const same = aId === bId;

  useEffect(() => {
    if (!rubbed) return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 2600);
      setProgress(p);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [rubbed]);
  const reset = () => { setRubbed(false); setProgress(0); };
  const pick = (x: string, y: string) => { setAId(x); setBId(y); reset(); };

  return (
    <div className="space-y-6">
      <SectionTitle
        kicker="الفكرة الثالثة"
        title="التكهرب بالدلك: عندما تُهاجر الإلكترونات"
        description="الدلك لا «يصنع» شحنات، بل ينقل إلكترونات من مادة إلى أخرى. المادة التي تمسك بإلكتروناتها بقوة أكبر تسرق إلكترونات من الأخرى!"
      />
      <KeyIdeas
        items={[
          <>يحدث بين <strong>عازلين مختلفين</strong>؛ تنتقل إلكترونات من أحدهما إلى الآخر.</>,
          <>المادة التي تفقد إلكترونات تصبح موجبة، والتي تكتسبها تصبح سالبة، <strong>بالمقدار نفسه</strong>.</>,
          <>الشحنة تبقى <strong>ساكنة</strong> على الطرف المدلوك لأن العازل لا يسمح بحركتها.</>,
          <>الجسم المدلوك يجذب الأجسام الخفيفة المعتدلة (قصاصات الورق) بالتأثير.</>,
        ]}
      />

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3" title="مختبر الدلك: اختر مادتين وادلكهما" icon="🧤" badge={<Badge tone="lab">محاكاة تفاعلية</Badge>} tone="lab">
          <div className="grid grid-cols-2 gap-3">
            {[{ v: aId, set: (x: string) => { setAId(x); reset(); }, l: "المادة الأولى" }, { v: bId, set: (x: string) => { setBId(x); reset(); }, l: "المادة الثانية" }].map((s) => (
              <label key={s.l} className="text-sm font-semibold text-moss-900">{s.l}
                <select value={s.v} onChange={(e) => s.set(e.target.value)} className="mt-1 w-full rounded-xl border border-moss-300 bg-white px-3 py-2 text-moss-900 focus:border-moss-600 focus:outline-none">
                  {MATERIALS.map((m) => <option key={m.id} value={m.id}>{m.emoji} {m.name}</option>)}
                </select>
              </label>
            ))}
          </div>
          <div className="mt-3 rounded-2xl bg-white p-2">
            {same ? (
              <div className="p-10 text-center text-moss-700">
                <p className="text-4xl">🤷</p>
                <p className="mt-2 text-sm">دلك مادة بنفسها لا ينقل إلكترونات بشكل صافٍ؛ المادتان تمسكان بالإلكترونات بالقوة نفسها. اختر مادتين مختلفتين!</p>
              </div>
            ) : (
              <RubScene a={a} b={b} rubbed={rubbed} progress={progress} />
            )}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button onClick={() => { reset(); setTimeout(() => setRubbed(true), 20); }} disabled={same}>✋ ادلك المادتين</Button>
            <Button variant="soft" onClick={reset}>إعادة</Button>
            <Button variant="ghost" onClick={() => pick("plastic", "wool")}>تجربة الكتاب: بلاستيك + صوف</Button>
            <Button variant="ghost" onClick={() => pick("glass", "silk")}>زجاج + حرير</Button>
            <Button variant="ghost" onClick={() => pick("rubber", "hair")}>بالون + شعر</Button>
          </div>
          {rubbed && progress >= 1 && !same && (
            <Callout tone="enrich" icon="🧠" title="التفسير">
              مادة <strong>{a.rank < b.rank ? b.name : a.name}</strong> تجذب الإلكترونات بقوة أكبر، فسحبت إلكترونات من <strong>{a.rank < b.rank ? a.name : b.name}</strong> أثناء الدلك. النتيجة: الأولى أصبحت <strong>سالبة</strong> (زيادة إلكترونات) والثانية <strong>موجبة</strong> (نقص إلكترونات) بالمقدار نفسه. كلما تباعدت المادتان في السلسلة كانت الشحنة الناتجة أكبر.
            </Callout>
          )}
        </Card>

        <div className="space-y-6 lg:col-span-2">
          <Card title="السلسلة الكهروساكنة" icon="📊" badge={<Badge tone="enrich">إثراء علمي</Badge>} tone="enrich">
            <p className="mb-3 text-sm text-moss-800">ترتيب المواد حسب ميلها لفقد الإلكترونات. عند دلك أي مادتين: الأعلى تصبح <span className="font-bold text-clay-500">موجبة</span> والأدنى <span className="font-bold text-moss-700">سالبة</span>.</p>
            <ol className="relative space-y-1.5 border-s-2 border-dashed border-moss-300 ps-4">
              {MATERIALS.map((m, i) => {
                const active = m.id === aId || m.id === bId;
                const hue = i / (MATERIALS.length - 1);
                return (
                  <li key={m.id} className={`flex items-center justify-between rounded-xl px-3 py-1.5 text-sm transition ${active ? "bg-moss-700 text-white shadow" : "bg-white/70 text-moss-900"}`}>
                    <span>{m.emoji} {m.name}</span>
                    <span className="h-3 w-10 rounded-full" style={{ background: `linear-gradient(90deg, rgba(201,115,63,${1 - hue}), rgba(53,111,74,${hue}))` }} />
                  </li>
                );
              })}
            </ol>
            <div className="mt-2 flex justify-between text-xs font-bold"><span className="text-clay-500">يفقد إلكترونات (+)</span><span className="text-moss-700">يكتسب إلكترونات (−)</span></div>
          </Card>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="تجربة الكتاب: أجرّب وأستنتج" icon="📖" badge={<Badge>ص 75</Badge>} tone="book">
          <p className="text-sm text-moss-800"><strong>أدوات التجربة:</strong> حقيبة الكهرباء الساكنة. (في كل تجارب الكهرباء الساكنة تُستخدم الأدوات بالحالة الجافة).</p>
          <ol className="mt-3 space-y-2">
            <Step n={1}>أقرّب ساق البلاستيك من قرص الكاشف الكهربائي → <em>لا تنفرج الوريقتان</em>.</Step>
            <Step n={2}>أقرّب طرف ساق البلاستيك من قصاصات الورق → <em>لا تنجذب</em>.</Step>
            <Step n={3}>أدلك طرف الساق بقطعة الصوف ثم أقرّبه من قرص الكاشف → <em>تنفرج الوريقتان</em>.</Step>
            <Step n={4}>أقرّب طرف الساق المدلوك من قصاصات الورق → <em>تنجذب القصاصات</em>.</Step>
          </ol>
          <div className="mt-4 rounded-2xl bg-white p-2">
            <PaperBits charged={paperCharged} />
            <div className="flex justify-center gap-2 p-2">
              <Button variant={paperCharged ? "ghost" : "primary"} onClick={() => setPaperCharged(false)}>قبل الدلك</Button>
              <Button variant={paperCharged ? "primary" : "ghost"} onClick={() => setPaperCharged(true)}>بعد الدلك</Button>
            </div>
          </div>
          <Callout tone="book" icon="✅" title="أستنتج">
            <ul className="list-disc space-y-1 ps-5">
              <li>تكتسب المواد العازلة خاصية جذب الأجسام الخفيفة عند دلك بعضها ببعض.</li>
              <li>عند دلك مادتين مختلفتين ينتقل عدد من الإلكترونات من إحداهما إلى الأخرى: المادة التي تفقد إلكترونات تكتسب شحنة موجبة، والتي تكتسبها تصبح سالبة، وهذا ما يُسمّى بالتكهرب.</li>
              <li>تبقى الشحنات ساكنة على الطرف المدلوك للمادة العازلة.</li>
            </ul>
          </Callout>
        </Card>

        <DeepDive
          sections={[
            {
              icon: "🔬",
              title: "ما الذي يحدث فعلاً عند الدلك؟ (ليس الاحتكاك بحدّ ذاته!)",
              body: (
                <>
                  <p>السرّ ليس في «الحرارة» ولا في «الخدش». عندما تتلامس مادتان مختلفتان بشكل وثيق، تتداخل السحب الإلكترونية لذرات سطحيهما، وتقفز بعض الإلكترونات من المادة التي ترتبط فيها بشكل أضعف إلى المادة التي تجذبها بقوة أكبر (نقول إن لها <strong>أُلفة إلكترونية</strong> أعلى).</p>
                  <p>دور الدلك هو <strong>زيادة مساحة التلامس الحقيقية</strong> آلاف المرات وتكرار عمليات التلامس والفصل، فيتراكم عدد كبير من الإلكترونات المنقولة. ولهذا تسمّى الظاهرة علمياً «التكهرب بالتلامس والفصل».</p>
                  <p>أثناء الفصل، لا تعود الإلكترونات إلى مكانها لأن المادتين عازلتان: لا طريق للإلكترونات كي تتحرك، فتبقى حيث استقرّت.</p>
                </>
              ),
            },
            {
              icon: "📍",
              title: "لماذا تبقى الشحنة على الطرف المدلوك فقط؟",
              body: (
                <>
                  <p>في <strong>العازل</strong> كل إلكترون مرتبط بذرته ولا يستطيع الانتقال إلى الذرة المجاورة. فإذا كسبت ذرات الطرف المدلوك إلكترونات، بقيت هناك ولم «تنتشر» على طول الساق. لذلك يقول الكتاب إن الشحنات <strong>ساكنة</strong> — ومن هنا اسم «الكهرباء الساكنة».</p>
                  <p>قارن مع <strong>الناقل</strong> (المعدن): فيه إلكترونات حرّة تتجوّل بين الذرات، فأي شحنة تُضاف تتوزّع فوراً على كامل سطحه الخارجي.</p>
                  <p>جرّب: ادلك طرف المسطرة فقط، ثم قرّب الطرف الآخر غير المدلوك من قصاصات الورق — لن تنجذب!</p>
                </>
              ),
            },
            {
              icon: "🧲",
              title: "لماذا تنجذب قصاصات الورق المعتدلة؟",
              body: (
                <>
                  <p>القصاصة شحنتها الكلية صفر، لكن عندما تقترب الساق السالبة تحدث <strong>إعادة توزيع</strong>: تبتعد إلكترونات ذرات الورق قليلاً عن الساق، فيصبح وجه القصاصة القريب موجباً والبعيد سالباً (نسمّي ذلك <strong>استقطاباً</strong> أو تكهرباً بالتأثير).</p>
                  <p>الوجه الموجب القريب يُجذب، والوجه السالب البعيد يُدفع. لكن القريب أقرب! وبما أن قوة كولوم تضعف مع مربع المسافة، فإن الجذب يتغلّب على الدفع، وتكون المحصّلة <strong>جذباً</strong>. القصاصة خفيفة فترتفع.</p>
                  <p>وقد تلاحظ أن بعض القصاصات تقفز بعيداً بعد أن تلمس الساق: لأنها حينها اكتسبت شحنة مماثلة باللمس فتنافرت!</p>
                </>
              ),
            },
            {
              icon: "💧",
              title: "لماذا تفشل التجربة في الجو الرطب؟",
              body: (
                <>
                  <p>بخار الماء في الهواء يترسّب كطبقة رقيقة جداً على سطوح الأجسام. الماء (خاصة مع الشوائب) ناقل ضعيف، فتجد الشحنات طريقاً تتسرّب عبره إلى الهواء والأرض خلال ثوانٍ. في الأيام الجافة أو داخل الغرف المدفّأة شتاءً تبقى الشحنات لدقائق — ولهذا تكثر «صعقات» الشتاء.</p>
                </>
              ),
            },
            {
              icon: "🥄",
              title: "هل يمكن تكهرب ناقل (معدن) بالدلك؟",
              body: (
                <>
                  <p>نعم، بشرط <strong>عزله عن الأرض</strong>. إذا أمسكت ملعقة معدنية بيدك ودلكتها، فالإلكترونات التي تكسبها تجد طريقاً عبر يدك وجسمك إلى الأرض فوراً فلا يبقى شيء. أمّا إذا أمسكتها بمقبض بلاستيكي سميك ودلكتها بالفرو، فإنها تحتفظ بشحنتها (وتتوزّع على كامل سطحها). هذا هو جواب السؤال الثالث من «أختبر نفسي» ص 84.</p>
                </>
              ),
            },
          ]}
        />
      </div>

      <Misconceptions
        items={[
          { wrong: <>«الاحتكاك يولّد الكهرباء بسبب الحرارة.»</>, right: <>الحرارة ليست السبب؛ السبب هو انتقال إلكترونات عند التلامس الوثيق بين مادتين ذات أُلفة إلكترونية مختلفة.</> },
          { wrong: <>«البلاستيك دائماً يصبح سالباً.»</>, right: <>الإشارة تعتمد على <strong>الشريك</strong>: البلاستيك سالب مع الصوف، لكنه موجب مع التفلون!</> },
          { wrong: <>«بعد الدلك تكون إحدى المادتين مشحونة والأخرى معتدلة.»</>, right: <>كلتاهما مشحونتان بشحنتين متساويتين في المقدار ومتعاكستين في الإشارة.</> },
        ]}
      />

      <Card title="من الحياة الواقعية" icon="🌍" badge={<Badge tone="life">تجارب حقيقية</Badge>} tone="life">
        <div className="grid gap-4 md:grid-cols-4">
          {[
            { e: "🎈", t: "البالون والجدار", d: <>ادلك بالوناً بشعرك وألصقه بالجدار؛ سيبقى معلّقاً دقائق! البالون سالب والجدار يُستقطب فينجذب. وزن البالون نحو <Num>0.03 N</Num> فقط، فقوة كهربائية صغيرة تكفي.</> },
            { e: "🚿", t: "ثني خيط الماء", d: <>افتح الصنبور بخيط رفيع، ادلك مشطاً بلاستيكياً بشعرك وقرّبه: ينحني خيط الماء نحو المشط لأن جزيئات الماء قطبية وتُستقطب.</> },
            { e: "🖨️", t: "آلة التصوير والطابعة الليزرية", d: <>تُشحن أسطوانة بشحنة ساكنة، ثم يُمحى الشحن بالضوء إلا حيث النص، فيلتصق مسحوق الحبر بالمناطق المشحونة فقط ثم يُنقل للورق ويُثبّت بالحرارة.</> },
            { e: "🏭", t: "مرشّحات الدخان", d: <>المرسّبات الكهروساكنة تشحن جسيمات الدخان ثم تجذبها إلى صفائح مشحونة بعكسها، فتخرج المداخن أنظف بنسبة تتجاوز <Num>99%</Num>.</> },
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
