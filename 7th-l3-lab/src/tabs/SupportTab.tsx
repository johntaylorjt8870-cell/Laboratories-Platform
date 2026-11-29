import { useState } from "react";
import { Ruler, CheckCircle2, XCircle, MapPin, Move, ArrowRightCircle, Gauge, Compass, RotateCcw } from "lucide-react";
import { Card, SectionTitle, Definition, Slider, Callout, Btn } from "../components/ui";
import { M } from "../components/Math";
import { SvgDefs, Arrow, SvgMath, SvgTag, Person, C } from "../components/svgKit";
import type { TabProps } from "./IntroTab";

/* ---------- 1) عناصر القوة الأربعة ---------- */
type El = "point" | "support" | "dir" | "mag";
const ELEMENTS: { id: El; title: string; icon: React.ReactNode; text: string; color: string }[] = [
  { id: "point", title: "نقطة التأثير", icon: <MapPin size={18} />, color: "#c9566b", text: "النقطة من الجسم التي تُطبَّق عندها القوة، وهي بداية السهم الذي نرسمه." },
  { id: "support", title: "الحامل", icon: <Move size={18} />, color: "#2f7fb0", text: "المستقيم الذي تؤثر وفقه القوة. يمرّ عبر السهم ويمتدّ في الاتجاهين، ولذلك نقول «قوى على حامل واحد» إذا انطبقت حوامل قواها." },
  { id: "dir", title: "الجهة", icon: <ArrowRightCircle size={18} />, color: "#d98324", text: "الاتجاه الذي تدفع أو تشدّ فيه القوة على الحامل، ويمثّلها رأس السهم. على الحامل الواحد توجد جهتان فقط: هذه أو المعاكسة لها." },
  { id: "mag", title: "الشدة", icon: <Gauge size={18} />, color: "#8a4fa0", text: "مقدار القوة ويُقاس بالنيوتن (N) باستعمال الربيعة (الدينامومتر). يمثّلها طول السهم بحسب مقياس رسم، مثلاً كل 1 cm يمثّل 10 N." },
];

function ElementsExplorer() {
  const [sel, setSel] = useState<El>("point");
  const [F, setF] = useState(30);
  const len = F * 4;
  const dim = (e: El) => (sel === e ? 1 : 0.28);
  const ax = 300;
  const ay = 188;
  return (
    <Card className="p-5 md:p-7">
      <SectionTitle icon={<Compass />} title="تشريح القوة: أربعة عناصر تصف أي قوة" sub="اختر عنصراً لتراه مضاءً على الرسم، وغيّر الشدة لترى السهم يتمدّد" />
      <div className="flex flex-wrap gap-2 mb-4">
        {ELEMENTS.map((e) => (
          <button
            key={e.id}
            onClick={() => setSel(e.id)}
            className="flex items-center gap-2 rounded-full px-4 py-2 font-semibold text-sm border-2 transition cursor-pointer"
            style={{
              borderColor: e.color,
              background: sel === e.id ? e.color : "#fff",
              color: sel === e.id ? "#fff" : e.color,
            }}
          >
            {e.icon}
            {e.title}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 800 300" className="w-full rounded-2xl border border-leaf-200 bg-white" style={{ direction: "ltr" }}>
        <SvgDefs />
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="#dfeadc" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="800" height="300" fill="url(#grid)" />
        <rect x="0" y="230" width="800" height="70" fill="url(#ground)" />
        {/* الحامل */}
        <g opacity={dim("support")}>
          <line x1="14" y1={ay} x2="786" y2={ay} stroke={C.f1} strokeWidth="3" strokeDasharray="12 8" className="dash-flow" />
          <SvgTag x={690} y={ay - 34} text="الحامل" color={C.f1} />
        </g>
        {/* الجسم */}
        <g filter="url(#shadow)">
          <rect x="170" y="148" width="130" height="82" rx="12" fill="url(#crate)" />
        </g>
        <line x1="170" y1="190" x2="300" y2="190" stroke="#2f5837" strokeOpacity="0.4" />
        <text x="235" y="176" textAnchor="middle" fontSize="15" fill="#fff" fontWeight="600" direction="rtl">الجسم</text>
        {/* السهم */}
        <g opacity={sel === "dir" || sel === "mag" || sel === "point" ? 1 : 0.55}>
          <Arrow x={ax} y={ay} len={len} color={C.f2} />
        </g>
        {/* نقطة التأثير */}
        <g opacity={dim("point")}>
          <circle cx={ax} cy={ay} r="20" fill="none" stroke={C.rose} strokeWidth="3" className="shake" />
          <SvgTag x={ax - 6} y={ay + 62} text="نقطة التأثير" color={C.rose} />
          <line x1={ax - 6} y1={ay + 42} x2={ax} y2={ay + 22} stroke={C.rose} strokeWidth="2" />
        </g>
        {/* الجهة */}
        <g opacity={dim("dir")}>
          <circle cx={ax + len} cy={ay} r="26" fill={C.f2} opacity="0.18" />
          <SvgTag x={ax + len + 6} y={ay - 52} text="الجهة: نحو اليمين" color={C.f2} />
        </g>
        {/* الشدة */}
        <g opacity={dim("mag")}>
          <line x1={ax} y1={ay + 34} x2={ax + len} y2={ay + 34} stroke={C.res} strokeWidth="2.5" />
          {Array.from({ length: Math.floor(F / 10) + 1 }).map((_, i) => (
            <g key={i}>
              <line x1={ax + i * 40} y1={ay + 27} x2={ax + i * 40} y2={ay + 41} stroke={C.res} strokeWidth="2.5" />
            </g>
          ))}
          <SvgMath x={ax + len / 2} y={ay + 62} tex={`F=${F}\\,\\mathrm{N}`} color={C.res} bg="#fff" />
          <SvgTag x={ax + len / 2 - 70} y={ay - 62} text="مقياس الرسم" color={C.res} w={110} />
          <SvgMath x={ax + len / 2 + 14} y={ay - 62} anchor="start" tex="1\,\mathrm{cm}\to 10\,\mathrm{N}" color={C.res} w={150} />
        </g>
      </svg>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl p-4 border-2" style={{ borderColor: ELEMENTS.find((e) => e.id === sel)!.color, background: "#fff" }}>
          <div className="font-bold mb-1" style={{ color: ELEMENTS.find((e) => e.id === sel)!.color }}>
            {ELEMENTS.find((e) => e.id === sel)!.title}
          </div>
          <p className="text-leaf-900/90">{ELEMENTS.find((e) => e.id === sel)!.text}</p>
        </div>
        <Slider label="شدة القوة" tex="F" value={F} min={10} max={60} step={10} onChange={setF} color={C.f2} />
      </div>
    </Card>
  );
}

/* ---------- 2) هل القوتان على حامل واحد؟ ---------- */
function CollinearLab() {
  const [theta, setTheta] = useState(0);
  const cx = 400;
  const cy = 170;
  const L1 = 150;
  const L2 = 120;
  const rad = (theta * Math.PI) / 180;
  const same = theta === 0 || theta === 180 || theta === 360;
  const lx = cx + Math.cos(rad) * (L2 + 38);
  const ly = cy - Math.sin(rad) * (L2 + 38);
  return (
    <Card className="p-5 md:p-7">
      <SectionTitle icon={<Ruler />} title="مختبر الحامل: متى تكون القوتان على حامل واحد؟" sub="أدِر القوة الثانية حول نقطة التأثير وراقب حاملَي القوتين" />
      <svg viewBox="0 0 800 340" className="w-full rounded-2xl border border-leaf-200 bg-white" style={{ direction: "ltr" }}>
        <SvgDefs />
        <defs>
          <radialGradient id="ball" cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#a7d4a0" />
            <stop offset="1" stopColor="#3b6f40" />
          </radialGradient>
          <pattern id="grid2" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="#e5eee2" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="800" height="340" fill="url(#grid2)" />
        {/* حامل القوة الأولى */}
        <line x1="10" y1={cy} x2="790" y2={cy} stroke={C.f1} strokeWidth="2.5" strokeDasharray="10 7" opacity={0.7} />
        {/* حامل القوة الثانية */}
        <g transform={`rotate(${-theta} ${cx} ${cy})`}>
          <line x1="-400" y1={cy} x2="1200" y2={cy} stroke={C.f2} strokeWidth="2.5" strokeDasharray="10 7" opacity={same ? 0 : 0.8} />
        </g>
        {/* زاوية */}
        {!same && (
          <path
            d={`M ${cx + 56} ${cy} A 56 56 0 ${theta > 180 ? 1 : 0} 0 ${cx + 56 * Math.cos(rad)} ${cy - 56 * Math.sin(rad)}`}
            fill="none"
            stroke={C.res}
            strokeWidth="3"
          />
        )}
        <circle cx={cx} cy={cy} r="26" fill="url(#ball)" filter="url(#shadow)" />
        <Arrow x={cx} y={cy} len={L1} color={C.f1} />
        <g transform={`rotate(${-theta} ${cx} ${cy})`}>
          <Arrow x={cx} y={cy} len={L2} color={C.f2} />
        </g>
        <SvgMath x={cx + L1 + 12} y={cy - 24} anchor="start" tex="\vec{F_1}" color={C.f1} size={22} w={60} />
        <SvgMath x={lx} y={ly} tex="\vec{F_2}" color={C.f2} size={22} w={60} />
        <SvgMath x={cx + 86} y={cy + (theta > 0 && theta < 180 ? -26 : 26)} tex={`\\theta=${theta}^\\circ`} color={C.res} bg="#fff" w={90} />
        <SvgTag x={110} y={cy - 22} text="حامل القوة الأولى" color={C.f1} />
        {!same && <SvgTag x={140} y={300} text="حامل القوة الثانية مختلف!" color={C.f2} />}
      </svg>

      <div className="grid gap-4 md:grid-cols-[1fr_auto] items-center mt-4">
        <Slider label="زاوية القوة الثانية" tex="\theta" value={theta} min={0} max={360} step={15} unit="^\circ" onChange={setTheta} color={C.res} />
        <div className="flex flex-wrap gap-2">
          <Btn variant="soft" onClick={() => setTheta(0)}>نفس الجهة</Btn>
          <Btn variant="soft" onClick={() => setTheta(180)}>جهتان متعاكستان</Btn>
          <Btn variant="soft" onClick={() => setTheta(90)}>عمودياً</Btn>
        </div>
      </div>

      <div
        className={`mt-4 rounded-2xl p-4 flex items-center gap-3 font-semibold pop-in ${same ? "bg-leaf-100 text-leaf-800" : "bg-rose/10 text-rose"}`}
        key={String(same)}
      >
        {same ? <CheckCircle2 /> : <XCircle />}
        {same ? (
          <span>
            القوتان على <b>حامل واحد</b> (حاملاهما منطبقان) — لذلك نستطيع جمعهما أو طرحهما جبرياً بسهولة.
          </span>
        ) : (
          <span>
            الحاملان مختلفان، فالقوتان <b>ليستا على حامل واحد</b>. حساب المحصّلة هنا يحتاج طرائق أخرى لن ندرسها في هذا الدرس.
          </span>
        )}
      </div>
    </Card>
  );
}

/* ---------- 3) مشاهد من الحياة ---------- */
function RopeScene() {
  return (
    <svg viewBox="0 0 800 300" className="w-full rounded-2xl border border-leaf-200 bg-white" style={{ direction: "ltr" }}>
      <SvgDefs />
      <rect width="800" height="300" fill="url(#sky)" />
      <rect y="232" width="800" height="68" fill="url(#ground)" />
      <rect y="232" width="800" height="5" fill="#6aa46a" />
      <line x1="40" y1="160" x2="760" y2="160" stroke={C.f1} strokeWidth="2.5" strokeDasharray="10 7" className="dash-flow" opacity="0.8" />
      <path d="M120,160 Q260,166 400,160 T680,160" stroke="#a5834f" strokeWidth="8" fill="none" strokeLinecap="round" />
      <path d="M120,160 Q260,166 400,160 T680,160" stroke="#d1b07a" strokeWidth="2" strokeDasharray="6 6" fill="none" />
      <polygon points="400,160 392,184 408,184" fill={C.rose} />
      <circle cx="400" cy="160" r="9" fill="#fff" stroke={C.rose} strokeWidth="3" />
      <Person x={130} y={236} dir={1} lean={14} shirt="#2f7fb0" />
      <Person x={70} y={236} dir={1} lean={14} shirt="#4d9bc8" skin="#c68a63" hair="#222" />
      <Person x={670} y={236} dir={-1} lean={14} shirt="#d98324" />
      <Person x={730} y={236} dir={-1} lean={14} shirt="#e7a355" skin="#c68a63" hair="#222" />
      <Arrow x={400} y={110} len={-110} color={C.f1} thick={8} />
      <Arrow x={400} y={110} len={110} color={C.f2} thick={8} />
      <SvgMath x={270} y={78} tex="\vec{F_1}" color={C.f1} size={22} w={50} />
      <SvgMath x={530} y={78} tex="\vec{F_2}" color={C.f2} size={22} w={50} />
      <SvgTag x={400} y={200} text="الحبل = الحامل" color={C.f1} />
    </svg>
  );
}

function CarScene() {
  return (
    <svg viewBox="0 0 800 300" className="w-full rounded-2xl border border-leaf-200 bg-white" style={{ direction: "ltr" }}>
      <SvgDefs />
      <rect width="800" height="300" fill="url(#sky)" />
      <rect y="232" width="800" height="68" fill="#8a9a90" />
      <rect y="232" width="800" height="5" fill="#a9b6ad" />
      {[60, 220, 380, 540, 700].map((x) => (
        <rect key={x} x={x} y="268" width="70" height="6" rx="3" fill="#fff" opacity="0.7" />
      ))}
      <line x1="30" y1="170" x2="770" y2="170" stroke={C.f1} strokeWidth="2.5" strokeDasharray="10 7" className="dash-flow" opacity="0.7" />
      {/* سيارة */}
      <g transform="translate(520 0)" filter="url(#shadow)">
        <path d="M0,214 L0,184 Q2,170 18,168 L50,164 Q66,138 96,136 L150,136 Q178,140 192,166 L210,170 Q226,176 226,196 L226,214 Z" fill="#c9566b" />
        <path d="M62,162 Q72,146 94,146 L116,146 L116,164Z" fill="#dff0f4" />
        <path d="M126,146 L150,146 Q166,150 176,164 L126,164Z" fill="#dff0f4" />
        <circle cx="52" cy="216" r="22" fill="#2b3a2f" />
        <circle cx="52" cy="216" r="11" fill="#dfe8dd" />
        <circle cx="178" cy="216" r="22" fill="#2b3a2f" />
        <circle cx="178" cy="216" r="11" fill="#dfe8dd" />
      </g>
      {/* أشخاص يدفعون السيارة */}
      <Person x={470} y={236} dir={1} lean={-12} shirt="#2f7fb0" />
      <Person x={410} y={236} dir={1} lean={-12} shirt="#4d9bc8" skin="#c68a63" hair="#222" />
      <Person x={350} y={236} dir={1} lean={-12} shirt="#3b6f40" skin="#f0c9a3" />
      <Arrow x={410} y={110} len={90} color={C.f1} thick={8} />
      <Arrow x={410} y={140} len={150} color={C.f2} thick={8} />
      <Arrow x={410} y={80} len={240} color={C.res} thick={8} />
      <SvgMath x={500} y={110} anchor="start" tex="\vec{F_1}" color={C.f1} size={20} w={40} />
      <SvgMath x={570} y={140} anchor="start" tex="\vec{F_2}" color={C.f2} size={20} w={40} />
      <SvgMath x={660} y={80} anchor="start" tex="\vec{F}" color={C.res} size={22} w={40} />
      <SvgTag x={140} y={60} text="الجهة نفسها: تجتمع القوى" color={C.leafDark} w={230} />
    </svg>
  );
}

/* ---------- 4) صنّف: هل هي على حامل واحد؟ ---------- */
const CASES = [
  { t: "فريقان يشدّان طرفَي حبل في جهتين متعاكستين", yes: true },
  { t: "شخصان يدفعان صندوقاً: أحدهما من الأمام والآخر من الجانب (عمودياً)", yes: false },
  { t: "ثلاثة أشخاص يدفعون سيارة معطّلة من الخلف على الخط نفسه", yes: true },
  { t: "قارب تشدّه قوتان في جهتين تصنعان زاوية 60° بينهما", yes: false },
];

function Classify() {
  const [ans, setAns] = useState<(boolean | null)[]>(CASES.map(() => null));
  const score = ans.filter((a, i) => a === CASES[i].yes).length;
  const all = ans.every((a) => a !== null);
  return (
    <Card className="p-5 md:p-7">
      <SectionTitle icon={<CheckCircle2 />} title="صنّف الحالات: هل القوتان على حامل واحد؟" />
      <div className="grid gap-3">
        {CASES.map((c, i) => {
          const a = ans[i];
          const ok = a === c.yes;
          return (
            <div key={i} className="rounded-2xl border border-leaf-200 bg-white p-4 flex flex-wrap items-center gap-3">
              <div className="flex-1 min-w-56 font-medium">{c.t}</div>
              <div className="flex gap-2">
                {[true, false].map((v) => (
                  <button
                    key={String(v)}
                    onClick={() => setAns((s) => s.map((x, j) => (j === i ? v : x)))}
                    className={`rounded-xl px-4 py-1.5 font-semibold text-sm border-2 transition cursor-pointer ${
                      a === v ? (ok ? "bg-leaf-600 border-leaf-600 text-white" : "bg-rose border-rose text-white") : "border-leaf-200 hover:bg-leaf-50"
                    }`}
                  >
                    {v ? "نعم" : "لا"}
                  </button>
                ))}
              </div>
              {a !== null && (
                <div className={`w-full text-sm pop-in ${ok ? "text-leaf-700" : "text-rose"}`}>
                  {ok ? "إجابة صحيحة. " : "راجع الحاملين. "}
                  {c.yes ? "الحاملان منطبقان على مستقيم واحد." : "الحاملان يتقاطعان ولا ينطبقان."}
                </div>
              )}
            </div>
          );
        })}
      </div>
      {all && (
        <div className="mt-4 flex items-center justify-between rounded-2xl bg-leaf-700 text-white p-4 pop-in">
          <span className="font-bold">
            نتيجتك: <M tex={`${score}/${CASES.length}`} />
          </span>
          <Btn variant="ghost" onClick={() => setAns(CASES.map(() => null))}>
            <span className="text-white flex items-center gap-1"><RotateCcw size={14} /> إعادة</span>
          </Btn>
        </div>
      )}
    </Card>
  );
}

export default function SupportTab({ go }: TabProps) {
  return (
    <div className="space-y-6">
      <Card className="p-5 md:p-7">
        <SectionTitle number="1" title="القوى على حامل واحد" sub="ص 29–30 من الكتاب" />
        <Definition title="القوى على حامل واحد">هي القوى التي تؤثر وفق مستقيم واحد.</Definition>
        <p className="mt-4 leading-loose">
          تخيّل لعبة شدّ الحبل: الحبل نفسه هو <b>الحامل</b>، لأن الفريقين يشدّان على المستقيم نفسه. لذلك يسهل تحليل
          النتيجة: إمّا أن يتحرك الحبل نحو فريق أو يبقى متوازناً.
        </p>
      </Card>

      <ElementsExplorer />
      <CollinearLab />

      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="p-5">
          <h3 className="font-bold text-leaf-800 mb-3">مشهد ١: شدّ الحبل — قوتان متعاكستان</h3>
          <RopeScene />
        </Card>
        <Card className="p-5">
          <h3 className="font-bold text-leaf-800 mb-3">مشهد ٢: دفع سيارة — قوى بالجهة نفسها</h3>
          <CarScene />
        </Card>
      </div>

      <Classify />

      <Callout tone="fact" title="إثراء: لماذا نهتم بالحامل؟">
        القوّة كمية <b>شعاعية</b>: لا تكفي شدتها لوصفها، بل نحتاج أيضاً الحامل والجهة ونقطة التأثير. لذلك نرمز لها بسهم
        فوقه <M tex="\vec{F}" />، وعندما تكون القوى على حامل واحد نستطيع أن نجري عليها عمليات جمع وطرح عادية كما نفعل
        على محور الأعداد.
        <div className="mt-3 flex gap-2 flex-wrap">
          <Btn onClick={() => go("same")}>التالي: القوى بجهة واحدة</Btn>
        </div>
      </Callout>
    </div>
  );
}
