import { useState } from "react";
import { Check, ChevronLeft, ChevronRight, Tag, X } from "lucide-react";
import { cn } from "@/utils/cn";
import AtomViz from "@/components/AtomViz";
import { AtomSymbol, CountPill } from "@/components/AtomSymbol";
import { Btn, Callout, Panel, QuickCheckSet, Reveal, TabIntro, type MCQ } from "@/components/ui";
import { R, Tex, parseIntSafe } from "@/lib/rich";
import { BOOK_PRESETS, ELEMENTS, elemBySym } from "@/data/elements";
import type { TabProps } from "./types";

const STEP_TITLES = ["رمز العنصر", "العدد الكلي", "العدد الذري", "البروتونات والإلكترونات", "النيوترونات"];

function Reader() {
  const [sym, setSym] = useState("C");
  const [step, setStep] = useState(0);
  const el = elemBySym(sym)!;
  const A = el.a;
  const Z = el.z;
  const N = A - Z;
  const hi = step === 0 ? "X" : step === 1 ? "A" : step === 2 || step === 3 ? "Z" : null;

  const text: React.ReactNode[] = [
    <>
      أبدأ من الوسط: الحرف <b className="kx">{sym}</b> هو رمز العنصر. هنا هو <b>{el.name}</b>.
    </>,
    <>
      العدد المكتوب <b>أعلى</b> الرمز هو العدد الكلي <Tex>{`A=${A}`}</Tex>: مجموع عدد البروتونات والنيوترونات في النواة.
    </>,
    <>
      العدد المكتوب <b>أسفل</b> الرمز هو العدد الذري <Tex>{`Z=${Z}`}</Tex>: عدد البروتونات في النواة.
    </>,
    <>
      إذن في النواة <b>{Z}</b> بروتوناً، وفي الذرّة المتعادلة <b>{Z}</b> إلكتروناً أيضاً.
    </>,
    <>
      عدد النيوترونات = العدد الكلي − العدد الذري:
      <div className="my-1 text-xl">
        <Tex>{`N=A-Z=${A}-${Z}=${N}`}</Tex>
      </div>
    </>,
  ];

  return (
    <Panel title="قارئ الرمز خطوة بخطوة" icon={Tag}>
      <div className="mb-4 flex flex-wrap gap-1.5">
        {BOOK_PRESETS.map((e) => (
          <button
            key={e.sym}
            onClick={() => {
              setSym(e.sym);
              setStep(0);
            }}
            className={cn(
              "kx rounded-xl border px-3.5 py-1.5 text-lg transition",
              e.sym === sym ? "border-leaf-700 bg-leaf-700 text-white shadow" : "border-leaf-200 bg-white text-leaf-900 hover:bg-leaf-50",
            )}
          >
            {e.sym}
          </button>
        ))}
      </div>

      <div className="grid items-center gap-6 lg:grid-cols-[auto_1fr]">
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <AtomSymbol a={A} z={Z} sym={sym} size="lg" hi={hi} />
            <div dir="rtl" className="absolute -top-3 start-1 hidden rounded-full bg-leaf-600 px-2.5 py-0.5 text-[11px] font-semibold text-white sm:block">
              أعلى: <span className="kx">A</span>
            </div>
            <div dir="rtl" className="absolute -bottom-3 start-1 hidden rounded-full bg-coral-500 px-2.5 py-0.5 text-[11px] font-semibold text-white sm:block">
              أسفل: <span className="kx">Z</span>
            </div>
          </div>
          <div className="mt-2 w-full max-w-[280px]">{step >= 3 && <AtomViz protons={Z} neutrons={step >= 4 ? N : 0} className="fade-up" />}</div>
        </div>

        <div>
          <div className="mb-3 flex items-center gap-1.5">
            {STEP_TITLES.map((t, i) => (
              <button
                key={i}
                onClick={() => setStep(i)}
                title={t}
                className={cn(
                  "kx grid h-9 w-9 place-items-center rounded-full text-sm transition",
                  i === step ? "bg-leaf-700 text-white shadow-md" : i < step ? "bg-leaf-200 text-leaf-800" : "bg-leaf-100 text-leaf-600 hover:bg-leaf-200",
                )}
              >
                {i + 1}
              </button>
            ))}
            <span className="ms-2 text-sm font-semibold text-leaf-700">{STEP_TITLES[step]}</span>
          </div>
          <div key={`${sym}${step}`} className="fade-up min-h-[130px] rounded-3xl bg-gradient-to-br from-leaf-50 to-white p-5 text-[16px] leading-9 text-leaf-950 ring-1 ring-leaf-200">
            {text[step]}
          </div>
          {step >= 3 && (
            <div className="fade-up mt-3 grid gap-2 sm:grid-cols-3">
              <CountPill kind="proton" label="بروتونات" value={Z} />
              <CountPill kind="electron" label="إلكترونات" value={Z} />
              <CountPill kind="neutron" label="نيوترونات" value={step >= 4 ? N : "؟"} />
            </div>
          )}
          <div className="mt-4 flex gap-2">
            <Btn variant="outline" disabled={step === 0} onClick={() => setStep(step - 1)}>
              <ChevronRight size={17} /> السابق
            </Btn>
            <Btn disabled={step === 4} onClick={() => setStep(step + 1)}>
              التالي <ChevronLeft size={17} />
            </Btn>
          </div>
        </div>
      </div>

      <Callout kind="tip" className="mt-5" title="حيلة للذاكرة">
        <R>الرقم الأعلى هو الأكبر دائماً: لأن $A=Z+N$ فالعدد الكلي أكبر من العدد الذري أو يساويه. فإذا رأيت رمزاً فاقرأ الأكبر على أنه $A$ والأصغر على أنه $Z$.</R>
      </Callout>
    </Panel>
  );
}

/* ───────── من الأعداد إلى الرمز ───────── */

interface Task {
  text: string;
  z: number;
  a: number;
  steps: string[];
}
const TASKS: Task[] = [
  {
    text: "ذرّة متعادلة فيها 17 إلكتروناً وعددها الكلي 37.",
    z: 17,
    a: 37,
    steps: ["في الذرّة المتعادلة: عدد البروتونات = عدد الإلكترونات = 17، إذن $Z=17$.", "العدد الكلي المعطى $A=37$.", "عدد النيوترونات $=37-17=20$. والعنصر ذو $Z=17$ هو الكلور."],
  },
  {
    text: "ذرّة فيها 6 بروتونات و6 نيوترونات.",
    z: 6,
    a: 12,
    steps: ["$Z=$ عدد البروتونات $=6$.", "$A=6+6=12$.", "العنصر ذو $Z=6$ هو الكربون."],
  },
  {
    text: "ذرّة عددها الذري 11 وفي نواتها 12 نيوتروناً.",
    z: 11,
    a: 23,
    steps: ["$Z=11$.", "$A=Z+N=11+12=23$.", "العنصر ذو $Z=11$ هو الصوديوم."],
  },
  {
    text: "ذرّة متعادلة فيها 26 إلكتروناً و30 نيوتروناً.",
    z: 26,
    a: 56,
    steps: ["عدد البروتونات = عدد الإلكترونات = 26، إذن $Z=26$.", "$A=26+30=56$.", "العنصر ذو $Z=26$ هو الحديد."],
  },
  {
    text: "ذرّة عددها الكلي 27 وفيها 14 نيوتروناً.",
    z: 13,
    a: 27,
    steps: ["$A=27$ و$N=14$.", "$Z=A-N=27-14=13$.", "العنصر ذو $Z=13$ هو الألمنيوم."],
  },
];

function Writer() {
  const [i, setI] = useState(0);
  const [zIn, setZIn] = useState("");
  const [aIn, setAIn] = useState("");
  const [sIn, setSIn] = useState("");
  const [res, setRes] = useState<null | { ok: boolean; z: boolean; a: boolean; s: boolean }>(null);
  const t = TASKS[i];
  const target = elemBySym(ELEMENTS.find((e) => e.z === t.z)!.sym)!;

  const check = () => {
    const z = parseIntSafe(zIn) === t.z;
    const a = parseIntSafe(aIn) === t.a;
    const s = sIn === target.sym;
    setRes({ ok: z && a && s, z, a, s });
  };
  const go = (k: number) => {
    setI(k);
    setZIn("");
    setAIn("");
    setSIn("");
    setRes(null);
  };

  const inputCls = (ok: boolean | undefined) =>
    cn(
      "kx w-full rounded-2xl border-2 bg-white px-3 py-2.5 text-center text-2xl outline-none transition focus:border-leaf-500",
      ok === undefined ? "border-leaf-200" : ok ? "border-leaf-500 bg-leaf-50" : "border-coral-500 bg-coral-50",
    );

  return (
    <Panel title="اكتب الرمز من الأعداد" icon={Tag} badge={<span className="kx rounded-full bg-leaf-100 px-3 py-0.5 text-sm text-leaf-800">{i + 1}/{TASKS.length}</span>}>
      <div className="mb-4 flex flex-wrap gap-1.5">
        {TASKS.map((_, k) => (
          <button key={k} onClick={() => go(k)} className={cn("kx h-9 w-9 rounded-full text-sm transition", k === i ? "bg-leaf-700 text-white" : "bg-leaf-100 text-leaf-800 hover:bg-leaf-200")}>
            {k + 1}
          </button>
        ))}
      </div>
      <p className="rounded-2xl bg-gold-50 px-4 py-3 text-[16px] font-semibold leading-9 text-[#5a4410]">
        <R>{t.text}</R> اكتب رمزها.
      </p>

      <div className="mt-4 grid items-center gap-5 md:grid-cols-[auto_1fr]">
        <div className="mx-auto">
          <AtomSymbol a={aIn.trim() === "" ? "A" : aIn} z={zIn.trim() === "" ? "Z" : zIn} sym={sIn || "؟"} size="lg" />
        </div>
        <div className="grid gap-3">
          <label className="block">
            <span className="mb-1 block text-sm font-semibold text-leaf-800"><R>العدد الكلي $A$ (أعلى)</R></span>
            <input dir="ltr" inputMode="numeric" value={aIn} onChange={(e) => setAIn(e.target.value)} className={inputCls(res?.a)} placeholder="A" />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-semibold text-coral-600"><R>العدد الذري $Z$ (أسفل)</R></span>
            <input dir="ltr" inputMode="numeric" value={zIn} onChange={(e) => setZIn(e.target.value)} className={inputCls(res?.z)} placeholder="Z" />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-semibold text-leaf-800">رمز العنصر</span>
            <select
              value={sIn}
              onChange={(e) => setSIn(e.target.value)}
              className={cn("w-full rounded-2xl border-2 bg-white px-3 py-2.5 text-lg outline-none focus:border-leaf-500", res ? (res.s ? "border-leaf-500 bg-leaf-50" : "border-coral-500 bg-coral-50") : "border-leaf-200")}
            >
              <option value="">اختر العنصر…</option>
              {ELEMENTS.map((e) => (
                <option key={e.sym} value={e.sym}>
                  {e.sym} — {e.name}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Btn onClick={check} disabled={!zIn || !aIn || !sIn}>
          <Check size={17} /> تحقّق
        </Btn>
        {res?.ok && i < TASKS.length - 1 && (
          <Btn variant="gold" onClick={() => go(i + 1)}>
            المسألة التالية <ChevronLeft size={17} />
          </Btn>
        )}
      </div>

      {res && (
        <div className={cn("pop-in mt-4 rounded-2xl p-4 text-[15px] leading-8", res.ok ? "bg-leaf-100 text-leaf-900" : "bg-coral-50 text-[#7a2a1f]")}>
          <div className="mb-1 flex items-center gap-2 font-bold">
            {res.ok ? <Check size={18} className="text-leaf-600" /> : <X size={18} className="text-coral-600" />}
            {res.ok ? "إجابة صحيحة! الرمز كامل:" : "راجع الحل خطوة بخطوة ثم أعد المحاولة:"}
          </div>
          <ol className="list-inside space-y-0.5">
            {t.steps.map((s, k) => (
              <li key={k}>
                <span className="kx ml-1.5 text-sm opacity-60">{k + 1}.</span>
                <R>{s}</R>
              </li>
            ))}
          </ol>
          {res.ok && (
            <div className="mt-2 text-center text-3xl">
              <Tex>{`{}^{${t.a}}_{${t.z}}\\mathrm{${target.sym}}`}</Tex>
            </div>
          )}
        </div>
      )}
    </Panel>
  );
}

const CHECKS: MCQ[] = [
  {
    q: "في الرمز $ {}^{23}_{11}\\mathrm{Na}$ ما عدد البروتونات وما عدد النيوترونات؟",
    options: ["11 بروتوناً و12 نيوتروناً.", "23 بروتوناً و11 نيوتروناً.", "12 بروتوناً و11 نيوتروناً."],
    correct: 0,
    explain: "$Z=11$ هو عدد البروتونات، و$N=A-Z=23-11=12$.",
  },
  {
    q: "أين يُكتب العدد الكلي $A$ عند التمثيل الرمزي للذرّة؟",
    options: ["أسفل رمز العنصر.", "أعلى رمز العنصر.", "على يمين الرمز."],
    correct: 1,
    explain: "العدد الكلي $A$ يُكتب أعلى رمز العنصر، والعدد الذري $Z$ أسفله (ص 127–128).",
  },
  {
    q: "الرمز $ {}^{14}_{7}\\mathrm{N}$: كم إلكتروناً في الذرّة المتعادلة؟",
    options: ["14", "7", "21"],
    correct: 1,
    explain: "عدد الإلكترونات في الذرّة المتعادلة = العدد الذري = 7.",
  },
];

export default function SymbolTab(_props: TabProps) {
  return (
    <div className="space-y-6">
      <TabIntro
        icon={Tag}
        step="الفكرة 7"
        title="التمثيل الرمزي للذرّة"
        page="127 – 128"
        enrich
        lead="رمز واحد صغير يحمل بطاقة هوية الذرّة كاملة: اسم العنصر، وعدده الكلي، وعدده الذري، ومنه نستخرج عدد كل جسيم. تعلّم كيف تقرأ الرمز وكيف تكتبه."
      />

      <Callout kind="book" page="127 – 128">
        <R>{"يمكن التعبير عن العدد الذري والعدد الكلي لأي عنصر كيميائي $X$ بالرمز: $\\,{}^{A}_{Z}\\mathrm{X}$ — العدد الكلي $A$ أعلى رمز العنصر، والعدد الذري $Z$ أسفله."}</R>
      </Callout>

      <Reader />
      <Writer />

      <div className="grid gap-5 md:grid-cols-2">
        <Panel title="أصل بعض الرموز" icon={Tag} badge={<span className="rounded-full bg-gold-500 px-3 py-0.5 text-xs font-semibold text-white">إثراء</span>}>
          <p className="mb-3 text-[15px] leading-8">بعض الرموز لا تشبه الاسم العربي أو الإنكليزي، لأنها مأخوذة من الاسم اللاتيني القديم:</p>
          <div dir="ltr" className="grid grid-cols-2 gap-2">
            {[
              { s: "Na", l: "Natrium", ar: "الصوديوم" },
              { s: "K", l: "Kalium", ar: "البوتاسيوم" },
              { s: "Fe", l: "Ferrum", ar: "الحديد" },
              { s: "Cu", l: "Cuprum", ar: "النحاس" },
            ].map((x) => (
              <div key={x.s} className="flex items-center gap-3 rounded-2xl bg-gold-50 p-3 ring-1 ring-gold-300/60">
                <span className="kx grid h-12 w-12 place-items-center rounded-xl bg-white text-2xl text-leaf-900 shadow-sm">{x.s}</span>
                <div className="leading-5">
                  <div className="kx text-[15px] text-[#5a4410]">{x.l}</div>
                  <div dir="rtl" className="text-sm text-leaf-800">{x.ar}</div>
                </div>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="حرف كبير وحرف صغير" icon={Tag} badge={<span className="rounded-full bg-gold-500 px-3 py-0.5 text-xs font-semibold text-white">إثراء</span>}>
          <p className="text-[15px] leading-8">
            يتألف رمز العنصر من حرف واحد أو حرفين؛ <b>الأول كبير والثاني صغير دائماً</b>. وهذا مهم جداً!
          </p>
          <div dir="ltr" className="mt-3 grid grid-cols-2 gap-3 text-center">
            <div className="rounded-2xl bg-leaf-50 p-3 ring-1 ring-leaf-200">
              <div className="kx text-4xl text-leaf-900">Co</div>
              <div dir="rtl" className="text-sm font-semibold text-leaf-800">عنصر واحد: الكوبالت</div>
            </div>
            <div className="rounded-2xl bg-coral-50 p-3 ring-1 ring-coral-400/30">
              <div className="kx text-4xl text-coral-600">CO</div>
              <div dir="rtl" className="text-sm font-semibold text-[#7a2a1f]">عنصران (<span className="kx">C</span> و<span className="kx">O</span>) متّحدان: مركّب</div>
            </div>
          </div>
        </Panel>
      </div>

      <Reveal kind="tip" title="لماذا لا نكتب اسم العنصر كاملاً؟">
        الرموز لغة علمية عالمية: يفهمها الطلاب والعلماء في كل بلد مهما اختلفت لغاتهم، وهي مختصرة وتتيح لنا أن نضيف إليها الأعداد التي تصف نواة الذرّة في سطر واحد.
      </Reveal>

      <QuickCheckSet items={CHECKS} page="127 – 128" />
    </div>
  );
}
