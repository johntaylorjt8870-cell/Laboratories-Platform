import { useEffect, useState } from "react";
import { Lightbulb, Power } from "lucide-react";
import { ParticleBox, type PMode } from "../components/ParticleBox";
import { Callout, MCQ, P, Section } from "../components/ui";
import { F, R, Tex } from "../components/Tex";
import { useProgress } from "../lib/progress";

interface Sample {
  id: string;
  tex: string;
  name: string;
  mode: PMode;
  conducts: boolean;
  speed: number;
  why: string;
  kind: "ion" | "cov";
}

const SAMPLES: Sample[] = [
  { id: "nacl-s", tex: "\\ce{NaCl(s)}", name: "ملح الطعام الصلب", mode: "lattice", conducts: false, speed: 1, kind: "ion", why: "الأيونات موجودة لكنها **مقيّدة** في مواضعها داخل الشبكة، فلا شحنات حرّة الحركة: **لا يضيء المصباح**." },
  { id: "nacl-aq", tex: "\\ce{NaCl(aq)}", name: "محلول ملح الطعام", mode: "ions", conducts: true, speed: 1, kind: "ion", why: "الماء فكّك الشبكة فصارت الأيونات **حرّة**؛ تنجرف الأيونات الموجبة نحو القطب السالب والسالبة نحو الموجب: **يضيء المصباح**." },
  { id: "nacl-l", tex: "\\ce{NaCl(l)}", name: "ملح مصهور", mode: "ions", conducts: true, speed: 2, kind: "ion", why: "الحرارة العالية (فوق $801\\,^{\\circ}\\mathrm{C}$) فكّكت الشبكة وحرّرت الأيونات: **يضيء المصباح** بقوة." },
  { id: "h2o", tex: "\\ce{H2O(l)}", name: "ماء نقي مقطّر", mode: "molecules", conducts: false, speed: 1, kind: "cov", why: "جزيئات **متعادلة** لا أيونات حرّة فيها: **لا يضيء المصباح** (الماء النقي رديء التوصيل جداً)." },
  { id: "sugar", tex: "\\ce{C12H22O11(aq)}", name: "محلول السكر", mode: "molecules", conducts: false, speed: 0.8, kind: "cov", why: "السكر مركّب بروابط مشتركة؛ يذوب كجزيئات **متعادلة** دون أن يعطي أيونات: **لا يضيء المصباح**. الذوبان وحده لا يعني التوصيل!" },
  { id: "o2", tex: "\\ce{O2(g)}", name: "غاز الأكسجين", mode: "gas", conducts: false, speed: 1, kind: "cov", why: "جزيئات متعادلة متباعدة: لا شحنات حرّة، **لا يضيء المصباح**." },
];

function Circuit({ on, setOn, conducts, active }: { on: boolean; setOn: (v: boolean) => void; conducts: boolean; active: Sample }) {
  const flow = on && conducts;
  const wire = (d: string) => (
    <g>
      <path d={d} fill="none" stroke="#3a4a42" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      {flow && <path d={d} fill="none" stroke="#f0b429" strokeWidth="2.4" strokeDasharray="6 8" strokeLinecap="round" className="flow-dash" />}
    </g>
  );
  return (
    <svg viewBox="0 0 540 290" className="w-full h-auto" role="img" aria-label="دارة اختبار التوصيل الكهربائي">
      <rect width="540" height="290" rx="14" fill="#f7fbf8" />
      <defs>
        <radialGradient id="bulbOn" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#fff7c2" />
          <stop offset="60%" stopColor="#ffd54a" />
          <stop offset="100%" stopColor="#f0a81c" />
        </radialGradient>
        <linearGradient id="liq" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bfe0f0" />
          <stop offset="100%" stopColor="#8cc3de" />
        </linearGradient>
      </defs>

      {/* أسلاك */}
      {wire("M100,44 H140")}
      {wire("M196,44 H246")}
      {wire("M294,44 H400 V108 H386")}
      {wire("M42,44 H24 V92 H178 V108")}

      {/* البطارية */}
      <g>
        <rect x="42" y="26" width="58" height="36" rx="7" fill="#2e6f4a" stroke="#1d3b2b" strokeWidth="2" />
        <rect x="100" y="37" width="6" height="14" rx="2" fill="#1d3b2b" />
        <text x="58" y="50" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="700" className="kx">{"\u2212"}</text>
        <text x="88" y="50" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="700" className="kx">+</text>
      </g>

      {/* المفتاح */}
      <g onClick={() => setOn(!on)} style={{ cursor: "pointer" }} role="switch" aria-checked={on} aria-label="المفتاح الكهربائي">
        <circle cx="140" cy="44" r="5" fill="#3a4a42" />
        <circle cx="196" cy="44" r="5" fill="#3a4a42" />
        <line x1="140" y1="44" x2={on ? 192 : 186} y2={on ? 44 : 14} stroke={on ? "#2e6f4a" : "#8b98a3"} strokeWidth="5" strokeLinecap="round" style={{ transition: "all .3s" }} />
        <rect x="128" y="0" width="80" height="62" fill="transparent" />
      </g>

      {/* المصباح */}
      <g transform="translate(270,44)" className={flow ? "bulb-on" : ""}>
        {flow && Array.from({ length: 10 }).map((_, i) => (
          <line key={i} x1="0" y1="-34" x2="0" y2="-48" stroke="#f0b429" strokeWidth="3" strokeLinecap="round" transform={`rotate(${-72 + i * 16} 0 0)`} />
        ))}
        <circle r="26" fill={flow ? "url(#bulbOn)" : "#e8eeea"} stroke="#6f8a7b" strokeWidth="2.5" />
        <path d="M-9,12 q0,-14 -4,-18 a10,10 0 1 1 26,0 q-4,4 -4,18" fill="none" stroke={flow ? "#b4741a" : "#9aa8a0"} strokeWidth="2" />
        <rect x="-11" y="24" width="22" height="10" rx="3" fill="#8b98a3" />
      </g>

      {/* الوعاء */}
      <g>
        <path d="M150,118 L150,250 Q150,266 166,266 L398,266 Q414,266 414,250 L414,118" fill="none" stroke="#6f8a7b" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M156,160 L408,160 L408,250 Q408,260 398,260 L166,260 Q156,260 156,250 Z" fill="url(#liq)" opacity={active.mode === "gas" ? 0.08 : active.mode === "lattice" ? 0 : 0.65} />
        {active.mode === "lattice" && (
          <g>
            <rect x="200" y="226" width="160" height="34" rx="5" fill="#fff" stroke="#9db4c0" strokeWidth="2" />
            {Array.from({ length: 9 }).map((_, i) => (
              <circle key={i} cx={212 + i * 17} cy={243} r="3.2" fill={i % 2 ? "#357e9e" : "#d4812c"} />
            ))}
          </g>
        )}
        {/* الأقطاب */}
        <rect x="170" y="104" width="16" height="118" rx="3" fill="#5b6a63" stroke="#2e3a34" strokeWidth="2" />
        <rect x="378" y="104" width="16" height="118" rx="3" fill="#5b6a63" stroke="#2e3a34" strokeWidth="2" />
        <text x="178" y="206" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="700" className="kx">{"\u2212"}</text>
        <text x="386" y="206" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="700" className="kx">+</text>
        <text x="282" y="287" textAnchor="middle" fontSize="12" fontWeight="700" fill="#2e5f43">{active.name}</text>
      </g>
    </svg>
  );
}

function ConductLab() {
  const [id, setId] = useState("nacl-s");
  const [on, setOn] = useState(false);
  const [seen, setSeen] = useState<string[]>(["nacl-s"]);
  const { award } = useProgress();
  const s = SAMPLES.find((x) => x.id === id)!;

  useEffect(() => {
    if (!seen.includes(id)) setSeen((p) => [...p, id]);
  }, [id, seen]);
  useEffect(() => {
    if (seen.length === SAMPLES.length) award("props-all", 10);
  }, [seen, award]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {SAMPLES.map((x) => (
          <button key={x.id} onClick={() => setId(x.id)} className={`btn border !px-3 ${x.id === id ? "pill-on" : "btn-soft"}`}>
            <span className="text-[13px]">{x.name}</span>
            {seen.includes(x.id) && x.id !== id && <span className="w-1.5 h-1.5 rounded-full bg-g-500" />}
          </button>
        ))}
      </div>
      <div className="grid lg:grid-cols-[1.25fr_1fr] gap-4">
        <div className="rounded-2xl border border-g-200 overflow-hidden bg-white">
          <Circuit on={on} setOn={setOn} conducts={s.conducts} active={s} />
          <div className="flex items-center justify-between gap-3 px-3 py-2.5 border-t border-g-100 bg-g-50/70">
            <button className={`btn ${on ? "btn-primary" : "btn-soft border"}`} onClick={() => setOn(!on)}><Power size={16} /> {on ? "المفتاح مغلق" : "أغلق المفتاح"}</button>
            <div className="text-sm font-bold flex items-center gap-2">
              <Lightbulb size={17} className={on && s.conducts ? "text-sand-600" : "text-g-300"} />
              {on ? (s.conducts ? "المصباح مضاء" : "المصباح مطفأ") : "أغلق المفتاح لتجرّب"}
            </div>
          </div>
        </div>
        <div className="space-y-3">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-bold text-g-800 text-sm">ماذا يحدث داخل الوعاء؟ (مكبَّر)</span>
              <Tex c={s.tex} />
            </div>
            <ParticleBox mode={s.mode} field={on && s.conducts} electrodes speed={s.speed} height={190} />
            <div className="flex flex-wrap gap-3 mt-2 text-[12.5px] text-g-700">
              {s.kind === "ion" ? (
                <>
                  <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-cat" /> أيون موجب</span>
                  <span className="flex items-center gap-1"><span className="w-3.5 h-3.5 rounded-full bg-an" /> أيون سالب</span>
                </>
              ) : (
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-g-500" /> جزيئات متعادلة</span>
              )}
            </div>
          </div>
          <div className={`rounded-xl border px-3 py-2.5 text-[14.5px] leading-[1.95] ${s.conducts ? "bg-[#fdf6dc] border-sand-200" : "bg-g-50 border-g-200"}`}>
            <R>{s.why}</R>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 text-sm text-g-700">
        <span>جرّبتَ</span><Tex c={`${seen.length}/${SAMPLES.length}`} /><span>مواد</span>
        <span className="flex-1 h-2 rounded-full bg-g-100 overflow-hidden"><span className="block h-full bg-g-500 transition-all" style={{ width: `${(seen.length / SAMPLES.length) * 100}%` }} /></span>
      </div>
    </div>
  );
}

/* ---------------- درجة الحرارة ---------------- */
interface Sub { f: string; kind: "ion" | "cov"; mp: number; bp: number }
const SUBS: Sub[] = [
  { f: "MgO", kind: "ion", mp: 2852, bp: 3600 },
  { f: "CaO", kind: "ion", mp: 2613, bp: 2850 },
  { f: "NaCl", kind: "ion", mp: 801, bp: 1413 },
  { f: "H2O", kind: "cov", mp: 0, bp: 100 },
  { f: "NH3", kind: "cov", mp: -78, bp: -33 },
  { f: "Cl2", kind: "cov", mp: -101, bp: -34 },
  { f: "HCl", kind: "cov", mp: -114, bp: -85 },
  { f: "CH4", kind: "cov", mp: -182, bp: -162 },
  { f: "O2", kind: "cov", mp: -218, bp: -183 },
  { f: "N2", kind: "cov", mp: -210, bp: -196 },
  { f: "H2", kind: "cov", mp: -259, bp: -253 },
];

const posOf = (T: number) => (T <= 100 ? ((T + 270) / 370) * 40 : 40 + ((T - 100) / 3600) * 60);
const tOf = (s: number) => (s <= 40 ? -270 + (s / 40) * 370 : 100 + ((s - 40) / 60) * 3600);

function StateChart() {
  const [s, setS] = useState(posOf(25));
  const T = Math.round(tOf(s));
  const st = (x: Sub) => (T < x.mp ? "solid" : T < x.bp ? "liquid" : "gas");
  const lab = { solid: "صلب", liquid: "سائل", gas: "غاز" } as const;
  const col = { solid: "#5b8fc2", liquid: "#3fae7a", gas: "#e29a3b" } as const;
  return (
    <div className="rounded-2xl border border-g-200 bg-white/80 p-4">
      <div className="flex flex-wrap items-center gap-2 mb-2">
        <div className="font-bold text-g-800">درجة الحرارة:</div>
        <div className="text-xl font-bold rounded-xl bg-g-100 px-3 py-0.5"><Tex c={`T=${T}\\,^{\\circ}\\mathrm{C}`} /></div>
        <div className="flex flex-wrap gap-1.5 me-auto">
          {[-200, 25, 100, 1000, 3000].map((t) => (
            <button key={t} className="btn btn-soft border !py-1 !px-2.5 !text-[13px]" onClick={() => setS(posOf(t))}><Tex c={`${t}`} /></button>
          ))}
        </div>
      </div>
      <input type="range" min={0} max={100} step={0.1} value={s} onChange={(e) => setS(+e.target.value)} aria-label="درجة الحرارة" />
      <div className="mt-4 space-y-1.5">
        {SUBS.map((x) => {
          const state = st(x);
          return (
            <div key={x.f} className="grid grid-cols-[88px_1fr_62px] items-center gap-2">
              <div className="flex items-center gap-1.5">
                <span className={`w-2 h-6 rounded-full ${x.kind === "ion" ? "bg-cat" : "bg-g-500"}`} />
                <span className="font-bold text-[14.5px]"><F c={x.f} /></span>
              </div>
              <div className="relative h-5 rounded-full overflow-hidden bg-[#e4a54a55]" dir="ltr">
                <span className="absolute inset-y-0 left-0 bg-[#5b8fc288]" style={{ width: `${posOf(x.mp)}%` }} />
                <span className="absolute inset-y-0 bg-[#3fae7a88]" style={{ left: `${posOf(x.mp)}%`, width: `${posOf(x.bp) - posOf(x.mp)}%` }} />
                <span className="absolute inset-y-0 w-0.5 bg-g-950 z-10" style={{ left: `${s}%` }} />
              </div>
              <span className="text-center text-[12px] font-bold rounded-full px-2 py-0.5 text-white transition-colors" style={{ background: col[state] }}>{lab[state]}</span>
            </div>
          );
        })}
      </div>
      <div className="flex flex-wrap gap-3 mt-3 text-xs text-g-700">
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-[#5b8fc2]" /> صلب</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-[#3fae7a]" /> سائل</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-[#e4a54a]" /> غاز</span>
        <span className="flex items-center gap-1 ms-auto"><span className="w-2 h-4 rounded-full bg-cat" /> أيونية</span>
        <span className="flex items-center gap-1"><span className="w-2 h-4 rounded-full bg-g-500" /> مشتركة</span>
      </div>
      <p className="text-[12.5px] text-g-600 mt-2">{"القيم تقريبية عند الضغط الجوي العادي. مقياس الحرارة مضغوط بعد $100\\,^{\\circ}\\mathrm{C}$ لتظهر كل المواد في شاشة واحدة."}</p>
    </div>
  );
}

export function PropsTab() {
  return (
    <div className="space-y-6">
      <Section kicker="مختبر 4" title="هل يضيء المصباح؟ اختبار التوصيل الكهربائي">
        <P>أغلق المفتاح وجرّب كل مادة. لاحظ أن الجواب لا يتعلّق بكون المادة «ملحاً» أو «ذائبة»، بل بوجود **جسيمات مشحونة حرّة الحركة**.</P>
        <ConductLab />
        <Callout kind="book" page="15" title="تذكير بنصّ الكتاب">
          المركبات الأيونية: لا تنقل التيار في حالتها **الصلبة** بينما محاليلها ومصاهيرها تنقله. أمّا المركّبات ذات الرابطة المشتركة فمعظمها غير ناقل للتيار الكهربائي.
        </Callout>
        <MCQ id="props-q1" q="محلول السكر لا يضيء المصباح مع أنه «محلول». ما التفسير؟" options={["السكر فلزّ", "السكر ذو رابطة مشتركة يذوب كجزيئات متعادلة بلا أيونات حرّة", "الماء يمنع التيار دائماً", "المصباح تالف"]} correct={1} explain="التوصيل يحتاج **أيونات حرّة**. السكر مركّب مشترك الرابطة فيذوب جزيئات متعادلة. بينما ملح الطعام يتفكّك في الماء إلى أيونات فينقل التيار." />
      </Section>

      <Section kicker="مختبر 5" title="ارفع الحرارة: متى تنصهر المادة ومتى تغلي؟">
        <P>{"حرّك المنزلق وراقب كيف تتصرّف المواد الأيونية والمشتركة. عند **درجة الغرفة** ($25\\,^{\\circ}\\mathrm{C}$) جرّب أن ترى كم مادة غازية وكم مادة صلبة."}</P>
        <StateChart />
        <Callout kind="book" page="16" title="إضاءة">المركّبات ذات الرابطة المشتركة معظمها غازات وغير ناقلة للتيار الكهربائي ودرجات غليانها منخفضة.</Callout>
        <Callout kind="tip" title="الربط بالبنية">
          {"لصهر ملح الطعام يجب أن نقهر **ملايين** قوى التجاذب الكهربائي بين الأيونات ($801\\,^{\\circ}\\mathrm{C}$)، أمّا غاز الأكسجين فجزيئاته متعادلة مستقلّة فيغلي عند $-183\\,^{\\circ}\\mathrm{C}$ فقط."}
        </Callout>
        <MCQ id="props-q2" q="عند درجة الحرارة العادية ($25\,^{\circ}\mathrm{C}$) أي المجموعات التالية **كلها غازات**؟" options={["$\\ce{NaCl}$ و$\\ce{MgO}$ و$\\ce{CaO}$", "$\\ce{O2}$ و$\\ce{N2}$ و$\\ce{CH4}$", "$\\ce{H2O}$ و$\\ce{NaCl}$ و$\\ce{O2}$", "$\\ce{CaO}$ و$\\ce{H2}$ و$\\ce{Cl2}$"]} correct={1} explain="المركّبات الأيونية صلبة في الدرجة العادية، والماء سائل. أمّا $\ce{O2}$ و$\ce{N2}$ و$\ce{CH4}$ فمشتركة الرابطة وتغلي عند درجات منخفضة جداً فهي غازات." />
      </Section>
    </div>
  );
}
