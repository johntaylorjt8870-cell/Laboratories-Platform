import { useEffect, useState, type ReactNode } from "react";
import { Check, ChevronLeft, Eye, FastForward, Flame, GlassWater, RotateCcw, ShieldCheck, Sparkles, Undo2 } from "lucide-react";
import { cn } from "@/utils/cn";
import { useLab } from "@/state";
import { FlameShape, Stage } from "@/components/art";
import { Choice } from "@/components/Choice";
import { BookQuote, Btn, Callout, Card, Chem, EnrichTag, Feedback, H3, Num, SectionHead, Tag, Tex, WordEq } from "@/components/ui";

/* ---------------------------------------------------------------- أيقونات الأدوات */
function ToolIcon({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 48 48" className="h-12 w-12">
      {id === "ribbon" && (
        <>
          <path d="M4 26q8-8 16 0t16 0 8-3" fill="none" stroke="url(#metal-g)" strokeWidth="6" strokeLinecap="round" />
          <path d="M6 24q8-8 16 0t16 0" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="1.6" strokeLinecap="round" />
        </>
      )}
      {id === "tongs" && (
        <>
          <path d="M10 42L28 8M20 43L36 10" stroke="#55655e" strokeWidth="3.4" strokeLinecap="round" />
          <circle cx="28" cy="18" r="3" fill="#b9c3be" stroke="#55655e" strokeWidth="1.5" />
        </>
      )}
      {id === "burner" && (
        <>
          <path d="M14 42q0-5 10-5t10 5z" fill="#55655e" />
          <rect x="20" y="16" width="8" height="22" rx="2" fill="url(#metal-g)" />
          <rect x="18.5" y="28" width="11" height="5" fill="#3d4a45" />
          <path d="M24 14c-4-3-4-7 0-11 4 4 4 8 0 11z" fill="#6fb1ff" />
        </>
      )}
      {id === "goggles" && (
        <>
          <path d="M4 22h6M38 22h6" stroke="#277088" strokeWidth="3" strokeLinecap="round" />
          <rect x="9" y="15" width="14" height="14" rx="6" fill="#7cc2d3" fillOpacity="0.6" stroke="#277088" strokeWidth="2.6" />
          <rect x="25" y="15" width="14" height="14" rx="6" fill="#7cc2d3" fillOpacity="0.6" stroke="#277088" strokeWidth="2.6" />
        </>
      )}
      {id === "crucible" && (
        <>
          <path d="M6 22h36q-1 18-18 19T6 22z" fill="url(#ceramic-g)" stroke="#b9a67c" strokeWidth="2" />
          <ellipse cx="24" cy="22" rx="18" ry="4" fill="#e4cf9a" stroke="#b9a67c" strokeWidth="1.5" />
        </>
      )}
      {id === "water" && (
        <>
          <path d="M12 10l3 30q1 3 4 3h10q3 0 4-3l3-30" fill="url(#glass-g)" stroke="#7cc2d3" strokeWidth="2.4" />
          <path d="M13.5 22h21l-1.5 18q-.5 2-3 2H18q-2.5 0-3-2z" fill="#7cc2d3" fillOpacity="0.7" />
        </>
      )}
      {id === "magnet" && (
        <>
          <path d="M10 8v18a14 14 0 0 0 28 0V8" fill="none" stroke="#cf4a3a" strokeWidth="8" />
          <path d="M6 8h8M34 8h8" stroke="#b9c3be" strokeWidth="8" />
        </>
      )}
      {id === "hammer" && (
        <>
          <rect x="22" y="14" width="5" height="28" rx="2" fill="#a1744a" />
          <rect x="10" y="8" width="26" height="9" rx="3" fill="#8e9a95" stroke="#55655e" strokeWidth="1.6" />
        </>
      )}
    </svg>
  );
}

const TOOLS = [
  { id: "ribbon", name: "شريط مغنزيوم", ok: true },
  { id: "tongs", name: "ملقط", ok: true },
  { id: "burner", name: "موقد", ok: true },
  { id: "goggles", name: "نظارات واقية", ok: true },
  { id: "crucible", name: "جفنة خزفية تحوي قليلاً من الرمل", ok: true },
  { id: "water", name: "كأس ماء", ok: false, why: "ليس من أدوات التجربة — وفي الحقيقة لا يُستعمل الماء لإطفاء المغنزيوم المشتعل." },
  { id: "magnet", name: "مغناطيس", ok: false, why: "المغنزيوم لا ينجذب للمغناطيس، ولا حاجة له هنا." },
  { id: "hammer", name: "مطرقة", ok: false, why: "لا نطرق شيئاً في هذه التجربة." },
];

/* ---------------------------------------------------------------- مشهد التجربة */

function LabStage({ goggles, burner, pos, phase, over }: { goggles: boolean; burner: boolean; pos: number; phase: "idle" | "burning" | "done"; over: boolean }) {
  const tx = over ? 240 : -60 + pos * 1.2;
  const burning = phase === "burning";
  const done = phase === "done";
  const front = burning ? -80 : 0; // موضع جبهة الاحتراق بالنسبة لنهاية الشريط
  return (
    <Stage viewBox="0 0 640 360" label="مشهد مخبري: ملقط يمسك شريط مغنزيوم يقترب من موقد مشتعل وفوقه جفنة خزفية فيها رمل">
      <defs>
        <radialGradient id="mg-ribbon-hot" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#fff2b0" />
        </radialGradient>
      </defs>
      {/* الخلفية والطاولة */}
      <rect x="0" y="0" width="640" height="360" fill="#f4faf6" />
      <rect x="0" y="302" width="640" height="58" fill="url(#bench-g)" />
      <rect x="0" y="298" width="640" height="7" fill="#cdbb8f" />
      <ellipse cx="320" cy="304" rx="260" ry="6" fill="#0d2418" opacity="0.08" />

      {/* شارة السلامة */}
      <g transform="translate(66 74)">
        <circle r="38" fill="#e9f6ee" stroke="#bde1c9" strokeWidth="3" />
        <circle cy="2" r="26" fill="#f3d3ae" />
        <path d="M-27 -2q2-26 27-26t27 26q-10-14-27-14t-27 14z" fill="#5b4636" />
        <circle cx="-9" cy="2" r="2.8" fill="#3a2a1e" />
        <circle cx="9" cy="2" r="2.8" fill="#3a2a1e" />
        <path d="M-8 14q8 7 16 0" fill="none" stroke="#9a6b4a" strokeWidth="2.4" strokeLinecap="round" />
        {goggles && (
          <g className="animate-pop origin-center-fill">
            <path d="M-27 2H27" stroke="#277088" strokeWidth="4" />
            <rect x="-21" y="-8" width="19" height="19" rx="8" fill="#7cc2d3" fillOpacity="0.55" stroke="#277088" strokeWidth="3.4" />
            <rect x="2" y="-8" width="19" height="19" rx="8" fill="#7cc2d3" fillOpacity="0.55" stroke="#277088" strokeWidth="3.4" />
          </g>
        )}
      </g>

      {/* الموقد */}
      <g>
        <path d="M205 302q0-14 45-14t45 14z" fill="#4c5c55" />
        <rect x="238" y="236" width="24" height="56" rx="5" fill="url(#metal-g)" stroke="#8e9a95" />
        <rect x="235" y="266" width="30" height="13" rx="3" fill="#3d4a45" />
        <ellipse cx="250" cy="272.5" rx="5" ry="3" fill="#0d2418" />
        <path d="M262 304l22-10" stroke="#55655e" strokeWidth="5" strokeLinecap="round" />
        {burner && <FlameShape x={250} y={238} scale={0.95} fill="url(#flame-blue-g)" glowColor="url(#glow-warm)" />}
      </g>

      {/* الجفنة الخزفية */}
      <g>
        <path d="M418 262H522Q518 300 470 302Q422 300 418 262Z" fill="url(#ceramic-g)" stroke="#bfae86" strokeWidth="2" />
        <ellipse cx="470" cy="262" rx="52" ry="8" fill="#e6d29c" stroke="#bfae86" strokeWidth="1.5" />
        {[[440, 262], [458, 265], [480, 261], [500, 264], [470, 267]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="1.6" fill="#c9b27a" />
        ))}
        <ellipse
          cx="470"
          cy="260"
          rx="28"
          ry="9"
          fill="#ffffff"
          stroke="#eceae2"
          style={{ opacity: done ? 1 : 0, transition: "opacity 1.5s ease", transform: done ? "scale(1)" : "scale(0.4)", transformOrigin: "470px 262px" }}
        />
      </g>

      {/* الملقط والشريط */}
      <g style={{ transform: `translateX(${tx}px)`, transition: burning && !over ? "none" : burning ? "transform 1.4s ease-in-out" : "none" }}>
        <path d="M-320 204L150 189M-320 196L150 187" stroke="#55655e" strokeWidth="5" strokeLinecap="round" />
        <path d="M-320 200L150 188" stroke="#9aa7a1" strokeWidth="2" strokeLinecap="round" />
        <circle cx="-60" cy="198" r="5" fill="#b9c3be" stroke="#55655e" strokeWidth="1.5" />
        {!done && (
          <rect
            x="150"
            y="186"
            width="80"
            height="6"
            rx="3"
            fill={burning ? "url(#mg-ribbon-hot)" : "url(#metal-g)"}
            stroke={burning ? "#fff5c2" : "#8e9a95"}
            strokeWidth="0.8"
            style={{
              transformBox: "fill-box",
              transformOrigin: "0% 50%",
              transform: burning ? "scaleX(0.03)" : "scaleX(1)",
              transition: burning ? "transform 5s linear" : "none",
            }}
          />
        )}
        {burning && (
          <g style={{ transform: `translateX(${front}px)`, transition: "transform 5s linear" }}>
            <g transform="translate(230 189)">
              <circle r="95" fill="url(#glow-white)" className="animate-flare origin-center-fill" />
              <circle r="30" fill="url(#glow-white)" className="animate-flare origin-center-fill" style={{ animationDelay: "-0.1s" }} />
              <g className="animate-spin-slow origin-center-fill" style={{ animationDuration: "3s" }}>
                {Array.from({ length: 12 }).map((_, i) => (
                  <line key={i} x1="0" y1="-24" x2="0" y2={i % 2 ? -38 : -50} stroke="#fff6c8" strokeWidth="2.4" strokeLinecap="round" transform={`rotate(${i * 30})`} />
                ))}
              </g>
              <circle r="9" fill="#ffffff" />
              {/* دخان أبيض */}
              {[0, 0.9, 1.8].map((d, i) => (
                <circle key={i} cx={(i - 1) * 8} cy="-10" r="12" fill="#ffffff" fillOpacity="0.9" className="animate-smoke origin-center-fill" style={{ animationDelay: `${d}s` }} />
              ))}
              {/* ذرات رماد تسقط */}
              {over &&
                [0, 0.5, 1, 1.5].map((d, i) => (
                  <circle key={i} cx={(i - 1.5) * 7} cy="8" r="3.2" fill="#ffffff" stroke="#e5e2d6" style={{ animation: `drip 1.3s ease-in ${d}s infinite`, ["--dy" as string]: "76px" }} />
                ))}
            </g>
          </g>
        )}
      </g>
      {/* وهج يغمر المشهد */}
      {burning && <rect x="0" y="0" width="640" height="360" fill="#ffffff" className="animate-dazzle" />}
      {burning && (
        <g transform="translate(320 40)">
          <rect x="-140" y="-18" width="280" height="36" rx="18" fill="#fff4d6" stroke="#f6b21f" />
          <text x="0" y="6" textAnchor="middle" fontSize="15" fontWeight="700" fill="#a15a0a">لا تحدّق مباشرة في الوهج الأبيض!</text>
        </g>
      )}
    </Stage>
  );
}

/* ---------------------------------------------------------------- استنتاج الصيغة */

function FormulaDerive({ onDone }: { onDone: () => void }) {
  const [s, setS] = useState(0);
  const steps: { t: ReactNode; math: string }[] = [
    { t: "أكتب رمزَي العنصرين: الفلز يساراً ثم اللافلز.", math: "\\mathrm{Mg}\\quad \\mathrm{O}" },
    { t: "أكتب تكافؤ كل عنصر فوق رمزه (من جدول التكافؤات).", math: "\\overset{2}{\\mathrm{Mg}}\\quad \\overset{2}{\\mathrm{O}}" },
    { t: "أبدّل التكافؤين بين العنصرين فتصبح النسبة بينهما:", math: "\\mathrm{Mg}_{2}\\mathrm{O}_{2}" },
    { t: "أختصر النسبة إلى أبسط صورة (÷2) ولا أكتب الرقم 1:", math: "\\mathrm{Mg}_{2}\\mathrm{O}_{2} \\;\\xrightarrow{\\;\\div 2\\;}\\; \\mathrm{MgO}" },
    { t: "أتحقق من التعادل: مجموع التكافؤات الموجبة = السالبة.", math: "(+2)\\times 1 \\;+\\; (-2)\\times 1 \\;=\\; 0 \\;\\checkmark" },
  ];
  useEffect(() => {
    if (s === steps.length - 1) onDone();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s]);
  return (
    <div className="rounded-3xl border border-leaf-200 bg-gradient-to-b from-white to-leaf-50 p-5">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <p className="font-bold text-leaf-900">ورشة استنتاج الصيغة خطوة بخطوة</p>
        <EnrichTag />
      </div>
      <ol className="space-y-3">
        {steps.slice(0, s + 1).map((st, i) => (
          <li key={i} className="animate-pop flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-leaf-100">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-leaf-700 text-white">
              <Num>{i + 1}</Num>
            </span>
            <p className="min-w-0 flex-1 leading-8 text-ink">{st.t}</p>
            <div className="shrink-0 rounded-xl bg-leaf-50 px-3 py-1.5">
              <Tex m={st.math} />
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-3 flex flex-wrap gap-2">
        {s < steps.length - 1 ? (
          <Btn onClick={() => setS(s + 1)}>
            الخطوة التالية <ChevronLeft size={16} />
          </Btn>
        ) : (
          <Feedback ok>
            الصيغة المستنتجة: <Chem f="MgO" /> — <b>أكسيد المغنزيوم</b>.
          </Feedback>
        )}
        {s > 0 && (
          <Btn variant="ghost" onClick={() => setS(0)}>
            <RotateCcw size={15} /> من البداية
          </Btn>
        )}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- معادلة تُملأ */

function FillEquation({ onDone }: { onDone: () => void }) {
  const [gas, setGas] = useState<string | null>(null);
  const [prod, setProd] = useState<string | null>(null);
  const gases = ["الأكسجين", "الهدروجين", "ثنائي أكسيد الكربون"];
  const prods = ["أكسيد المغنزيوم", "كبريتيد المغنزيوم", "الماء"];
  const ok = gas === "الأكسجين" && prod === "أكسيد المغنزيوم";
  useEffect(() => {
    if (ok) onDone();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ok]);
  const chip = (v: string, cur: string | null, set: (x: string) => void, right: boolean) => (
    <button
      key={v}
      onClick={() => set(v)}
      className={cn(
        "rounded-xl border-2 px-3 py-1.5 text-sm font-semibold transition",
        cur === v ? (right ? "border-leaf-500 bg-leaf-100" : "animate-shake border-clay-400 bg-clay-50") : "border-slate-200 bg-white hover:border-leaf-300",
      )}
    >
      {v}
    </button>
  );
  return (
    <div className="space-y-4">
      <div className="rounded-3xl bg-gradient-to-b from-leaf-50 to-white p-4 ring-1 ring-leaf-100">
        <WordEq
          reactants={["المغنزيوم", gas ?? <span className="text-leaf-400">………</span>]}
          products={[prod ?? <span className="text-leaf-400">………</span>]}
          condition="تسخين"
        />
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <div>
          <p className="mb-2 text-sm font-bold text-muted">المادة المتفاعلة الثانية:</p>
          <div className="flex flex-wrap gap-2">{gases.map((g) => chip(g, gas, setGas, g === "الأكسجين"))}</div>
        </div>
        <div>
          <p className="mb-2 text-sm font-bold text-muted">المادة الناتجة:</p>
          <div className="flex flex-wrap gap-2">{prods.map((g) => chip(g, prod, setProd, g === "أكسيد المغنزيوم"))}</div>
        </div>
      </div>
      {ok && <Feedback ok>أحسنت! تأمّل: المتفاعلان قبل السهم، والشرط «تسخين» فوق السهم، والناتج بعده — والاتجاه من اليسار إلى اليمين.</Feedback>}
    </div>
  );
}

/* ---------------------------------------------------------------- التبويب */

export default function Magnesium() {
  const { setFlag } = useLab();
  const [picked, setPicked] = useState<string[]>([]);
  const [toolsOk, setToolsOk] = useState(false);
  const [toolMsg, setToolMsg] = useState<ReactNode>(null);
  const [goggles, setGoggles] = useState(false);
  const [burner, setBurner] = useState(false);
  const [pos, setPos] = useState(0);
  const [phase, setPhase] = useState<"idle" | "burning" | "done">("idle");
  const [over, setOver] = useState(false);
  const [warn, setWarn] = useState<string | null>(null);
  const [tries, setTries] = useState<string[]>([]);
  const [formulaDone, setFormulaDone] = useState(false);
  const [eqDone, setEqDone] = useState(false);

  useEffect(() => {
    if (phase === "idle" && burner && goggles && pos >= 97) setPhase("burning");
  }, [pos, burner, goggles, phase]);

  useEffect(() => {
    if (phase !== "burning") return;
    const t1 = setTimeout(() => setOver(true), 1500);
    const t2 = setTimeout(() => setPhase("done"), 6800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [phase]);

  useEffect(() => {
    if (phase === "done") setFlag("mg-burned", true);
  }, [phase, setFlag]);

  const reset = () => {
    setPhase("idle");
    setOver(false);
    setPos(0);
    setTries([]);
  };
  const auto = () => {
    setGoggles(true);
    setBurner(true);
    setPos(100);
  };
  const checkTools = () => {
    const wrong = TOOLS.filter((t) => picked.includes(t.id) && !t.ok);
    const missing = TOOLS.filter((t) => t.ok && !picked.includes(t.id));
    if (wrong.length === 0 && missing.length === 0) {
      setToolsOk(true);
      setToolMsg(null);
    } else if (wrong.length) {
      setToolMsg(
        <>
          <b>راجع اختيارك:</b> «{wrong[0].name}» — {wrong[0].why}
        </>,
      );
    } else {
      setToolMsg(
        <>
          ينقصك <Num>{missing.length}</Num> {missing.length === 1 ? "أداة" : "أدوات"} من قائمة الكتاب. تذكّر: وقاية، وإمساك، وتسخين، ووعاء يستقبل الناتج.
        </>,
      );
    }
  };

  const burnWarn = () => {
    setWarn("السلامة أولاً! ارتدِ النظارة الواقية قبل أن تُشعل الموقد.");
    setTimeout(() => setWarn(null), 3200);
  };

  const attempts = [
    { id: "cool", label: "برّد المسحوق الأبيض", res: "ما زال مسحوقاً أبيض… التبريد لا يعيد الفلز." },
    { id: "press", label: "اكبس المسحوق وسوِّ شكله", res: "تغيّر شكل المسحوق فقط، ولم يعد شريطاً فلزياً لامعاً." },
    { id: "heat", label: "سخّن المسحوق مرة أخرى", res: "لا شيء يحدث؛ أكسيد المغنزيوم مادة ثابتة وليست المغنزيوم." },
  ];

  const stepDone = [toolsOk, goggles, burner, phase !== "idle", phase === "done"];
  const stepNames = ["الأدوات", "النظارة", "الموقد", "التقريب", "الملاحظة"];

  return (
    <>
      <SectionHead
        icon={Sparkles}
        kicker="ص 25 · تفاعل احتراق المغنزيوم"
        title="مختبر الاحتراق الساطع: اشعل شريط المغنزيوم بنفسك"
        tags={
          <>
            <Tag tone="white">أجرّب وأستنتج</Tag>
            <Tag tone="white" icon={ShieldCheck}>
              التزم بالسلامة
            </Tag>
            <Tag tone="white">اختيار الأدوات ← تنفيذ ← استنتاج</Tag>
          </>
        }
      >
        ستجرّب خطوات الكتاب كما هي: تجهّز الأدوات، تضع النظارة الواقية، تُقرّب الشريط من اللهب بحذر، ثم تدوّن ما تشاهده وتستنتج الصيغة والمعادلة.
      </SectionHead>

      {/* شريط الخطوات */}
      <ol className="no-print flex flex-wrap items-center justify-center gap-2 rounded-3xl bg-white/80 p-3 ring-1 ring-leaf-100">
        {stepNames.map((n, i) => (
          <li key={n} className="flex items-center gap-2">
            <span
              className={cn(
                "flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-bold transition",
                stepDone[i] ? "bg-leaf-600 text-white" : "bg-leaf-50 text-leaf-800 ring-1 ring-leaf-200",
              )}
            >
              <span className={cn("grid h-5 w-5 place-items-center rounded-full text-[11px]", stepDone[i] ? "bg-white/25" : "bg-leaf-200")}>
                {stepDone[i] ? <Check size={12} strokeWidth={3.5} /> : <Num>{i + 1}</Num>}
              </span>
              {n}
            </span>
            {i < stepNames.length - 1 && <ChevronLeft size={16} className="text-leaf-300" />}
          </li>
        ))}
      </ol>

      {/* 1) الأدوات */}
      <Card>
        <H3 icon={GlassWater}>أولاً: أدوات التجربة</H3>
        <div className="mt-3">
          <BookQuote p="25">أدوات التجربة: شريط مغنزيوم، ملقط، موقد، نظارات واقية، جفنة خزفية تحوي قليلاً من الرمل.</BookQuote>
        </div>
        {toolsOk ? (
          <Feedback ok className="mt-4">
            رائع! جهّزت الأدوات الخمس كما في الكتاب. انتقل إلى طاولة المختبر في الأسفل.
          </Feedback>
        ) : (
          <>
            <p className="mb-3 mt-4 text-muted">
              على الطاولة أدوات مختلفة. اختر <b>الأدوات اللازمة فقط</b> (انتبه: قد تجد أدوات لا علاقة لها بالتجربة):
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {TOOLS.map((t) => {
                const on = picked.includes(t.id);
                return (
                  <button
                    key={t.id}
                    onClick={() => {
                      setToolMsg(null);
                      setPicked((p) => (on ? p.filter((x) => x !== t.id) : [...p, t.id]));
                    }}
                    aria-pressed={on}
                    className={cn(
                      "relative flex flex-col items-center gap-1 rounded-2xl border-2 p-3 text-center transition hover:-translate-y-0.5",
                      on ? "border-leaf-500 bg-leaf-50 shadow-md" : "border-slate-200 bg-white",
                    )}
                  >
                    {on && (
                      <span className="absolute end-2 top-2 grid h-5 w-5 place-items-center rounded-full bg-leaf-600 text-white">
                        <Check size={12} strokeWidth={3.5} />
                      </span>
                    )}
                    <ToolIcon id={t.id} />
                    <span className="text-[13.5px] font-semibold leading-6 text-ink">{t.name}</span>
                  </button>
                );
              })}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Btn onClick={checkTools} disabled={picked.length === 0}>
                <Check size={16} /> تحقق من الأدوات
              </Btn>
              <span className="text-sm text-muted">
                اخترت <Num>{picked.length}</Num> أدوات
              </span>
            </div>
            {toolMsg && <Feedback ok={false} className="mt-3">{toolMsg}</Feedback>}
          </>
        )}
      </Card>

      {/* 2) المختبر */}
      {toolsOk && (
        <Card className="animate-fadeup">
          <H3 icon={Flame}>ثانياً: خطوات التنفيذ</H3>
          <div className="mt-3">
            <BookQuote p="25">أضع النظارة الواقية، ثم أمسك بملقط شريطاً من المغنزيوم وأقرّبه من الموقد المشتعل بحذر، ماذا ألاحظ؟</BookQuote>
          </div>
          <div className="mt-5 grid items-start gap-6 lg:grid-cols-[1.5fr_1fr]">
            <div className="space-y-3">
              <LabStage goggles={goggles} burner={burner} pos={pos} phase={phase} over={over} />
              <div className="flex flex-wrap justify-center gap-3 text-xs font-semibold text-muted">
                <span className="rounded-full bg-white px-3 py-1 ring-1 ring-leaf-100">الموقد</span>
                <span className="rounded-full bg-white px-3 py-1 ring-1 ring-leaf-100">الملقط والشريط</span>
                <span className="rounded-full bg-white px-3 py-1 ring-1 ring-leaf-100">الجفنة وفيها الرمل</span>
              </div>
            </div>
            <div className="space-y-3">
              <div className={cn("rounded-2xl border-2 p-3.5 transition", goggles ? "border-leaf-300 bg-leaf-50" : "border-sun-300 bg-sun-50")}>
                <p className="mb-2 flex items-center gap-2 font-bold text-ink">
                  <span className="grid h-7 w-7 place-items-center rounded-lg bg-leaf-700 text-white">
                    <Num>1</Num>
                  </span>
                  السلامة أولاً
                </p>
                <Btn variant={goggles ? "soft" : "primary"} size="sm" onClick={() => setGoggles((g) => !g)} disabled={phase === "burning"}>
                  <ShieldCheck size={16} /> {goggles ? "النظارة على عينيك ✓" : "ارتدِ النظارة الواقية"}
                </Btn>
              </div>
              <div className={cn("rounded-2xl border-2 p-3.5 transition", burner ? "border-leaf-300 bg-leaf-50" : "border-slate-200 bg-white")}>
                <p className="mb-2 flex items-center gap-2 font-bold text-ink">
                  <span className="grid h-7 w-7 place-items-center rounded-lg bg-leaf-700 text-white">
                    <Num>2</Num>
                  </span>
                  الموقد
                </p>
                <Btn
                  variant={burner ? "soft" : "primary"}
                  size="sm"
                  onClick={() => (goggles ? setBurner((b) => !b) : burnWarn())}
                  disabled={phase === "burning"}
                >
                  <Flame size={16} /> {burner ? "الموقد مشتعل — أطفئه" : "أشعل الموقد"}
                </Btn>
                {warn && <p className="animate-shake mt-2 rounded-xl bg-clay-50 p-2 text-sm font-semibold text-clay-700">{warn}</p>}
              </div>
              <div className={cn("rounded-2xl border-2 p-3.5 transition", burner && goggles ? "border-leaf-300 bg-white" : "border-slate-200 bg-slate-50 opacity-70")}>
                <p className="mb-2 flex items-center gap-2 font-bold text-ink">
                  <span className="grid h-7 w-7 place-items-center rounded-lg bg-leaf-700 text-white">
                    <Num>3</Num>
                  </span>
                  قرّب الشريط من اللهب «بحذر»
                </p>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={pos}
                  disabled={!(burner && goggles) || phase !== "idle"}
                  onChange={(e) => setPos(Number(e.target.value))}
                  className="lab-range"
                  aria-label="تقريب الشريط من اللهب"
                  style={{ ["--track-a" as string]: "#bde1c9", ["--track-b" as string]: "#f6b21f", ["--thumb" as string]: "#c97a06" }}
                />
                <div dir="ltr" className="mt-1 flex justify-between text-xs font-semibold text-muted">
                  <span>بعيد</span>
                  <span>داخل اللهب</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <Btn variant="sun" size="sm" onClick={auto} disabled={phase !== "idle"}>
                  <FastForward size={15} /> شاهد التجربة مباشرة
                </Btn>
                <Btn variant="ghost" size="sm" onClick={reset}>
                  <RotateCcw size={15} /> أعد التجربة
                </Btn>
              </div>
              <p className="rounded-2xl bg-white p-3 text-sm leading-7 text-muted ring-1 ring-leaf-100">
                {phase === "idle" && "اتبع الخطوات بالترتيب. عندما يلامس الشريط اللهب سيبدأ التفاعل."}
                {phase === "burning" && "يحترق الشريط! لاحظ الضوء والدخان، وكيف يُنقل فوق الجفنة لتستقبل الناتج."}
                {phase === "done" && "انتهى الاحتراق. انظر إلى الجفنة: مسحوق أبيض هش حلّ محل الشريط الفلزي."}
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* 3) الملاحظات */}
      {phase === "done" && (
        <Card className="animate-fadeup">
          <H3 icon={Eye}>ثالثاً: أدوّن ملاحظاتي</H3>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <div className="space-y-2">
              <BookQuote p="25">ماذا يحصل لشريط المغنزيوم؟</BookQuote>
              <Choice
                options={["يحترق بضوء أبيض ساطع ويتحوّل إلى مادة بيضاء هشّة", "ينصهر ويتحوّل إلى سائل فضي", "يتجمّد ويصبح أقسى", "لا يتغيّر شيء"]}
                answer={0}
                cols={1}
                bare
                why="تماماً: احتراق بضوء أبيض ساطع، ويتحوّل الفلز الرمادي إلى مادة بيضاء هشّة جديدة هي أكسيد المغنزيوم."
              />
            </div>
            <div className="space-y-2">
              <BookQuote p="25">ما لون الدخان المرافق؟</BookQuote>
              <Choice
                options={["أبيض", "أسود", "أزرق", "بنّي"]}
                answer={0}
                cols={2}
                bare
                why="الدخان أبيض لأنه دقائق ناعمة جداً من أكسيد المغنزيوم الأبيض — وليس سخاماً أسود كاحتراق الوقود غير التام."
              />
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <BookQuote p="25">بعد انتهاء التفاعل، هل يمكنني إعادة شريط المغنزيوم إلى ما كان عليه؟</BookQuote>
            <p className="text-muted">جرّب بنفسك! حاول إعادة الشريط بطرق مختلفة:</p>
            <div className="flex flex-wrap gap-2">
              {attempts.map((a) => (
                <Btn
                  key={a.id}
                  variant={tries.includes(a.id) ? "soft" : "ghost"}
                  size="sm"
                  onClick={() => setTries((t) => (t.includes(a.id) ? t : [...t, a.id]))}
                >
                  <Undo2 size={15} /> {a.label}
                </Btn>
              ))}
            </div>
            <div className="space-y-2">
              {attempts
                .filter((a) => tries.includes(a.id))
                .map((a) => (
                  <Feedback key={a.id} ok={false}>
                    {a.res}
                  </Feedback>
                ))}
            </div>
            {tries.length === attempts.length && (
              <Choice
                options={["نعم، بالتبريد", "لا، لا يمكن لأن مادة جديدة تكوّنت", "نعم، بالكبس"]}
                answer={1}
                cols={1}
                why="الجواب «لا». تفاعل كيميائي كوّن مادة جديدة (أكسيد المغنزيوم)، ولا يمكن استرجاع الفلز بوسيلة فيزيائية بسيطة."
              />
            )}
          </div>
        </Card>
      )}

      {/* 4) النشاط */}
      {phase === "done" && (
        <Card className="animate-fadeup">
          <H3 icon={Sparkles}>رابعاً: نشاط — في التجربة السابقة</H3>
          <div className="mt-4 grid gap-6">
            <div className="space-y-2">
              <BookQuote p="25">أسمّي الغاز الذي ساعد على احتراق شريط المغنزيوم.</BookQuote>
              <Choice
                options={[<span key="a">الأكسجين</span>, <span key="b">الهدروجين</span>, <span key="c">النتروجين</span>, <span key="d">ثنائي أكسيد الكربون</span>]}
                answer={0}
                cols={4}
                bare
                why={
                  <>
                    الأكسجين <Chem f="O2" /> الموجود في الهواء: هو المادة المتفاعلة الثانية مع المغنزيوم.
                  </>
                }
              />
            </div>
            <div className="space-y-2">
              <BookQuote p="25">أسمّي المركّب الناتج وأستنتج صيغته.</BookQuote>
              <FormulaDerive onDone={() => { setFormulaDone(true); setFlag("mg-formula", true); }} />
              {formulaDone && (
                <p className="text-sm text-muted">
                  <b>الاسم:</b> أكسيد المغنزيوم (اسم اللافلز بصيغة «-يد» ثم الفلز). <b>الصيغة:</b> <Chem f="MgO" />
                </p>
              )}
            </div>
            <div className="space-y-2">
              <BookQuote p="25">أعبّر عن التفاعل الكيميائي الحاصل (احتراق المغنزيوم) بمعادلة لفظية.</BookQuote>
              <FillEquation onDone={() => { setEqDone(true); setFlag("mg-equation", true); }} />
              {eqDone && formulaDone && (
                <Callout tone="ok" title="اكتمل نشاط الصفحة 25">
                  اسم الغاز + اسم الناتج وصيغته + المعادلة اللفظية. في محطة «المعادلة اللفظية» ستكتب معادلات لتفاعلات أخرى.
                </Callout>
              )}
            </div>
          </div>
        </Card>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <Callout tone="enrich" title="لماذا الضوء أبيض ساطع إلى هذا الحد؟">
          احتراق المغنزيوم يطلق طاقة هائلة تُسخّن الناتج إلى درجة التوهّج الأبيض. لذلك استُعمل مسحوقه في ومضات التصوير القديمة وفي الألعاب النارية البيضاء.
        </Callout>
        <Callout tone="safety" title="حقيقة مهمة">
          لا يُطفأ المغنزيوم المشتعل بالماء؛ فالمغنزيوم الساخن يتفاعل مع الماء ويزيد الخطر. لذلك نضع الجفنة بالرمل ونعمل بإشراف المعلم.
        </Callout>
      </div>
    </>
  );
}
