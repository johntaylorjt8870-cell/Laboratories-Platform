import { useMemo, useState } from "react";
import { Layers, RotateCcw, Scale, Weight } from "lucide-react";
import { AtomSymbol, Eq } from "@/components/AtomSymbol";
import { Btn, Callout, Panel, QuickCheckSet, Segmented, Stepper, TabIntro, type MCQ } from "@/components/ui";
import { R, Tex } from "@/lib/rich";
import { elemBySym, elemByZ } from "@/data/elements";
import type { TabProps } from "./types";

const E_PER_P = 1860;
const COLS = 56;
const SP = 2.6;

/* ───────── ميزان بروتون ↔ إلكترونات ───────── */
function MassBalance({ m }: { m: number }) {
  const dots = useMemo(() => {
    const segs: string[] = [];
    for (let i = 0; i < E_PER_P; i++) {
      const row = Math.floor(i / COLS);
      const col = i % COLS;
      const x = (col - COLS / 2) * SP + (row % 2 ? SP / 2 : 0);
      const y = -row * SP * 0.87 - 4;
      segs.push(`M${x.toFixed(1)} ${y.toFixed(1)}m-1.15 0a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0-2.3 0`);
    }
    return segs;
  }, []);
  const theta = -14 * (1 - m / E_PER_P);
  const ease = "transform .8s cubic-bezier(.34,1.56,.64,1)";
  const path = useMemo(() => dots.slice(0, m).join(""), [dots, m]);
  return (
    <svg viewBox="0 0 520 340" className="h-auto w-full" role="img" aria-label="ميزان كتلة بروتون مقابل إلكترونات">
      <rect width="520" height="340" rx="26" fill="#f6faf6" />
      <path d="M260 118 L 234 316 L 286 316 Z" fill="#cfe3d5" stroke="#9cc7a8" strokeWidth="2" />
      <rect x="196" y="314" width="128" height="14" rx="7" fill="#9cc7a8" />
      <g style={{ transform: `rotate(${theta}deg)`, transformOrigin: "260px 108px", transition: ease }}>
        <rect x="100" y="102" width="320" height="12" rx="6" fill="#2d5b42" />
        {[110, 410].map((cx, idx) => (
          <g key={cx} style={{ transform: `rotate(${-theta}deg)`, transformOrigin: `${cx}px 108px`, transition: ease }}>
            <g transform={`translate(${cx} 108)`}>
              <line x1="0" y1="0" x2="-66" y2="118" stroke="#6a7a73" strokeWidth="2" />
              <line x1="0" y1="0" x2="66" y2="118" stroke="#6a7a73" strokeWidth="2" />
              <path d="M-78 116 Q 0 150 78 116 Z" fill={idx === 0 ? "#fbdcd5" : "#d5e6f6"} stroke={idx === 0 ? "#e0604e" : "#3a84c6"} strokeWidth="2.5" />
              {idx === 0 ? (
                <g>
                  <defs>
                    <radialGradient id="mbP" cx=".35" cy=".3" r=".85">
                      <stop offset="0" stopColor="#ffc2b6" />
                      <stop offset=".5" stopColor="#e0604e" />
                      <stop offset="1" stopColor="#a9382a" />
                    </radialGradient>
                  </defs>
                  <circle cx="0" cy="86" r="28" fill="url(#mbP)" stroke="#8e2c20" />
                  <rect x="-11" y="84" width="22" height="4" rx="2" fill="#fff" />
                  <rect x="-2" y="75" width="4" height="22" rx="2" fill="#fff" />
                </g>
              ) : (
                <g transform="translate(0 118)">
                  <path d={path} fill="#3a84c6" />
                </g>
              )}
            </g>
          </g>
        ))}
        <circle cx="260" cy="108" r="11" fill="#fff" stroke="#2d5b42" strokeWidth="4" />
      </g>
      <g fontSize="14" fontWeight="600" textAnchor="middle">
        <text x="110" y="326" fill="#a5361f">بروتون واحد</text>
        <text x="410" y="326" fill="#1f5a90">إلكترونات</text>
      </g>
    </svg>
  );
}

/* ───────── حصص الكتلة ───────── */
const MASS_ATOMS = ["H", "Li", "C", "Na", "Cl", "Fe"].map((s) => elemBySym(s)!);

function MassShare() {
  const [sym, setSym] = useState("C");
  const el = elemBySym(sym)!;
  const Z = el.z;
  const N = el.a - el.z;
  const eMass = Z / E_PER_P;
  const total = el.a + eMass;
  const pP = (Z / total) * 100;
  const pN = (N / total) * 100;
  const pE = (eMass / total) * 100;
  const meters = 0.001 * (100 / pE);

  return (
    <Panel title="من يحمل كتلة الذرّة؟" icon={Layers}>
      <Segmented
        value={sym}
        onChange={setSym}
        options={MASS_ATOMS.map((a) => ({ value: a.sym, label: <span className="kx text-base">{a.sym}</span> }))}
        className="mb-4"
      />
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <AtomSymbol a={el.a} z={el.z} sym={el.sym} size="sm" />
        <div className="text-[15px] leading-8">
          <b>{el.name}</b>: <R>{`${Z} بروتوناً، ${N} نيوتروناً، ${Z} إلكتروناً.`}</R>
        </div>
      </div>

      <div dir="ltr" className="relative">
        <div className="flex h-14 overflow-hidden rounded-2xl ring-2 ring-leaf-300">
          <div className="grid place-items-center bg-gradient-to-b from-coral-400 to-coral-600 text-white transition-all duration-700" style={{ width: `${pP}%` }}>
            <span className="kx text-lg">{pP.toFixed(1)}%</span>
          </div>
          <div className="grid place-items-center bg-gradient-to-b from-slate-400 to-slate-600 text-white transition-all duration-700" style={{ width: `${pN}%` }}>
            <span className="kx text-lg">{pN > 2 ? `${pN.toFixed(1)}%` : ""}</span>
          </div>
          <div className="bg-sky-500 transition-all duration-700" style={{ width: `${pE}%`, minWidth: 3 }} />
        </div>
        <div className="mt-1 flex justify-between text-xs font-semibold">
          <span className="text-coral-600" dir="rtl">البروتونات</span>
          <span className="text-slate-600" dir="rtl">النيوترونات</span>
          <span className="text-sky-600" dir="rtl">▲ الإلكترونات (الشريحة الزرقاء الدقيقة)</span>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl bg-coral-50 p-3 text-center text-coral-600">
          <div className="text-xs font-semibold">كتلة البروتونات</div>
          <div className="text-xl"><Tex>{`${Z}\\times 1=${Z}`}</Tex></div>
        </div>
        <div className="rounded-2xl bg-slate-50 p-3 text-center text-slate-600">
          <div className="text-xs font-semibold">كتلة النيوترونات</div>
          <div className="text-xl"><Tex>{`${N}\\times 1=${N}`}</Tex></div>
        </div>
        <div className="rounded-2xl bg-sky-50 p-3 text-center text-sky-600">
          <div className="text-xs font-semibold">كتلة الإلكترونات</div>
          <div className="text-xl"><Tex>{`${Z}\\times\\dfrac{1}{1860}\\approx ${eMass.toFixed(4)}`}</Tex></div>
        </div>
      </div>
      <p className="mt-3 text-[14.5px] leading-8 text-leaf-900">
        <R>{`حصّة الإلكترونات من كتلة الذرّة لا تتجاوز $${pE.toFixed(3)}\\%$ فقط! لو كان عرض الشريحة الزرقاء $1\\ \\mathrm{mm}$ لبلغ عرض الشريط كله نحو $${meters.toFixed(1)}\\ \\mathrm{m}$.`}</R>
      </p>
      <p className="text-xs text-leaf-700">الكتل هنا نسبية: كتلة البروتون الواحد = 1 (للمقارنة فقط، دون وحدات).</p>
    </Panel>
  );
}

/* ───────── العدد الكلي ───────── */
function NucleonTokens({ z, n }: { z: number; n: number }) {
  return (
    <div className="flex min-h-[88px] flex-wrap content-start gap-1.5 rounded-3xl bg-gradient-to-br from-coral-50 to-white p-3 ring-2 ring-coral-400/30">
      {Array.from({ length: z }).map((_, i) => (
        <span key={`p${i}`} className="pop-in kx grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-coral-400 to-coral-600 text-lg text-white shadow">
          +
        </span>
      ))}
      {Array.from({ length: n }).map((_, i) => (
        <span key={`n${i}`} className="pop-in kx grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-slate-400 to-slate-600 text-sm text-white shadow">
          0
        </span>
      ))}
    </div>
  );
}

function MassNumber() {
  const [z, setZ] = useState(6);
  const [n, setN] = useState(6);
  const [wrong, setWrong] = useState(false);
  const a = z + n;
  const el = elemByZ(z);
  return (
    <Panel title="العدد الكلي $A$: عدّ مكوّنات النواة" icon={Scale}>
      <div className="grid gap-5 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-3">
          <Stepper label="البروتونات (العدد الذري $Z$)" tone="proton" value={z} min={1} max={20} onChange={setZ} />
          <Stepper label="النيوترونات ($N$)" tone="neutron" value={n} min={0} max={25} onChange={setN} />
        </div>
        <div className="space-y-3">
          <div className="text-sm font-semibold text-leaf-800">داخل النواة (<span className="kx">{a}</span> جسيماً):</div>
          <NucleonTokens z={z} n={n} />
          <div className="flex items-center gap-4 rounded-2xl bg-leaf-50 p-3 ring-1 ring-leaf-200">
            <AtomSymbol a={a} z={z} sym={el.sym} size="sm" />
            <div className="text-sm leading-7 text-leaf-900">
              <b>{el.name}</b> (حسب عدد البروتونات). العدد الكلي <span className="kx">{a}</span>.
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 space-y-4 rounded-3xl bg-white p-4 ring-1 ring-leaf-200">
        <div className="text-sm font-semibold text-leaf-700">القاعدة (من اليسار إلى اليمين):</div>
        <Eq
          parts={[
            { tex: "A", label: "العدد الكلي", tone: "gold" },
            { op: "=" },
            { tex: "Z", label: "العدد الذري (عدد البروتونات)", tone: "proton" },
            { op: "+" },
            { tex: "N", label: "عدد النيوترونات", tone: "neutron" },
          ]}
        />
        <Eq
          parts={[
            { tex: `${a}`, label: "العدد الكلي", tone: "gold" },
            { op: "=" },
            { tex: `${z}`, label: "البروتونات", tone: "proton" },
            { op: "+" },
            { tex: `${n}`, label: "النيوترونات", tone: "neutron" },
          ]}
        />
        <div className="h-px bg-leaf-100" />
        <Eq
          parts={[
            { tex: "N", label: "عدد النيوترونات", tone: "neutron" },
            { op: "=" },
            { tex: "A", label: "العدد الكلي", tone: "gold" },
            { op: "-" },
            { tex: "Z", label: "العدد الذري", tone: "proton" },
          ]}
        />
        <Eq
          parts={[
            { tex: `${n}`, label: "النيوترونات", tone: "neutron" },
            { op: "=" },
            { tex: `${a}`, tone: "gold" },
            { op: "-" },
            { tex: `${z}`, tone: "proton" },
          ]}
        />
      </div>

      <div className="mt-4 rounded-3xl border-2 border-dashed border-coral-400/50 bg-coral-50/50 p-4">
        <div className="flex flex-wrap items-center gap-3">
          <b className="text-coral-600">فخّ شائع:</b>
          <span className="text-sm text-leaf-900">هل نضيف الإلكترونات إلى العدد الكلي؟</span>
          <Btn variant={wrong ? "danger" : "outline"} size="sm" className="ms-auto" onClick={() => setWrong(!wrong)}>
            {wrong ? <RotateCcw size={14} /> : <Weight size={14} />}
            {wrong ? "ارجع للصواب" : "جرّب الخطأ"}
          </Btn>
        </div>
        <div className="mt-3">
          {wrong ? (
            <div className="fade-up">
              <Eq
                parts={[
                  { tex: `${z}`, label: "بروتونات", tone: "proton" },
                  { op: "+" },
                  { tex: `${n}`, label: "نيوترونات", tone: "neutron" },
                  { op: "+" },
                  { tex: `${z}`, label: "إلكترونات", tone: "electron" },
                  { op: "=" },
                  { tex: `${a + z}`, label: "خطأ!", tone: "gold" },
                ]}
              />
              <p className="mt-2 text-center text-sm leading-7 text-[#7a2a1f]">
                لو أضفنا الإلكترونات لصار العدد <span className="kx">{a + z}</span> بدل <span className="kx">{a}</span>. العدد الكلي مقصور على مكوّنات النواة؛ لأن كتلة الإلكترونات مهملة.
              </p>
            </div>
          ) : (
            <p className="text-center text-sm leading-7 text-leaf-900">
              لا. العدد الكلي = <b>البروتونات + النيوترونات</b> فقط، أي مكوّنات النواة.
            </p>
          )}
        </div>
      </div>
    </Panel>
  );
}

const CHECKS: MCQ[] = [
  {
    q: "العدد الذري $Z=8$ والعدد الكلي $A=16$. ما عدد النيوترونات؟",
    options: ["8", "16", "24"],
    correct: 0,
    explain: "$N=A-Z=16-8=8$.",
  },
  {
    q: "لماذا تُهمل كتلة الإلكترونات عند حساب كتلة الذرّة؟",
    options: ["لأنها لا تملك كتلة إطلاقاً.", "لأن كتلتها أصغر بحدود 1860 مرة من كتلة البروتون أو النيوترون.", "لأنها خارج الذرّة."],
    correct: 1,
    explain: "كتلة الإلكترون صغيرة جداً مقارنة بالبروتون والنيوترون، فتتمثّل كتلة الذرّة بكتلة النواة.",
  },
  {
    q: "العدد الكلي هو مجموع…",
    options: ["البروتونات والإلكترونات.", "البروتونات والنيوترونات في النواة.", "النيوترونات والإلكترونات."],
    correct: 1,
    explain: "العدد الكلي $A$ = عدد البروتونات + عدد النيوترونات في النواة.",
  },
  {
    q: "ذرّة فيها 19 بروتوناً و20 نيوتروناً. ما عددها الكلي؟",
    options: ["39", "58", "19"],
    correct: 0,
    explain: "$A=19+20=39$. ولو أضفنا الإلكترونات لحصلنا على 58 وهذا خطأ.",
  },
];

export default function MassTab(_props: TabProps) {
  const [m, setM] = useState(0);
  const add = (k: number) => setM((v) => Math.min(E_PER_P, v + k));
  return (
    <div className="space-y-6">
      <TabIntro
        icon={Weight}
        step="الفكرة 6"
        title="كتلة الذرّة والعدد الكلي"
        page="127"
        enrich
        lead="تتمثّل كتلة الذرّة بكتلة نواتها؛ لأن الإلكترون أخفّ بكثير. هنا ستزن الجسيمات بميزان حقيقي، وترى من يحمل الكتلة، وتتقن العلاقة بين العدد الكلي والعدد الذري وعدد النيوترونات."
      />

      <Panel title="كم إلكتروناً يعادل بروتوناً واحداً؟" icon={Scale}>
        <div className="grid items-center gap-5 lg:grid-cols-[1.25fr_1fr]">
          <MassBalance m={m} />
          <div className="space-y-4">
            <div className="rounded-3xl bg-sky-50 p-4 text-center ring-1 ring-sky-400/30">
              <div className="text-sm text-sky-600">إلكترونات على الكفّة اليمنى</div>
              <div className="kx text-5xl font-medium text-sky-600">{m}</div>
              <div className="mt-1 text-sm text-leaf-800">
                {m >= E_PER_P ? <b className="text-leaf-700">تعادل الميزان! ✔</b> : <>المتبقّي للتعادل: <span className="kx font-semibold">{E_PER_P - m}</span></>}
              </div>
            </div>
            <input type="range" min={0} max={E_PER_P} value={m} onChange={(e) => setM(+e.target.value)} aria-label="عدد الإلكترونات" />
            <div dir="ltr" className="flex flex-wrap gap-2">
              {[1, 10, 100, 500].map((k) => (
                <button key={k} onClick={() => add(k)} className="kx rounded-full bg-sky-100 px-3.5 py-1.5 text-sm text-sky-600 transition hover:bg-sky-200 active:scale-95">
                  +{k}
                </button>
              ))}
              <button onClick={() => setM(E_PER_P)} className="rounded-full bg-gold-100 px-3.5 py-1.5 text-sm font-semibold text-gold-700 transition hover:bg-gold-300/60 active:scale-95">
                <span dir="rtl">املأ حتى <span className="kx">1860</span></span>
              </button>
              <button onClick={() => setM(0)} className="rounded-full bg-leaf-100 px-3 py-1.5 text-leaf-800 hover:bg-leaf-200">
                <RotateCcw size={15} />
              </button>
            </div>
            <p className="text-[14.5px] leading-8 text-leaf-900">
              {m === 0 && "البروتون وحده على الكفّة اليسرى. أضف إلكترونات وراقب الميزان."}
              {m > 0 && m < 100 && "عدد قليل من الإلكترونات لا يكاد يحرّك الميزان!"}
              {m >= 100 && m < E_PER_P && "كتلة الإلكترونات تتراكم ببطء… ما زالت الكفّة اليسرى (البروتون) أثقل."}
              {m >= E_PER_P && "نحتاج نحو 1860 إلكتروناً لنعادل كتلة بروتون واحد. إذن كتلة الإلكترون مهملة أمام كتلة البروتون."}
            </p>
          </div>
        </div>
        <Callout kind="book" page="127" className="mt-5">
          <R>كتلة الذرّة تتحدّد بمجموع عدد البروتونات وعدد النيوترونات فيها؛ لأن كتلة كلٍّ من البروتون والنيوترون متقاربتان، وهي أكبر بحدود $1860$ مرة من كتلة الإلكترون، أي كتلة الذرّة تتمثّل بكتلة النواة.</R>
        </Callout>
        <div className="mt-4 flex flex-wrap items-center gap-4 rounded-2xl bg-slate-50 p-3 text-sm text-slate-700">
          <span className="font-semibold">والنيوترون؟</span>
          <span className="inline-flex items-center gap-2">
            <span className="kx grid h-8 w-8 place-items-center rounded-full bg-coral-500 text-white">+</span>
            <span className="kx text-xl">≈</span>
            <span className="kx grid h-8 w-8 place-items-center rounded-full bg-slate-500 text-white">0</span>
          </span>
          <span>كتلة النيوترون مساوية تقريباً لكتلة البروتون.</span>
        </div>
      </Panel>

      <MassShare />
      <MassNumber />

      <Callout kind="warn" title="تنبيه تسمية" page="123">
        <R>وردت في أهداف الكتاب (ص 123) تسمية «العدد الكتلي»، ووردت في الصفحتين 127–128 تسمية «العدد الكلي». المقصود بهما الكمية نفسها $A$، وقد وحّدنا التسمية: «العدد الكلي».</R>
      </Callout>

      <Callout kind="warn" title="لا تخلط!">
        العدد الذري <Tex>Z</Tex> وحده يحدّد <b>هوية العنصر</b>. أما العدد الكلي <Tex>A</Tex> فيعبّر عن <b>كتلة الذرّة</b> تقريباً ولا يحدّد الهوية.
      </Callout>

      <QuickCheckSet items={CHECKS} page="127" />
    </div>
  );
}
