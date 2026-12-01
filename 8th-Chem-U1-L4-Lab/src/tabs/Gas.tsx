import { useEffect, useState } from "react";
import { Flower, Fuel, RotateCcw, ShieldAlert, SprayCan, Trophy, Wind } from "lucide-react";
import { cn } from "@/utils/cn";
import { useLab } from "@/state";
import { AtomBall, Bond, Stage } from "@/components/art";
import { BinaryDeck, type DeckCard } from "@/components/Deck";
import { BookQuote, BookTag, Btn, Callout, Card, Chem, EnrichTag, Feedback, H3, Num, Ring, SectionHead, Tag, Toggle } from "@/components/ui";

/* ---------------------------------------------------------------- مشهد الرائحة */

function SmellScene({ leak, odor }: { leak: boolean; odor: boolean }) {
  return (
    <Stage viewBox="0 0 520 300" label="مطبخ فيه أسطوانة غاز وموقد وشخص يشمّ الهواء">
      <rect width="520" height="300" fill="#f7faf6" />
      <rect y="262" width="520" height="38" fill="#e4dcc6" />
      <rect y="258" width="520" height="6" fill="#cdbb8f" />
      {/* سحابة الغاز */}
      {leak && (
        <g>
          {[0, 1, 2, 3, 4].map((i) => (
            <circle
              key={i}
              cx={110 + i * 46}
              cy={92 + i * 26}
              r={26 + i * 8}
              fill={odor ? "#b9e6a6" : "#cfe3ea"}
              opacity={odor ? 0.35 : 0.12}
              stroke={odor ? "none" : "#8fb4c0"}
              strokeDasharray={odor ? undefined : "3 6"}
              className="animate-breathe origin-center-fill"
              style={{ animationDelay: `${i * 0.3}s` }}
            />
          ))}
          {odor &&
            [0, 1, 2].map((i) => (
              <path
                key={i}
                d={`M${300 + i * 26} ${160 - i * 6}q12-14 0-28t0-28`}
                fill="none"
                stroke="#5fb845"
                strokeWidth="4"
                strokeLinecap="round"
                className="animate-sway"
                style={{ animationDelay: `${i * 0.4}s` }}
              />
            ))}
        </g>
      )}
      {/* الأسطوانة */}
      <g>
        <rect x="62" y="104" width="78" height="158" rx="22" fill="#d9574a" stroke="#b03a2d" strokeWidth="3" />
        <rect x="70" y="118" width="12" height="130" rx="6" fill="#fff" opacity="0.25" />
        <rect x="86" y="70" width="28" height="36" rx="6" fill="#8e9a95" stroke="#55655e" strokeWidth="2" />
        <circle cx="100" cy="66" r="10" fill="#b9c3be" stroke="#55655e" strokeWidth="2" />
        <text x="101" y="196" textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff">غاز</text>
        <path d="M114 78Q180 70 220 220" fill="none" stroke="#55655e" strokeWidth="7" strokeLinecap="round" />
      </g>
      {/* الموقد */}
      <g>
        <rect x="200" y="196" width="160" height="62" rx="10" fill="#e8eeea" stroke="#9fb3a8" strokeWidth="2.5" />
        <rect x="212" y="186" width="136" height="12" rx="4" fill="#55655e" />
        {[236, 280, 324].map((x) => (
          <circle key={x} cx={x} cy="240" r="8" fill="#55655e" />
        ))}
        <path d="M222 186l8-10M270 186l8-10M318 186l8-10" stroke="#55655e" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* الشخص */}
      <g transform="translate(440 150)">
        <rect x="-26" y="30" width="52" height="82" rx="16" fill="#ffffff" stroke="#cfe0d6" strokeWidth="2" />
        <circle cy="2" r="30" fill="#f3d3ae" />
        <path d="M-30 -2q2-30 30-30t30 30q-12-16-30-16t-30 16z" fill="#5b4636" />
        <circle cx="-10" cy="2" r="3" fill="#3a2a1e" />
        <circle cx="10" cy="2" r="3" fill="#3a2a1e" />
        {leak && odor ? <path d="M-10 18q10-7 20 0" fill="none" stroke="#9a6b4a" strokeWidth="3" strokeLinecap="round" /> : <path d="M-9 15q9 8 18 0" fill="none" stroke="#9a6b4a" strokeWidth="3" strokeLinecap="round" />}
        <path d="M0 6l-3 10h6z" fill="#e5b98c" />
      </g>
      {/* فقاعة كلام */}
      <g>
        <rect x="352" y="22" width="150" height="50" rx="16" fill="#fff" stroke={leak && odor ? "#cf4a3a" : "#9fb3a8"} strokeWidth="2.5" />
        <path d="M440 72l8 18 6-18z" fill="#fff" stroke={leak && odor ? "#cf4a3a" : "#9fb3a8"} strokeWidth="2.5" strokeLinejoin="round" />
        <rect x="438" y="70" width="18" height="5" fill="#fff" />
        <text x="427" y="52" textAnchor="middle" fontSize="14" fontWeight="700" fill={leak && odor ? "#b03a2d" : "#4f6b5f"}>
          {!leak ? "كل شيء عادي" : odor ? "رائحة غاز! تسرّب!" : "لا أشمّ شيئاً…"}
        </text>
      </g>
    </Stage>
  );
}

function SmellLab() {
  const [odor, setOdor] = useState(false);
  const [leak, setLeak] = useState(false);
  return (
    <Card>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <H3 icon={Flower}>تجربة الرائحة: لماذا يضيفون «المركبتان»؟</H3>
        <BookTag p="27" label="هل تعلم؟" />
      </div>
      <p className="mb-4 leading-8 text-muted">
        الغاز المنزلي <b>لا لون له ولا رائحة</b>. فكيف نعرف أنه يتسرّب؟ شغّل التسرب مرة بلا مادة المركبتان ومرة بها، وانظر ماذا يشمّ الطبّاخ.
      </p>
      <div className="grid items-start gap-6 lg:grid-cols-[1.4fr_1fr]">
        <SmellScene leak={leak} odor={odor} />
        <div className="space-y-3">
          <Toggle checked={leak} onChange={setLeak} label="تسرّب بسيط من الصمام" icon={<Wind size={17} className="text-lagoon-600" />} tone="clay" />
          <Toggle checked={odor} onChange={setOdor} label="إضافة مادة المركبتان (رائحة قوية)" icon={<Flower size={17} className="text-leaf-600" />} tone="leaf" />
          <div
            className={cn(
              "rounded-2xl border-2 p-4 leading-8 transition",
              leak && !odor ? "border-clay-300 bg-clay-50" : leak && odor ? "border-leaf-300 bg-leaf-50" : "border-slate-200 bg-white",
            )}
          >
            {!leak && "الأمور عادية. شغّل «التسرب» لترى."}
            {leak && !odor && (
              <>
                <b className="text-clay-700">خطر صامت!</b> الغاز يتسرّب ولا لون ولا رائحة تنبّه أحداً.
              </>
            )}
            {leak && odor && (
              <>
                <b className="text-leaf-700">أمان ممتاز!</b> الرائحة القوية تنبّه الناس فوراً لاكتشاف أي تسرّب للغاز.
              </>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}

/* ---------------------------------------------------------------- اختبار رغوة الصابون */

function FoamScene({ leak, sprayed }: { leak: boolean; sprayed: boolean }) {
  const bubbles = [
    [-10, -6, 9], [6, -12, 7], [14, 0, 10], [-2, 4, 8], [-18, 6, 6], [8, 12, 6],
  ];
  return (
    <Stage viewBox="0 0 400 300" label="وصلة أسطوانة غاز تُرشّ برغوة الماء والصابون لاكتشاف التسرب">
      <rect width="400" height="300" fill="#f7faf6" />
      <rect y="262" width="400" height="38" fill="#e4dcc6" />
      <rect y="258" width="400" height="6" fill="#cdbb8f" />
      <rect x="120" y="116" width="92" height="146" rx="24" fill="#d9574a" stroke="#b03a2d" strokeWidth="3" />
      <rect x="128" y="130" width="12" height="118" rx="6" fill="#fff" opacity="0.25" />
      <rect x="152" y="88" width="32" height="30" rx="6" fill="#8e9a95" stroke="#55655e" strokeWidth="2" />
      {/* منظّم الضغط والخرطوم */}
      <rect x="146" y="58" width="44" height="32" rx="8" fill="#55655e" />
      <path d="M190 74H300Q330 74 330 110V210" fill="none" stroke="#3d4a45" strokeWidth="9" strokeLinecap="round" />
      <circle cx="168" cy="56" r="12" fill="#b9c3be" stroke="#55655e" strokeWidth="2" />
      {/* موضع الوصلة */}
      <circle cx="168" cy="90" r="22" fill="none" stroke="#f6b21f" strokeWidth="2.4" strokeDasharray="4 5" className="animate-spin-slow origin-center-fill" />
      {sprayed && (
        <g transform="translate(168 90)">
        <g className="animate-pop origin-center-fill">
          {bubbles.map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill="#ffffff" stroke="#cfe3ea" strokeWidth="1.6" />
          ))}
          {leak &&
            [0, 0.5, 1].map((d, i) => (
              <circle key={`g${i}`} cx={(i - 1) * 10} cy={-8 + i * 4} r="9" fill="#ffffff" stroke="#8fc7d6" strokeWidth="1.6" className="animate-grow origin-center-fill" style={{ animationDelay: `${d}s` }} />
            ))}
        </g>
        </g>
      )}
      {/* زجاجة الرغوة */}
      <g transform="translate(300 190)">
        <rect x="-18" y="-4" width="36" height="60" rx="10" fill="#d6ecf1" stroke="#7cc2d3" strokeWidth="2" />
        <rect x="-8" y="-20" width="16" height="18" rx="3" fill="#277088" />
        <text y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="#235b6e">ماء + صابون</text>
      </g>
    </Stage>
  );
}

function FoamTest() {
  const { setFlag } = useLab();
  const [plan] = useState(() => {
    const a = [true, false, true, false, true];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  });
  const [round, setRound] = useState(0);
  const [sprayed, setSprayed] = useState(false);
  const [verdict, setVerdict] = useState<null | boolean>(null);
  const [score, setScore] = useState(0);
  const finished = round >= plan.length;
  const leak = plan[Math.min(round, plan.length - 1)];

  useEffect(() => {
    if (finished && score >= 4) setFlag("foam-test", true);
  }, [finished, score, setFlag]);

  const choose = (v: boolean) => {
    setVerdict(v);
    if (v === leak) setScore((s) => s + 1);
  };
  const next = () => {
    setRound((r) => r + 1);
    setSprayed(false);
    setVerdict(null);
  };
  const restart = () => {
    setRound(0);
    setSprayed(false);
    setVerdict(null);
    setScore(0);
  };

  return (
    <Card>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <H3 icon={SprayCan}>مفتش الأسطوانات: اختبار رغوة الماء والصابون</H3>
        <BookTag p="27" />
      </div>
      <BookQuote p="27">وعند تركيب أسطوانة الغاز استخدم رغوة الماء والصابون للتأكد من وجود تسرب.</BookQuote>
      <p className="mb-4 mt-4 leading-8 text-muted">
        أنت الآن فنّي تركيب. في كل جولة وصلة جديدة، <b>قد يكون فيها تسرّب وقد لا يكون</b>. ارشّ الرغوة وراقبها ثم احكم.
      </p>
      {finished ? (
        <div className="animate-pop flex flex-col items-center gap-3 rounded-3xl border border-leaf-200 bg-leaf-50 p-6 text-center">
          <Ring value={(score / plan.length) * 100} size={104} stroke={11}>
            <Trophy className="text-sun-500" size={28} />
          </Ring>
          <p className="text-xl font-bold text-leaf-900">
            فحصت <Num>{plan.length}</Num> وصلات وأصبت في <Num>{score}</Num>
          </p>
          <p className="max-w-lg leading-8 text-muted">
            إن تكوّنت فقاعات تكبر وتتجدّد عند الوصلة فالغاز يتسرّب منها. وإن بقيت الرغوة ساكنة فالوصلة محكمة.
          </p>
          <Btn variant="ghost" onClick={restart}>
            <RotateCcw size={16} /> جولة جديدة
          </Btn>
        </div>
      ) : (
        <div className="grid items-start gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <FoamScene leak={leak} sprayed={sprayed} />
            <div className="mt-2 flex justify-center gap-1.5">
              {plan.map((_, i) => (
                <span key={i} className={cn("h-2 w-8 rounded-full", i < round ? "bg-leaf-500" : i === round ? "bg-sun-400" : "bg-leaf-100")} />
              ))}
            </div>
          </div>
          <div className="space-y-3">
            <p className="font-bold text-ink">
              الجولة <Num>{round + 1}</Num> من <Num>{plan.length}</Num>
            </p>
            <Btn onClick={() => setSprayed(true)} disabled={sprayed}>
              <SprayCan size={16} /> رشّ الرغوة على الوصلة
            </Btn>
            {sprayed && verdict === null && (
              <div className="animate-pop space-y-2 rounded-2xl bg-white p-4 ring-1 ring-leaf-100">
                <p className="font-bold text-ink">ما حكمك على الوصلة؟</p>
                <div className="flex flex-wrap gap-2">
                  <Btn variant="warn" onClick={() => choose(true)}>
                    يوجد تسرّب
                  </Btn>
                  <Btn onClick={() => choose(false)}>لا يوجد تسرّب</Btn>
                </div>
              </div>
            )}
            {verdict !== null && (
              <div className="space-y-2">
                <Feedback ok={verdict === leak}>
                  {verdict === leak ? "حكم سليم! " : "حكم خاطئ. "}
                  {leak ? "كانت الفقاعات تكبر وتتجدّد عند الوصلة: الغاز يخرج منها فيُنفخ الصابون فقاعات." : "الرغوة بقيت ساكنة ولم تتكوّن فقاعات جديدة: لا يخرج غاز."}
                </Feedback>
                <Btn onClick={next}>{round + 1 < plan.length ? "الوصلة التالية" : "النتيجة"}</Btn>
              </div>
            )}
          </div>
        </div>
      )}
    </Card>
  );
}

/* ---------------------------------------------------------------- مكوّنات الغاز */

function Composition() {
  return (
    <Card>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <H3 icon={Fuel}>الغاز المنزلي: خليط من غازين</H3>
        <EnrichTag />
      </div>
      <div className="mb-4">
        <BookQuote p="27">
          الغاز المنزلي مكوّن من خليط غازي (البوتان والبروبان) لا رائحة له ولا لون يضاف له مادة عضوية (المركبتان) لها رائحة قوية لاكتشاف أي تسرب للغاز.
        </BookQuote>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <figure className="rounded-3xl border border-leaf-200 bg-gradient-to-b from-white to-leaf-50 p-4 text-center">
          <Stage viewBox="0 0 260 110" label="رسم هيكلي لجزيء البوتان بأربع ذرات كربون">
            <rect width="260" height="110" fill="#f6fbf8" />
            <Bond x1={40} y1={70} x2={95} y2={40} />
            <Bond x1={95} y1={40} x2={150} y2={70} />
            <Bond x1={150} y1={70} x2={205} y2={40} />
            <AtomBall x={40} y={70} el="C" r={15} label={false} />
            <AtomBall x={95} y={40} el="C" r={15} label={false} />
            <AtomBall x={150} y={70} el="C" r={15} label={false} />
            <AtomBall x={205} y={40} el="C" r={15} label={false} />
          </Stage>
          <figcaption className="mt-2 font-bold text-leaf-900">
            البوتان · <Chem f="C4H10" />
          </figcaption>
        </figure>
        <figure className="rounded-3xl border border-leaf-200 bg-gradient-to-b from-white to-leaf-50 p-4 text-center">
          <Stage viewBox="0 0 260 110" label="رسم هيكلي لجزيء البروبان بثلاث ذرات كربون">
            <rect width="260" height="110" fill="#f6fbf8" />
            <Bond x1={55} y1={70} x2={130} y2={38} />
            <Bond x1={130} y1={38} x2={205} y2={70} />
            <AtomBall x={55} y={70} el="C" r={15} label={false} />
            <AtomBall x={130} y={38} el="C" r={15} label={false} />
            <AtomBall x={205} y={70} el="C" r={15} label={false} />
          </Stage>
          <figcaption className="mt-2 font-bold text-leaf-900">
            البروبان · <Chem f="C3H8" />
          </figcaption>
        </figure>
        <div className="flex flex-col justify-center gap-2 rounded-3xl border border-sun-200 bg-sun-50 p-4">
          <p className="font-bold text-sun-800">وتُضاف مادة ثالثة بكميات ضئيلة:</p>
          <p className="text-lg font-bold text-ink">المركبتان</p>
          <p className="text-sm leading-7 text-muted">مادة عضوية ذات رائحة قوية، وظيفتها الوحيدة: <b>إنذارنا</b>.</p>
        </div>
      </div>
      <p className="mt-3 text-sm leading-7 text-muted">
        رسوم الجزيئات هيكلية مبسّطة (بلا ذرّات الهيدروجين) للإثراء فقط، فالكتاب لا يذكر صيغها. كما أن الغاز يُخزَّن في الأسطوانة مضغوطاً على هيئة سائل.
      </p>
    </Card>
  );
}

const DECK: DeckCard[] = [
  { id: "1", text: "أُشعل ولاعة لأتبيّن مصدر رائحة الغاز", answer: 1, why: "الشرارة أو اللهب قد تُشعل الغاز المتجمّع وتسبّب انفجاراً. ممنوع تماماً." },
  { id: "2", text: "أفتح النوافذ والأبواب لتهوية المكان", answer: 0, why: "التهوية تُخفّف تركيز الغاز وتبعده، وهي أول خطوة." },
  { id: "3", text: "أُغلق صمام الأسطوانة", answer: 0, why: "إغلاق الصمام يقطع مصدر الغاز." },
  { id: "4", text: "أضغط مفتاح الكهرباء لأرى بوضوح", answer: 1, why: "مفاتيح الكهرباء قد تُحدث شرارة صغيرة تكفي لإشعال الغاز." },
  { id: "5", text: "أرشّ رغوة الماء والصابون على وصلات الأسطوانة", answer: 0, why: "هذه هي الطريقة الآمنة التي ذكرها الكتاب للتأكد من وجود تسرب." },
  { id: "6", text: "أقرّب شمعة مشتعلة من الوصلة لأكتشف التسرب", answer: 1, why: "لا يُكشف التسرب باللهب أبداً! استخدم رغوة الصابون." },
  { id: "7", text: "أغادر المكان وأبلغ شخصاً مختصاً إن استمر الشكّ", answer: 0, why: "السلامة أهم؛ وجود مختص يتعامل مع التسرب أفضل من المخاطرة." },
];

export default function Gas() {
  const { setFlag } = useLab();
  return (
    <>
      <SectionHead
        icon={Fuel}
        kicker="ص 27 · هل تعلم؟!"
        title="الغاز المنزلي: كيف نكتشف التسرب ونحمي بيوتنا؟"
        tags={
          <>
            <Tag tone="white">محاكاة الرائحة</Tag>
            <Tag tone="white">اختبار الرغوة</Tag>
            <Tag tone="white" icon={ShieldAlert}>
              قواعد السلامة
            </Tag>
          </>
        }
      >
        كل بيت تقريباً فيه أسطوانة غاز. هنا نفهم تركيبها، ولماذا تُضاف إليها رائحة، وكيف نختبر الوصلات بأمان، وماذا نفعل عند الشك بتسرّب.
      </SectionHead>
      <Composition />
      <SmellLab />
      <FoamTest />
      <Card>
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <H3 icon={ShieldAlert}>افعل / لا تفعل عند الشكّ بتسرّب الغاز</H3>
          <EnrichTag>سلامة</EnrichTag>
        </div>
        <p className="mb-5 text-muted">
          <Num>{DECK.length}</Num> تصرّفات. اختر الصحيح منها.
        </p>
        <BinaryDeck
          cards={DECK}
          labels={["افعل", "لا تفعل"]}
          tones={["leaf", "clay"]}
          onDone={(s, t) => s / t >= 0.7 && setFlag("gas-safety", true)}
          endMessage={(s, t) => (s === t ? "ممتاز! أنت حامي بيتك." : "أعد الجولة: السلامة تُحفظ بالتكرار.")}
        />
      </Card>
      <Callout tone="enrich" title="معلومة تهمّك: الغاز أثقل من الهواء">
        أبخرة البوتان والبروبان أثقل من الهواء، فتتجمّع قرب الأرض وفي الأماكن المنخفضة. لذلك يُفتح الباب والنافذة السفلية للتهوية، ويُبتعد عن أي مصدر شرارة.
      </Callout>
    </>
  );
}
