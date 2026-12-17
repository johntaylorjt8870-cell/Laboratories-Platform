import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Flame, FlaskConical, Pause, Play, RotateCcw, Zap, Thermometer, Eye } from "lucide-react";
import { cn } from "@/utils/cn";
import { F, M } from "@/components/ui/M";
import { Callout, Pill, SubTitle, TabHeader, Verdict } from "@/components/ui/common";
import { MiniCheck } from "@/components/ui/MiniCheck";
import { mix } from "@/data/elements";
import { useProgress } from "@/context/progress";

/* ================================================================== */
/*  تجربة 1: تسخين السكر                                                */
/* ================================================================== */
const SUGAR_STOPS: [number, string][] = [
  [0, "#fbfaf5"], [18, "#f4e6b8"], [40, "#dba84b"], [62, "#a5622a"], [80, "#4a2a16"], [100, "#1b1209"],
];
function sugarColor(p: number) {
  for (let i = 1; i < SUGAR_STOPS.length; i++) {
    if (p <= SUGAR_STOPS[i][0]) {
      const [a, ca] = SUGAR_STOPS[i - 1];
      const [b, cb] = SUGAR_STOPS[i];
      return mix(ca, cb, (p - a) / (b - a));
    }
  }
  return SUGAR_STOPS[SUGAR_STOPS.length - 1][1];
}
const sugarStage = (p: number) =>
  p < 15 ? "سكر أبيض بلّوري" : p < 38 ? "يصفرّ ويبدأ بالتغيّر" : p < 62 ? "لون بنّي ورائحة الكراميل" : p < 82 ? "يسودّ وتتصاعد الأبخرة" : "كتلة سوداء منتفخة";

const OBS = [
  { at: 16, t: "يتغيّر لون السكر من الأبيض إلى الأصفر." },
  { at: 40, t: "يصير بنّياً داكناً وتصدر رائحة الكراميل." },
  { at: 58, t: "تتصاعد أبخرة من الوعاء." },
  { at: 85, t: "تتكوّن كتلة سوداء منتفخة لا تعود سكراً." },
];

const CLAIMS = [
  { t: "حدث تغيّر كيميائي: تكوّنت مادّة/موادّ جديدة.", ok: true, why: "تغيّر اللون الدائم وصعود الأبخرة وتكوّن مادّة سوداء كلّها دلائل على مواد جديدة." },
  { t: "السكر عنصر لأنه يتغيّر عند التسخين.", ok: false, why: "السكر يتحلّل إلى مواد أخرى؛ فهو ليس نوعاً واحداً من الذرّات، أي أنه ليس عنصراً." },
  { t: "المادة السوداء كربون نقي بالتأكيد.", ok: false, why: "قد ينتج كربون، لكنّ الملاحظة وحدها لا تثبت أنّ الأسود كربون نقي." },
  { t: "النواتج مادّتان فقط لا غير.", ok: false, why: "لا نجزم بحصر النواتج في مادّتين؛ قد تتكوّن مواد غازية وأخرى صلبة عدّة." },
  { t: "لو برّدنا الناتج الأسود لعاد سكّراً أبيض.", ok: false, why: "التغيّر الكيميائي لا ينعكس بالتبريد، فالمواد الجديدة تبقى مواد جديدة." },
];

function SugarScene({ p, on, power }: { p: number; on: boolean; power: number }) {
  const col = sugarColor(p);
  const puff = Math.max(0, (p - 58) / 42);
  const top = 132 - 22 - puff * 38;
  const fl = on ? 0.55 + power * 0.28 : 0;
  return (
    <svg viewBox="0 0 440 300" className="block h-auto w-full" direction="ltr" role="img" aria-label="تسخين السكر في وعاء خزفي فوق لهب">
      <defs>
        <linearGradient id="sg-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f4faf6" />
          <stop offset="100%" stopColor="#dff0e6" />
        </linearGradient>
        <linearGradient id="sg-dish" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fdfdfb" />
          <stop offset="100%" stopColor="#d5dcd8" />
        </linearGradient>
        <radialGradient id="sg-flame" cx="50%" cy="85%" r="70%">
          <stop offset="0%" stopColor="#fff6c9" />
          <stop offset="35%" stopColor="#ffc857" />
          <stop offset="75%" stopColor="#ff8a3d" />
          <stop offset="100%" stopColor="#ff5a2a" stopOpacity="0.2" />
        </radialGradient>
        <radialGradient id="sg-core" cx="50%" cy="85%" r="70%">
          <stop offset="0%" stopColor="#bfe3ff" />
          <stop offset="100%" stopColor="#4a90e2" stopOpacity="0.3" />
        </radialGradient>
      </defs>
      <rect width="440" height="300" rx="22" fill="url(#sg-bg)" />
      <rect y="270" width="440" height="30" fill="#c5ddcf" />
      <ellipse cx="220" cy="272" rx="80" ry="6" fill="#0f3a2b" opacity="0.14" />
      {/* موقد بنزن */}
      <path d="M178 270 q42 -14 84 0 v6 h-84 z" fill="#5d6f67" />
      <rect x="208" y="196" width="24" height="76" rx="6" fill="#8fa399" />
      <rect x="208" y="196" width="9" height="76" rx="4" fill="#fff" opacity="0.28" />
      <rect x="203" y="190" width="34" height="14" rx="5" fill="#6f8479" />
      <rect x="219" y="236" width="12" height="10" rx="3" fill="#2d4a3d" opacity="0.7" />
      {/* حامل ثلاثي */}
      <g stroke="#51635b" strokeWidth="5" strokeLinecap="round">
        <line x1="150" y1="172" x2="128" y2="270" />
        <line x1="290" y1="172" x2="312" y2="270" />
        <line x1="220" y1="172" x2="220" y2="188" opacity="0" />
      </g>
      <rect x="140" y="168" width="160" height="7" rx="3.5" fill="#51635b" />
      {/* اللهب */}
      {on && (
        <g style={{ transformOrigin: "220px 192px", animation: "flicker 0.35s ease-in-out infinite", transform: `scale(${fl})` }}>
          <path d="M220 100 C238 128 250 148 246 168 C243 184 232 192 220 192 C208 192 197 184 194 168 C190 148 204 128 220 100 Z" fill="url(#sg-flame)" />
          <path d="M220 140 C229 154 233 166 230 176 C228 184 224 190 220 190 C216 190 212 184 210 176 C207 166 211 154 220 140 Z" fill="url(#sg-core)" />
        </g>
      )}
      {/* الوعاء الخزفي */}
      <path d="M148 132 H292 C292 162 262 176 220 176 C178 176 148 162 148 132 Z" fill="url(#sg-dish)" stroke="#aab7b0" strokeWidth="2.5" />
      <path d="M148 132 H292" stroke="#aab7b0" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="220" cy="132" rx="72" ry="7" fill="#e9eeeb" stroke="#aab7b0" strokeWidth="2" />
      {/* السكر */}
      <path
        d={`M168 133 C176 ${top + 6} 206 ${top} 220 ${top} C236 ${top} 264 ${top + 6} 272 133 C250 142 190 142 168 133 Z`}
        fill={col}
        stroke={mix(col, "#000000", 0.18)}
        strokeWidth="1.5"
      />
      {p < 22 && [0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect key={i} x={180 + i * 11} y={118 + (i % 3) * 3} width="5" height="5" rx="1" fill="#fff" opacity="0.9" transform={`rotate(${i * 21} ${182 + i * 11} 120)`} />
      ))}
      {p > 36 && [0, 1, 2, 3].map((i) => (
        <circle key={i} cx={190 + i * 20} cy={top + 10 + (i % 2) * 5} r={3 + (i % 2) * 2} fill={mix(col, "#ffffff", 0.35)} opacity="0.75" />
      ))}
      {/* أبخرة */}
      {on && p > 28 && [0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={`M${190 + i * 20} ${top - 6} q-8 -12 0 -22 q8 -10 0 -20`}
          fill="none"
          stroke={p > 60 ? "#6b7a73" : "#ffffff"}
          strokeOpacity={p > 60 ? 0.55 : 0.8}
          strokeWidth="5"
          strokeLinecap="round"
          style={{ animation: `steamUp ${2.2 + i * 0.4}s ease-out ${i * 0.5}s infinite` }}
        />
      ))}
      <text x="220" y="26" textAnchor="middle" fontSize="15" fontWeight="700" fill="#1d6147">{sugarStage(p)}</text>
    </svg>
  );
}

function SugarLab() {
  const { mark } = useProgress();
  const [p, setP] = useState(0);
  const [on, setOn] = useState(false);
  const [power, setPower] = useState(2);
  const [claims, setClaims] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (!on) return;
    const id = setInterval(() => {
      setP((v) => {
        const n = Math.min(100, v + power * 0.28);
        if (n >= 100) setOn(false);
        return n;
      });
    }, 100);
    return () => clearInterval(id);
  }, [on, power]);

  useEffect(() => { if (p >= 85) mark("sugar"); }, [p, mark]);

  const temp = Math.round((25 + p * 2.1) / 5) * 5;

  return (
    <div className="card">
      <SubTitle icon={<Flame size={18} />}>التجربة الأولى: تسخين السكر</SubTitle>
      <p className="prose-ar !mt-0">
        عند تسخين السكر بشدّة يتغيّر لونه ويسودّ، وتنتج مواد أخرى. <b>ما الذي نستنتجه؟ وما الذي لا يحقّ لنا أن نجزم به؟</b>
      </p>
      <div className="mt-3 grid gap-5 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <div className="overflow-hidden rounded-3xl ring-1 ring-forest-100">
            <SugarScene p={p} on={on} power={power} />
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button className={on ? "btn-warm" : "btn-primary"} onClick={() => setOn((o) => !o)} disabled={p >= 100}>
              {on ? <><Pause size={16} /> أطفئ اللهب</> : <><Play size={16} /> أشعل اللهب</>}
            </button>
            <button className="btn" onClick={() => { setOn(false); setP(0); }}>
              <RotateCcw size={16} /> سكر جديد
            </button>
            <label className="ms-auto flex items-center gap-2 text-sm font-bold text-forest-700">
              قوّة اللهب
              <input type="range" min={1} max={3} value={power} onChange={(e) => setPower(+e.target.value)} className="w-28" aria-label="قوة اللهب" />
              <span className="num w-3 text-center">{power}</span>
            </label>
          </div>
          <div className="mt-3 rounded-2xl bg-forest-50 p-3 ring-1 ring-forest-100">
            <div className="mb-1.5 flex items-center justify-between text-sm font-bold text-forest-700">
              <span className="inline-flex items-center gap-1.5"><Thermometer size={16} /> الحرارة التقريبية</span>
              <M t={`\\approx ${temp}\\,^{\\circ}\\mathrm{C}`} />
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-white ring-1 ring-forest-100">
              <div className="h-full rounded-full transition-all" style={{ width: `${p}%`, background: `linear-gradient(90deg, #f4e6b8, ${sugarColor(p)})` }} />
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="rounded-2xl border border-forest-100 bg-white p-4">
            <div className="mb-2 flex items-center gap-2 font-bold text-forest-800"><Eye size={18} className="text-forest-500" /> سجلّ الملاحظات</div>
            <ul className="space-y-1.5">
              {OBS.map((o) => (
                <li key={o.at} className={cn("flex items-start gap-2 text-[15px] transition", p >= o.at ? "text-forest-900" : "text-forest-300")}>
                  <CheckCircle2 size={18} className={cn("mt-1.5 shrink-0", p >= o.at ? "text-forest-500" : "text-forest-200")} />
                  {p >= o.at ? o.t : "···"}
                </li>
              ))}
            </ul>
          </div>
          <Callout kind="safety" title="سلامة">
            تُجرى هذه التجربة <b>تحت إشراف المعلّم</b> وفي مكان جيّد التهوية، ولا تُستنشق الأبخرة. المحاكاة هنا آمنة، أمّا في الواقع فاللهب والوعاء الساخن يسبّبان حروقاً.
          </Callout>
        </div>
      </div>

      <div className="mt-6">
        <div className="mb-2 font-bold text-forest-800">ماذا تدعم الملاحظات وماذا لا تدعم؟ حكّم على كلّ عبارة:</div>
        <div className="grid gap-2.5 md:grid-cols-2">
          {CLAIMS.map((c, i) => {
            const ans = claims[i];
            const answered = ans !== undefined;
            return (
              <div key={i} className="rounded-2xl border border-forest-100 bg-forest-50/50 p-3">
                <div className="text-[15px] font-semibold leading-7">{c.t}</div>
                <div className="mt-2 flex gap-2">
                  <button className={cn("btn !px-3 !py-1", answered && ans === true && "!border-forest-500 !bg-forest-100")} onClick={() => setClaims((s) => ({ ...s, [i]: true }))}>تدعمها الملاحظات</button>
                  <button className={cn("btn !px-3 !py-1", answered && ans === false && "!border-forest-500 !bg-forest-100")} onClick={() => setClaims((s) => ({ ...s, [i]: false }))}>لا تدعمها</button>
                </div>
                {answered && (
                  <div className="mt-2">
                    <Verdict ok={ans === c.ok}>{c.why}</Verdict>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ================================================================== */
/*  تجربة 2: التحليل الكهربائي للماء (جهاز فولطا)                       */
/* ================================================================== */
const TUBE_TOP = 78;
const PX_PER_ML = 9;
const MAX_ML = 20;

function Bubbles({ x, y, count, speed }: { x: number; y: number; count: number; speed: number }) {
  return (
    <g>
      {Array.from({ length: count }).map((_, i) => (
        <circle
          key={i}
          cx={x + ((i * 7) % 15) - 7}
          cy={y}
          r={2.2 + (i % 3) * 0.9}
          fill="#ffffff"
          stroke="#7fb7c9"
          strokeWidth="0.8"
          style={{ animation: `bubbleUp ${(1.8 + (i % 4) * 0.35) / speed}s linear ${i * 0.31}s infinite` }}
        />
      ))}
    </g>
  );
}

function ElectroScene({ h, o, running, volt }: { h: number; o: number; running: boolean; volt: number }) {
  const sp = volt / 6;
  const tubeBottom = 296;
  const tube = (cx: number, vol: number, label: string, _sub: string, gas: string, pol: "+" | "−") => {
    const gh = Math.min(vol, MAX_ML) * PX_PER_ML;
    return (
      <g>
        {/* الماء داخل الأنبوب */}
        <rect x={cx - 26} y={TUBE_TOP} width={52} height={tubeBottom - TUBE_TOP} fill="#bfe9f4" opacity="0.8" />
        {/* الغاز */}
        <rect x={cx - 26} y={TUBE_TOP} width={52} height={gh} fill="#ffffff" opacity="0.92" />
        {gh > 1 && <line x1={cx - 26} x2={cx + 26} y1={TUBE_TOP + gh} y2={TUBE_TOP + gh} stroke="#78b7cb" strokeWidth="2" />}
        {gh > 14 && <text x={cx} y={TUBE_TOP + gh / 2 + 5} textAnchor="middle" fontSize="16" fontWeight="700" fill="#2b5f73" style={{ fontFamily: "KaTeX_Main, serif" }}>{gas}<tspan fontSize="11" dy="4">2</tspan></text>}
        {/* تدريج */}
        {Array.from({ length: 5 }).map((_, k) => {
          const y = TUBE_TOP + k * 5 * PX_PER_ML;
          return (
            <g key={k}>
              <line x1={cx - 26} x2={cx - 17} y1={y} y2={y} stroke="#4c7f90" strokeWidth="1.6" />
              <text x={cx - 31} y={y + 4} textAnchor="end" fontSize="11" fill="#3f6d7d">{k * 5}</text>
            </g>
          );
        })}
        {/* الزجاج */}
        <rect x={cx - 26} y={TUBE_TOP - 6} width={52} height={tubeBottom - TUBE_TOP + 6} rx="10" fill="none" stroke="#6aa6b8" strokeWidth="4" />
        <rect x={cx - 21} y={TUBE_TOP + 4} width={5} height={tubeBottom - TUBE_TOP - 30} rx="2.5" fill="#fff" opacity="0.5" />
        {/* القطب */}
        <rect x={cx - 3.5} y={tubeBottom - 56} width={7} height={92} rx="3" fill="#4b5a55" />
        <rect x={cx - 3.5} y={tubeBottom - 56} width={3} height={92} rx="1.5" fill="#8a9a94" />
        {running && <Bubbles x={cx} y={tubeBottom - 52} count={vol > 18 ? 0 : cx < 240 ? 7 : 4} speed={sp} />}
        {/* عنوان */}
        <circle cx={cx} cy={34} r="15" fill={pol === "+" ? "#e4584d" : "#3f78d8"} />
        <text x={cx} y={40} textAnchor="middle" fontSize="22" fontWeight="700" fill="#fff" style={{ fontFamily: "KaTeX_Main, serif" }}>{pol}</text>
        <text x={cx} y={14} textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#1d6147">{label}</text>
      </g>
    );
  };
  return (
    <svg viewBox="0 0 480 424" className="block h-auto w-full" direction="ltr" role="img" aria-label="جهاز فولطا للتحليل الكهربائي للماء">
      <defs>
        <linearGradient id="el-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f4faf6" />
          <stop offset="100%" stopColor="#e1f0e8" />
        </linearGradient>
        <linearGradient id="el-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#cdeef7" />
          <stop offset="100%" stopColor="#8fd0e4" />
        </linearGradient>
      </defs>
      <rect width="480" height="424" rx="22" fill="url(#el-bg)" />
      {/* وعاء الماء */}
      <path d="M70 262 H410 V322 C410 336 400 344 386 344 H94 C80 344 70 336 70 322 Z" fill="url(#el-water)" stroke="#6aa6b8" strokeWidth="4" strokeLinejoin="round" />
      <path d="M70 262 H410" stroke="#fff" strokeOpacity="0.7" strokeWidth="2.5" />
      {tube(150, h, "المهبط", "", "H", "−")}
      {tube(330, o, "المصعد", "", "O", "+")}
      {/* الأسلاك والبطارية */}
      <g fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M150 330 V372 H196" stroke="#3f78d8" />
        <path d="M330 330 V372 H284" stroke="#e4584d" />
      </g>
      <rect x="196" y="352" width="88" height="40" rx="9" fill="#2d4a3d" />
      <rect x="196" y="352" width="44" height="40" rx="9" fill="#3f6b57" />
      <text x="218" y="378" textAnchor="middle" fontSize="22" fontWeight="700" fill="#fff" style={{ fontFamily: "KaTeX_Main, serif" }}>−</text>
      <text x="262" y="378" textAnchor="middle" fontSize="22" fontWeight="700" fill="#fff" style={{ fontFamily: "KaTeX_Main, serif" }}>+</text>
      <text x="240" y="414" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#2b5f73">مصدر كهربائي مستمر</text>
      {running && (
        <g fill="none" strokeWidth="3" stroke="#f0cf3f" strokeLinecap="round" strokeDasharray="4 8" style={{ animation: "dash 0.5s linear infinite" }}>
          <path d="M150 330 V372 H196" />
          <path d="M284 372 H330 V330" />
        </g>
      )}
    </svg>
  );
}

function TestPanel({ gas, anim }: { gas: "h" | "o" | null; anim: number }) {
  if (!gas) {
    return <div className="grid h-full min-h-40 place-items-center rounded-2xl border-2 border-dashed border-forest-200 bg-forest-50/50 p-4 text-center text-sm font-semibold text-forest-500">اجمع كمية من الغاز واختبره هنا</div>;
  }
  return (
    <div key={anim} className="rounded-2xl bg-forest-950 p-3 text-white">
      <svg viewBox="0 0 300 150" className="block h-auto w-full" direction="ltr" role="img" aria-label={gas === "h" ? "عود مشتعل عند فوهة أنبوب الهيدروجين" : "عود متوهّج في أنبوب الأكسجين"}>
        <defs>
          <radialGradient id="pop-g" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff9d6" />
            <stop offset="60%" stopColor="#ffc857" />
            <stop offset="100%" stopColor="#ff8a3d" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* أنبوب اختبار */}
        <g transform="translate(60 40)">
          <rect x="0" y="22" width="150" height="48" rx="0" fill="rgba(160,220,240,0.12)" stroke="#bfe9f4" strokeWidth="3" />
          <path d="M150 22 a24 24 0 0 1 0 48" fill="rgba(160,220,240,0.12)" stroke="#bfe9f4" strokeWidth="3" />
          <rect x="-6" y="18" width="10" height="56" rx="3" fill="#bfe9f4" opacity="0.5" />
          {/* عود الثقاب */}
          {gas === "h" ? (
            <g style={{ animation: "slideInH 1.1s ease-out both" }}>
              <line x1="-90" y1="46" x2="-10" y2="46" stroke="#d9a441" strokeWidth="5" strokeLinecap="round" />
              <path d="M-12 46 C-18 36 -8 28 -4 20 C0 30 6 38 -2 46 Z" fill="#ffb347" style={{ animation: "flicker 0.3s infinite", transformOrigin: "-8px 46px" }} />
            </g>
          ) : (
            <g>
              <line x1="-20" y1="46" x2="95" y2="46" stroke="#d9a441" strokeWidth="5" strokeLinecap="round" style={{ animation: "slideIn 1s ease-out both" }} />
              <circle cx="95" cy="46" r="7" fill="#ff8a3d" style={{ transformBox: "fill-box", transformOrigin: "center", animation: "glowUp 2.2s ease-in both" }} />
            </g>
          )}
        </g>
        {gas === "h" && (
          <g style={{ transformOrigin: "140px 86px", animation: "popBurst 0.7s ease-out 1s both" }}>
            <circle cx="140" cy="86" r="46" fill="url(#pop-g)" />
            <path d="M140 34 l8 26 26 -8 -18 20 24 14 -28 2 6 28 -18 -22 -18 22 6 -28 -28 -2 24 -14 -18 -20 26 8z" fill="#fff4b3" opacity="0.9" />
          </g>
        )}
        {gas === "o" && (
          <g style={{ transformOrigin: "155px 86px", animation: "popBurst 1s ease-out 1.8s both" }}>
            <path d="M155 92 C147 76 160 66 162 52 C170 68 178 78 168 92 Z" fill="#ffd36b" />
          </g>
        )}
      </svg>
    </div>
  );
}

function ElectroLab() {
  const { mark } = useProgress();
  const [vol, setVol] = useState({ h: 0, o: 0 });
  const [running, setRunning] = useState(false);
  const [volt, setVolt] = useState(6);
  const [tested, setTested] = useState<{ h: boolean; o: boolean }>({ h: false, o: false });
  const [testGas, setTestGas] = useState<"h" | "o" | null>(null);
  const [anim, setAnim] = useState(0);
  const [note, setNote] = useState<string | null>(null);
  const voltRef = useRef(volt);
  voltRef.current = volt;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setVol((v) => {
        const dO = (voltRef.current / 6) * 0.075 * 1.0;
        const o = Math.min(MAX_ML / 2, v.o + dO);
        const h = o * 2;
        if (h >= MAX_ML) setRunning(false);
        return { h, o };
      });
    }, 100);
    return () => clearInterval(id);
  }, [running]);

  const runTest = (g: "h" | "o") => {
    const need = g === "h" ? 4 : 2;
    const have = g === "h" ? vol.h : vol.o;
    if (have < need) {
      setTestGas(null);
      setNote("الكمية قليلة؛ شغّل التيّار مدّة أطول لتجمع غازاً كافياً للاختبار.");
      return;
    }
    setNote(null);
    setTestGas(g);
    setAnim((a) => a + 1);
    setTested((t) => {
      const n = { ...t, [g]: true };
      if (n.h && n.o) mark("electro");
      return n;
    });
  };

  const both = tested.h && tested.o;
  const ratioReady = vol.o > 0.4;

  return (
    <div className="card">
      <SubTitle icon={<Zap size={18} />}>التجربة الثانية: التحليل الكهربائي للماء (جهاز فولطا)</SubTitle>
      <p className="prose-ar !mt-0">
        نمرّر تيّاراً كهربائياً في ماء مناسب للتحليل الكهربائي، فيتجمّع غاز في كلّ أنبوب. <b>لا يكفي أن نرى فقاعات لنعرف هويّة الغاز</b> — لذلك سنحسب الحجمين ثم نختبر الغازين.
      </p>

      <div className="mt-3 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <div className="overflow-hidden rounded-3xl ring-1 ring-forest-100">
            <ElectroScene h={vol.h} o={vol.o} running={running} volt={volt} />
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button className={running ? "btn-warm" : "btn-primary"} onClick={() => setRunning((r) => !r)} disabled={vol.h >= MAX_ML}>
              {running ? <><Pause size={16} /> أوقف التيّار</> : <><Play size={16} /> شغّل التيّار</>}
            </button>
            <button className="btn" onClick={() => { setRunning(false); setVol({ h: 0, o: 0 }); setTested({ h: false, o: false }); setTestGas(null); setNote(null); }}>
              <RotateCcw size={16} /> أعد التجربة
            </button>
            <label className="ms-auto flex items-center gap-2 text-sm font-bold text-forest-700">
              الجهد
              <input type="range" min={3} max={12} step={1} value={volt} onChange={(e) => setVolt(+e.target.value)} className="w-28" aria-label="الجهد الكهربائي" />
              <M t={`${volt}\\,\\mathrm{V}`} />
            </label>
          </div>
        </div>

        <div className="space-y-3">
          <div className="rounded-2xl border border-forest-100 bg-white p-4">
            <div className="mb-2 font-bold text-forest-800">قراءة الحجمين</div>
            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="rounded-xl bg-[#e4eefc] p-3">
                <div className="text-xs font-bold text-[#2b4c8a]">عند المهبط (−)</div>
                <M t={`V(\\mathrm{H_2})=${vol.h.toFixed(1)}\\,\\mathrm{mL}`} size="md" />
              </div>
              <div className="rounded-xl bg-[#fbe5e2] p-3">
                <div className="text-xs font-bold text-[#8a3328]">عند المصعد (+)</div>
                <M t={`V(\\mathrm{O_2})=${vol.o.toFixed(1)}\\,\\mathrm{mL}`} size="md" />
              </div>
            </div>
            <div className="mt-3 rounded-xl bg-forest-50 p-3 text-center">
              {ratioReady ? (
                <M t={`\\dfrac{V(\\mathrm{H_2})}{V(\\mathrm{O_2})}=\\dfrac{${vol.h.toFixed(1)}}{${vol.o.toFixed(1)}}=2:1`} size="big" />
              ) : (
                <span className="text-sm text-forest-500">شغّل التيّار لترى النسبة بين الحجمين.</span>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-forest-100 bg-white p-4">
            <div className="mb-2 font-bold text-forest-800">هل الفقاعات كافية؟ اختبر الغازين</div>
            <div className="mb-3 flex flex-wrap gap-2">
              <button className="btn" onClick={() => runTest("h")}>
                <Flame size={16} /> عود مشتعل مع غاز المهبط {tested.h && <CheckCircle2 size={15} className="text-forest-600" />}
              </button>
              <button className="btn" onClick={() => runTest("o")}>
                <FlaskConical size={16} /> عود متوهّج مع غاز المصعد {tested.o && <CheckCircle2 size={15} className="text-forest-600" />}
              </button>
            </div>
            <TestPanel gas={testGas} anim={anim} />
            {note && <div className="mt-2"><Verdict ok={false}>{note}</Verdict></div>}
            {testGas === "h" && <div className="mt-2"><Verdict ok>يحترق الهيدروجين محدِثاً <b>فرقعة</b> مميّزة ← الغاز هيدروجين.</Verdict></div>}
            {testGas === "o" && <div className="mt-2"><Verdict ok>العود المتوهّج <b>يشتعل من جديد</b> ← الغاز أكسجين (يساعد على الاشتعال).</Verdict></div>}
          </div>
        </div>
      </div>

      {both && (
        <div className="fade-in mt-5 rounded-3xl bg-gradient-to-br from-forest-100 to-forest-50 p-5 ring-1 ring-forest-200">
          <div className="mb-1 flex flex-wrap items-center gap-2 font-bold text-forest-800">
            <CheckCircle2 className="text-forest-600" size={20} /> الاستنتاج: الماء مركّب قابل للتحليل الكيميائي
          </div>
          <M block size="big" t="2\,\mathrm{H_2O}\;\xrightarrow{\;\text{electric current}\;}\;2\,\mathrm{H_2}+\mathrm{O_2}" />
          <p className="prose-ar text-center">
            ماءٌ (مركّب) ← هيدروجين (عنصر) + أكسجين (عنصر)
          </p>
        </div>
      )}

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <Callout kind="enrich" title="لماذا 2 : 1 ؟ (إثراء)">
          في جزيء الماء <F f="H2O" /> ذرّتا هيدروجين لكلّ ذرّة أكسجين. والغازات تتكوّن من جزيئات: يتشكّل جزيئان <F f="H2" /> لكلّ جزيء <F f="O2" />، وبما أنّ حجم الغاز يتناسب مع عدد جزيئاته (في الظروف نفسها) فنحصل على حجم هيدروجين يساوي ضعف حجم الأكسجين. وهكذا تتّفق النسبة المقيسة مع الصيغة <F f="H2O" />.
        </Callout>
        <Callout kind="enrich" title="لماذا لا نضع ماءً نقيّاً؟ (إثراء)">
          الماء النقي رديء التوصيل للكهرباء، لذلك يُضاف إليه عادةً قدر قليل من مادة تساعد على التوصيل (مثل حمض الكبريت المخفّف) — وهذا ما يقصده الكتاب بـ«ماء مناسب للتحليل الكهربائي».
        </Callout>
      </div>

      <div className="mt-5">
        <MiniCheck
          q="ما الاستنتاج الذي تدعمه إمكانية تحليل الماء كهربائياً؟"
          options={["الماء مركّب قابل للتحليل كيميائياً", "الماء عنصر لا يمكن تحليله", "الهواء تحوّل إلى ماء"]}
          correct={0}
          explain="الماء يتكوّن من عنصرين ويمكن تحليله كيميائياً إلى مادّتين أبسط."
        />
      </div>
    </div>
  );
}

export default function ExperimentsTab() {
  return (
    <div className="space-y-6">
      <TabHeader icon={<FlaskConical size={30} />} eyebrow="تجربتا الكتاب" title="ماذا تكشف التجربة؟" page="132">
        <p>تجربتان تقودان إلى سؤال الدرس الكبير: كيف نعرف أنّ المادة عنصر أو مركّب؟ نلاحظ، ثم نستنتج بقدر ما تسمح به الملاحظة.</p>
      </TabHeader>
      <SugarLab />
      <ElectroLab />
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Pill tone="sand">تلميح</Pill>
        <span className="text-forest-700">
          السكر عند تسخينه يتحلّل إلى مواد أخرى، والماء يتحلّل إلى <F f="H2" /> و<F f="O2" />: دليلان على أنّ <b>المركّبات</b> يمكن تحليلها كيميائياً إلى مواد أبسط.
        </span>
      </div>
    </div>
  );
}
