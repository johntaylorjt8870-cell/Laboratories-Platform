import { useMemo, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Hammer, Plus, ScanSearch, Scale, Trash2 } from "lucide-react";
import { cn } from "@/utils/cn";
import { F, M } from "@/components/ui/M";
import { Callout, Pill, SubTitle, TabHeader, Verdict } from "@/components/ui/common";
import { Stepper } from "@/components/ui/MiniCheck";
import { AtomDots } from "@/components/viz/AtomDots";
import { MATERIALS } from "@/data/materials";
import { colorOf, inkOf } from "@/data/elements";
import { coloredTex, nameOfSymbol, parseFormula } from "@/data/chem";
import { useProgress } from "@/context/progress";

/* ------------------------------------------------------------------ */
/*  فاكّ الصيغ بالخطوات الأربع                                          */
/* ------------------------------------------------------------------ */
const PRESETS = ["H2O", "CO2", "NH3", "SO2", "CH4", "C2H5OH", "H2SO4", "CaCO3", "C4H10", "C6H12O6", "NaCl", "Ca(OH)2"];
const STEP_TITLES = [
  "اقرأ الصيغة",
  "حدّد رموز العناصر",
  "اقرأ العدد السفلي بعد كل رمز",
  "إذا تكرّر الرمز اجمع أعداده",
  "الحصيلة",
];

function Decoder() {
  const { mark } = useProgress();
  const [txt, setTxt] = useState("C2H5OH");
  const [step, setStep] = useState(0);
  const [, setSeen] = useState<string[]>([]);
  const r = useMemo(() => parseFormula(txt), [txt]);
  const known = MATERIALS.find((m) => m.formula === txt.replace(/\s/g, ""));

  const choose = (f: string) => { setTxt(f); setStep(0); };
  const goStep = (n: number) => {
    setStep(n);
    if (n === 4 && r.ok) {
      const key = txt;
      setSeen((s) => {
        const ns = s.includes(key) ? s : [...s, key];
        if (ns.length >= 3) mark("decoder");
        return ns;
      });
    }
  };

  const tex = r.ok
    ? step <= 0 ? coloredTex(r.nodes, inkOf, { dimSubs: false })
    : step === 1 ? coloredTex(r.nodes, inkOf, { dimSubs: true })
    : step === 2 ? coloredTex(r.nodes, inkOf, { dimSyms: true })
    : coloredTex(r.nodes, inkOf)
    : "";
  const repeated = r.ok ? r.order.filter((s) => r.occurrences.filter((o) => o.sym === s).length > 1) : [];

  return (
    <div className="card">
      <SubTitle icon={<ScanSearch size={18} />}>فاكّ الصيغ: أربع خطوات لقراءة أيّ صيغة</SubTitle>
      <div className="flex flex-wrap gap-1.5">
        {PRESETS.map((p) => (
          <button key={p} onClick={() => choose(p)} className={cn("chip !px-3 !py-1", txt === p && "chip-on")}><F f={p} /></button>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <label className="text-sm font-bold text-forest-700">أو اكتب صيغتك:</label>
        <input
          dir="ltr" value={txt} onChange={(e) => { setTxt(e.target.value); setStep(0); }} spellCheck={false}
          className="num w-60 rounded-xl border-2 border-forest-200 bg-white px-3 py-2 text-center text-xl font-bold tracking-widest outline-none focus:border-forest-500 focus:ring-4 focus:ring-forest-100"
          aria-label="الصيغة الكيميائية"
        />
        {known && <Pill tone={known.kind === "element" ? "green" : "clay"}>{known.name}</Pill>}
      </div>

      {!r.ok ? (
        <div className="mt-4"><Verdict ok={false}>{r.error}</Verdict></div>
      ) : (
        <div className="mt-4 grid gap-5 lg:grid-cols-[1fr_1.1fr]">
          <div className="rounded-3xl bg-gradient-to-b from-forest-50 to-white p-4 ring-1 ring-forest-100">
            <div className="rounded-2xl bg-white px-2 py-4 shadow-inner ring-1 ring-forest-100">
              <M block size="huge" t={tex} />
            </div>
            {/* شريط الخطوات */}
            <div className="mt-4 flex items-center justify-between gap-1" dir="rtl">
              {STEP_TITLES.map((t, i) => (
                <button
                  key={i}
                  onClick={() => goStep(i)}
                  title={t}
                  className={cn(
                    "grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full border-2 text-sm font-bold transition",
                    i === step ? "scale-110 border-forest-600 bg-forest-600 text-white shadow-lg" : i < step ? "border-forest-400 bg-forest-100 text-forest-700" : "border-forest-200 bg-white text-forest-400"
                  )}
                >
                  <span className="num">{i + 1}</span>
                </button>
              ))}
            </div>
            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-forest-100">
              <div className="h-full rounded-full bg-forest-500 transition-all" style={{ width: `${((step + 1) / 5) * 100}%` }} />
            </div>
            <div className="mt-3 flex items-center justify-between gap-2">
              <button className="btn" onClick={() => goStep(Math.max(0, step - 1))} disabled={step === 0}><ArrowRight size={16} /> السابقة</button>
              <span className="text-sm font-bold text-forest-700">الخطوة <span className="num">{step + 1}</span>: {STEP_TITLES[step]}</span>
              <button className="btn-primary" onClick={() => goStep(Math.min(4, step + 1))} disabled={step === 4}>التالية <ArrowLeft size={16} /></button>
            </div>
          </div>

          <div className="space-y-3" aria-live="polite">
            {step === 0 && (
              <Callout kind="tip" title="ابدأ بالنظر">
                نقرأ الصيغة من اليسار إلى اليمين: رموز العناصر بأحرف لاتينية، وبعضها يتبعه عدد صغير في الأسفل. اضغط «التالية».
              </Callout>
            )}
            {step >= 1 && (
              <div className="fade-in rounded-2xl border border-forest-100 bg-white p-3">
                <div className="mb-1.5 text-sm font-bold text-forest-700">1) الرموز: {r.kinds} {r.kinds === 1 ? "نوع" : r.kinds === 2 ? "نوعان" : "أنواع"} من العناصر</div>
                <div className="flex flex-wrap gap-2">
                  {r.order.map((s) => (
                    <span key={s} className="inline-flex items-center gap-2 rounded-xl bg-forest-50 px-3 py-1.5 ring-1 ring-forest-100">
                      <span className="h-4 w-4 rounded-full ring-1 ring-black/20" style={{ background: colorOf(s) }} />
                      <M t={`\\mathrm{${s}}`} /> <b className="text-sm">{nameOfSymbol(s)}</b>
                    </span>
                  ))}
                </div>
              </div>
            )}
            {step >= 2 && (
              <div className="fade-in rounded-2xl border border-forest-100 bg-white p-3">
                <div className="mb-1.5 text-sm font-bold text-forest-700">2) العدد السفلي يخصّ الرمز الذي قبله مباشرةً</div>
                <ul className="space-y-1">
                  {r.occurrences.map((o, i) => {
                    const explicit = o.count !== 1;
                    return (
                      <li key={i} className="flex items-center gap-2 text-[15px]">
                        <M t={`\\mathrm{${o.sym}}`} />
                        <span className="text-forest-400">←</span>
                        {explicit ? <span>العدد <b className="num">{o.count}</b></span> : <span className="text-forest-600">لا عدد بعده ← <b className="num">1</b></span>}
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
            {step >= 3 && (
              <div className="fade-in rounded-2xl border border-forest-100 bg-white p-3">
                <div className="mb-1.5 text-sm font-bold text-forest-700">3) تكرار الرموز</div>
                {repeated.length ? (
                  repeated.map((s) => {
                    const parts = r.occurrences.filter((o) => o.sym === s).map((o) => o.count);
                    return (
                      <div key={s} className="flex items-center gap-2">
                        <span>ظهر</span> <M t={`\\mathrm{${s}}`} /> <span>أكثر من مرّة:</span>
                        <M t={`${parts.join(" + ")} = ${r.counts[s]}`} size="big" />
                      </div>
                    );
                  })
                ) : (
                  <div className="text-forest-600">لا يتكرّر أيّ رمز في هذه الصيغة؛ فلا حاجة للجمع.</div>
                )}
              </div>
            )}
            {step >= 4 && (
              <div className="fade-in space-y-2 rounded-2xl bg-gradient-to-br from-forest-100 to-white p-3 ring-1 ring-forest-200">
                <div className="text-sm font-bold text-forest-700">4) عدد ذرّات كلّ عنصر</div>
                <div className="grid gap-1.5">
                  {r.order.map((s) => (
                    <div key={s} className="flex items-center gap-3 rounded-xl bg-white px-3 py-1.5">
                      <span className="w-20 text-sm font-bold">{nameOfSymbol(s)}</span>
                      <div className="flex-1"><AtomDots counts={{ [s]: r.counts[s] }} r={8} /></div>
                      <span className="num text-xl font-bold">{r.counts[s]}</span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-forest-800 px-3 py-2 text-white">
                  <span className="font-bold">المجموع</span>
                  <M t={`${r.order.map((s) => r.counts[s]).join(" + ")} = ${r.total}`} size="big" />
                  <Pill tone={r.kinds === 1 ? "green" : "clay"}>{r.kinds === 1 ? "عنصر" : "مركّب"}</Pill>
                </div>
              </div>
            )}
            {known?.structure === "ionic" && step >= 3 && (
              <Callout kind="book" title="تنبيه: صيغة مركّب أيوني">
                في <F f={known.formula} /> تبيّن الأعداد <b>أبسط نسبة</b> بين المكوّنات في الشبكة الأيونية، لا عدد ذرّات جزيء منفرد.
              </Callout>
            )}
            {txt.includes("(") && step >= 3 && (
              <Callout kind="enrich" title="الأقواس (إثراء)">
                العدد خارج القوس يضرب كلّ ما بداخله: في <F f="Ca(OH)2" /> يوجد <span className="num">2</span> × (O وH) أي ذرّتا أكسجين وذرّتا هيدروجين وذرّة كالسيوم.
              </Callout>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  بنّاء الصيغ: من وصف الذرّات إلى الصيغة                              */
/* ------------------------------------------------------------------ */
interface Challenge { id: string; text: string; formula: string }
const CHALLENGES: Challenge[] = [
  { id: "nh3", text: "ذرّة نتروجين وثلاث ذرّات هيدروجين", formula: "NH3" },
  { id: "so2", text: "ذرّة كبريت وذرّتا أكسجين", formula: "SO2" },
  { id: "ch4", text: "ذرّة كربون وأربع ذرّات هيدروجين", formula: "CH4" },
  { id: "c4h10", text: "أربع ذرّات كربون وعشر ذرّات هيدروجين", formula: "C4H10" },
  { id: "h2so4", text: "ذرّتا هيدروجين وذرّة كبريت وأربع ذرّات أكسجين", formula: "H2SO4" },
  { id: "caco3", text: "ذرّة كالسيوم وذرّة كربون وثلاث ذرّات أكسجين", formula: "CaCO3" },
];
const SYMS = ["H", "C", "N", "O", "S", "Ca", "Cl", "Na"];

interface Slot { sym: string; n: number }

function Builder() {
  const { mark } = useProgress();
  const [ci, setCi] = useState(0);
  const [slots, setSlots] = useState<Slot[]>([{ sym: "N", n: 1 }]);
  const [checked, setChecked] = useState(false);
  const [solved, setSolved] = useState<string[]>([]);
  const ch = CHALLENGES[ci];
  const target = useMemo(() => {
    const p = parseFormula(ch.formula);
    return p.ok ? p : null;
  }, [ch]);

  const mine = useMemo(() => {
    const counts: Record<string, number> = {};
    const order: string[] = [];
    slots.forEach((s) => { if (!(s.sym in counts)) { counts[s.sym] = 0; order.push(s.sym); } counts[s.sym] += s.n; });
    return { counts, order, text: slots.map((s) => `${s.sym}${s.n > 1 ? s.n : ""}`).join("") };
  }, [slots]);

  const same = target && Object.keys(target.counts).length === Object.keys(mine.counts).length && Object.entries(target.counts).every(([k, v]) => mine.counts[k] === v);
  const exactText = mine.text === ch.formula;

  const upd = (i: number, patch: Partial<Slot>) => { setSlots((s) => s.map((x, k) => (k === i ? { ...x, ...patch } : x))); setChecked(false); };
  const check = () => {
    setChecked(true);
    if (same) {
      setSolved((s) => {
        if (s.includes(ch.id)) return s;
        mark("builder");
        return [...s, ch.id];
      });
    }
  };
  const pick = (i: number) => { setCi(i); setSlots([{ sym: "H", n: 1 }]); setChecked(false); };

  return (
    <div className="card">
      <SubTitle icon={<Hammer size={18} />}>بنّاء الصيغ: اكتب الصيغة من عدد الذرّات</SubTitle>
      <div className="flex flex-wrap gap-1.5">
        {CHALLENGES.map((c, i) => (
          <button key={c.id} onClick={() => pick(i)} className={cn("chip !px-3.5", ci === i && "chip-on")}>
            {solved.includes(c.id) && "✓ "}تحدّي <span className="num">{i + 1}</span>
          </button>
        ))}
      </div>
      <div className="mt-3 rounded-2xl border border-sand-deep/60 bg-sand/60 p-4 text-lg font-bold text-forest-900">
        في الجزيء: {ch.text}. <span className="text-[#7a5f1a]">ما صيغته؟</span>
      </div>
      <div className="mt-4 space-y-2.5">
        {slots.map((s, i) => (
          <div key={i} className="flex flex-wrap items-center gap-3 rounded-2xl bg-white p-2.5 ring-1 ring-forest-100">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-forest-100 text-sm font-bold text-forest-700"><span className="num">{i + 1}</span></span>
            <div className="flex flex-wrap gap-1" dir="ltr">
              {SYMS.map((x) => (
                <button key={x} onClick={() => upd(i, { sym: x })} className={cn("num h-9 min-w-9 cursor-pointer rounded-lg border px-2 font-math text-base font-bold transition", s.sym === x ? "border-transparent text-white shadow" : "border-forest-100 bg-forest-50 text-forest-800 hover:border-forest-300")} style={s.sym === x ? { background: colorOf(x), color: ["H", "S", "F"].includes(x) ? "#17382c" : "#fff" } : undefined}>{x}</button>
              ))}
            </div>
            <span className="text-sm font-semibold text-forest-600">العدد:</span>
            <Stepper value={s.n} min={1} max={12} onChange={(n) => upd(i, { n })} size="sm" label={`عدد ذرّات ${nameOfSymbol(s.sym)}`} />
            {slots.length > 1 && (
              <button className="btn ms-auto !px-2.5 !py-1.5" onClick={() => { setSlots((x) => x.filter((_, k) => k !== i)); setChecked(false); }} aria-label="احذف"><Trash2 size={15} /></button>
            )}
          </div>
        ))}
        {slots.length < 4 && (
          <button className="btn" onClick={() => { setSlots((s) => [...s, { sym: "O", n: 1 }]); setChecked(false); }}><Plus size={16} /> أضف رمزاً</button>
        )}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-4 rounded-2xl bg-forest-50 p-4 ring-1 ring-forest-100">
        <span className="font-bold text-forest-700">صيغتك:</span>
        <F f={mine.text} size="huge" />
        <button className="btn-primary ms-auto" onClick={check}>تحقّق</button>
      </div>
      <div className="mt-3" aria-live="polite">
        {checked && (
          same ? (
            <div className="space-y-2">
              <Verdict ok>
                أحسنت! <b>{ch.text}</b> ← صيغته <F f={ch.formula} />.{" "}
                {exactText ? "وكتبتها بالترتيب المعتاد أيضاً." : <>الأعداد صحيحة. والترتيب المعتاد للكتابة هو <F f={ch.formula} />.</>}
              </Verdict>
              <div className="text-sm text-forest-600">اقرأها: {Object.entries(mine.counts).map(([k, v]) => `${nameOfSymbol(k)} ${v}`).join("، ")}.</div>
              {ci < CHALLENGES.length - 1 && <button className="btn" onClick={() => pick(ci + 1)}>التحدّي التالي <ArrowLeft size={16} /></button>}
            </div>
          ) : (
            <Verdict ok={false}>
              <div>
                صيغتك <F f={mine.text} /> تعني:{" "}
                {Object.entries(mine.counts).map(([k, v]) => `${nameOfSymbol(k)}: ${v}`).join("، ")}.
              </div>
              {target && (
                <ul className="mt-1 list-inside list-disc text-sm">
                  {Array.from(new Set([...Object.keys(target.counts), ...Object.keys(mine.counts)])).map((k) => {
                    const need = target.counts[k] ?? 0;
                    const have = mine.counts[k] ?? 0;
                    return need === have ? null : <li key={k}>{nameOfSymbol(k)}: المطلوب <b className="num">{need}</b> وعندك <b className="num">{have}</b>.</li>;
                  })}
                </ul>
              )}
            </Verdict>
          )
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  مقارنات: الأعداد السفلية تغيّر المادّة                              */
/* ------------------------------------------------------------------ */
const PAIRS: { title: string; items: { f: string; name: string; counts: Record<string, number>; note: string }[] }[] = [
  {
    title: "ذرّة أم جزيء؟",
    items: [
      { f: "O", name: "ذرّة أكسجين", counts: { O: 1 }, note: "رمز العنصر" },
      { f: "O2", name: "الأكسجين", counts: { O: 2 }, note: "تتنفّسه" },
      { f: "O3", name: "الأوزون", counts: { O: 3 }, note: "يحمينا في الستراتوسفير" },
    ],
  },
  {
    title: "الكربون والأكسجين",
    items: [
      { f: "CO", name: "أحادي أكسيد الكربون", counts: { C: 1, O: 1 }, note: "غاز سام" },
      { f: "CO2", name: "ثنائي أكسيد الكربون", counts: { C: 1, O: 2 }, note: "غاز الزفير" },
    ],
  },
  {
    title: "الهيدروجين والأكسجين (إثراء)",
    items: [
      { f: "H2O", name: "الماء", counts: { H: 2, O: 1 }, note: "نشربه" },
      { f: "H2O2", name: "ماء الأكسجين", counts: { H: 2, O: 2 }, note: "مطهّر ومبيّض، لا يُشرب!" },
    ],
  },
];

function Compare() {
  return (
    <div className="card">
      <SubTitle icon={<Scale size={18} />}>نفس الرموز، أعداد مختلفة، مواد مختلفة</SubTitle>
      <p className="prose-ar !mt-0">تغيير عدد واحد فقط في الصيغة يعني مادّة أخرى تماماً بخواصّ مختلفة. لا نعدّل الأعداد السفلية كما نشاء!</p>
      <div className="mt-3 grid gap-4 lg:grid-cols-3">
        {PAIRS.map((p) => (
          <div key={p.title} className="rounded-3xl border border-forest-100 bg-white p-4">
            <div className="mb-3 font-bold text-forest-800">{p.title}</div>
            <div className="space-y-2.5">
              {p.items.map((it) => (
                <div key={it.f} className="rounded-2xl bg-forest-50 p-3">
                  <div className="flex items-center justify-between">
                    <F f={it.f} size="big" />
                    <span className="text-sm font-bold">{it.name}</span>
                  </div>
                  <div className="mt-1.5"><AtomDots counts={it.counts} r={8} /></div>
                  <div className="mt-1 text-xs text-forest-600">{it.note}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const RULES: { n: number; t: string; f: string; d: ReactNode }[] = [
  { n: 1, t: "العدد يخصّ الرمز الذي قبله فقط", f: "CO2", d: <>في <F f="CO2" /> ذرّة كربون واحدة وذرّتا أكسجين؛ وليس ذرّتي كربون.</> },
  { n: 2, t: "غياب العدد يعني واحداً", f: "H2SO4", d: <>بعد <F f="S" /> لا عدد: ذرّة كبريت واحدة.</> },
  { n: 3, t: "الرمز المتكرّر تُجمع أعداده", f: "C2H5OH", d: <>الهيدروجين: <M t="5+1=6" /> ذرّات.</> },
  { n: 4, t: "حالة الحرف مهمّة", f: "Cl", d: <><F f="Cl" /> كلور و<F f="C" /> كربون؛ و<F f="Co" /> عنصر و<F f="CO" /> مركّب.</> },
];

export default function FormulasTab() {
  return (
    <div className="space-y-6">
      <TabHeader icon={<ScanSearch size={30} />} eyebrow="الصيغ الكيميائية" title="كيف نقرأ الصيغة ونكتبها؟" page="137">
        <p>
          الصيغة الكيميائية طريقة للتعبير عن تركيب المادّة باستعمال رموز عناصرها وأعدادها السفلية. تبيّن <b>الصيغة الجزيئية</b> عدد ذرّات كلّ عنصر في الجزيء، أمّا صيغة <b>المركّب الأيوني</b> فتبيّن أبسط نسبة بين مكوّناته.
        </p>
      </TabHeader>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {RULES.map((r) => (
          <div key={r.n} className="relative overflow-hidden rounded-3xl border border-forest-100 bg-white p-4 shadow-sm">
            <span className="num absolute -top-3 end-2 text-7xl font-black text-forest-50">{r.n}</span>
            <div className="relative">
              <F f={r.f} size="big" />
              <div className="mt-1 font-bold text-forest-800">{r.t}</div>
              <p className="mt-1 text-[13.5px] leading-6 text-forest-700">{r.d}</p>
            </div>
          </div>
        ))}
      </div>

      <Decoder />
      <Builder />
      <Compare />
      <div className="grid gap-3 md:grid-cols-2">
        <Callout kind="book" title="صيغة جزيئية أم صيغة مركّب أيوني؟">
          <F f="H2O" /> صيغة جزيئية: عدد الذرّات في جزيء واحد. أمّا <F f="NaCl" /> فتمثّل أبسط نسبة بين أيونات الشبكة، ولا تعني جزيئاً منفرداً.
        </Callout>
        <Callout kind="enrich" title="لماذا لا نكتب Na₁Cl₁؟ (إثراء)">
          اتّفق الكيميائيون على حذف العدد 1، فنكتب <F f="NaCl" />. وللسبب نفسه نكتب <F f="CO2" /> دون ذكر 1 بعد C.
        </Callout>
      </div>
    </div>
  );
}
