import { useState } from "react";
import { Award, Check, ClipboardCheck, ListChecks, Network, RotateCcw, Sparkles, Trophy, X } from "lucide-react";
import { cn } from "@/utils/cn";
import { AtomSymbol, Eq } from "@/components/AtomSymbol";
import { Btn, Callout, Panel, ProgressRing, SubTitle, TabIntro } from "@/components/ui";
import { R } from "@/lib/rich";
import type { TabProps } from "./types";

/* ───────── خريطة المفاهيم ───────── */

type NodeKey = "atom" | "nucleus" | "electrons" | "protons" | "neutrons" | "eq" | "space" | "z" | "a" | "id" | "mass" | "sym";
interface MapNode {
  k: NodeKey;
  x: number;
  y: number;
  w: number;
  label: string;
  tone: "leaf" | "proton" | "neutron" | "electron" | "gold";
  text: string;
  mathSuffix?: string;
}

const NODES: MapNode[] = [
  { k: "atom", x: 400, y: 44, w: 150, label: "الذرّة", tone: "leaf", text: "أصغر جزء من المادة يحمل خصائص العنصر النقي. تتألف من نواة وإلكترونات." },
  { k: "nucleus", x: 215, y: 144, w: 170, label: "النواة (موجبة)", tone: "proton", text: "مركز الذرّة، صغيرة جداً، شحنتها موجبة، وفيها البروتونات والنيوترونات." },
  { k: "electrons", x: 585, y: 144, w: 190, label: "الإلكترونات (سالبة)", tone: "electron", text: "جسيمات صغيرة جداً سالبة الشحنة، تسبح في الفراغ حول النواة." },
  { k: "protons", x: 120, y: 252, w: 150, label: "البروتونات (+)", tone: "proton", text: "موجبة الشحنة، كتلتها كبيرة نسبياً، وعددها هو العدد الذري." },
  { k: "neutrons", x: 315, y: 252, w: 150, label: "النيوترونات (0)", tone: "neutron", text: "معتدلة الشحنة، كتلتها مساوية تقريباً لكتلة البروتون." },
  { k: "eq", x: 540, y: 252, w: 170, label: "عددها = عدد البروتونات", tone: "electron", text: "في الذرّة المتعادلة كهربائياً يتساوى عدد الإلكترونات وعدد البروتونات." },
  { k: "space", x: 712, y: 252, w: 150, label: "الفراغ حول النواة", tone: "leaf", text: "يشكّل معظم حجم الذرّة؛ نصف قطر النواة نحو 1/100000 من نصف قطر الذرّة." },
  { k: "z", x: 120, y: 366, w: 170, label: "العدد الذري", tone: "proton", mathSuffix: "Z", text: "عدد البروتونات في النواة، ويساوي عدد الإلكترونات في الذرّة المتعادلة." },
  { k: "a", x: 330, y: 366, w: 200, label: "العدد الكلي", tone: "gold", mathSuffix: "A", text: "مجموع عدد البروتونات وعدد النيوترونات في النواة: $A=Z+N$." },
  { k: "id", x: 120, y: 470, w: 160, label: "هوية العنصر", tone: "proton", text: "يحدّدها العدد الذري وحده؛ لا يوجد عنصران لهما العدد الذري نفسه." },
  { k: "mass", x: 330, y: 470, w: 190, label: "كتلة الذرّة ≈ كتلة النواة", tone: "gold", text: "كتلة الإلكترونات مهملة (أصغر بحدود 1860 مرة)، فتتمثّل كتلة الذرّة بكتلة النواة." },
  { k: "sym", x: 560, y: 420, w: 220, label: "التمثيل الرمزي للذرّة", tone: "leaf", text: "$A$ أعلى رمز العنصر و$Z$ أسفله. ومنه: $N=A-Z$." },
];
const EDGES: [NodeKey, NodeKey, boolean?][] = [
  ["atom", "nucleus"],
  ["atom", "electrons"],
  ["nucleus", "protons"],
  ["nucleus", "neutrons"],
  ["electrons", "eq"],
  ["electrons", "space"],
  ["protons", "z"],
  ["protons", "a"],
  ["neutrons", "a"],
  ["z", "id"],
  ["a", "mass"],
  ["z", "sym"],
  ["a", "sym"],
  ["eq", "z", true],
];
const TONE: Record<MapNode["tone"], { fill: string; stroke: string; text: string }> = {
  leaf: { fill: "#e2efe5", stroke: "#488d62", text: "#1a3b2b" },
  proton: { fill: "#fdeeea", stroke: "#e0604e", text: "#8f2c1c" },
  neutron: { fill: "#f0f3f2", stroke: "#7f8f88", text: "#3a4a43" },
  electron: { fill: "#eaf3fb", stroke: "#3a84c6", text: "#1c4a74" },
  gold: { fill: "#fdf8e8", stroke: "#cf9b2a", text: "#5a4410" },
};

function ConceptMap() {
  const [sel, setSel] = useState<NodeKey>("atom");
  const byKey = Object.fromEntries(NODES.map((n) => [n.k, n])) as Record<NodeKey, MapNode>;
  const cur = byKey[sel];
  return (
    <Panel title="خريطة مفاهيم الدرس (اضغط على أي مفهوم)" icon={Network}>
      <div className="thin-scroll overflow-x-auto rounded-3xl bg-gradient-to-b from-leaf-50/80 to-white ring-1 ring-leaf-200">
        <svg viewBox="0 0 800 520" className="mx-auto h-auto min-w-[640px] w-full" role="img" aria-label="خريطة مفاهيم الذرّة">
          <defs>
            <marker id="cmArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0L10 5L0 10z" fill="#6ba97f" />
            </marker>
          </defs>
          {EDGES.map(([f, t, dashed], i) => {
            const a = byKey[f];
            const b = byKey[t];
            const y1 = a.y + 23;
            const y2 = b.y - 25;
            const my = (y1 + y2) / 2;
            const d = dashed
              ? `M${a.x} ${a.y + 23} C ${a.x} ${a.y + 80}, ${b.x + 80} ${b.y - 70}, ${b.x + 40} ${b.y - 24}`
              : `M${a.x} ${y1} C ${a.x} ${my}, ${b.x} ${my}, ${b.x} ${y2}`;
            return <path key={i} d={d} fill="none" stroke="#6ba97f" strokeWidth="2" strokeDasharray={dashed ? "6 6" : undefined} markerEnd="url(#cmArrow)" opacity=".85" />;
          })}
          {NODES.map((n) => {
            const t = TONE[n.tone];
            const active = n.k === sel;
            return (
              <g key={n.k} onClick={() => setSel(n.k)} className="cursor-pointer" role="button" aria-label={n.label}>
                <rect
                  x={n.x - n.w / 2}
                  y={n.y - 23}
                  width={n.w}
                  height="46"
                  rx="23"
                  fill={t.fill}
                  stroke={t.stroke}
                  strokeWidth={active ? 4 : 2}
                  style={{ filter: active ? "drop-shadow(0 4px 10px rgba(39,74,55,.35))" : undefined, transition: "all .2s" }}
                />
                <text x={n.x} y={n.y + 5} textAnchor="middle" fontSize="14.5" fontWeight="600" fill={t.text}>
                  {n.label}
                  {n.mathSuffix && (
                    <tspan fontFamily="KaTeX_Main, serif" fontSize="17" fontWeight="400" dx="6">
                      {n.mathSuffix}
                    </tspan>
                  )}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <div key={sel} className="fade-up mt-3 flex items-start gap-3 rounded-2xl p-4 ring-1" style={{ background: TONE[cur.tone].fill, color: TONE[cur.tone].text, ["--tw-ring-color" as string]: TONE[cur.tone].stroke + "66" }}>
        <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full text-white" style={{ background: TONE[cur.tone].stroke }}>
          <Sparkles size={16} />
        </span>
        <div className="text-[15.5px] leading-9">
          <b className="text-lg">{cur.label}</b>
          {cur.mathSuffix && <span className="kx mx-1.5 text-xl">{cur.mathSuffix}</span>}
          <div>
            <R>{cur.text}</R>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* ───────── أخطاء شائعة ───────── */
const MYTHS = [
  { wrong: "الإلكترونات داخل النواة مع البروتونات.", right: "الإلكترونات تسبح حول النواة في الفراغ ولا تدخلها." },
  { wrong: "العدد الكلي = بروتونات + إلكترونات.", right: "العدد الكلي = البروتونات + النيوترونات في النواة فقط." },
  { wrong: "العدد الكلي هو الذي يحدّد هوية العنصر.", right: "العدد الذري (عدد البروتونات) وحده يحدّد الهوية." },
  { wrong: "النيوترونات موجبة الشحنة.", right: "النيوترونات معتدلة؛ الشحنة الموجبة للنواة سببها البروتونات." },
  { wrong: "الذرّة كرة صلبة ممتلئة بالمادة.", right: "معظم حجم الذرّة فراغ، والنواة صغيرة جداً (1/100000 من نصف القطر)." },
  { wrong: "في الذرّة المتعادلة: الإلكترونات = النيوترونات.", right: "في الذرّة المتعادلة: الإلكترونات = البروتونات." },
];

function Myths() {
  const [open, setOpen] = useState<boolean[]>(MYTHS.map(() => false));
  return (
    <Panel title="أخطاء شائعة: اقلب البطاقة" icon={X}>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {MYTHS.map((m, i) => (
          <button
            key={i}
            onClick={() => setOpen((o) => o.map((v, k) => (k === i ? !v : v)))}
            className={cn(
              "group min-h-[132px] rounded-3xl border-2 p-4 text-start transition active:scale-[.98]",
              open[i] ? "border-leaf-400 bg-leaf-50" : "border-coral-400/50 bg-coral-50 hover:-translate-y-0.5 hover:shadow-md",
            )}
          >
            <div key={String(open[i])} className="fade-up">
              <div className={cn("mb-2 inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-xs font-bold text-white", open[i] ? "bg-leaf-600" : "bg-coral-500")}>
                {open[i] ? <Check size={13} /> : <X size={13} />}
                {open[i] ? "الصواب" : "خطأ شائع"}
              </div>
              <p className={cn("text-[15px] leading-8", open[i] ? "font-semibold text-leaf-900" : "text-[#7a2a1f] line-through decoration-coral-500/60 decoration-2")}>
                <R>{open[i] ? m.right : m.wrong}</R>
              </p>
            </div>
            {!open[i] && <div className="mt-1 text-xs font-medium text-coral-600/80">اضغط لتعرف الصواب</div>}
          </button>
        ))}
      </div>
    </Panel>
  );
}

/* ───────── الأهداف ───────── */
const GOALS: { t: string; tab: string }[] = [
  { t: "أعرّف الذرّة.", tab: "components" },
  { t: "أتعرّف الإلكترونات.", tab: "components" },
  { t: "أتعرّف كتلة الذرّة.", tab: "mass" },
  { t: "أصف أبعاد النواة والذرّة.", tab: "scale" },
  { t: "أكتب التمثيل الرمزي للذرّة.", tab: "symbol" },
  { t: "أتعرّف العدد الذري والعدد الكلي والعلاقة بينهما.", tab: "identity" },
];

export default function SummaryTab({ go, visited, quizBest }: TabProps) {
  const [done, setDone] = useState<boolean[]>(GOALS.map(() => false));
  const count = done.filter(Boolean).length;
  const tabsTotal = 11;
  const seen = Math.min(visited.length, tabsTotal);
  const earned = count === GOALS.length && quizBest !== null && quizBest >= 8;

  return (
    <div className="space-y-6">
      <TabIntro
        icon={ListChecks}
        step="الفكرة 11"
        title="الخلاصة والمراجعة"
        page="128"
        lead="لنجمع خيوط الدرس: قيّم نفسك على أهداف الدرس، وراجع خريطة المفاهيم، وصحّح الأخطاء الشائعة، واحتفظ بالقوانين الثلاثة في بطاقة واحدة."
      />

      <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <Panel title="تعلّمت (ص 128) — قيّم نفسك" icon={ListChecks}>
          <div className="space-y-2">
            {GOALS.map((g, i) => (
              <div
                key={i}
                className={cn("flex items-center gap-3 rounded-2xl border px-3 py-2.5 transition", done[i] ? "border-leaf-400 bg-leaf-50" : "border-leaf-100 bg-white")}
              >
                <button
                  onClick={() => setDone((d) => d.map((v, k) => (k === i ? !v : v)))}
                  aria-pressed={done[i]}
                  aria-label={`أتقنت: ${g.t}`}
                  className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 transition", done[i] ? "border-leaf-600 bg-leaf-600 text-white" : "border-leaf-300 bg-white text-transparent hover:border-leaf-500")}
                >
                  <Check size={16} />
                </button>
                <span className={cn("flex-1 text-[15px] font-medium", done[i] ? "text-leaf-900" : "text-leaf-800")}>{g.t}</span>
                <Btn variant="ghost" size="sm" onClick={() => go(g.tab)}>
                  راجع
                </Btn>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-3">
            <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-leaf-100" dir="rtl">
              <div className="h-full rounded-full bg-gradient-to-l from-leaf-500 to-leaf-300 transition-all duration-500" style={{ width: `${(count / GOALS.length) * 100}%` }} />
            </div>
            <span className="kx text-sm font-semibold text-leaf-800">{count}/{GOALS.length}</span>
            <Btn variant="ghost" size="sm" onClick={() => setDone(GOALS.map(() => false))}>
              <RotateCcw size={14} />
            </Btn>
          </div>
        </Panel>

        <Panel title="تقدّمك في المختبر" icon={Trophy}>
          <div className="flex items-center gap-5">
            <ProgressRing value={seen / tabsTotal} size={112} stroke={11}>
              <div className="text-center leading-tight">
                <div className="kx text-3xl text-leaf-800">{seen}</div>
                <div className="text-[11px] text-leaf-600">من <span className="kx">{tabsTotal}</span> تبويباً</div>
              </div>
            </ProgressRing>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <ClipboardCheck size={16} className="text-leaf-600" />
                الاختبار النهائي:
                {quizBest === null ? (
                  <button onClick={() => go("practice")} className="font-bold text-leaf-700 underline underline-offset-4">
                    لم تجرّبه بعد
                  </button>
                ) : (
                  <b className="kx text-leaf-800">{quizBest}/10</b>
                )}
              </div>
              <div className="flex items-center gap-2">
                <Award size={16} className="text-gold-500" />
                شارة الإتقان:
                <b className={earned ? "text-gold-700" : "text-leaf-500"}>{earned ? "حصلت عليها!" : "أتقن الأهداف وأحرز 8 فأكثر"}</b>
              </div>
            </div>
          </div>
          {earned && (
            <div className="pop-in mt-4 flex items-center gap-3 rounded-3xl bg-gradient-to-br from-gold-100 to-gold-50 p-4 ring-1 ring-gold-300">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-gold-300 to-gold-500 text-white shadow-lg">
                <Award size={30} />
              </span>
              <div>
                <div className="text-lg font-extrabold text-[#5a4410]">خبير الذرّة</div>
                <div className="text-sm text-[#5a4410]/85">أتممت درس «الذرّة» بإتقان — بارك الله في جهدك! 🌿</div>
              </div>
            </div>
          )}
        </Panel>
      </div>

      <ConceptMap />

      <Panel title="القوانين الثلاثة في بطاقة واحدة" icon={Sparkles}>
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="rounded-3xl bg-coral-50 p-4 ring-1 ring-coral-400/30">
            <SubTitle>الذرّة المتعادلة</SubTitle>
            <Eq
              parts={[
                { tex: "e", label: "الإلكترونات", tone: "electron" },
                { op: "=" },
                { tex: "p", label: "البروتونات", tone: "proton" },
                { op: "=" },
                { tex: "Z", label: "العدد الذري", tone: "leaf" },
              ]}
            />
          </div>
          <div className="rounded-3xl bg-gold-50 p-4 ring-1 ring-gold-300/60">
            <SubTitle>العدد الكلي</SubTitle>
            <Eq
              parts={[
                { tex: "A", label: "العدد الكلي", tone: "gold" },
                { op: "=" },
                { tex: "Z", label: "البروتونات", tone: "proton" },
                { op: "+" },
                { tex: "N", label: "النيوترونات", tone: "neutron" },
              ]}
            />
          </div>
          <div className="rounded-3xl bg-slate-50 p-4 ring-1 ring-slate-400/30">
            <SubTitle>عدد النيوترونات</SubTitle>
            <Eq
              parts={[
                { tex: "N", label: "النيوترونات", tone: "neutron" },
                { op: "=" },
                { tex: "A", label: "العدد الكلي", tone: "gold" },
                { op: "-" },
                { tex: "Z", label: "العدد الذري", tone: "proton" },
              ]}
            />
          </div>
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-6 rounded-3xl bg-leaf-50 p-4 ring-1 ring-leaf-200">
          <AtomSymbol a={12} z={6} sym="C" size="md" />
          <div className="text-[15px] leading-9 text-leaf-900">
            <b>مثال:</b> الكربون <br />
            <R>$Z=6$ بروتونات وإلكترونات، و$N=12-6=6$ نيوترونات.</R>
          </div>
        </div>
      </Panel>

      <Myths />

      <Callout kind="book" title="خلاصة الدرس في سطر" page="128">
        <R>{"تعرف الذرّة بمكوّناتها وموضع كل جسيم وشحنته، وتقرأ رمزها $ {}^{A}_{Z}\\mathrm{X}$، وتحسب عدد النيوترونات بالعلاقة $N=A-Z$."}</R>
      </Callout>
    </div>
  );
}
