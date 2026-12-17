import { useEffect, useMemo, useState, type ReactNode } from "react";
import { BookMarked, CheckSquare, Eye, Network, Pencil, ShieldQuestion } from "lucide-react";
import { cn } from "@/utils/cn";
import { F, M } from "@/components/ui/M";
import { Callout, Pill, SubTitle, TabHeader, Verdict } from "@/components/ui/common";
import { MiniMol } from "@/components/viz/MiniMol";
import { useProgress } from "@/context/progress";

/* ------------------------------------------------------------------ */
/*  خريطة المفاهيم التفاعلية                                            */
/* ------------------------------------------------------------------ */
type NodeId = "atom" | "element" | "compound" | "molecule" | "symbol" | "formula";
interface N { id: NodeId; label: string; x: number; y: number; fill: string; stroke: string }
const NODES: N[] = [
  { id: "atom", label: "الذرّة", x: 320, y: 44, fill: "#f6e7b8", stroke: "#cfae4a" },
  { id: "element", label: "العنصر", x: 140, y: 138, fill: "#d4e9dc", stroke: "#36996f" },
  { id: "compound", label: "المركّب", x: 500, y: 138, fill: "#fbdccd", stroke: "#d9825b" },
  { id: "molecule", label: "الجزيء", x: 320, y: 232, fill: "#cfe8ee", stroke: "#4fa1b3" },
  { id: "symbol", label: "الرمز الكيميائي", x: 118, y: 326, fill: "#e3dbf6", stroke: "#8c6ad8" },
  { id: "formula", label: "الصيغة الكيميائية", x: 470, y: 326, fill: "#e3dbf6", stroke: "#8c6ad8" },
];
const HW = 66;
const HH = 22;
const EDGES: { a: NodeId; b: NodeId; label: string }[] = [
  { a: "element", b: "atom", label: "نوع واحد من" },
  { a: "compound", b: "atom", label: "نوعان أو أكثر من" },
  { a: "element", b: "molecule", label: "قد يكون ذرّات منفردة أو" },
  { a: "compound", b: "molecule", label: "قد يتكوّن من" },
  { a: "molecule", b: "atom", label: "ذرّتان أو أكثر من" },
  { a: "element", b: "symbol", label: "يدلّ عليه" },
  { a: "compound", b: "formula", label: "تعبّر عنه" },
  { a: "molecule", b: "formula", label: "تبيّن ذرّاته" },
];
const INFO: Record<NodeId, { def: ReactNode; ex: ReactNode }> = {
  atom: { def: "وحدة بنائية للمادّة. ذرّات العنصر الواحد من نوع واحد وتختلف عن ذرّات العناصر الأخرى.", ex: <>مثل ذرّة <F f="Cu" /> وذرّة <F f="O" /></> },
  element: { def: "مادّة نقيّة تتألّف من نوع واحد من الذرّات، ولا يمكن تحليلها كيميائياً إلى مواد أبسط.", ex: <><F f="Ag" /> · <F f="O2" /> · <F f="O3" /> · <F f="He" /></> },
  compound: { def: "مادّة نقيّة من عنصرين مختلفين أو أكثر متّحدين كيميائياً بنسب محدّدة، ويمكن تحليلها إلى مواد أبسط.", ex: <><F f="H2O" /> · <F f="CO2" /> · <F f="NaCl" /></> },
  molecule: { def: "مجموعة من ذرّتين أو أكثر مرتبطتين كيميائياً؛ من ذرّات العنصر نفسه أو من عناصر مختلفة. (الهيليوم: جزيء أحادي الذرّة في تعبير الكتاب).", ex: <><F f="O2" /> جزيء عنصر · <F f="H2O" /> جزيء مركّب</> },
  symbol: { def: "اختصار يدلّ على العنصر: حرف أول كبير وقد يتبعه حرف صغير.", ex: <><F f="C" /> كربون · <F f="Cl" /> كلور · <F f="Na" /> صوديوم</> },
  formula: { def: "طريقة للتعبير عن تركيب المادّة برموز عناصرها وأعدادها السفلية. الجزيئية تبيّن عدد الذرّات، والأيونية تبيّن أبسط نسبة.", ex: <><F f="C2H5OH" /> · <F f="NaCl" /></> },
};

function boundary(from: N, to: N, pad = 0) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const s = Math.min(dx === 0 ? Infinity : (HW + pad) / Math.abs(dx), dy === 0 ? Infinity : (HH + pad) / Math.abs(dy));
  return { x: from.x + dx * s, y: from.y + dy * s };
}

function ConceptMap() {
  const [sel, setSel] = useState<NodeId>("element");
  const map = useMemo(() => new Map(NODES.map((n) => [n.id, n])), []);
  const info = INFO[sel];
  return (
    <div className="card">
      <SubTitle icon={<Network size={18} />}>خريطة المفاهيم: كيف تترابط أفكار الدرس؟</SubTitle>
      <p className="prose-ar !mt-0">اضغط على أيّ مفهوم لتضيء روابطه ويظهر تعريفه.</p>
      <div className="mt-3 grid items-center gap-4 lg:grid-cols-[1.5fr_1fr]">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-b from-forest-50 to-white ring-1 ring-forest-100">
          <svg viewBox="0 0 640 370" className="block h-auto w-full" role="img" aria-label="خريطة مفاهيم العنصر والمركّب والجزيء والرمز والصيغة">
            <defs>
              <marker id="cm-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0 0 L10 5 L0 10 z" fill="#36996f" />
              </marker>
              <marker id="cm-arrow-dim" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0 0 L10 5 L0 10 z" fill="#b9c7bf" />
              </marker>
            </defs>
            {EDGES.map((e, i) => {
              const A = map.get(e.a)!;
              const B = map.get(e.b)!;
              const p1 = boundary(A, B);
              const p2 = boundary(B, A, 4);
              const on = e.a === sel || e.b === sel;
              const mx = (p1.x + p2.x) / 2;
              const my = (p1.y + p2.y) / 2;
              return (
                <g key={i} style={{ transition: "opacity .3s" }} opacity={on ? 1 : 0.4}>
                  <line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke={on ? "#36996f" : "#b9c7bf"} strokeWidth={on ? 3 : 2} markerEnd={`url(#${on ? "cm-arrow" : "cm-arrow-dim"})`} strokeDasharray={on ? undefined : "5 5"} />
                  {on && (
                    <g>
                      <rect x={mx - e.label.length * 3.6 - 6} y={my - 11} width={e.label.length * 7.2 + 12} height={22} rx={11} fill="#fff" stroke="#bfe4d0" />
                      <text x={mx} y={my + 4.5} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1d6147">{e.label}</text>
                    </g>
                  )}
                </g>
              );
            })}
            {NODES.map((n) => {
              const on = n.id === sel;
              return (
                <g key={n.id} onClick={() => setSel(n.id)} style={{ cursor: "pointer" }} role="button" tabIndex={0} aria-label={n.label} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") setSel(n.id); }}>
                  {on && <rect x={n.x - HW - 5} y={n.y - HH - 5} width={HW * 2 + 10} height={HH * 2 + 10} rx={22} fill="none" stroke={n.stroke} strokeWidth="2.5" strokeDasharray="6 5" style={{ animation: "dash 1s linear infinite" }} />}
                  <rect x={n.x - HW} y={n.y - HH} width={HW * 2} height={HH * 2} rx={18} fill={n.fill} stroke={n.stroke} strokeWidth={on ? 3.5 : 2} filter={on ? "url(#glow)" : undefined} />
                  <text x={n.x} y={n.y + 5.5} textAnchor="middle" fontSize="15.5" fontWeight="700" fill="#17382c">{n.label}</text>
                </g>
              );
            })}
          </svg>
        </div>
        <div key={sel} className="fade-in rounded-3xl border border-forest-200 bg-white p-5 shadow-sm">
          <Pill tone="green">المفهوم</Pill>
          <h3 className="mt-2 text-2xl font-bold text-forest-800">{map.get(sel)!.label}</h3>
          <p className="prose-ar">{info.def}</p>
          <div className="mt-2 rounded-2xl bg-forest-50 p-3 text-[15px] font-semibold text-forest-800">أمثلة: {info.ex}</div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  أخطاء شائعة: صحيح أم خطأ؟                                           */
/* ------------------------------------------------------------------ */
const MYTHS: { s: ReactNode; ok: boolean; why: ReactNode }[] = [
  { s: <><F f="O2" /> مركّب لأنّ فيه ذرّتين.</>, ok: false, why: <>تعدّد الذرّات لا يعني مركّباً؛ <F f="O2" /> من ذرّات أكسجين وحدها فهو <b>عنصر</b>.</> },
  { s: <>الرمز <F f="O" /> والصيغة <F f="O2" /> يعنيان الشيء نفسه.</>, ok: false, why: <><F f="O" /> رمز عنصر (ذرّة)، أمّا <F f="O2" /> فصيغة جزيء من ذرّتين.</> },
  { s: <>في <F f="CO2" /> توجد ذرّتا كربون.</>, ok: false, why: <>العدد السفلي يخصّ الرمز الذي قبله فقط: ذرّة كربون واحدة وذرّتا أكسجين.</> },
  { s: <>الرمزان <F f="C" /> و<F f="Cl" /> يدلّان على العنصر نفسه.</>, ok: false, why: <><F f="C" /> الكربون و<F f="Cl" /> الكلور؛ حالة الحرف وعدد الحروف تغيّران المعنى.</> },
  { s: <>ذرّة الهيليوم المنفردة جزيء ثنائي الذرّة.</>, ok: false, why: <>الهيليوم <F f="He" /> ذرّات منفردة (جزيء أحادي الذرّة بتعبير الكتاب)، لا ثنائي الذرّة.</> },
  { s: <><F f="NaCl" /> جزيء منفرد مثل جزيء الماء.</>, ok: false, why: <>إنّه شبكة أيونية، والصيغة تعبّر عن <b>أبسط نسبة</b> بين الصوديوم والكلور.</> },
  { s: <><F f="CO" /> و<F f="CO2" /> مادّتان مختلفتان لهما آثار مختلفة.</>, ok: true, why: <>صحيح؛ <F f="CO" /> غاز سام، و<F f="CO2" /> يسهم في الاحتباس الحراري.</> },
  { s: <>قد يتكوّن جزيء العنصر من ذرّتين أو أكثر من النوع نفسه.</>, ok: true, why: <>صحيح؛ مثل <F f="O2" /> و<F f="O3" /> و<F f="S8" />.</> },
];

function Myths() {
  const { mark } = useProgress();
  const [ans, setAns] = useState<(boolean | null)[]>(Array(MYTHS.length).fill(null));
  const solved = ans.filter((a, i) => a === MYTHS[i].ok).length;
  useEffect(() => { if (solved === MYTHS.length) mark("myths"); }, [solved, mark]);
  return (
    <div className="card">
      <SubTitle icon={<ShieldQuestion size={18} />}>أخطاء شائعة: صحيح أم خطأ؟</SubTitle>
      <div className="flex items-center gap-3">
        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-forest-100"><div className="h-full rounded-full bg-forest-500 transition-all" style={{ width: `${(solved / MYTHS.length) * 100}%` }} /></div>
        <Pill tone="green"><span className="num">{solved}</span> / <span className="num">{MYTHS.length}</span></Pill>
      </div>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        {MYTHS.map((m, i) => {
          const a = ans[i];
          const right = a === m.ok;
          return (
            <div key={i} className={cn("rounded-2xl border p-3.5 transition", a === null ? "border-forest-100 bg-white" : right ? "border-forest-400 bg-forest-50" : "border-clay/60 bg-clay/5")}>
              <div className="flex items-start gap-2 text-[15.5px] font-semibold leading-8">
                <span className="num mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-forest-100 text-xs font-bold text-forest-700">{i + 1}</span>
                <div>{m.s}</div>
              </div>
              <div className="mt-2 flex gap-2">
                <button className={cn("btn !px-4 !py-1", a === true && (right ? "!border-forest-500 !bg-forest-100" : "!border-clay !bg-clay/15"))} onClick={() => setAns((x) => x.map((v, k) => (k === i ? true : v)))}>صحيح</button>
                <button className={cn("btn !px-4 !py-1", a === false && (right ? "!border-forest-500 !bg-forest-100" : "!border-clay !bg-clay/15"))} onClick={() => setAns((x) => x.map((v, k) => (k === i ? false : v)))}>خطأ</button>
              </div>
              {a !== null && <div className="mt-2"><Verdict ok={right}>{right ? "" : "ليس تماماً. "}{m.why}</Verdict></div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  قائمة الأهداف (تقييم ذاتي)                                          */
/* ------------------------------------------------------------------ */
const GOALS_KEY = "elements-compounds-lab-goals-v1";
const GOALS = [
  { t: "أشرح معنى الذرّة والجزيء.", tab: "molecule" },
  { t: "أتعرّف الرموز الكيميائية لبعض العناصر.", tab: "symbols" },
  { t: "أتعرّف المركّب وأميّزه من العنصر.", tab: "compound" },
  { t: "أقرأ الصيغ وأحدّد أنواع الذرّات وأعدادها.", tab: "formulas" },
  { t: "أميّز بين رمز العنصر وصيغة المركّب.", tab: "symbols" },
];

function Goals({ go }: { go: (t: string) => void }) {
  const [on, setOn] = useState<boolean[]>(() => {
    try { const r = JSON.parse(localStorage.getItem(GOALS_KEY) || "null"); if (Array.isArray(r) && r.length === GOALS.length) return r; } catch { /* تجاهل */ }
    return Array(GOALS.length).fill(false);
  });
  useEffect(() => { try { localStorage.setItem(GOALS_KEY, JSON.stringify(on)); } catch { /* تجاهل */ } }, [on]);
  const n = on.filter(Boolean).length;
  return (
    <div className="card">
      <SubTitle icon={<CheckSquare size={18} />}>قيّم نفسك: هل حقّقتُ أهداف الدرس؟</SubTitle>
      <div className="space-y-2">
        {GOALS.map((g, i) => (
          <div key={i} className={cn("flex flex-wrap items-center gap-3 rounded-2xl border p-3 transition", on[i] ? "border-forest-400 bg-forest-50" : "border-forest-100 bg-white")}>
            <button
              role="checkbox" aria-checked={on[i]} aria-label={g.t}
              onClick={() => setOn((x) => x.map((v, k) => (k === i ? !v : v)))}
              className={cn("grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-xl border-2 transition", on[i] ? "border-forest-600 bg-forest-600 text-white" : "border-forest-300 bg-white")}
            >
              {on[i] && "✓"}
            </button>
            <span className={cn("flex-1 text-[16px] font-semibold", on[i] && "text-forest-700")}>{g.t}</span>
            <button className="btn !py-1" onClick={() => go(g.tab)}>راجِع</button>
          </div>
        ))}
      </div>
      <div className="mt-3 text-sm font-bold text-forest-700">{n === GOALS.length ? "رائع! حقّقتَ أهداف الدرس كلّها." : <>حقّقتَ <span className="num">{n}</span> من <span className="num">{GOALS.length}</span> أهداف.</>}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  رسومات الدفتر                                                       */
/* ------------------------------------------------------------------ */
function Notebook() {
  const [open, setOpen] = useState<Set<number>>(new Set());
  const toggle = (i: number) => setOpen((s) => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n; });
  const tasks: { t: ReactNode; ans: ReactNode }[] = [
    {
      t: <>ارسم نموذجاً لذرّة هيليوم منفردة ولجزيء <F f="O2" /> ولجزيء <F f="O3" />، واكتب عدد ذرّات كلّ نموذج.</>,
      ans: (
        <div className="flex flex-wrap items-end justify-center gap-4">
          {[["He", "He", 1], ["O2", "O2", 2], ["O3", "O3", 3]].map(([k, f, n]) => (
            <div key={k as string} className="text-center"><MiniMol modelKey={k as string} size={84} labels /><F f={f as string} /><div className="text-xs font-bold text-forest-600"><span className="num">{n}</span> {n === 1 ? "ذرّة" : "ذرّات"}</div></div>
          ))}
        </div>
      ),
    },
    {
      t: <>ارسم نموذج جزيء الماء <F f="H2O" />، وميّز ذرّة الأكسجين عن ذرّتي الهيدروجين بمفتاح واضح.</>,
      ans: <div className="flex items-center justify-center gap-5"><MiniMol modelKey="H2O" size={110} labels /><div className="text-sm font-semibold leading-7"><div>● أحمر: أكسجين <F f="O" /></div><div>○ أبيض: هيدروجين <F f="H" /></div></div></div>,
    },
    {
      t: <>ارسم نموذج جزيء ثنائي أكسيد الكربون <F f="CO2" />، وضع ذرّة الكربون بين ذرّتي الأكسجين.</>,
      ans: <div className="flex items-center justify-center gap-5"><MiniMol modelKey="CO2" size={120} labels /><div className="text-sm font-semibold leading-7"><M t="\mathrm{O}=\mathrm{C}=\mathrm{O}" size="big" /><div>الكربون في الوسط</div></div></div>,
    },
    {
      t: <>ارسم جزءاً مبسّطاً من شبكة كلوريد الصوديوم، وبيّن أنّ نسبة الصوديوم إلى الكلور <M t="1:1" />.</>,
      ans: <div className="flex items-center justify-center gap-5"><MiniMol modelKey="NaCl2" size={120} labels /><div className="text-sm font-semibold leading-7"><M t="\mathrm{Na}:\mathrm{Cl}=4:4=1:1" /><div>أيونات تتناوب في الأبعاد الثلاثة</div></div></div>,
    },
  ];
  return (
    <div className="card">
      <SubTitle icon={<Pencil size={18} />}>رسومات أدوّنها في دفتري</SubTitle>
      <p className="prose-ar !mt-0">أنجِز كلّ رسم على ورقتك أولاً، ثم اضغط «اعرض النموذج» لتقارن.</p>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        {tasks.map((tk, i) => (
          <div key={i} className="rounded-2xl border border-forest-100 bg-white p-4">
            <div className="flex gap-3">
              <span className="num grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-sand text-sm font-bold text-[#7a5f1a]">{i + 1}</span>
              <div className="text-[15.5px] leading-8">{tk.t}</div>
            </div>
            <button className="btn mt-2" onClick={() => toggle(i)}><Eye size={16} /> {open.has(i) ? "أخفِ النموذج" : "اعرض النموذج"}</button>
            {open.has(i) && <div className="fade-in mt-3 rounded-2xl bg-forest-50 p-3 ring-1 ring-forest-100">{tk.ans}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
const GLOSSARY = [
  { w: "العنصر", d: "مادّة نقيّة من نوع واحد من الذرّات لا تُحلَّل كيميائياً.", c: "bg-forest-100" },
  { w: "المركّب", d: "مادّة نقيّة من عنصرين مختلفين أو أكثر متّحدين بنسب محدّدة.", c: "bg-clay/15" },
  { w: "الذرّة", d: "وحدة بنائية للمادّة؛ ذرّات العنصر الواحد متماثلة.", c: "bg-sand" },
  { w: "الجزيء", d: "ذرّتان أو أكثر مرتبطتان كيميائياً.", c: "bg-sky/20" },
  { w: "الرمز الكيميائي", d: "اختصار يدلّ على العنصر: حرف كبير وقد يتبعه حرف صغير.", c: "bg-plum/15" },
  { w: "الصيغة الكيميائية", d: "رموز العناصر وأعدادها السفلية لتبيان تركيب المادّة.", c: "bg-plum/15" },
];

export default function ReviewTab({ go }: { go: (t: string) => void }) {
  return (
    <div className="space-y-6">
      <TabHeader icon={<Network size={30} />} eyebrow="مراجعة وترابط" title="اربط الأفكار ببعضها" page="138">
        <p>العنصر نوع واحد من الذرّات؛ المركّب نوعان أو أكثر متّحدان كيميائياً. قد يتكوّن الجزيء من نوع واحد مثل <F f="O2" /> أو نوعين مثل <F f="H2O" />. الرمز يدلّ على العنصر والصيغة تبيّن تركيب المادّة.</p>
      </TabHeader>
      <ConceptMap />
      <div className="card">
        <SubTitle icon={<BookMarked size={18} />}>قاموس الدرس</SubTitle>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {GLOSSARY.map((g) => (
            <div key={g.w} className={cn("rounded-2xl p-4 transition hover:-translate-y-1 hover:shadow-md", g.c)}>
              <div className="text-lg font-bold text-forest-900">{g.w}</div>
              <p className="mt-1 text-[14.5px] leading-7 text-forest-800">{g.d}</p>
            </div>
          ))}
        </div>
      </div>
      <Myths />
      <Notebook />
      <Goals go={go} />
      <Callout kind="good" title="جاهز للاختبار؟">
        انتقل إلى تبويب «اختبر نفسك» لتجرّب 15 سؤالاً بتغذية راجعة وتفسير لكلّ إجابة.
      </Callout>
    </div>
  );
}
