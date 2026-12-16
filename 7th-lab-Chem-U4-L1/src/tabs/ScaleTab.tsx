import { useEffect, useMemo, useState } from "react";
import { Calculator, Pause, Play, Ruler, ZoomIn } from "lucide-react";
import { cn } from "@/utils/cn";
import { nucleusLayout } from "@/components/AtomViz";
import { Btn, Callout, Panel, QuickCheckSet, SubTitle, TabIntro, type MCQ } from "@/components/ui";
import { R, Tex } from "@/lib/rich";
import type { TabProps } from "./types";

const R0 = 165; // نصف قطر الذرّة على الشاشة عند التكبير ×1
const CX = 300;
const CY = 190;
const LAY = nucleusLayout(6, 6);

function ZoomStage({ e }: { e: number }) {
  const z = Math.pow(10, e);
  const ra = R0 * z;
  const rn = ra / 100000;
  const showElectrons = z <= 40;
  const showNucleons = rn >= 15;
  const f = rn / LAY.R;
  const big = ra > 3000;
  return (
    <svg viewBox="0 0 600 380" className="h-auto w-full rounded-[1.6rem]" role="img" aria-label="تكبير الذرّة نحو النواة">
      <defs>
        <radialGradient id="zCloud" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#5b9bd5" stopOpacity=".1" />
          <stop offset=".75" stopColor="#5b9bd5" stopOpacity=".16" />
          <stop offset="1" stopColor="#5b9bd5" stopOpacity=".34" />
        </radialGradient>
        <radialGradient id="zP" cx=".35" cy=".3" r=".85">
          <stop offset="0" stopColor="#ffc2b6" />
          <stop offset=".5" stopColor="#e0604e" />
          <stop offset="1" stopColor="#a9382a" />
        </radialGradient>
        <radialGradient id="zN" cx=".35" cy=".3" r=".85">
          <stop offset="0" stopColor="#eef3f1" />
          <stop offset=".5" stopColor="#92a39b" />
          <stop offset="1" stopColor="#5a6c64" />
        </radialGradient>
        <radialGradient id="zE" cx=".35" cy=".3" r=".85">
          <stop offset="0" stopColor="#cfe8ff" />
          <stop offset=".5" stopColor="#3a84c6" />
          <stop offset="1" stopColor="#1d5286" />
        </radialGradient>
        <radialGradient id="zH">
          <stop offset="0" stopColor="#e0604e" stopOpacity=".35" />
          <stop offset="1" stopColor="#e0604e" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="600" height="380" fill="#f7fbf8" />
      <rect width="600" height="380" fill="url(#zGrid)" opacity=".5" />
      <pattern id="zGrid" width="30" height="30" patternUnits="userSpaceOnUse">
        <path d="M30 0H0V30" fill="none" stroke="#c6dfcc" strokeWidth=".8" />
      </pattern>
      <rect width="600" height="380" fill="url(#zGrid)" />

      {/* سحابة الذرّة */}
      {big ? (
        <rect width="600" height="380" fill="#5b9bd5" opacity=".16" />
      ) : (
        <circle cx={CX} cy={CY} r={ra} fill="url(#zCloud)" stroke="#3a84c6" strokeOpacity=".6" strokeWidth="2" strokeDasharray="6 6" />
      )}

      {/* مدارات وإلكترونات (عند التكبير الصغير فقط) */}
      {showElectrons && (
        <g transform={`translate(${CX} ${CY}) scale(${z})`}>
          {[
            { r: 0.5, n: 2, d: 7 },
            { r: 0.88, n: 4, d: 11 },
          ].map((o, k) => (
            <g key={k} className="orbit" style={{ "--dur": `${o.d}s`, transformOrigin: "0px 0px", animationDirection: k ? "reverse" : "normal" } as React.CSSProperties}>
              <circle r={R0 * o.r} fill="none" stroke="#6ba97f" strokeOpacity=".7" strokeWidth={1.4 / z} strokeDasharray={`${3 / z} ${6 / z}`} />
              {Array.from({ length: o.n }).map((_, j) => {
                const a = (2 * Math.PI * j) / o.n + k;
                return <circle key={j} cx={R0 * o.r * Math.cos(a)} cy={R0 * o.r * Math.sin(a)} r={8 / z} fill="url(#zE)" stroke="#1d5286" strokeWidth={0.8 / z} />;
              })}
            </g>
          ))}
        </g>
      )}

      {/* النواة */}
      <g transform={`translate(${CX} ${CY})`}>
        {!showNucleons && (
          <>
            <circle r={Math.max(rn, 1.8)} fill="#e0604e" stroke="#a9382a" strokeWidth=".6" />
            {rn < 10 && (
              <>
                <circle r="16" fill="none" stroke="#e0604e" strokeWidth="2" className="ping-ring" style={{ transformOrigin: "0px 0px" }} />
                <circle r="16" fill="none" stroke="#e0604e" strokeWidth="1.5" strokeDasharray="3 4" />
                <line x1="14" y1="-14" x2="58" y2="-48" stroke="#a5361f" strokeWidth="1.6" />
                <g transform="translate(60 -62)">
                  <rect x="0" y="-4" width="96" height="30" rx="15" fill="#fdeeea" stroke="#e0604e" />
                  <text x="48" y="16" textAnchor="middle" fontSize="14" fontWeight="700" fill="#a5361f">
                    النواة هنا!
                  </text>
                </g>
              </>
            )}
          </>
        )}
        {showNucleons && (
          <>
            <circle r={rn * 1.25} fill="url(#zH)" />
            {LAY.pts.map((q, i) => (
              <g key={i} className="nucleon" style={{ animationDelay: `${-((i * 0.37) % 2.4)}s` }}>
                <circle cx={q.x * f} cy={q.y * f} r={LAY.rn * f} fill={q.proton ? "url(#zP)" : "url(#zN)"} stroke={q.proton ? "#8e2c20" : "#4c5d55"} strokeWidth="1" strokeOpacity=".6" />
                {q.proton && (
                  <>
                    <rect x={q.x * f - LAY.rn * f * 0.4} y={q.y * f - 1.6} width={LAY.rn * f * 0.8} height="3.2" rx="1.6" fill="#fff" />
                    <rect x={q.x * f - 1.6} y={q.y * f - LAY.rn * f * 0.4} width="3.2" height={LAY.rn * f * 0.8} rx="1.6" fill="#fff" />
                  </>
                )}
              </g>
            ))}
          </>
        )}
      </g>
    </svg>
  );
}

/* ───────── أدوات التنسيق ───────── */
function fmtNum(v: number): string {
  const s = v >= 100 ? v.toFixed(0) : v >= 10 ? v.toFixed(1) : v.toFixed(2);
  return s.replace(/\.?0+$/, "");
}
function fmtLen(m: number): string {
  if (m >= 1000) return `${fmtNum(m / 1000)}\\ \\mathrm{km}`;
  if (m >= 1) return `${fmtNum(m)}\\ \\mathrm{m}`;
  if (m >= 0.01) return `${fmtNum(m * 100)}\\ \\mathrm{cm}`;
  if (m >= 0.001) return `${fmtNum(m * 1000)}\\ \\mathrm{mm}`;
  return `${fmtNum(m * 1e6)}\\ \\mu\\mathrm{m}`;
}

const NUC_OBJECTS = [
  { name: "حبّة رمل", mm: 0.5, say: "نصف طول ملعب كرة قدم تقريباً" },
  { name: "رأس دبّوس", mm: 1, say: "طول ملعب كرة قدم تقريباً" },
  { name: "حبّة بازلاء", mm: 4, say: "مضمار ركض واحد تقريباً ($400\\ \\mathrm{m}$)" },
  { name: "كرة زجاجية صغيرة", mm: 8, say: "مسافة تحتاج نحو عشر دقائق مشياً" },
];
const ATOM_OBJECTS = [
  { name: "غرفة", m: 2.5, say: "أدقّ من شعرة رأس" },
  { name: "ساحة مدرسة", m: 20, say: "حبّة غبار أو ملح ناعمة" },
  { name: "ملعب كرة قدم", m: 50, say: "حبّة رمل" },
  { name: "كرة الأرض", m: 6371000, say: "بحجم ملعب كرة قدم تقريباً" },
];

function RoomVsPin() {
  return (
    <svg viewBox="0 0 520 190" className="h-auto w-full" role="img" aria-label="رأس دبوس وغرفة">
      <rect width="520" height="190" rx="22" fill="#f4f9f5" />
      {/* دبوس */}
      <g transform="translate(95 40)">
        <line x1="0" y1="14" x2="0" y2="120" stroke="#9aa8a2" strokeWidth="3" strokeLinecap="round" />
        <circle cx="0" cy="8" r="9" fill="#e0604e" stroke="#a9382a" />
        <circle cx="-3" cy="5" r="3" fill="#fff" opacity=".6" />
        <text x="0" y="145" textAnchor="middle" fontSize="14" fontWeight="700" fill="#a5361f">
          حجم النواة ≈ رأس دبّوس
        </text>
      </g>
      <text x="235" y="86" fontSize="40" fill="#6ba97f" textAnchor="middle">
        ↔
      </text>
      <text x="235" y="112" fontSize="12" fill="#2d5b42" textAnchor="middle">
        تشبيه الكتاب
      </text>
      {/* غرفة */}
      <g transform="translate(300 24)">
        <polygon points="0,30 110,0 200,30 200,120 110,150 0,120" fill="#e2efe5" stroke="#6ba97f" strokeWidth="2.5" />
        <polygon points="0,30 110,0 110,70 0,120" fill="#c6dfcc" stroke="#6ba97f" strokeWidth="2" />
        <polygon points="110,0 200,30 200,120 110,70" fill="#d9eadd" stroke="#6ba97f" strokeWidth="2" />
        <polygon points="0,120 110,70 200,120 110,150" fill="#f1e3c7" stroke="#b99a62" strokeWidth="2" />
        <rect x="132" y="48" width="40" height="34" fill="#cfe8ff" stroke="#3a84c6" strokeWidth="2" transform="skewY(14) translate(0 -26)" />
        <circle cx="108" cy="106" r="3" fill="#e0604e" />
        <text x="100" y="178" textAnchor="middle" fontSize="14" fontWeight="700" fill="#2d5b42">
          حجم الذرّة ≈ غرفة عادية
        </text>
      </g>
    </svg>
  );
}

const CHECKS: MCQ[] = [
  {
    q: "إذا كان نصف قطر النواة يساوي $1/100000$ من نصف قطر الذرّة، فأيّهما يشغل حجماً أصغر؟",
    options: ["النواة", "الذرّة", "متساويان في الحجم"],
    correct: 0,
    explain: "النواة أصغر بكثير؛ فمعظم حجم الذرّة فراغ تسبح فيه الإلكترونات حول النواة (ص 124).",
  },
  {
    q: "نواة نصف قطرها $1\\ \\mathrm{mm}$ (رأس دبوس). كم يكون نصف قطر الذرّة التي تحتويها وفق النسبة نفسها؟",
    options: ["$100\\ \\mathrm{m}$", "$10\\ \\mathrm{m}$", "$1\\ \\mathrm{km}$"],
    correct: 0,
    explain: "$1\\ \\mathrm{mm}\\times100000=100000\\ \\mathrm{mm}=100\\ \\mathrm{m}$.",
  },
  {
    q: "رغم صغر النواة، لماذا تمثّل كتلتها كتلة الذرّة تقريباً؟",
    options: ["لأن الفراغ حول النواة ثقيل.", "لأن البروتونات والنيوترونات أثقل بكثير من الإلكترونات.", "لأن الإلكترونات داخل النواة."],
    correct: 1,
    explain: "البروتون والنيوترون أثقل من الإلكترون بحدود 1860 مرة، فتُهمل كتلة الإلكترونات وتتمثّل كتلة الذرّة بكتلة النواة.",
  },
];

export default function ScaleTab(_props: TabProps) {
  const [e, setE] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [nuc, setNuc] = useState(1);
  const [atm, setAtm] = useState(0);

  useEffect(() => {
    if (!playing) return;
    let cur = e >= 5 ? 0 : e;
    let last = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      cur = Math.min(5, cur + dt * 0.65);
      setE(cur);
      if (cur >= 5) {
        setPlaying(false);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing]);

  const z = Math.pow(10, e);
  const nPx = (R0 * z) / 100000;
  const msg = useMemo(() => {
    if (e < 0.4) return "هذه هي الذرّة كاملة على الشاشة. أين النواة؟ إنها نقطة لا تكاد تُرى — صغيرة جداً أمام الذرّة.";
    if (e < 2) return "نكبّر… ونرى الفراغ الواسع الذي كانت تسبح فيه الإلكترونات، والنواة ما زالت نقطة.";
    if (e < 3.6) return "بعد تكبير مئات المرات لا تزال النواة بحجم نقطة. هذا يعني أن معظم حجم الذرّة فراغ.";
    if (e < 4.7) return "بدأت النواة تكبر على الشاشة… ما زلنا نحتاج تكبيراً إضافياً حتى نرى مكوّناتها.";
    return "الآن تملأ النواة الشاشة تقريباً، ونرى بروتوناتها (حمراء) ونيوتروناتها (رمادية). لقد كبّرنا نحو 100000 مرة!";
  }, [e]);

  const nObj = NUC_OBJECTS[nuc];
  const aObj = ATOM_OBJECTS[atm];
  const atomR = (nObj.mm / 1000) * 100000;
  const nucR = aObj.m / 100000;

  return (
    <div className="space-y-6">
      <TabIntro
        icon={Ruler}
        step="الفكرة 4"
        title="أبعاد النواة والذرّة"
        page="124"
        enrich
        lead="نصف قطر النواة هو جزء واحد من مئة ألف من نصف قطر الذرّة. كيف نتخيّل هذا؟ اسحب المنزلق وكبّر الذرّة تدريجياً حتى تظهر النواة، ثم احسب تشبيهاتك الخاصة."
      />

      <Panel title="مجهر التكبير: ابحث عن النواة" icon={ZoomIn}>
        <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <div className="overflow-hidden rounded-[1.7rem] ring-2 ring-leaf-300 shadow-lg">
              <ZoomStage e={e} />
            </div>
            <div className="mt-4 flex items-center gap-3">
              <Btn variant={playing ? "soft" : "primary"} onClick={() => setPlaying(!playing)} className="shrink-0">
                {playing ? <Pause size={17} /> : <Play size={17} />}
                {playing ? "إيقاف" : "تكبير تلقائي"}
              </Btn>
              <input
                type="range"
                min={0}
                max={5}
                step={0.01}
                value={e}
                onChange={(ev) => {
                  setPlaying(false);
                  setE(+ev.target.value);
                }}
                aria-label="مقدار التكبير"
              />
            </div>
            <div dir="ltr" className="mt-3 flex flex-wrap gap-2">
              {[0, 2, 3, 4, 5].map((x) => (
                <button
                  key={x}
                  onClick={() => {
                    setPlaying(false);
                    setE(x);
                  }}
                  className={cn(
                    "rounded-full px-3.5 py-1 text-sm transition",
                    Math.abs(e - x) < 0.02 ? "bg-leaf-700 text-white" : "bg-leaf-100 text-leaf-800 hover:bg-leaf-200",
                  )}
                >
                  <Tex>{x === 0 ? "\\times 1" : `\\times 10^{${x}}`}</Tex>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2 text-center">
              <div className="rounded-2xl bg-leaf-50 p-3 ring-1 ring-leaf-200">
                <div className="text-xs text-leaf-700">مقدار التكبير</div>
                <div className="mt-1 text-2xl text-leaf-800">
                  <Tex>{`10^{${e.toFixed(2)}}`}</Tex>
                </div>
              </div>
              <div className="rounded-2xl bg-coral-50 p-3 ring-1 ring-coral-400/30">
                <div className="text-xs text-coral-600">قطر النواة على الشاشة</div>
                <div className="mt-1 text-xl text-coral-600">
                  {nPx < 1 ? (
                    <span className="text-base font-semibold">أصغر من بكسل!</span>
                  ) : (
                    <Tex>{`\\approx ${Math.round(nPx * 2)}\\ \\mathrm{px}`}</Tex>
                  )}
                </div>
              </div>
            </div>
            <Callout kind="tip" title="ماذا نرى؟">
              <span key={msg} className="fade-up block">{msg}</span>
            </Callout>
            <div className="rounded-2xl bg-white p-3 ring-1 ring-leaf-200">
              <div className="mb-2 text-xs font-semibold text-leaf-700">النسبة الثابتة (ص 124)</div>
              <div dir="ltr" className="flex items-center justify-center gap-3">
                <div dir="rtl" className="inline-flex flex-col items-center text-[13px] font-semibold text-leaf-900">
                  <span>نصف قطر النواة</span>
                  <span className="my-1 h-0.5 w-full rounded bg-leaf-700" />
                  <span>نصف قطر الذرّة</span>
                </div>
                <span className="text-xl text-leaf-700"><Tex>{"=\\dfrac{1}{100000}"}</Tex></span>
              </div>
            </div>
          </div>
        </div>
      </Panel>

      <div className="grid gap-5 lg:grid-cols-2">
        <Panel title="تشبيه الكتاب" icon={Ruler}>
          <RoomVsPin />
          <Callout kind="book" page="124" className="mt-3">
            <R>{"يشكّل نصف قطر النواة $\\dfrac{1}{100000}$ من نصف قطر الذرّة؛ فإذا كان حجم النواة يساوي حجم رأس الدبوس، فإن حجم الذرّة يساوي حجم الغرفة العادية تقريباً."}</R>
          </Callout>
        </Panel>

        <Panel title="آلة الحساب: كبّر الذرّة" icon={Calculator} badge={<span className="rounded-full bg-gold-500 px-3 py-0.5 text-xs font-semibold text-white">إثراء</span>}>
          <SubTitle><R>1) اختر حجم النواة، واحسب نصف قطر الذرّة</R></SubTitle>
          <div className="flex flex-wrap gap-2">
            {NUC_OBJECTS.map((o, i) => (
              <button
                key={i}
                onClick={() => setNuc(i)}
                className={cn("rounded-full px-3.5 py-1.5 text-sm font-medium transition", i === nuc ? "bg-leaf-700 text-white" : "bg-leaf-100 text-leaf-800 hover:bg-leaf-200")}
              >
                {o.name}
              </button>
            ))}
          </div>
          <div className="mt-3 rounded-2xl bg-leaf-50 p-3 text-center ring-1 ring-leaf-200">
            <div className="text-lg leading-[2.4]">
              <Tex>{`${nObj.mm}\\ \\mathrm{mm}\\times 100000=${fmtLen(atomR)}`}</Tex>
            </div>
            <div className="text-sm font-medium text-leaf-800">
              نصف قطر الذرّة: <R>{nObj.say}</R>
            </div>
          </div>

          <SubTitle><R>2) اختر حجم الذرّة، واحسب نصف قطر النواة</R></SubTitle>
          <div className="flex flex-wrap gap-2">
            {ATOM_OBJECTS.map((o, i) => (
              <button
                key={i}
                onClick={() => setAtm(i)}
                className={cn("rounded-full px-3.5 py-1.5 text-sm font-medium transition", i === atm ? "bg-leaf-700 text-white" : "bg-leaf-100 text-leaf-800 hover:bg-leaf-200")}
              >
                {o.name}
              </button>
            ))}
          </div>
          <div className="mt-3 rounded-2xl bg-sky-50 p-3 text-center ring-1 ring-sky-400/30">
            <div className="text-lg leading-[2.4]">
              <Tex>{`${fmtLen(aObj.m)}\\div 100000=${fmtLen(nucR)}`}</Tex>
            </div>
            <div className="text-sm font-medium text-[#1c4a74]">
              نصف قطر النواة: <R>{aObj.say}</R>
            </div>
          </div>
        </Panel>
      </div>

      <Callout kind="enrich" title="للمتعمّقين: النسبة في الحجم أكبر بكثير!">
        <p>
          النسبة <Tex>{"\\dfrac{1}{100000}"}</Tex> هي بين <b>أنصاف الأقطار</b>. أما بين <b>الحجوم</b> فتُرفع النسبة إلى القوة الثالثة:
        </p>
        <div className="my-1 text-xl">
          <Tex display>{"\\left(\\dfrac{1}{10^{5}}\\right)^{3}=\\dfrac{1}{10^{15}}"}</Tex>
        </div>
        <p>
          أي أن النواة تشغل جزءاً واحداً من <b>مليون مليار</b> من حجم الذرّة! ولهذا يبدو تشبيه «الغرفة» في الكتاب تقريبياً لتقريب الفكرة؛ فبحسب النسبة نفسها تكون الذرّة التي نواتها بحجم رأس دبوس أكبر بكثير من غرفة (آلة الحساب أعلاه تعطيك الأرقام الدقيقة). والفكرة الأساسية لا تتغيّر: <mark className="hl">معظم حجم الذرّة فراغ</mark>.
        </p>
      </Callout>

      <QuickCheckSet items={CHECKS} page="124" />
    </div>
  );
}
