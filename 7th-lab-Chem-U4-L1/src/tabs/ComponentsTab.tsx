import { useMemo, useState } from "react";
import { Atom, Check, Gamepad2, Hand, MousePointerClick, RotateCcw, X } from "lucide-react";
import { cn } from "@/utils/cn";
import AtomViz from "@/components/AtomViz";
import { CountPill } from "@/components/AtomSymbol";
import { Btn, Callout, Panel, QuickCheckSet, Reveal, Segmented, TabIntro, Toggle, type MCQ } from "@/components/ui";
import { R, Tex } from "@/lib/rich";
import { PARTICLE_META, type Focus, type Particle } from "@/data/elements";
import type { TabProps } from "./types";

const PRESETS = {
  H: { p: 1, n: 0, name: "الهيدروجين" },
  Li: { p: 3, n: 4, name: "الليثيوم" },
  C: { p: 6, n: 6, name: "الكربون" },
} as const;
type PresetKey = keyof typeof PRESETS;

type InfoKey = Exclude<Focus, null>;

const INFO: Record<InfoKey, { title: string; color: string; soft: string; text: string; body: string; facts: [string, string][] }> = {
  nucleus: {
    title: "النواة",
    color: "#e0604e",
    soft: "#fdeeea",
    text: "#a5361f",
    body: "جزء صغير جداً، يُعدّ مركز الذرّة، شحنته موجبة، ويحتوي على نوعين من الجسيمات: البروتونات والنيوترونات.",
    facts: [
      ["الشحنة", "موجبة"],
      ["الموضع", "مركز الذرّة"],
      ["المحتوى", "بروتونات ونيوترونات"],
    ],
  },
  proton: {
    title: "البروتون",
    color: "#e0604e",
    soft: "#fdeeea",
    text: "#a5361f",
    body: "جسيم مشحون بشحنة موجبة، كتلته كبيرة نسبياً. هو سبب موجبية النواة، وعدده هو العدد الذري.",
    facts: [
      ["الشحنة", "موجبة (+)"],
      ["الموضع", "داخل النواة"],
      ["الكتلة", "كبيرة نسبياً"],
    ],
  },
  neutron: {
    title: "النيوترون",
    color: "#7f8f88",
    soft: "#f0f3f2",
    text: "#46564f",
    body: "جسيم معتدل الشحنة (لا موجب ولا سالب)، كتلته مساوية تقريباً لكتلة البروتون.",
    facts: [
      ["الشحنة", "معتدلة (0)"],
      ["الموضع", "داخل النواة"],
      ["الكتلة", "≈ كتلة البروتون"],
    ],
  },
  electron: {
    title: "الإلكترون",
    color: "#3a84c6",
    soft: "#eaf3fb",
    text: "#1f5a90",
    body: "جسيم صغير جداً، كتلته صغيرة مقارنة بكتلة البروتون والنيوترون، شحنته سالبة ومساوية لشحنة البروتون مقداراً، يسبح في الفراغ الموجود حول النواة.",
    facts: [
      ["الشحنة", "سالبة (−)"],
      ["الموضع", "الفراغ حول النواة"],
      ["الكتلة", "صغيرة جداً"],
    ],
  },
  space: {
    title: "الفراغ حول النواة",
    color: "#2d5b42",
    soft: "#e2efe5",
    text: "#2d5b42",
    body: "الفراغ الموجود حول النواة يشكّل معظم حجم الذرّة، وتسبح فيه الإلكترونات.",
    facts: [
      ["الحجم", "معظم حجم الذرّة"],
      ["ما فيه", "الإلكترونات"],
      ["نسبة النواة", "جزء ضئيل جداً"],
    ],
  },
};

const LEGEND: { k: InfoKey; label: string; dot: string }[] = [
  { k: "nucleus", label: "النواة", dot: "#e0604e" },
  { k: "proton", label: "بروتون", dot: "#e0604e" },
  { k: "neutron", label: "نيوترون", dot: "#7f8f88" },
  { k: "electron", label: "إلكترون", dot: "#3a84c6" },
  { k: "space", label: "الفراغ", dot: "#5b9bd5" },
];

/* ───────── لعبة تصنيف الجسيمات ───────── */
const CLUES: { t: string; a: Particle }[] = [
  { t: "شحنتي موجبة، وموضعي داخل النواة.", a: "proton" },
  { t: "أنا معتدل الشحنة: لا موجب ولا سالب.", a: "neutron" },
  { t: "أسبح في الفراغ حول النواة.", a: "electron" },
  { t: "كتلتي أصغر بحدود 1860 مرة من كتلة البروتون.", a: "electron" },
  { t: "أعطي النواة شحنتها الموجبة.", a: "proton" },
  { t: "كتلتي مساوية تقريباً لكتلة البروتون وشحنتي معدومة.", a: "neutron" },
  { t: "عددي في الذرّة المتعادلة يساوي العدد الذري، وأنا خارج النواة.", a: "electron" },
  { t: "أنا والبروتون معاً نُشكّل نواة الذرّة، وأنا لا أُغيّر هوية العنصر.", a: "neutron" },
];

function ParticleGame() {
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [pick, setPick] = useState<Particle | null>(null);
  const finished = i >= CLUES.length;
  const clue = CLUES[Math.min(i, CLUES.length - 1)];

  const answer = (p: Particle) => {
    if (pick) return;
    setPick(p);
    if (p === clue.a) setScore((s) => s + 1);
    setTimeout(() => {
      setPick(null);
      setI((x) => x + 1);
    }, 1100);
  };
  const restart = () => {
    setI(0);
    setScore(0);
    setPick(null);
  };

  return (
    <Panel title="تحدّي «من أنا؟»" icon={Gamepad2} badge={<span className="kx rounded-full bg-leaf-100 px-3 py-0.5 text-sm text-leaf-800">{Math.min(i + 1, CLUES.length)}/{CLUES.length}</span>}>
      {finished ? (
        <div className="pop-in py-4 text-center">
          <div className="kx text-6xl font-semibold text-leaf-700">
            {score}<span className="text-3xl text-leaf-400">/{CLUES.length}</span>
          </div>
          <p className="mt-2 text-lg font-semibold text-leaf-900">
            {score === CLUES.length ? "ممتاز! أنت خبير جسيمات الذرّة 🌟" : score >= 5 ? "جيد جداً! راجع الجسيمات التي التبست عليك." : "حاول مجدداً بعد مراجعة بطاقات الجسيمات أعلاه."}
          </p>
          <Btn className="mt-4" onClick={restart}>
            <RotateCcw size={16} /> العب مرة أخرى
          </Btn>
        </div>
      ) : (
        <div>
          <div key={i} className="fade-up rounded-2xl bg-gradient-to-br from-leaf-50 to-white p-5 text-center ring-1 ring-leaf-200">
            <div className="mb-1 text-sm font-semibold text-leaf-600">أيّ جسيم يتكلّم؟</div>
            <p className="text-xl font-semibold leading-10 text-leaf-900">
              «<R>{clue.t}</R>»
            </p>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2.5">
            {(Object.keys(PARTICLE_META) as Particle[]).map((p) => {
              const m = PARTICLE_META[p];
              const right = pick && p === clue.a;
              const wrong = pick === p && p !== clue.a;
              return (
                <button
                  key={p}
                  disabled={!!pick}
                  onClick={() => answer(p)}
                  className={cn(
                    "flex flex-col items-center gap-1.5 rounded-2xl border-2 px-2 py-3.5 font-semibold transition active:scale-95",
                    !pick && "border-transparent hover:-translate-y-0.5 hover:shadow-md",
                    right && "border-leaf-500 ring-4 ring-leaf-200",
                    wrong && "shake border-coral-500",
                    pick && !right && !wrong && "opacity-50",
                  )}
                  style={{ background: m.soft, color: m.text }}
                >
                  <span className="kx grid h-11 w-11 place-items-center rounded-full text-2xl text-white shadow" style={{ background: m.color }}>
                    {m.sign}
                  </span>
                  {m.name}
                  {right && <Check size={18} className="text-leaf-600" />}
                  {wrong && <X size={18} className="text-coral-600" />}
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-center text-sm text-leaf-700">
            النتيجة الحالية: <span className="kx font-semibold">{score}</span>
          </p>
        </div>
      )}
    </Panel>
  );
}

/* ───────── أسئلة ص 124 ───────── */
const CHECKS: MCQ[] = [
  {
    q: "ممّ تتكوّن النواة؟",
    options: ["من الإلكترونات فقط.", "من نوعين من الجسيمات: البروتونات والنيوترونات.", "من الفراغ حول الذرّة."],
    correct: 1,
    explain: "النواة جزء صغير جداً في مركز الذرّة، وتحوي نوعين من الجسيمات: البروتونات والنيوترونات (ص 124).",
  },
  {
    q: "ما شحنة كلٍّ من: الإلكترون – البروتون – النيوترون؟",
    options: [
      "الإلكترون سالب، والبروتون موجب، والنيوترون متعادل.",
      "الإلكترون موجب، والبروتون سالب، والنيوترون موجب.",
      "كل الجسيمات الثلاثة سالبة.",
    ],
    correct: 0,
    explain: "الإلكترونات سالبة الشحنة، والبروتونات موجبة الشحنة، والنيوترونات معتدلة الشحنة (لا سالبة ولا موجبة).",
  },
  {
    q: "ما شحنة النواة؟",
    options: ["موجبة", "سالبة", "متعادلة"],
    correct: 0,
    explain: "شحنة النواة موجبة؛ لأن فيها البروتونات الموجبة والنيوترونات المتعادلة، ولا يوجد فيها إلكترونات سالبة.",
  },
  {
    q: "أين توجد الإلكترونات؟",
    options: ["داخل النواة مع البروتونات.", "في الفراغ الموجود حول النواة، وهو يشكّل معظم حجم الذرّة.", "لا توجد إلكترونات في الذرّة."],
    correct: 1,
    explain: "الإلكترونات تسبح في الفراغ الموجود حول النواة، والذي يشكّل معظم حجم الذرّة (ص 124).",
  },
];

/* ───────── التبويب ───────── */
export default function ComponentsTab(_props: TabProps) {
  const [key, setKey] = useState<PresetKey>("C");
  const [focus, setFocus] = useState<Focus>(null);
  const [showVoid, setShowVoid] = useState(false);
  const [labels, setLabels] = useState(true);
  const [animate, setAnimate] = useState(true);
  const a = PRESETS[key];
  const info = focus ? INFO[focus] : null;

  const toggleFocus = (k: InfoKey) => setFocus((f) => (f === k ? null : k));
  const rows = useMemo(
    () => [
      { k: "proton" as const, ch: "+1", place: "داخل النواة", mass: "1" },
      { k: "neutron" as const, ch: "0", place: "داخل النواة", mass: "\\approx 1" },
      { k: "electron" as const, ch: "-1", place: "حول النواة", mass: "\\approx\\dfrac{1}{1860}" },
    ],
    [],
  );

  return (
    <div className="space-y-6">
      <TabIntro
        icon={Atom}
        step="الفكرة 2"
        title="ممّ تتكوّن الذرّة؟"
        page="124"
        lead="الذرّة ليست كرة صمّاء؛ إنها عالم صغير: نواة موجبة في المركز، وإلكترونات سالبة تسبح حولها في فراغ واسع. اضغط على أي جسيم لتتعرّف عليه، وبدّل بين ذرّات الهيدروجين والليثيوم والكربون."
      />

      <div className="grid gap-5 lg:grid-cols-[1.05fr_1fr]">
        <Panel title="نموذج الذرّة التفاعلي" icon={MousePointerClick}>
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <Segmented<PresetKey>
              value={key}
              onChange={setKey}
              options={(Object.keys(PRESETS) as PresetKey[]).map((k) => ({ value: k, label: PRESETS[k].name }))}
            />
          </div>

          <div className="relative mx-auto max-w-[460px] rounded-[2rem] bg-gradient-to-br from-leaf-50 via-white to-sky-50/60 p-2 ring-1 ring-leaf-200">
            <AtomViz
              protons={a.p}
              neutrons={a.n}
              focus={focus}
              showVoid={showVoid}
              labels={labels && !focus}
              animate={animate}
              onPick={toggleFocus}
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {LEGEND.map((l) => (
              <button
                key={l.k}
                onClick={() => toggleFocus(l.k)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium transition",
                  focus === l.k ? "border-leaf-600 bg-leaf-700 text-white shadow" : "border-leaf-200 bg-white text-leaf-800 hover:bg-leaf-50",
                )}
              >
                <span className="h-3 w-3 rounded-full" style={{ background: l.dot }} />
                {l.label}
              </button>
            ))}
          </div>

          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
            <Toggle checked={showVoid} onChange={setShowVoid}>
              أظهر الفراغ
            </Toggle>
            <Toggle checked={labels} onChange={setLabels}>
              التسميات
            </Toggle>
            <Toggle checked={animate} onChange={setAnimate}>
              الحركة
            </Toggle>
          </div>

          <div className="mt-4 grid gap-2 sm:grid-cols-3">
            <CountPill kind="proton" label="بروتونات" value={a.p} />
            <CountPill kind="neutron" label="نيوترونات" value={a.n} />
            <CountPill kind="electron" label="إلكترونات" value={a.p} />
          </div>
          <p className="mt-2 text-xs leading-6 text-leaf-700/80">رسم المدارات مبسّط؛ وتوزيع الإلكترونات عليها يُدرس في صفوف لاحقة. الأعداد هنا كما في رسوم الكتاب.</p>
        </Panel>

        <div className="space-y-4">
          <div
            key={focus ?? "none"}
            className="fade-up rounded-3xl border p-5"
            style={{ background: info?.soft ?? "#f3f8f4", borderColor: (info?.color ?? "#9cc7a8") + "88" }}
          >
            {info ? (
              <>
                <div className="mb-2 flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl text-white" style={{ background: info.color }}>
                    <Atom size={22} />
                  </span>
                  <h3 className="text-2xl font-bold" style={{ color: info.text }}>
                    {info.title}
                  </h3>
                </div>
                <p className="text-[15.5px] leading-9 text-leaf-950">
                  <R>{info.body}</R>
                </p>
                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  {info.facts.map(([k, v]) => (
                    <div key={k} className="rounded-2xl bg-white/80 px-3 py-2 text-center ring-1 ring-black/5">
                      <div className="text-xs text-leaf-700">{k}</div>
                      <div className="text-[14px] font-semibold" style={{ color: info.text }}>
                        {v}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className="mb-2 flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-leaf-600 text-white">
                    <Hand size={22} />
                  </span>
                  <h3 className="text-xl font-bold text-leaf-900">ابدأ بالضغط على الرسم</h3>
                </div>
                <p className="text-[15.5px] leading-9 text-leaf-900">
                  <b>الذرّة</b> هي أصغر جزء من المادة يحمل خصائص العنصر النقي. تتألف من <b>نواة</b> في المركز و<b>إلكترونات</b> تسبح في الفراغ حولها.
                </p>
                <p className="mt-2 text-sm text-leaf-700">اضغط على بروتون أو نيوترون أو إلكترون، أو على الفراغ، لتظهر بطاقته هنا.</p>
              </>
            )}
          </div>

          {key === "H" && (
            <Callout kind="warn" page="125">
              <R>انتبه إلى الهيدروجين في رسم الصفحة 125: نواته بروتون واحد، ولا يظهر في الرسم نيوترون. لا نقول إن كل الذرّات تحتوي نيوترونات؛ الرسم يبيّن أعداد كل عنصر على حدة.</R>
            </Callout>
          )}

          <Panel title="جدول المقارنة" className="!p-4">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] border-separate border-spacing-y-1.5 text-center text-[14.5px]">
                <thead>
                  <tr className="text-xs text-leaf-700">
                    <th className="pb-1 text-start font-semibold">الجسيم</th>
                    <th className="pb-1 font-semibold">الشحنة النسبية</th>
                    <th className="pb-1 font-semibold">الموضع</th>
                    <th className="pb-1 font-semibold">الكتلة النسبية</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => {
                    const m = PARTICLE_META[r.k];
                    return (
                      <tr key={r.k} style={{ background: m.soft }}>
                        <td className="rounded-s-2xl py-2.5 ps-3 text-start font-semibold" style={{ color: m.text }}>
                          <span className="me-2 inline-block h-3 w-3 rounded-full align-middle" style={{ background: m.color }} />
                          {m.name}
                        </td>
                        <td style={{ color: m.text }}><Tex>{r.ch}</Tex></td>
                        <td className="text-leaf-900">{r.place}</td>
                        <td className="rounded-e-2xl pe-3" style={{ color: m.text }}><Tex>{r.mass}</Tex></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs leading-6 text-leaf-700/80">
              <R>الشحنة النسبية: البروتون $+1$ والإلكترون $-1$ (متساويان مقداراً)، والنيوترون $0$. الكتلة النسبية: البروتون $=1$ للمقارنة.</R>
            </p>
          </Panel>
        </div>
      </div>

      <Callout kind="book" title="الخلاصة من الكتاب" page="124">
        <R>تتألف الذرّة من **نواة** موجبة الشحنة تحوي **البروتونات** (موجبة) و**النيوترونات** (معتدلة)، و**إلكترونات** سالبة الشحنة تسبح في الفراغ حول النواة. وكتلة الذرّة تتمثّل بكتلة النواة.</R>
      </Callout>

      <Reveal kind="enrich" title="✨ إثراء: إذا كانت الذرّة فراغاً في معظمها، فلماذا لا تعبر يدي الطاولة؟">
        <p>
          لأن «الصلابة» لا تأتي من امتلاء الذرّة بالمادة، بل من <b>التنافر بين الشحنات السالبة</b>: إلكترونات ذرّات يدك تتنافر مع إلكترونات ذرّات الطاولة، فتمنع الذرّات من الاقتراب أكثر. أي أن ما تحسّه كـ«ملمس صلب» هو قوّة تنافر كهربائية بين سحب الإلكترونات.
        </p>
      </Reveal>

      <ParticleGame />

      <QuickCheckSet title="لاحظ الشكل وأجب" items={CHECKS} page="124" />
    </div>
  );
}
