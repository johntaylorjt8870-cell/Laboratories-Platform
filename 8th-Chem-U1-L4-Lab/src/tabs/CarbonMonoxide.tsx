import { useEffect, useRef, useState } from "react";
import { BellRing, HeartPulse, Microscope, NotebookPen, PauseCircle, Play, RotateCcw, ShieldCheck, Skull, Wind } from "lucide-react";
import { cn } from "@/utils/cn";
import { useLab } from "@/state";
import { AtomBall, Bond, Stage } from "@/components/art";
import { Choice } from "@/components/Choice";
import { BookQuote, BookTag, Btn, Callout, Card, Chem, EnrichTag, H3, Meter, Num, Reveal, SectionHead, Tag, Toggle } from "@/components/ui";

/* ---------------------------------------------------------------- كريات الدم الحمراء */

const SITES = [-135, -45, 45, 135].map((d) => (d * Math.PI) / 180);

function BloodCell({ blocked }: { blocked: number }) {
  const cx = 260;
  const cy = 160;
  const molecule = (type: "O2" | "CO", x: number, y: number, key: string, anim = false) => (
    <g key={key} className={anim ? "animate-floaty" : ""} style={anim ? { animationDelay: `${(x % 5) * -0.6}s` } : undefined}>
      {type === "O2" ? (
        <>
          <Bond x1={x - 12} y1={y} x2={x + 12} y2={y} order={2} />
          <AtomBall x={x - 12} y={y} el="O" r={11} label={false} />
          <AtomBall x={x + 12} y={y} el="O" r={11} label={false} />
        </>
      ) : (
        <>
          <Bond x1={x - 12} y1={y} x2={x + 12} y2={y} order={3} />
          <AtomBall x={x - 12} y={y} el="C" r={11} label={false} />
          <AtomBall x={x + 12} y={y} el="O" r={11} label={false} />
        </>
      )}
    </g>
  );
  // مواقع حرة حول الخلية: جزيئات عائمة
  const floatCO = Math.min(6, blocked * 2 + (blocked ? 1 : 0));
  const floats: [number, number][] = [[60, 60], [440, 270], [70, 270], [455, 55], [40, 165], [480, 160]];
  return (
    <Stage viewBox="0 0 520 320" label="كرية دم حمراء بأربعة مواقع لارتباط الأكسجين، يحتلّها أحادي أكسيد الكربون تدريجياً">
      <rect width="520" height="320" fill="#fcf3f1" />
      <defs>
        <radialGradient id="rbc-g" cx="0.5" cy="0.45" r="0.6">
          <stop offset="0" stopColor="#f0867a" />
          <stop offset="0.6" stopColor="#d9574a" />
          <stop offset="1" stopColor="#a8362b" />
        </radialGradient>
      </defs>
      {/* تيار دم */}
      <path d="M0 40Q130 10 260 40T520 40M0 280Q130 310 260 280T520 280" fill="none" stroke="#f1c7c0" strokeWidth="10" strokeLinecap="round" opacity="0.7" />
      {/* جزيئات عائمة */}
      {floats.map(([x, y], i) => molecule(i < 6 - floatCO ? "O2" : "CO", x, y, `f${i}`, true))}
      {/* الخلية */}
      <circle cx={cx} cy={cy} r="96" fill="url(#rbc-g)" stroke="#8f2f26" strokeWidth="3" />
      <ellipse cx={cx} cy={cy} rx="46" ry="46" fill="#c9473a" opacity="0.65" />
      <ellipse cx={cx - 14} cy={cy - 26} rx="26" ry="12" fill="#fff" opacity="0.18" transform={`rotate(-25 ${cx - 14} ${cy - 26})`} />
      <text x={cx} y={cy + 6} textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff">كرية دم حمراء</text>
      {/* مواقع الارتباط */}
      {SITES.map((t, i) => {
        const rx = cx + Math.cos(t) * 96;
        const ry = cy + Math.sin(t) * 96;
        const mx = cx + Math.cos(t) * 146;
        const my = cy + Math.sin(t) * 146;
        const blockedHere = i >= 4 - blocked;
        return (
          <g key={i}>
            <line x1={rx} y1={ry} x2={mx} y2={my} stroke={blockedHere ? "#cf4a3a" : "#277088"} strokeWidth="3" strokeDasharray={blockedHere ? undefined : "3 4"} />
            <circle cx={rx} cy={ry} r="9" fill="#fff" stroke={blockedHere ? "#cf4a3a" : "#277088"} strokeWidth="3" />
            {molecule(blockedHere ? "CO" : "O2", mx, my, `m${i}`)}
            {blockedHere && (
              <g transform={`translate(${mx} ${my - 26})`}>
                <circle r="9" fill="#cf4a3a" />
                <path d="M-4-4l8 8M4-4l-8 8" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
              </g>
            )}
          </g>
        );
      })}
    </Stage>
  );
}

const STAGES = [
  { t: "الحالة طبيعية", d: "كل مواقع الارتباط تحمل الأكسجين: الأعضاء تتلقى حاجتها.", tone: "text-leaf-700", bg: "bg-leaf-50 border-leaf-300" },
  { t: "إعياء خفيف", d: "ينقص الأكسجين الواصل: تعب وصداع ودوار.", tone: "text-sun-700", bg: "bg-sun-50 border-sun-300" },
  { t: "إعياء شديد", d: "الأعضاء تعاني نقص الأكسجين بوضوح: ضعف وغثيان وتشوّش.", tone: "text-sun-800", bg: "bg-sun-100 border-sun-400" },
  { t: "اضطراب دقات القلب", d: "القلب يحاول تعويض النقص فتضطرب دقاته.", tone: "text-clay-600", bg: "bg-clay-50 border-clay-300" },
  { t: "خطر شديد", d: "معظم المواقع محجوبة: فقدان الوعي وخطر على الحياة. اطلب الإسعاف فوراً!", tone: "text-clay-700", bg: "bg-clay-100 border-clay-400" },
];

function HemoLab() {
  const [c, setC] = useState(0);
  const blocked = Math.min(4, Math.round(c / 25));
  const delivery = ((4 - blocked) / 4) * 100;
  const st = STAGES[blocked];
  return (
    <Card>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <H3 icon={Microscope}>كيف يسمّم CO الجسم؟ نكبّر على الدم</H3>
        <BookTag p="27" label="إضاءة" />
      </div>
      <div className="mb-4">
        <BookQuote p="27">
          غاز أحادي أكسيد الكربون (CO) عديم اللون سام جداً، يتّحد مع كريات الدم الحمراء فيمنعها من نقل الأكسجين ممّا يسبب الإعياء واضطراب دقات القلب.
        </BookQuote>
      </div>
      <div className="grid items-start gap-6 lg:grid-cols-[1.3fr_1fr]">
        <BloodCell blocked={blocked} />
        <div className="space-y-4">
          <div className="rounded-2xl border-2 border-clay-200 bg-clay-50 p-4">
            <p className="mb-2 flex items-center gap-2 font-bold text-ink">
              <Skull size={18} className="text-clay-600" /> كمية <Chem f="CO" /> في الهواء المستنشق
            </p>
            <input
              type="range"
              min={0}
              max={100}
              value={c}
              onChange={(e) => setC(Number(e.target.value))}
              aria-label="كمية أحادي أكسيد الكربون في الهواء"
              className="lab-range"
              style={{ ["--track-a" as string]: "#bde1c9", ["--track-b" as string]: "#cf4a3a", ["--thumb" as string]: "#b03a2d" }}
            />
            <div dir="ltr" className="mt-1 flex justify-between text-xs font-semibold text-muted">
              <span>هواء نظيف</span>
              <span>كثير جداً</span>
            </div>
          </div>
          <Meter
            label="قدرة الدم على نقل الأكسجين (نوعي)"
            value={delivery}
            from={delivery > 50 ? "#8ecba4" : "#f2a89c"}
            to={delivery > 50 ? "#2b7a50" : "#cf4a3a"}
            right={
              <span className="text-xs text-muted">
                <Num>{4 - blocked}</Num> من <Num>4</Num> مواقع حرّة
              </span>
            }
          />
          <div className={cn("rounded-2xl border-2 p-4 transition-colors", st.bg)}>
            <p className={cn("mb-1 flex items-center gap-2 text-lg font-bold", st.tone)}>
              <HeartPulse
                size={22}
                className={blocked >= 3 ? "animate-beat" : ""}
                style={blocked >= 3 ? { animationDuration: `${Math.max(0.4, 1.3 - blocked * 0.25)}s` } : undefined}
              />
              {st.t}
            </p>
            <p className="leading-8 text-ink">{st.d}</p>
          </div>
        </div>
      </div>
      <Callout tone="enrich" title="لماذا يتغلّب CO على الأكسجين؟" className="mt-5">
        الهيموغلوبين في الكرية الحمراء يرتبط بـ CO أقوى من ارتباطه بالأكسجين بنحو مئتي مرة، فإذا احتلّ CO المواقع لا يتركها بسهولة. وهذا ما يجعل غازاً
        قليلاً في الهواء خطيراً.
      </Callout>
    </Card>
  );
}

/* ---------------------------------------------------------------- غرفة المدفأة */

function RoomScene({ heater, windowOpen, o2, co, detector, alarm }: { heater: boolean; windowOpen: boolean; o2: number; co: number; detector: boolean; alarm: boolean }) {
  const stage = co < 12 ? 0 : co < 35 ? 1 : co < 62 ? 2 : 3;
  return (
    <Stage viewBox="0 0 520 300" label="غرفة فيها مدفأة وقود ونافذة وشخص يجلس، وتتغير حالته مع تراكم أحادي أكسيد الكربون">
      <rect width="520" height="300" fill="#fbf7ec" />
      <rect y="262" width="520" height="38" fill="#e4dcc6" />
      <rect y="258" width="520" height="6" fill="#cdbb8f" />
      {/* نافذة */}
      <g transform="translate(386 44)">
        <rect width="100" height="96" rx="6" fill={windowOpen ? "#e5f6fb" : "#d6ecf1"} stroke="#8e9a95" strokeWidth="5" />
        {windowOpen ? (
          <>
            <path d="M0 4L-30 20V92L0 92Z" fill="#cfe9f2" stroke="#8e9a95" strokeWidth="4" strokeLinejoin="round" />
            <path d="M100 48H20" stroke="#4aa5bd" strokeWidth="5" strokeDasharray="6 8" strokeLinecap="round" className="animate-dash" />
            <path d="M24 38l-14 10 14 10" fill="none" stroke="#4aa5bd" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          </>
        ) : (
          <path d="M50 0V96M0 48H100" stroke="#8e9a95" strokeWidth="4" />
        )}
        <text x="50" y="118" textAnchor="middle" fontSize="13" fontWeight="700" fill="#55655e">{windowOpen ? "نافذة مفتوحة" : "نافذة مغلقة"}</text>
      </g>
      {/* كاشف CO */}
      {detector && (
        <g transform="translate(260 26)">
          <circle r="16" fill="#f4f6f5" stroke="#8e9a95" strokeWidth="3" />
          <circle r="5.5" fill={alarm ? "#cf4a3a" : "#3a9363"} className={alarm ? "animate-flare" : ""} />
          <text y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="#55655e">كاشف</text>
        </g>
      )}
      {/* المدفأة */}
      <g transform="translate(58 188)">
        <rect width="104" height="72" rx="10" fill="#6b7a74" stroke="#4c5c55" strokeWidth="3" />
        <rect x="12" y="12" width="80" height="40" rx="6" fill="#2a3531" />
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1={20 + i * 16} y1="12" x2={20 + i * 16} y2="52" stroke="#55655e" strokeWidth="2" />
        ))}
        {heater && (
          <g>
            {[28, 52, 76].map((x, i) => (
              <path key={x} d={`M${x} 52c-7-4-8-12-3-20 3 5 5 4 6-3 7 7 8 17 0 23z`} fill={i === 1 ? "#ffc531" : "#f59a1a"} className="animate-flicker origin-bottom-center" style={{ animationDelay: `${i * 0.2}s` }} />
            ))}
          </g>
        )}
        <text x="52" y="90" textAnchor="middle" fontSize="13" fontWeight="700" fill="#55655e">مدفأة وقود</text>
      </g>
      {/* غيمة CO */}
      <rect x="8" y="8" width="504" height="252" fill="#b03a2d" opacity={Math.min(0.42, co / 220)} style={{ transition: "opacity .4s" }} />
      {co > 8 &&
        Array.from({ length: Math.min(9, Math.ceil(co / 11)) }).map((_, i) => (
          <g key={i} className="animate-rise" style={{ animationDelay: `${i * 0.5}s`, animationDuration: "3.2s" }}>
            <circle cx={90 + i * 46} cy={200 - (i % 3) * 30} r="11" fill="#2a3531" />
            <text x={90 + i * 46} y={205 - (i % 3) * 30} textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">CO</text>
          </g>
        ))}
      {/* الشخص */}
      <g transform="translate(290 140)">
        <rect x="-60" y="60" width="130" height="58" rx="16" fill="#b8c9a0" stroke="#8da474" strokeWidth="2" />
        <rect x="-26" y="26" width="52" height="64" rx="16" fill="#ffffff" stroke="#cfe0d6" strokeWidth="2" />
        <circle cy="2" r="28" fill="#f3d3ae" />
        <path d="M-28 -2q2-28 28-28t28 28q-11-15-28-15t-28 15z" fill="#5b4636" />
        {stage === 0 && (
          <>
            <circle cx="-9" cy="2" r="3" fill="#3a2a1e" />
            <circle cx="9" cy="2" r="3" fill="#3a2a1e" />
            <path d="M-9 15q9 8 18 0" fill="none" stroke="#9a6b4a" strokeWidth="3" strokeLinecap="round" />
          </>
        )}
        {stage === 1 && (
          <>
            <path d="M-14 2h10M4 2h10" stroke="#3a2a1e" strokeWidth="3" strokeLinecap="round" />
            <path d="M-8 17h16" stroke="#9a6b4a" strokeWidth="3" strokeLinecap="round" />
          </>
        )}
        {stage === 2 && (
          <>
            <path d="M-14 -1l8 6M-6 -1l-8 6M6 -1l8 6M14 -1l-8 6" stroke="#3a2a1e" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M-9 19q9-8 18 0" fill="none" stroke="#9a6b4a" strokeWidth="3" strokeLinecap="round" />
          </>
        )}
        {stage === 3 && (
          <>
            <path d="M-14 -1l8 6M-6 -1l-8 6M6 -1l8 6M14 -1l-8 6" stroke="#3a2a1e" strokeWidth="2.6" strokeLinecap="round" />
            <ellipse cy="19" rx="6" ry="4" fill="#9a6b4a" />
          </>
        )}
        {stage >= 2 && (
          <g className="animate-beat origin-center-fill" style={{ animationDuration: stage === 3 ? "0.5s" : "0.9s" }}>
            <path d="M-6 60c-12-10-6-20 0-14 6-6 12 4 0 14z" fill="#cf4a3a" transform="translate(30 6) scale(1.4)" />
          </g>
        )}
      </g>
      {/* مؤشر الأكسجين */}
      <g transform="translate(24 20)">
        <rect width="150" height="20" rx="10" fill="#e5f4f8" stroke="#aedbe5" />
        <rect width={(150 * o2) / 100} height="20" rx="10" fill="#4aa5bd" style={{ transition: "width .3s" }} />
        <text x="75" y="14" textAnchor="middle" fontSize="12" fontWeight="700" fill="#153843">الأكسجين</text>
      </g>
    </Stage>
  );
}

function RoomLab() {
  const [heater, setHeater] = useState(false);
  const [windowOpen, setWindowOpen] = useState(false);
  const [detector, setDetector] = useState(false);
  const [o2, setO2] = useState(100);
  const [co, setCo] = useState(0);
  const { setFlag } = useLab();
  const st = useRef({ heater, windowOpen, o2, co });
  st.current = { heater, windowOpen, o2, co };

  useEffect(() => {
    const t = setInterval(() => {
      const s = st.current;
      let no2 = s.o2;
      let nco = s.co;
      if (s.heater) {
        no2 -= s.windowOpen ? 0.12 : 0.9;
        nco += s.windowOpen ? 0.1 : no2 < 70 ? 2.2 : 0.5;
      } else {
        no2 += s.windowOpen ? 0.8 : 0.03;
        nco -= s.windowOpen ? 0 : 0.05;
      }
      if (s.windowOpen) {
        no2 += 0.8;
        nco -= 1.6;
      }
      setO2(Math.max(35, Math.min(100, no2)));
      setCo(Math.max(0, Math.min(100, nco)));
    }, 200);
    return () => clearInterval(t);
  }, []);

  const alarm = detector && co > 20;
  useEffect(() => {
    if (alarm) setFlag("co-detector", true);
  }, [alarm, setFlag]);
  const stage = co < 12 ? 0 : co < 35 ? 1 : co < 62 ? 2 : 3;
  const msgs = [
    "الغرفة آمنة الآن.",
    "بدأ الشخص يشعر بالإعياء… الهواء ينقص الأكسجين ويظهر CO.",
    "إعياء شديد! ماذا تفعل؟ افتح النافذة وأخرجه إلى الهواء الطلق.",
    "خطر شديد: اضطراب في دقات القلب. أخرجوه فوراً واتصلوا بالإسعاف!",
  ];
  const reset = () => {
    setHeater(false);
    setWindowOpen(false);
    setO2(100);
    setCo(0);
  };

  return (
    <Card>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <H3 icon={Wind}>الغرفة المحكمة والمدفأة: ماذا يحدث على مدى دقائق؟</H3>
        <EnrichTag>نموذج نوعي</EnrichTag>
      </div>
      <p className="mb-4 leading-8 text-muted">
        شغّل المدفأة وراقب الغرفة المغلقة: الأكسجين يُستهلك، فيصير الاحتراق غير تام ويتراكم <Chem f="CO" /> بلا لون ولا رائحة. ثم جرّب الحلول!
      </p>
      <div className="grid items-start gap-6 lg:grid-cols-[1.4fr_1fr]">
        <RoomScene heater={heater} windowOpen={windowOpen} o2={o2} co={co} detector={detector} alarm={alarm} />
        <div className="space-y-3">
          <Toggle checked={heater} onChange={setHeater} label="تشغيل مدفأة الوقود" tone="sun" icon={<PlayIcon on={heater} />} />
          <Toggle checked={windowOpen} onChange={setWindowOpen} label="فتح النافذة (تهوية)" tone="lagoon" icon={<Wind size={17} className="text-lagoon-600" />} />
          <Toggle checked={detector} onChange={setDetector} label="تركيب كاشف أحادي أكسيد الكربون" tone="leaf" icon={<BellRing size={17} className="text-leaf-600" />} />
          <Meter label="الأكسجين في الغرفة" value={o2} from="#7cc2d3" to="#277088" />
          <Meter label={<span>غاز <Chem f="CO" /> في الغرفة</span>} value={co} from="#f2a89c" to="#8f2f26" />
          <div className={cn("rounded-2xl border-2 p-3.5 leading-8 transition-colors", stage === 0 ? "border-leaf-300 bg-leaf-50" : stage === 1 ? "border-sun-300 bg-sun-50" : "border-clay-300 bg-clay-50")}>
            <p className="font-bold text-ink">{msgs[stage]}</p>
            {alarm && <p className="mt-1 flex items-center gap-2 font-bold text-clay-700"><BellRing size={16} className="animate-wobble" /> أطلق الكاشف إنذاراً! افتح النافذة واخرج.</p>}
          </div>
          <Btn variant="ghost" onClick={reset}>
            <RotateCcw size={16} /> أعد الغرفة
          </Btn>
        </div>
      </div>
    </Card>
  );
}

function PlayIcon({ on }: { on: boolean }) {
  return on ? <PauseCircle size={17} className="text-sun-600" /> : <Play size={17} className="text-sun-600" />;
}

/* ---------------------------------------------------------------- قضية للبحث */

const TIPS = [
  "أهوّي الغرفة وأترك نافذة مواربة عند استخدام مدفأة وقود.",
  "أصيّن المدفأة والمداخن دورياً وأتأكد من سلامتها.",
  "أركّب كاشف أحادي أكسيد الكربون إن أمكن.",
  "لا أنام والمدفأة تعمل في غرفة مغلقة.",
  "أبتعد فوراً عن المكان وأطلب المساعدة عند الشعور بالصداع والإعياء.",
];

function Research() {
  const { flags, setFlag } = useLab();
  const notes = typeof flags["co-notes"] === "string" ? (flags["co-notes"] as string) : "";
  const [checked, setChecked] = useState<number[]>([]);
  return (
    <Card>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <H3 icon={NotebookPen}>قضية للبحث: حياتنا في الغرف المحكمة</H3>
        <BookTag p="27" />
      </div>
      <BookQuote p="27">
        تتعرّض حياة الإنسان للخطر في الغرف محكمة الإغلاق التي تستخدم فيها مدافئ الوقود للتدفئة في أيام الشتاء القارس، ابحث في ذلك.
      </BookQuote>
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <div className="space-y-3">
          <p className="font-bold text-ink">أسئلة توجيهية لبحثك:</p>
          <ol className="list-decimal space-y-1.5 ps-6 leading-8 text-muted marker:font-bold marker:text-leaf-600">
            <li>ما نوع الاحتراق الذي يحدث في المدفأة عندما ينقص الأكسجين؟</li>
            <li>ما الغاز السام المتكوّن، وما صفاته؟</li>
            <li>كيف يؤثّر في الجسم؟ (ارجع إلى محطة الدم).</li>
            <li>كيف نحمي أنفسنا وأسرنا؟</li>
          </ol>
          <label className="block">
            <span className="mb-1 block text-sm font-bold text-muted">اكتب ملخّص بحثك (يُحفظ على جهازك):</span>
            <textarea
              dir="rtl"
              rows={6}
              value={notes}
              onChange={(e) => setFlag("co-notes", e.target.value)}
              placeholder="اكتب هنا أهم ما توصلت إليه…"
              className="w-full rounded-2xl border-2 border-leaf-200 bg-white p-3 leading-8 outline-none transition focus:border-leaf-500"
            />
          </label>
          <Reveal label="إجابة مرشدة للبحث">
            <p>
              عند نقص التهوية يقلّ الأكسجين فيصبح احتراق الوقود <b>غير تام</b>، فيتكوّن غاز <Chem f="CO" /> عديم اللون والرائحة. يتحد مع كريات الدم الحمراء فيمنعها من
              نقل الأكسجين، فيحدث الإعياء واضطراب دقات القلب، وقد يؤدي إلى الوفاة. الوقاية: التهوية، وصيانة المدفأة، وكاشف CO، وعدم النوم والمدفأة تعمل.
            </p>
          </Reveal>
        </div>
        <div>
          <p className="mb-3 font-bold text-ink">قائمة الوقاية — علّم ما ستطبّقه في بيتك:</p>
          <div className="space-y-2">
            {TIPS.map((t, i) => {
              const on = checked.includes(i);
              return (
                <button
                  key={t}
                  onClick={() => setChecked((c) => (on ? c.filter((x) => x !== i) : [...c, i]))}
                  aria-pressed={on}
                  className={cn("flex w-full items-start gap-3 rounded-2xl border-2 p-3 text-start transition", on ? "border-leaf-400 bg-leaf-50" : "border-slate-200 bg-white hover:border-leaf-300")}
                >
                  <span className={cn("mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-lg", on ? "bg-leaf-600 text-white" : "bg-slate-100 text-slate-400")}>
                    <ShieldCheck size={15} />
                  </span>
                  <span className="leading-8">{t}</span>
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-sm text-muted">
            التزمت بـ <Num>{checked.length}</Num> من <Num>{TIPS.length}</Num> إجراءات.
          </p>
        </div>
      </div>
    </Card>
  );
}

export default function CarbonMonoxide() {
  return (
    <>
      <SectionHead
        icon={HeartPulse}
        kicker="ص 27 · إضاءة + قضية للبحث"
        title="أحادي أكسيد الكربون: القاتل الصامت"
        tags={
          <>
            <Tag tone="white">كريات الدم</Tag>
            <Tag tone="white">غرفة المدفأة</Tag>
            <Tag tone="white" icon={ShieldCheck}>
              بحث ووقاية
            </Tag>
          </>
        }
      >
        هو ناتج الاحتراق غير التام، لا يُرى ولا يُشمّ، وضحاياه كثيرون في الشتاء. افهم كيف يعمل، وكيف تحمي نفسك ومن حولك.
      </SectionHead>
      <HemoLab />
      <RoomLab />
      <Research />
      <Card>
        <BookQuote p="28">غاز عديم اللون وسام جداً:</BookQuote>
        <div className="mt-3">
          <Choice
            bare
            cols={4}
            options={["الهدروجين", "النيتروجين", <span key="c">أحادي أكسيد الكربون (<Chem f="CO" />)</span>, "الأكسجين"]}
            answer={2}
            why={
              <>
                أحادي أكسيد الكربون <Chem f="CO" /> — عديم اللون وسام جداً لأنه يتّحد مع كريات الدم الحمراء. ولا تخلط بينه وبين ثنائي أكسيد الكربون <Chem f="CO2" />.
              </>
            }
          />
        </div>
      </Card>
    </>
  );
}
