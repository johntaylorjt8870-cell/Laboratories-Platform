import { useMemo, useState } from "react";
import { M, Num } from "../components/Math";
import { Badge, Button, Callout, Card, SectionTitle, Slider, Step } from "../components/ui";
import { Cloth, Defs, Electroscope, Finger, Rod, Tag } from "../components/svg";
import { DeepDive, KeyIdeas, Misconceptions } from "../components/Explain";

type RodKind = "none" | "plastic" | "glass";
const ROD_CHARGE: Record<RodKind, number> = { none: 0, plastic: -1, glass: +1 };
const ROD_NAME: Record<RodKind, string> = {
  none: "ساق معدنية معتدلة (شاهد)",
  plastic: "ساق بلاستيك مدلوكة بالصوف (سالبة)",
  glass: "ساق زجاج مدلوكة بالحرير (موجبة)",
};

function Scene({ rod, distance, stored, finger }: { rod: RodKind; distance: number; stored: number; finger: boolean }) {
  const rodQ = ROD_CHARGE[rod];
  const proximity = 1 - distance / 100;
  const induced = rodQ === 0 ? 0 : rodQ * proximity;
  const leafCharge = finger && rodQ !== 0 ? 0 : stored + induced;
  const leaves = Math.min(50, Math.abs(leafCharge) * 36);
  const sgn = (v: number): "+" | "-" | "0" => (v > 0.12 ? "+" : v < -0.12 ? "-" : "0");
  const diskVal = rodQ !== 0 ? -rodQ * proximity + stored * 0.3 : stored;
  // Rod centre: its lower-left tip touches the disk edge (≈200,85) when proximity = 1
  const cx = 266 + 50 * (1 - proximity);
  const cy = 50 - 85 * (1 - proximity);
  return (
    <svg viewBox="0 0 400 300" className="mx-auto w-full max-w-[440px]" role="img" aria-label="محاكاة الكاشف الكهربائي">
      <Defs />
      <rect width="400" height="300" fill="url(#pGrid)" opacity="0.5" />
      <rect x="0" y="282" width="400" height="18" fill="#dcc795" opacity="0.6" />
      <Electroscope x={200} y={10} scale={0.95} leaves={leaves} diskSign={sgn(diskVal)} leafSign={sgn(leafCharge)} intensity={Math.min(1, Math.abs(rodQ !== 0 ? Math.max(proximity, Math.abs(stored)) : Math.abs(stored)) + 0.2)} />
      <g style={{ transition: "transform .4s", transform: `translate(${cx}px, ${cy}px)` }}>
        {rod !== "none" ? <Rod x={0} y={0} angle={-28} kind={rod} sign={rodQ < 0 ? "-" : "+"} length={150} /> : <Rod x={0} y={0} angle={-28} kind="neutral" length={150} />}
        {rod === "plastic" && <Cloth x={72} y={-44} kind="wool" />}
        {rod === "glass" && <Cloth x={72} y={-44} kind="silk" />}
      </g>
      {finger && <Finger x={252} y={115} rotate={-60} />}
      <Tag x={330} y={292} size={10} fill="#2b593d">{distance < 15 ? "الساق ملامسة تقريباً" : distance < 45 ? "الساق قريبة" : "الساق بعيدة"}</Tag>
    </svg>
  );
}

export default function ElectroscopeTab() {
  const [rod, setRod] = useState<RodKind>("plastic");
  const [distance, setDistance] = useState(85);
  const [stored, setStored] = useState(0);
  const [finger, setFinger] = useState(false);
  const [log, setLog] = useState<string[]>([]);
  const push = (s: string) => setLog((l) => [s, ...l].slice(0, 6));

  const touch = () => {
    if (rod === "none") return push("لمست القرص بساق معتدلة: لم يحدث شيء.");
    setStored(ROD_CHARGE[rod]);
    setDistance(100);
    push(`لمست القرص بـ${ROD_NAME[rod]} → انتقلت شحنات، الكاشف الآن ${ROD_CHARGE[rod] < 0 ? "سالب" : "موجب"} (تكهرب باللمس).`);
  };
  const ground = () => {
    if (finger) {
      setFinger(false);
      push("أبعدت الإصبع. إذا كانت الساق ما زالت قريبة فابعدها الآن وراقب الوريقتين!");
      return;
    }
    setFinger(true);
    if (rod !== "none" && distance < 45) {
      setStored(-ROD_CHARGE[rod]);
      push("لمست القرص بالإصبع والساق قريبة → هربت الشحنات المدفوعة إلى الأرض عبر جسمك. بقيت في الكاشف شحنة مخالفة للساق (تكهرب بالتأثير).");
    } else {
      setStored(0);
      push("لمست القرص بالإصبع → تفرّغت الشحنة إلى الأرض وعاد الكاشف معتدلاً.");
    }
  };

  const explanation = useMemo(() => {
    const rodQ = ROD_CHARGE[rod];
    const near = distance < 45;
    if (finger) return "إصبعك يصل الكاشف بالأرض: أي شحنة حرّة تجد طريقاً للهرب. الوريقتان منطبقتان الآن حتى لو كانت الساق قريبة. أبعد الإصبع أولاً ثم الساق لترى المفاجأة.";
    if (stored === 0 && rodQ === 0) return "الكاشف معتدل والساق معتدلة: لا شيء يحدث. هذه «تجربة الشاهد» التي تثبت أن الانفراج سببه الشحنة لا مجرّد الاقتراب.";
    if (stored === 0 && rodQ !== 0 && !near) return "الساق بعيدة فتأثيرها ضعيف. قرّبها وراقب كيف يزداد الانفراج تدريجياً مع الاقتراب — دليل على أن القوة تضعف مع البعد.";
    if (stored === 0 && rodQ < 0) return "الساق السالبة تدفع الإلكترونات الحرة في القرص إلى الأسفل، فتتجمع إلكترونات زائدة في الوريقتين (سالبتان متماثلتان → تنافر) ويبقى القرص بنقص إلكترونات (موجب). لم تنتقل أي شحنة من الساق! هذا تكهرب بالتأثير.";
    if (stored === 0 && rodQ > 0) return "الساق الموجبة تجذب الإلكترونات الحرة إلى القرص، فتنقص في الوريقتين فتصبحان موجبتين وتتنافران. أبعد الساق وسترى الوريقتين تنطبقان من جديد.";
    if (stored !== 0 && (rodQ === 0 || !near)) return `الكاشف مشحون ${stored < 0 ? "سالباً" : "موجباً"} والوريقتان منفرجتان باستمرار حتى بعد إبعاد الساق. الشحنة الآن «مخزّنة» على الكاشف. قرّب ساقاً أخرى لاختبار نوع شحنتها.`;
    if (Math.sign(rodQ) === Math.sign(stored)) return "الساق تحمل شحنة من نوع شحنة الكاشف نفسه → تدفع مزيداً من الشحنات المماثلة نحو الوريقتين → يزداد الانفراج. استنتاج: الجسم المجهول مماثل لشحنة الكاشف.";
    return "الساق تحمل شحنة مخالفة لشحنة الكاشف → تجذب جزءاً من شحنة الوريقتين نحو القرص → يقلّ الانفراج. استنتاج: الجسم المجهول مخالف لشحنة الكاشف.";
  }, [rod, distance, stored, finger]);

  return (
    <div className="space-y-6">
      <SectionTitle
        kicker="الفكرة الثانية"
        title="الكاشف الكهربائي: عين تُبصر الشحنات"
        description="الشحنات غير مرئية، لكن الكاشف الكهربائي يجعلها تتكلّم بلغة الوريقتين: إذا انفرجتا فهناك شحنة، وإذا بقيتا منطبقتين فلا شحنة."
      />
      <KeyIdeas
        items={[
          <>الكاشف يكشف <strong>وجود</strong> الشحنة (انفراج الوريقتين) و<strong>نوعها</strong> (زيادة أو نقصان الانفراج).</>,
          <>أجزاؤه الأربعة: قرص ناقل، ساق ناقلة، وريقتان ناقلتان خفيفتان، وعاء زجاجي عازل.</>,
          <>الوريقتان تنفرجان لأنهما تحملان دائماً شحنة <strong>من النوع نفسه</strong> فتتنافران.</>,
          <>الانفراج أكبر ⇐ شحنة أكبر؛ لكنه مؤشّر كيفي لا مقياس دقيق.</>,
        ]}
      />

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3" title="محاكاة الكاشف" icon="🔬" badge={<Badge tone="lab">محاكاة تفاعلية</Badge>} tone="lab">
          <div className="grid gap-4 md:grid-cols-5">
            <div className="rounded-2xl bg-white p-2 md:col-span-3">
              <Scene rod={rod} distance={distance} stored={stored} finger={finger} />
            </div>
            <div className="space-y-4 md:col-span-2">
              <div>
                <p className="mb-2 text-sm font-semibold text-moss-900">اختر الجسم المُقرَّب:</p>
                <div className="flex flex-col gap-2">
                  {(["plastic", "glass", "none"] as RodKind[]).map((r) => (
                    <button key={r} type="button" onClick={() => setRod(r)} className={`rounded-xl border px-3 py-2 text-start text-sm font-medium transition ${rod === r ? "border-moss-600 bg-moss-700 text-white" : "border-moss-200 bg-white text-moss-800 hover:bg-moss-50"}`}>
                      {r === "plastic" && "🖤 "}{r === "glass" && "💠 "}{r === "none" && "⚪ "}{ROD_NAME[r]}
                    </button>
                  ))}
                </div>
              </div>
              <Slider label="المسافة بين الساق والقرص" value={distance} min={0} max={100} onChange={setDistance} display={<Num>{distance < 15 ? "ملامسة" : distance < 45 ? "قريبة" : distance < 75 ? "متوسطة" : "بعيدة"}</Num>} />
              <div className="flex flex-wrap gap-2">
                <Button onClick={touch}>المس القرص بالساق</Button>
                <Button variant={finger ? "primary" : "ghost"} onClick={ground}>{finger ? "☝️ ارفع الإصبع" : "☝️ المس القرص بالإصبع"}</Button>
                <Button variant="soft" onClick={() => { setStored(0); setDistance(85); setFinger(false); setLog([]); }}>إعادة</Button>
              </div>
            </div>
          </div>
          <div className="mt-3 rounded-2xl border border-moss-200 bg-white p-3 text-sm leading-relaxed text-moss-900">
            <p className="mb-1 font-bold text-moss-700">ماذا يحدث؟ ولماذا؟</p>
            {explanation}
          </div>
          {log.length > 0 && (
            <div className="mt-3 rounded-2xl bg-moss-50 p-3">
              <p className="mb-1 text-xs font-bold text-moss-700">سجلّ التجربة</p>
              <ul className="space-y-1 text-xs text-moss-800">{log.map((l, i) => <li key={i} className={i === 0 ? "font-semibold" : "opacity-70"}>• {l}</li>)}</ul>
            </div>
          )}
        </Card>

        <div className="space-y-6 lg:col-span-2">
          <Card title="من الكتاب" icon="📖" badge={<Badge>ص 74</Badge>} tone="book">
            <p className="font-semibold text-moss-900">الكاشف الكهربائي: جهاز يُستخدم لمعرفة إذا كان الجسم مشحوناً أم لا، ويُستخدم لمعرفة نوع شحنة الجسم.</p>
            <div className="mt-3 rounded-2xl bg-white p-2">
              <svg viewBox="0 0 400 290" className="w-full" role="img" aria-label="أجزاء الكاشف الكهربائي">
                <Defs />
                <Electroscope x={170} y={0} scale={0.95} leaves={0} showLabels />
              </svg>
            </div>
            <ol className="mt-3 space-y-2">
              <Step n={1}>قرص ناقل.</Step>
              <Step n={2}>ساق ناقلة.</Step>
              <Step n={3}>وريقتين ناقلتين خفيفتين.</Step>
              <Step n={4}>وعاء زجاجي عازل.</Step>
            </ol>
            <Callout tone="book" icon="⚙️" title="مبدأ العمل">
              نقرّب الجسم من قرص الكاشف؛ فإذا انفرجت الوريقتان كان الجسم مشحوناً، وإذا بقيتا منطبقتين كان غير مشحون.
            </Callout>
          </Card>
        </div>
      </div>

      <DeepDive
        sections={[
          {
            icon: "🧩",
            title: "لماذا صُنع كل جزء من مادته؟ (تصميم الجهاز بذكاء)",
            body: (
              <>
                <p><strong>القرص والساق والوريقتان من مواد ناقلة</strong> (نحاس، ألمنيوم، ذهب): حتى تنتقل الشحنة بحرية من القرص إلى الوريقتين في لحظة. لو كانت عازلة لبقيت الشحنة عند نقطة التلامس ولم تصل الوريقتين.</p>
                <p><strong>الوريقتان خفيفتان جداً</strong> (رقائق ذهب سمكها أجزاء من الميكرومتر أو ألمنيوم): لأن قوة التنافر الكهربائية صغيرة، ولا بدّ أن تتغلّب على وزن الوريقتين لتفرجهما. كلّما خفّت الوريقتان زادت حساسية الجهاز.</p>
                <p><strong>الوعاء زجاجي</strong>: عازل حتى لا تتسرّب الشحنة من الساق إلى الوعاء ثم إلى الطاولة والأرض، وشفّاف لنرى الوريقتين، ومغلق ليحمي الوريقتين من تيارات الهواء التي قد تحرّكهما فنظنّه انفراجاً.</p>
                <p><strong>السدادة</strong> (فلّين أو مطاط) عازلة أيضاً: تثبّت الساق دون أن تسمح بتسرّب الشحنة إلى الوعاء.</p>
              </>
            ),
          },
          {
            icon: "🔁",
            title: "ماذا يحدث داخل الكاشف عند تقريب ساق سالبة؟ (خطوة خطوة مجهرياً)",
            body: (
              <ol className="list-decimal space-y-1 ps-5">
                <li>في المعدن توجد <strong>إلكترونات حرّة</strong> تتحرك بحرية بين الذرات.</li>
                <li>عند اقتراب الساق السالبة، تتنافر إلكترونات القرص معها فتهرب إلى أبعد مكان ممكن: الوريقتين.</li>
                <li>يصبح القرص فقيراً بالإلكترونات (<strong>موجب</strong>)، والوريقتان غنيّتين بها (<strong>سالبتان</strong>).</li>
                <li>الوريقتان متماثلتا الشحنة ⇒ قوة تنافر ⇒ انفراج. الشحنة الكلية للكاشف ما زالت <strong>صفراً</strong>.</li>
                <li>أبعد الساق: تعود الإلكترونات إلى أماكنها، وتنطبق الوريقتان. لم «يُشحن» الكاشف، بل استُقطب مؤقتاً.</li>
              </ol>
            ),
          },
          {
            icon: "🧭",
            title: "كيف نحدّد نوع شحنة جسم مجهول؟ (الطريقة الكاملة)",
            body: (
              <>
                <p>الانفراج وحده لا يخبرنا بالنوع، لأن الساق الموجبة والسالبة كلتاهما تفرجان الوريقتين. لذلك نحتاج <strong>مرجعاً</strong>:</p>
                <ol className="list-decimal space-y-1 ps-5">
                  <li>نشحن الكاشف بشحنة معلومة (مثلاً سالبة بلمسه بساق بلاستيك مدلوكة بالصوف). تنفرج الوريقتان.</li>
                  <li>نقرّب الجسم المجهول من القرص <strong>دون لمس</strong>.</li>
                  <li>إن <strong>زاد</strong> الانفراج ⇒ الجسم يدفع مزيداً من الشحنات المماثلة إلى الوريقتين ⇒ شحنته <strong>مماثلة</strong> (سالبة).</li>
                  <li>إن <strong>نقص</strong> الانفراج ⇒ الجسم يسحب جزءاً من شحنة الوريقتين إلى القرص ⇒ شحنته <strong>مخالفة</strong> (موجبة).</li>
                </ol>
                <p>ملاحظة دقيقة: الزيادة دليل قاطع، أما النقصان فقد يحدث أيضاً مع جسم ناقل معتدل كبير (لأنه يسحب الشحنة بالتأثير). لذلك العلماء يعتمدون على <strong>الزيادة</strong> كدليل حاسم.</p>
              </>
            ),
          },
          {
            icon: "📐",
            title: "هل الكاشف يقيس مقدار الشحنة؟",
            body: (
              <>
                <p>الكاشف البسيط أداة <strong>كيفية</strong>: يخبرنا «هناك شحنة» و«أكثر أو أقل»، لكن زاوية الانفراج لا تتناسب خطّياً مع الشحنة؛ فالقوة بين الوريقتين تعتمد على مربع الشحنة وعلى المسافة بينهما التي تتغيّر مع الانفراج نفسه. لقياس الشحنة بدقة نستخدم أجهزة إلكترونية (الإلكترومتر) أو نقيس القوة بقانون كولوم كما فعل كولوم بميزان الفتل.</p>
                <p>في محاكاتنا، الزاوية المعروضة مؤشّر توضيحي فقط.</p>
              </>
            ),
          },
        ]}
      />

      <Misconceptions
        items={[
          { wrong: <>«انفراج الوريقتين عند تقريب ساق يعني أن الساق نقلت شحنة إلى الكاشف.»</>, right: <>بالتقريب فقط لا تنتقل شحنة؛ تُعاد توزيع شحنات الكاشف (تأثير). الدليل: تنطبق الوريقتان عند إبعاد الساق.</> },
          { wrong: <>«الوريقتان تنجذبان إلى الساق فتنفرجان.»</>, right: <>الوريقتان تتنافران <strong>مع بعضهما</strong> لأن شحنتيهما متماثلتان؛ الساق بعيدة عنهما وفي الأعلى.</> },
          { wrong: <>«الكاشف يعمل مع أي جسم حتى لو كان الجو رطباً.»</>, right: <>الرطوبة تجعل سطح الزجاج ناقلاً ضعيفاً فتتسرّب الشحنة؛ لذا تُجرى التجارب بالأدوات الجافة.</> },
        ]}
      />

      <Card title="من الحياة الواقعية: اصنع كاشفك في البيت" icon="🏠" badge={<Badge tone="life">تجربة منزلية</Badge>} tone="life">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold text-moss-900">ستحتاج إلى:</p>
            <ul className="grid grid-cols-2 gap-2 text-sm text-moss-800">
              {["مرطبان زجاجي بغطاء بلاستيكي", "سلك نحاسي سميك أو مشبك ورق مفرود", "ورق ألمنيوم (قصدير المطبخ)", "بالون أو مسطرة بلاستيك", "قطعة صوف أو شعرك!"].map((x) => (
                <li key={x} className="rounded-xl bg-white/80 px-3 py-2">✅ {x}</li>
              ))}
            </ul>
            <div className="mt-3 rounded-2xl bg-white p-2">
              <svg viewBox="0 0 300 200" className="w-full" role="img" aria-label="كاشف منزلي">
                <Defs />
                <path d="M90 60 h120 v110 a12 12 0 0 1 -12 12 h-96 a12 12 0 0 1 -12 -12z" fill="url(#gGlass)" stroke="#93c5fd" strokeWidth="2" />
                <rect x="84" y="44" width="132" height="20" rx="5" fill="#374151" />
                <path d="M150 20 q 16 0 16 12 q 0 12 -16 12 q -16 0 -16 -12 q 0 -12 16 -12" fill="none" stroke="url(#gCopper)" strokeWidth="4" />
                <line x1="150" y1="44" x2="150" y2="120" stroke="url(#gCopper)" strokeWidth="4" />
                <path d="M150 120 q 8 4 8 12" fill="none" stroke="url(#gCopper)" strokeWidth="3" />
                <path d="M152 126 l -14 46" stroke="#cbd5e1" strokeWidth="6" strokeLinecap="round" />
                <path d="M156 126 l 14 46" stroke="#e2e8f0" strokeWidth="6" strokeLinecap="round" />
                <circle cx="48" cy="40" r="26" fill="#ef4444" filter="url(#fSoft)" />
                <path d="M48 66 l -4 8 h 8z" fill="#b91c1c" />
                <Tag x={48} y={95} size={9}>بالون مدلوك</Tag>
                <Tag x={240} y={24} size={9} anchor="start">حلقة السلك (القرص)</Tag>
                <Tag x={230} y={150} size={9} anchor="start">شريطا ألمنيوم</Tag>
              </svg>
            </div>
          </div>
          <ol className="space-y-2">
            <Step n={1}>اثقب الغطاء ومرّر السلك بحيث يبرز من الأعلى والأسفل. اثنِ الطرف العلوي ليصبح حلقة (القرص) والطرف السفلي خُطّافاً.</Step>
            <Step n={2}>قصّ شريطين رفيعين من ورق الألمنيوم بطول <Num>4 cm</Num> وعلّقهما على الخُطّاف متجاورين (الوريقتان).</Step>
            <Step n={3}>أغلق المرطبان. انفخ البالون وادلكه بشعرك <Num>20</Num> مرة ثم قرّبه من السلك… شاهد الوريقتين تنفرجان!</Step>
            <Step n={4}>تحدٍّ: المس السلك بالبالون ثم أبعده. هل بقيت الوريقتان منفرجتين؟ ماذا يعني هذا؟ (تلميح: <M tex="q \neq 0" /> الآن على الكاشف).</Step>
          </ol>
        </div>
        <Callout tone="warn" icon="⚠️" title="نصيحة علمية">
          التجربة تنجح أفضل في يوم جاف. الرطوبة تجعل الهواء ناقلاً ضعيفاً فتتسرّب الشحنات بسرعة — ولهذا يذكّرنا الكتاب بأن تُستخدم أدوات الكهرباء الساكنة بالحالة الجافة.
        </Callout>
      </Card>
    </div>
  );
}
