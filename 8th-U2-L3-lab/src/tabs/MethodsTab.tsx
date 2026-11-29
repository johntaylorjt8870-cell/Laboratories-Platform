import { useState } from "react";
import { M, Num } from "../components/Math";
import { Badge, Button, Callout, Card, SectionTitle } from "../components/ui";
import { Charge, Cloth, Defs, Electroscope, Finger, Rod, Tag } from "../components/svg";
import { DeepDive, KeyIdeas, Misconceptions } from "../components/Explain";

type Frame = {
  title: string;
  observe: string;
  explain: string;
  rod: "none" | "near" | "touchSphere" | "nearDisk";
  finger: boolean;
  wire?: boolean;
  flow?: "toScope" | "fromRod" | "toGround" | null;
  sphere: "neutral" | "neg" | "polarized";
  leaves: number;
  leafSign: "+" | "-" | "0";
  diskSign: "+" | "-" | "0";
  showSphere: boolean;
};

const CONTACT: Frame[] = [
  { title: "الكرة المعدنية المعتدلة تلامس قرص الكاشف بسلك ناقل", observe: "لا تنفرج الوريقتان.", explain: "الكرة معتدلة: عدد إلكتروناتها يساوي عدد بروتوناتها، فلا شحنة صافية تنتقل عبر السلك إلى الكاشف. هذه خطوة «شاهد» تثبت أن السلك والكرة وحدهما لا يسبّبان شيئاً.", rod: "none", finger: false, wire: true, flow: null, sphere: "neutral", leaves: 0, leafSign: "0", diskSign: "0", showSphere: true },
  { title: "ندلك ساق البلاستيك بالصوف ونجعلها تلامس الكرة", observe: "تنتقل إلكترونات من الساق إلى الكرة.", explain: "الساق سالبة (فائض إلكترونات). عند الملامسة تقفز بعض الإلكترونات الزائدة إلى الكرة الناقلة، ولأنها ناقلة تتوزّع الإلكترونات فوراً على كامل سطحها الخارجي. الكرة الآن سالبة.", rod: "touchSphere", finger: false, flow: "fromRod", sphere: "neg", leaves: 0, leafSign: "0", diskSign: "0", showSphere: true },
  { title: "نُبعد الساق عن الكرة", observe: "تبقى الكرة محتفظة بشحنتها السالبة.", explain: "الكرة محمولة على حامل عازل، فلا طريق للإلكترونات الزائدة كي تهرب إلى الأرض. الشحنة «ساكنة» على الكرة ما دام الهواء جافاً.", rod: "none", finger: false, flow: null, sphere: "neg", leaves: 0, leafSign: "0", diskSign: "0", showSphere: true },
  { title: "نصل الكرة بقرص الكاشف بالسلك من جديد", observe: "تنفرج الوريقتان، وتبقيان منفرجتين بعد فصل السلك!", explain: "الكرة والسلك والكاشف صاروا ناقلاً واحداً، فتوزّعت الإلكترونات الزائدة عليهم جميعاً: وصل جزء منها إلى الوريقتين فأصبحتا سالبتين وتنافرتا. الكاشف اكتسب شحنة من النوع نفسه (سالبة). هذا هو التكهرب باللمس: انتقال فعلي للشحنات.", rod: "none", finger: false, wire: true, flow: "toScope", sphere: "neg", leaves: 30, leafSign: "-", diskSign: "-", showSphere: true },
];

const INDUCTION: Frame[] = [
  { title: "نقرّب الساق السالبة من قرص الكاشف دون ملامسة", observe: "تنفرج الوريقتان.", explain: "الساق السالبة تدفع الإلكترونات الحرة في الكاشف بعيداً عنها: تتجمّع في الوريقتين (فتصبحان سالبتين وتتنافران)، ويصبح القرص موجباً. الشحنة الكلية للكاشف ما زالت صفراً؛ فقط أُعيد توزيعها.", rod: "nearDisk", finger: false, sphere: "neutral", leaves: 30, leafSign: "-", diskSign: "+", showSphere: false },
  { title: "نُبعد الساق", observe: "تعود الوريقتان للانطباق.", explain: "زال المؤثر فعادت الإلكترونات إلى توزيعها الطبيعي المنتظم. لم تنتقل أي شحنة بين الساق والكاشف. هذا الفرق الأهم عن اللمس: التأثير وحده لا يُبقي شحنة.", rod: "none", finger: false, sphere: "neutral", leaves: 0, leafSign: "0", diskSign: "0", showSphere: false },
  { title: "نقرّب الساق ثم نلمس القرص بطرف الإصبع", observe: "تنطبق الوريقتان رغم وجود الساق!", explain: "الإصبع (وجسمك والأرض) يفتح طريقاً للإلكترونات المدفوعة: تهرب من الوريقتين إلى الأرض عبر إصبعك. يبقى في الكاشف نقص إلكترونات (شحنة موجبة) محتجز في القرص بجذب الساق السالبة له.", rod: "nearDisk", finger: true, flow: "toGround", sphere: "neutral", leaves: 0, leafSign: "0", diskSign: "+", showSphere: false },
  { title: "نُبعد الإصبع أولاً ثم الساق", observe: "تنفرج الوريقتان من جديد وتبقيان منفرجتين!", explain: "بعد إبعاد الإصبع لا سبيل لعودة الإلكترونات. وبإبعاد الساق تتوزّع الشحنة الموجبة (نقص الإلكترونات) على الكاشف كله فتنفرج الوريقتان. الكاشف الآن مشحون موجباً: مخالف لشحنة الساق! هذا جواب نشاط ص 80: كيف نشحن الكاشف موجباً؟", rod: "none", finger: false, sphere: "neutral", leaves: 30, leafSign: "+", diskSign: "+", showSphere: false },
];

function Scene({ f }: { f: Frame }) {
  const SX = 90, SY = 120, R = 34;
  const scopeX = 290;
  const wirePath = `M${SX + R - 2} ${SY - 4} Q 190 60 ${scopeX - 48} 96`;
  const rodPos = f.rod === "touchSphere" ? { x: 150, y: 60, a: -35 } : f.rod === "nearDisk" ? { x: 330, y: 30, a: -28 } : { x: 460, y: -60, a: -28 };
  const sphereBeads = () => {
    if (f.sphere === "neutral") return null;
    return Array.from({ length: 10 }).map((_, i) => {
      const t = (i / 10) * Math.PI * 2;
      return <Charge key={i} x={SX + Math.cos(t) * (R - 8)} y={SY + Math.sin(t) * (R - 8)} sign="-" r={4.8} />;
    });
  };
  return (
    <svg viewBox="0 0 440 320" className="w-full" role="img" aria-label="مشهد التكهرب">
      <Defs />
      <rect width="440" height="320" fill="url(#pGrid)" opacity="0.5" />
      <rect x="0" y="296" width="440" height="24" fill="#dcc795" opacity="0.6" />
      {/* Electroscope */}
      <Electroscope x={scopeX} y={16} scale={0.9} leaves={f.leaves} diskSign={f.diskSign} leafSign={f.leafSign} />
      {/* Sphere on insulating stand */}
      {f.showSphere && (
        <g>
          <rect x={SX - 5} y={SY + R - 4} width="10" height={296 - (SY + R - 4)} fill="#e5e7eb" stroke="#9ca3af" />
          <rect x={SX - 30} y="288" width="60" height="10" rx="3" fill="url(#gWood)" />
          <Tag x={SX} y={280} size={9} fill="#64748b">حامل عازل</Tag>
          <circle cx={SX} cy={SY} r={R} fill="url(#gSteel)" stroke="#475569" filter="url(#fShadow)" />
          <ellipse cx={SX - 10} cy={SY - 12} rx="10" ry="6" fill="#fff" opacity="0.6" />
          {sphereBeads()}
          <Tag x={SX} y={SY + R + 22} size={9} fill="#2b593d">كرة معدنية</Tag>
          {f.wire && (
            <g>
              <path d={wirePath} stroke="url(#gCopper)" strokeWidth="3.5" fill="none" strokeLinecap="round" />
              {f.flow === "toScope" && [0, 0.4, 0.8].map((t) => (
                <circle key={t} r="5" fill="url(#gNeg)" stroke="#0f2118" strokeWidth="0.5">
                  <animateMotion dur="1.4s" repeatCount="indefinite" path={wirePath} begin={`${t}s`} />
                </circle>
              ))}
              <Tag x={190} y={48} size={9} fill="#b45309">سلك ناقل</Tag>
            </g>
          )}
        </g>
      )}
      {/* electrons jumping from rod to sphere */}
      {f.flow === "fromRod" && [0, 0.5].map((t) => (
        <circle key={t} r="5" fill="url(#gNeg)" stroke="#0f2118" strokeWidth="0.5">
          <animateMotion dur="1.1s" repeatCount="indefinite" path={`M118 86 Q 100 92 ${SX + 10} ${SY - 10}`} begin={`${t}s`} />
        </circle>
      ))}
      {/* finger */}
      {f.finger && (
        <g className="animate-fade-in">
          <Finger x={340} y={120} rotate={-60} />
          <Tag x={395} y={160} size={9} fill="#c9733f">إصبع (تأريض)</Tag>
          {f.flow === "toGround" && [0, 0.35, 0.7].map((t) => (
            <circle key={t} r="4.5" fill="url(#gNeg)" stroke="#0f2118" strokeWidth="0.5">
              <animateMotion dur="1.2s" repeatCount="indefinite" path="M290 210 L 290 110 L 335 100 L 380 140" begin={`${t}s`} />
            </circle>
          ))}
        </g>
      )}
      {/* rod + wool */}
      <g style={{ transition: "transform .6s", transform: `translate(${rodPos.x}px, ${rodPos.y}px)` }}>
        <Rod x={0} y={0} angle={rodPos.a} kind="plastic" sign="-" length={140} />
        {f.rod !== "none" && <Cloth x={64} y={-46} kind="wool" />}
      </g>
    </svg>
  );
}

function StoryPlayer({ frames, color }: { frames: Frame[]; color: string }) {
  const [i, setI] = useState(0);
  const f = frames[i];
  return (
    <div>
      <div className="mb-3 flex items-center gap-2">
        {frames.map((_, k) => <button key={k} type="button" onClick={() => setI(k)} className={`h-2.5 flex-1 rounded-full transition ${k <= i ? color : "bg-moss-100"}`} aria-label={`الخطوة ${k + 1}`} />)}
      </div>
      <div className="rounded-2xl bg-white p-2"><Scene f={f} /></div>
      <div className="mt-3 rounded-2xl border border-moss-200 bg-white/80 p-4">
        <p className="text-xs font-bold text-moss-600">الخطوة <Num>{i + 1}</Num> من <Num>{frames.length}</Num></p>
        <h4 className="mt-1 font-bold text-moss-900">{f.title}</h4>
        <p className="mt-2 text-sm text-moss-800"><strong>👁️ ماذا ألاحظ؟</strong> {f.observe}</p>
        <p className="mt-1 text-sm leading-relaxed text-moss-800"><strong>🧠 التفسير:</strong> {f.explain}</p>
      </div>
      <div className="mt-3 flex justify-between">
        <Button variant="ghost" onClick={() => setI((v) => Math.max(0, v - 1))} disabled={i === 0}>→ السابق</Button>
        <Button onClick={() => setI((v) => Math.min(frames.length - 1, v + 1))} disabled={i === frames.length - 1}>التالي ←</Button>
      </div>
    </div>
  );
}

function PolarizedSphere() {
  return (
    <svg viewBox="0 0 320 150" className="w-full" role="img" aria-label="ناقل مستقطب بالتأثير">
      <Defs />
      <Rod x={60} y={70} angle={0} kind="plastic" sign="-" length={110} />
      <circle cx="220" cy="72" r="46" fill="url(#gSteel)" stroke="#475569" filter="url(#fShadow)" />
      {[-24, -8, 8, 24].map((dy) => <Charge key={`p${dy}`} x={186} y={72 + dy} sign="+" r={6} />)}
      {[-24, -8, 8, 24].map((dy) => <Charge key={`n${dy}`} x={254} y={72 + dy} sign="-" r={6} />)}
      <Tag x={186} y={132} size={9} fill="#c9733f">الطرف القريب: مخالف</Tag>
      <Tag x={262} y={132} size={9} fill="#356f4a">الطرف البعيد: مماثل</Tag>
      <Tag x={60} y={28} size={9} fill="#1f3b2b">جسم مؤثر (سالب)</Tag>
      <Tag x={220} y={18} size={9} fill="#64748b">الشحنة الكلية = صفر</Tag>
    </svg>
  );
}

export default function MethodsTab() {
  const [method, setMethod] = useState<"contact" | "induction">("contact");
  return (
    <div className="space-y-6">
      <SectionTitle
        kicker="الفكرة الخامسة"
        title="طرق التكهرب: باللمس وبالتأثير"
        description="عرفنا الدلك. لكن كيف يتكهرب جسم لم يُدلك أصلاً؟ إمّا بلمس جسم مشحون (فتنتقل الشحنة إليه)، أو بمجرّد الاقتراب منه (فتُعاد توزيع شحناته)."
      />
      <KeyIdeas
        items={[
          <><strong>اللمس:</strong> انتقال فعلي للشحنات ⇒ شحنة <strong>مماثلة</strong> للجسم المشحون.</>,
          <><strong>التأثير:</strong> إعادة توزيع داخل الناقل دون انتقال ⇒ القريب مخالف والبعيد مماثل.</>,
          <>التأثير مؤقت يزول بإبعاد المؤثر، إلا إذا أرّضنا الجسم ثم أبعدنا الإصبع قبل المؤثر.</>,
          <>قاعدة الحفظ: «اللمس يُعطي مثله، والتأثير (مع التأريض) يُعطي عكسه».</>,
        ]}
      />

      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => setMethod("contact")} className={`rounded-2xl px-5 py-3 font-bold transition ${method === "contact" ? "bg-moss-700 text-white shadow-lg" : "border border-moss-200 bg-white text-moss-800"}`}>🤝 التكهرب باللمس</button>
        <button type="button" onClick={() => setMethod("induction")} className={`rounded-2xl px-5 py-3 font-bold transition ${method === "induction" ? "bg-moss-700 text-white shadow-lg" : "border border-moss-200 bg-white text-moss-800"}`}>🧲 التكهرب بالتأثير</button>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3" title={method === "contact" ? "قصة التكهرب باللمس (تجربة الكتاب ص 78)" : "قصة التكهرب بالتأثير (تجربة الكتاب ص 79)"} icon="🎬" badge={<Badge tone="lab">محاكاة خطوة بخطوة</Badge>} tone="lab">
          {method === "contact" ? <StoryPlayer key="c" frames={CONTACT} color="bg-moss-600" /> : <StoryPlayer key="i" frames={INDUCTION} color="bg-emerald-600" />}
        </Card>

        <div className="space-y-6 lg:col-span-2">
          {method === "contact" ? (
            <Card title="من الكتاب: أستنتج" icon="📖" badge={<Badge>ص 78</Badge>} tone="book">
              <ul className="list-disc space-y-2 ps-5 text-moss-900">
                <li>يتكهرب الجسم غير المشحون عندما يلامسه جسم مشحون كهربائياً، نتيجة انتقال بعض الشحنات الكهربائية بينهما.</li>
                <li>التكهرب باللمس يُكسب غير المشحون شحنة <strong>مماثلة بالنوع</strong> لشحنة الجسم المشحون.</li>
              </ul>
              <Callout tone="enrich" icon="➗" title="إثراء: كيف تتقاسم الكرتان الشحنة؟">
                إذا لامست كرة معدنية مشحونة بـ <M tex="-8\ \mu\mathrm{C}" /> كرة أخرى مماثلة لها بالحجم ومعتدلة، تتوزّع الشحنة بالتساوي: <M tex="q = \frac{-8 + 0}{2} = -4\ \mu\mathrm{C}" /> لكل كرة. المجموع محفوظ دائماً.
              </Callout>
            </Card>
          ) : (
            <Card title="من الكتاب: أستنتج" icon="📖" badge={<Badge>ص 79</Badge>} tone="book">
              <ul className="list-disc space-y-2 ps-5 text-moss-900">
                <li>يتكهرب الجسم الناقل غير المشحون عندما يجاوره جسم مشحون كهربائياً، نتيجة إعادة توزّع الشحنات الكهربائية داخل الجسم الناقل.</li>
                <li>تتجمّع الشحنات <strong>المخالفة</strong> بالنوع في الطرف القريب من الجسم المؤثر، بينما الشحنات <strong>المماثلة</strong> تتجمّع في الطرف البعيد عنه.</li>
              </ul>
              <div className="mt-3 rounded-2xl bg-white p-1"><PolarizedSphere /></div>
            </Card>
          )}

          <Card title="مقارنة سريعة" icon="⚖️" badge={<Badge tone="enrich">ملخّص</Badge>} tone="enrich">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="text-moss-700"><th className="p-2 text-start">الوجه</th><th className="p-2 text-start">الدلك</th><th className="p-2 text-start">اللمس</th><th className="p-2 text-start">التأثير</th></tr></thead>
                <tbody className="text-moss-900">
                  {[
                    ["يحدث بين", "عازلين مختلفين", "مشحون + ناقل معتدل", "مشحون + ناقل معتدل"],
                    ["هل يلزم تلامس؟", "نعم (احتكاك)", "نعم", "لا"],
                    ["هل تنتقل شحنة؟", "نعم", "نعم", "لا (إعادة توزيع)"],
                    ["نوع الشحنة الناتجة", "متعاكسة بين المادتين", "مماثلة للمشحون", "مخالفة (مع التأريض)"],
                    ["هل تدوم بعد إبعاد المؤثر؟", "نعم", "نعم", "لا، إلا مع التأريض"],
                    ["هل يفقد المؤثر شحنة؟", "—", "نعم (جزءاً)", "لا"],
                  ].map((r) => (
                    <tr key={r[0]} className="border-t border-moss-100">{r.map((c, i) => <td key={i} className={`p-2 ${i === 0 ? "font-semibold" : ""}`}>{c}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>

      <DeepDive
        sections={[
          {
            icon: "🔌",
            title: "لماذا يشترط الكتاب أن يكون الجسم «ناقلاً» في التكهرب بالتأثير؟",
            body: (
              <>
                <p>إعادة التوزيع تحتاج شحنات <strong>قادرة على الحركة لمسافات</strong> داخل الجسم: هذه هي الإلكترونات الحرة في المعادن. في العازل لا توجد إلكترونات حرة، لكن يحدث شيء أضعف: تنزاح الإلكترونات داخل كل ذرة قليلاً (استقطاب ذرّي)، وهو ما يفسّر انجذاب قصاصات الورق والبالون إلى الجدار. أي أن العازل «يتأثر» قليلاً لكنه لا «يتكهرب بالتأثير» بالمعنى الكامل الذي يقصده الكتاب.</p>
              </>
            ),
          },
          {
            icon: "🌍",
            title: "ما معنى «التأريض»؟ ولماذا الإصبع يكفي؟",
            body: (
              <>
                <p>الأرض جسم ناقل هائل يستطيع إعطاء أو امتصاص أي عدد من الإلكترونات دون أن تتغيّر شحنته محسوساً — كبحر لا يتغيّر مستواه إن سكبت فيه كوباً. جسم الإنسان ناقل (معظمه ماء وأملاح) وملامس للأرض عبر القدمين والأرضية. فعندما تلمس القرص بإصبعك تصبح أنت والأرض امتداداً للكاشف: تهرب الشحنات المدفوعة إلى هذا «الخزان» اللامحدود.</p>
                <p>لهذا ترى في المختبرات سلكاً أخضر/أصفر يُسمّى «سلك الأرضي» لتفريغ أي شحنة متراكمة على الأجهزة.</p>
              </>
            ),
          },
          {
            icon: "⏱️",
            title: "لماذا الترتيب مهم: نرفع الإصبع أولاً ثم الساق؟",
            body: (
              <>
                <p>تخيّل أنك أبعدت الساق أولاً والإصبع ما زال يلامس القرص: يزول المؤثر، فتعود الإلكترونات التي هربت إلى الأرض عبر إصبعك إلى الكاشف فوراً (الطريق ما زال مفتوحاً)، ويعود الكاشف معتدلاً. لا نحصل على شيء!</p>
                <p>أمّا إن رفعت الإصبع أولاً فقد <strong>أغلقت الطريق</strong> والإلكترونات في الخارج. ثم بإبعاد الساق يتوزّع النقص (الشحنة الموجبة) على الكاشف كله. الترتيب هنا هو الفرق بين النجاح والفشل.</p>
              </>
            ),
          },
          {
            icon: "🔄",
            title: "هل يمكن الحصول على شحنة سالبة بالتأثير؟",
            body: (
              <>
                <p>نعم! كرّر الخطوات نفسها بساق زجاج <strong>موجبة</strong>: تجذب الإلكترونات إلى القرص، فتصبح الوريقتان موجبتين. المس القرص بإصبعك: تصعد إلكترونات من الأرض عبر جسمك لتعوّض النقص في الوريقتين (تنطبقان). ارفع الإصبع ثم الساق: يبقى في الكاشف فائض إلكترونات ⇒ شحنة <strong>سالبة</strong>. القاعدة عامة: التأثير مع التأريض يُعطي عكس شحنة المؤثر.</p>
              </>
            ),
          },
          {
            icon: "📉",
            title: "في اللمس: هل يفقد الجسم المشحون كل شحنته؟",
            body: (
              <>
                <p>لا. تتوزّع الشحنة بين الجسمين حتى يتساوى «ضغطها» (ما سيُسمّى لاحقاً الكمون). إذا كان الجسمان متماثلين في الشكل والحجم تتقاسمان الشحنة بالتساوي؛ وإذا كان أحدهما أكبر أخذ نصيباً أكبر. ولهذا تضعف شحنة الساق قليلاً بعد كل لمسة، وإذا لمست الأرض (الجسم الأكبر على الإطلاق) تفقد كل شحنتها تقريباً.</p>
              </>
            ),
          },
        ]}
      />

      <Misconceptions
        items={[
          { wrong: <>«التكهرب بالتأثير يعني أن الساق أرسلت شحنات عبر الهواء إلى الكاشف.»</>, right: <>لا تنتقل أي شحنة عبر الهواء؛ الكاشف يعيد ترتيب شحناته الخاصة فقط.</> },
          { wrong: <>«الجسم المشحون بالتأثير يحمل شحنة من نوع المؤثر.»</>, right: <>بعد التأريض يحمل شحنة <strong>مخالفة</strong> للمؤثر (عكس اللمس).</> },
          { wrong: <>«عند التأريض تهرب الشحنات الموجبة إلى الأرض.»</>, right: <>في المعادن لا تتحرك إلا الإلكترونات: إمّا تهرب إلكترونات إلى الأرض أو تصعد إلكترونات منها.</> },
        ]}
      />

      <Card title="من الحياة الواقعية" icon="🌍" badge={<Badge tone="life">تطبيقات</Badge>} tone="life">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { e: "🚗", t: "صعقة باب السيارة", d: "احتكاك ملابسك بالمقعد يشحنك (دلك). عند لمس الباب تنتقل الشحنة فجأة (لمس) فتشعر بالوخزة. الحل: المس المعدن بمفتاح قبل يدك فتحدث الشرارة في المفتاح لا في جلدك." },
            { e: "🌩️", t: "الأرض تحت السحابة", d: "قاعدة السحابة السالبة تستقطب سطح الأرض بالتأثير فيصبح موجباً تحتها مباشرة، تماماً كطرف الكاشف القريب من الساق. هذا يمهّد للصاعقة!" },
            { e: "💻", t: "سوار التأريض في مصانع الإلكترونيات", d: "شحنة ساكنة صغيرة على يدك كافية لتدمير رقاقة حاسوب باللمس. يرتدي الفنيون سواراً موصولاً بالأرض لتفريغ شحناتهم باستمرار." },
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
