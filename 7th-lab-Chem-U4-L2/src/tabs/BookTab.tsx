import { useEffect, useMemo, useState } from "react";
import { BookOpenCheck, CheckCircle2, Eye, ListChecks, RotateCcw, ScrollText, Shapes } from "lucide-react";
import { cn } from "@/utils/cn";
import { F, M } from "@/components/ui/M";
import { Callout, Pill, SubTitle, TabHeader, Verdict } from "@/components/ui/common";
import { MiniCheck, Stepper } from "@/components/ui/MiniCheck";
import { MoleculeViewer } from "@/components/viz/MoleculeViewer";
import { MODELS } from "@/data/geometry";
import { MAT } from "@/data/materials";
import { colorOf } from "@/data/elements";
import { nameOfSymbol, parseFormula } from "@/data/chem";
import { useProgress } from "@/context/progress";

/* ------------------------------------------------------------------ */
/*  ص137: من النموذج إلى الصيغة                                         */
/* ------------------------------------------------------------------ */
const MODEL_TASKS: { id: string; options: string[]; correct: number; text: string }[] = [
  { id: "ammonia", options: ["N3H", "NH3", "NH"], correct: 1, text: "النشادر" },
  { id: "so2", options: ["S2O", "SO2", "SO"], correct: 1, text: "ثنائي أكسيد الكبريت" },
  { id: "methane", options: ["C4H", "C4H4", "CH4"], correct: 2, text: "الميتان" },
];

function ModelTask({ id, options, correct, text }: (typeof MODEL_TASKS)[number]) {
  const m = MAT.get(id)!;
  const syms = useMemo(() => [...new Set(MODELS[m.model!].atoms.map((a) => a.s))], [m]);
  const [counts, setCounts] = useState<Record<string, number>>(() => Object.fromEntries(syms.map((s) => [s, 0])));
  const [checked, setChecked] = useState(false);
  const [pick, setPick] = useState<number | null>(null);
  const okCounts = syms.every((s) => counts[s] === m.composition[s]);

  return (
    <div className="grid gap-4 rounded-3xl border border-forest-100 bg-white p-4 md:grid-cols-[1fr_1.2fr]">
      <MoleculeViewer model={MODELS[m.model!]} ariaLabel={`نموذج ${m.name}`} />
      <div>
        <div className="mb-2 flex items-center gap-2 text-lg font-bold text-forest-800">
          <span>{text}</span>
          {pick === correct && <F f={m.formula} size="big" />}
        </div>
        <div className="text-sm font-bold text-forest-600">1) عُدَّ الذرّات في النموذج:</div>
        <div className="mt-1.5 space-y-1.5">
          {syms.map((s) => {
            const right = counts[s] === m.composition[s];
            return (
              <div key={s} className={cn("flex items-center gap-3 rounded-xl border px-3 py-1.5 transition", checked ? (right ? "border-forest-400 bg-forest-50" : "border-clay bg-clay/10") : "border-forest-100 bg-forest-50/50")}>
                <span className="h-4 w-4 rounded-full ring-1 ring-black/20" style={{ background: colorOf(s) }} />
                <span className="w-24 text-[15px] font-bold">{nameOfSymbol(s)}</span>
                <Stepper value={counts[s]} onChange={(n) => { setCounts((c) => ({ ...c, [s]: n })); setChecked(false); }} max={12} size="sm" label={`عدد ذرّات ${nameOfSymbol(s)}`} />
                {checked && (right ? <CheckCircle2 size={18} className="text-forest-600" /> : <span className="text-xs font-bold text-clay">أعد العدّ</span>)}
              </div>
            );
          })}
        </div>
        <button className="btn mt-2" onClick={() => setChecked(true)}>تحقّق من العدّ</button>
        {checked && okCounts && (
          <div className="fade-in mt-3">
            <div className="text-sm font-bold text-forest-600">2) اكتب الرمزين ثمّ العدد السفلي. أيّ صيغة صحيحة؟</div>
            <div className="mt-1.5 flex flex-wrap gap-2">
              {options.map((o, i) => (
                <button
                  key={o}
                  onClick={() => setPick(i)}
                  className={cn("cursor-pointer rounded-xl border-2 px-4 py-1.5 transition", pick === i ? (i === correct ? "border-forest-500 bg-forest-100" : "shake border-clay bg-clay/10") : "border-forest-100 bg-white hover:border-forest-300")}
                >
                  <F f={o} size="big" />
                </button>
              ))}
            </div>
            {pick !== null && (
              <div className="mt-2">
                <Verdict ok={pick === correct}>
                  {pick === correct ? <>صحيح: <F f={m.formula} />. العدد السفلي يلي الرمز الذي يخصّه مباشرةً، وغيابه يعني واحداً.</> : "راجع: اكتب عدد كلّ نوع من الذرّات بعد رمزه مباشرةً."}
                </Verdict>
              </div>
            )}
          </div>
        )}
        {checked && !okCounts && <div className="mt-2"><Verdict ok={false}>بعض الأعداد غير صحيحة. أدر النموذج وعُدّ كلّ لون على حدة.</Verdict></div>}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  ص139: جدول الأعداد                                                  */
/* ------------------------------------------------------------------ */
const TABLE139 = [
  { f: "H2SO4", name: "حمض الكبريت" },
  { f: "CaCO3", name: "كربونات الكالسيوم" },
  { f: "C4H10", name: "البوتان" },
  { f: "C6H12O6", name: "سكر العنب" },
];

function Table139() {
  const { mark } = useProgress();
  const rows = useMemo(() => TABLE139.map((r) => ({ ...r, p: parseFormula(r.f) as Extract<ReturnType<typeof parseFormula>, { ok: true }> })), []);
  const [vals, setVals] = useState<Record<string, Record<string, number>>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [reveal, setReveal] = useState(false);

  const get = (f: string, s: string) => vals[f]?.[s] ?? 0;
  const rowOk = (f: string, p: (typeof rows)[number]["p"]) => p.order.every((s) => get(f, s) === p.counts[s]);
  const allOk = rows.every((r) => checked[r.f] && rowOk(r.f, r.p));
  useEffect(() => { if (allOk) mark("bookapps"); }, [allOk, mark]);

  return (
    <div className="card">
      <SubTitle icon={<ListChecks size={18} />}>جدول الصفحة 139: أنواع الذرّات وأعدادها</SubTitle>
      <p className="prose-ar !mt-0">لكلّ مركّب، اكتب عدد ذرّات كلّ عنصر في صيغته، ثم اضغط «تحقّق». <b>العدد المكتوب بعد الرمز يخصّ ذلك الرمز وحده.</b></p>
      <div className="mt-3 space-y-3">
        {rows.map((r) => {
          const done = checked[r.f];
          const ok = rowOk(r.f, r.p);
          return (
            <div key={r.f} className={cn("rounded-3xl border p-3 transition sm:p-4", done ? (ok ? "border-forest-400 bg-forest-50" : "border-clay/60 bg-clay/5") : "border-forest-100 bg-white")}>
              <div className="flex flex-wrap items-center gap-3">
                <div className="min-w-44">
                  <div className="font-bold text-forest-800">{r.name}</div>
                  <F f={r.f} size="big" />
                </div>
                <div className="flex flex-1 flex-wrap items-center gap-3">
                  {r.p.order.map((s) => {
                    const right = get(r.f, s) === r.p.counts[s];
                    return (
                      <div key={s} className={cn("flex items-center gap-2 rounded-xl border bg-white px-2.5 py-1.5", done ? (right ? "border-forest-400" : "border-clay") : "border-forest-100")}>
                        <span className="h-3.5 w-3.5 rounded-full ring-1 ring-black/20" style={{ background: colorOf(s) }} />
                        <span className="text-sm font-bold">{nameOfSymbol(s)}</span>
                        <Stepper value={reveal ? r.p.counts[s] : get(r.f, s)} onChange={(n) => { setVals((v) => ({ ...v, [r.f]: { ...v[r.f], [s]: n } })); setChecked((c) => ({ ...c, [r.f]: false })); }} max={14} size="sm" label={`عدد ${nameOfSymbol(s)}`} />
                      </div>
                    );
                  })}
                </div>
                <button className="btn" onClick={() => setChecked((c) => ({ ...c, [r.f]: true }))}>تحقّق</button>
              </div>
              {done && (
                <div className="mt-2">
                  <Verdict ok={ok}>
                    {ok ? (
                      <>صحيح! {r.p.order.map((s) => `${nameOfSymbol(s)} ${r.p.counts[s]}`).join("، ")}. المجموع: <M t={`${r.p.order.map((s) => r.p.counts[s]).join("+")}=${r.p.total}`} /> ذرّة.</>
                    ) : "هناك عدد غير صحيح؛ اقرأ العدد بعد كلّ رمز واجمع عند تكرار الرمز."}
                  </Verdict>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button className="btn" onClick={() => setReveal((v) => !v)}><Eye size={16} /> {reveal ? "أخفِ الحلّ" : "اكشف الحلّ"}</button>
        {allOk && <Pill tone="green"><CheckCircle2 size={14} /> أتممتَ الجدول كاملاً</Pill>}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  ص140: التصنيف                                                       */
/* ------------------------------------------------------------------ */
const LIST140 = ["F2", "S8", "Br2", "N2", "Ag", "HNO3", "CaO"].map((f) => {
  const p = parseFormula(f) as Extract<ReturnType<typeof parseFormula>, { ok: true }>;
  const isEl = p.kinds === 1;
  const di = isEl && p.total === 2;
  return { f, isEl, di };
});

function Classify140() {
  const [kind, setKind] = useState<Record<string, "element" | "compound">>({});
  const [di, setDi] = useState<Record<string, boolean>>({});
  const [done, setDone] = useState(false);
  const score = LIST140.reduce((a, r) => a + (kind[r.f] === (r.isEl ? "element" : "compound") ? 1 : 0) + (di[r.f] === r.di ? 1 : 0), 0);

  return (
    <div className="card">
      <SubTitle icon={<Shapes size={18} />}>تصنيف مواد الصفحة 140</SubTitle>
      <p className="prose-ar !mt-0">لكلّ مادّة: هل هي عنصر أم مركّب؟ وهل جزيئها ثنائي الذرّة (أي من ذرّتين)؟</p>
      <div className="mt-3 overflow-x-auto rounded-2xl ring-1 ring-forest-100">
        <table className="w-full min-w-[32rem] border-collapse">
          <thead>
            <tr className="bg-forest-700 text-white text-sm">
              <th className="p-2.5 text-start">المادّة</th>
              <th className="p-2.5 text-start">عنصر أم مركّب؟</th>
              <th className="p-2.5 text-start">جزيء ثنائي الذرّة؟</th>
            </tr>
          </thead>
          <tbody>
            {LIST140.map((r, i) => {
              const kOk = kind[r.f] === (r.isEl ? "element" : "compound");
              const dOk = di[r.f] === r.di;
              return (
                <tr key={r.f} className={i % 2 ? "bg-forest-50/60" : "bg-white"}>
                  <td className="p-2.5"><F f={r.f} size="big" /></td>
                  <td className="p-2.5">
                    <div className="flex gap-1.5">
                      {([["element", "عنصر"], ["compound", "مركّب"]] as const).map(([v, l]) => (
                        <button key={v} onClick={() => { setKind((k) => ({ ...k, [r.f]: v })); setDone(false); }}
                          className={cn("chip !px-3 !py-1", kind[r.f] === v && "chip-on", done && kind[r.f] === v && (kOk ? "!bg-forest-600" : "!border-clay !bg-clay"))}>{l}</button>
                      ))}
                    </div>
                  </td>
                  <td className="p-2.5">
                    <div className="flex gap-1.5">
                      {([[true, "نعم"], [false, "لا"]] as const).map(([v, l]) => (
                        <button key={String(v)} onClick={() => { setDi((k) => ({ ...k, [r.f]: v })); setDone(false); }}
                          className={cn("chip !px-3 !py-1", di[r.f] === v && "chip-on", done && di[r.f] === v && (dOk ? "!bg-forest-600" : "!border-clay !bg-clay"))}>{l}</button>
                      ))}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button className="btn-primary" onClick={() => setDone(true)}>تحقّق</button>
        <button className="btn" onClick={() => { setKind({}); setDi({}); setDone(false); }}><RotateCcw size={16} /> مسح</button>
        {done && <Pill tone={score === 14 ? "green" : "sand"}>النتيجة: <span className="num">{score}</span> / <span className="num">14</span></Pill>}
      </div>
      {done && score === 14 && (
        <div className="fade-in mt-3 space-y-2">
          <Verdict ok>
            <div>العناصر: <F f="F2" />، <F f="S8" />، <F f="Br2" />، <F f="N2" />، <F f="Ag" /> — كلّ صيغة منها تتضمّن نوعاً واحداً من الذرّات.</div>
            <div>المركّبات: <F f="HNO3" /> و<F f="CaO" /> — فيهما أكثر من نوع من الذرّات.</div>
            <div>الجزيئات ثنائية الذرّة: <F f="F2" /> و<F f="Br2" /> و<F f="N2" />. أمّا <F f="S8" /> ففيه ثماني ذرّات، و<F f="Ag" /> ذرّات فلز.</div>
          </Verdict>
        </div>
      )}
      {done && score < 14 && <div className="mt-3"><Verdict ok={false}>راجع الأخطاء الملوّنة بالبرتقالي. تذكّر: انظر إلى عدد <b>أنواع</b> الذرّات، ثم إلى العدد السفلي إن كان 2.</Verdict></div>}
      <div className="mt-4 grid gap-3 lg:grid-cols-2">
        <MiniCheck
          q="أي المواد يحتوي على أكثر من نوعين من الذرّات؟"
          options={[<F key="a" f="HNO3" />, <F key="b" f="CaO" />, <F key="c" f="N2" />]}
          correct={0}
          explain="يحتوي حمض النتريك على الهيدروجين والنتروجين والأكسجين."
        />
        <MiniCheck
          q={<>ما الجزيئات ثنائية الذرّة بين <F f="F2" /> و<F f="S8" /> و<F f="Br2" /> و<F f="N2" />؟</>}
          options={["الفلور والبروم والنتروجين", "الكبريت وحده", "جميعها"]}
          correct={0}
          explain="العدد السفلي 2 يدلّ على ذرّتين؛ في نموذج الكبريت ثماني ذرّات."
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  إكمال الأفكار                                                       */
/* ------------------------------------------------------------------ */
const FILL = [
  { pre: "يتكوّن العنصر من ذرّات من", post: "، وقد يوجد على هيئة ذرّات منفردة أو جزيئات متماثلة.", opts: ["نوع واحد", "نوعين مختلفين", "عدّة أنواع"], ok: 0 },
  { pre: "يتكوّن المركّب من اتحاد", post: "أو أكثر من الذرّات اتحاداً كيميائياً.", opts: ["نوع واحد", "نوعين", "ثلاثة أنواع فقط"], ok: 1 },
  { pre: "عدد ذرّات الأكسجين في صيغة حمض الكبريت H₂SO₄ هو", post: ".", opts: ["ذرّتان", "أربع ذرّات", "ذرّة واحدة"], ok: 1, formula: true },
  { pre: "ذرّات العنصر الواحد", post: "، وتختلف عن ذرّات عنصر آخر.", opts: ["من النوع نفسه", "مختلفة عن بعضها", "لا يمكن معرفتها"], ok: 0 },
];

function FillIdeas() {
  const [ans, setAns] = useState<(number | "")[]>(["", "", "", ""]);
  const [checked, setChecked] = useState(false);
  return (
    <div className="card">
      <SubTitle icon={<ScrollText size={18} />}>أكمل الأفكار</SubTitle>
      <div className="space-y-3">
        {FILL.map((f, i) => {
          const right = ans[i] === f.ok;
          return (
            <div key={i} className={cn("rounded-2xl border p-3 text-[16px] leading-[2.6]", checked ? (right ? "border-forest-400 bg-forest-50" : "border-clay bg-clay/5") : "border-forest-100 bg-white")}>
              <span className="num me-2 inline-grid h-7 w-7 place-items-center rounded-full bg-forest-100 text-sm font-bold text-forest-700">{i + 1}</span>
              {f.formula ? <>عدد ذرّات الأكسجين في صيغة حمض الكبريت <F f="H2SO4" /> هو </> : f.pre}{" "}
              <select
                value={ans[i]}
                onChange={(e) => { setAns((a) => a.map((x, k) => (k === i ? (e.target.value === "" ? "" : +e.target.value) : x))); setChecked(false); }}
                className="mx-1 cursor-pointer rounded-lg border-2 border-forest-300 bg-forest-50 px-2 py-1 text-base font-bold text-forest-900 outline-none focus:border-forest-600"
                aria-label={`الفراغ ${i + 1}`}
              >
                <option value="">— اختر —</option>
                {f.opts.map((o, k) => <option key={k} value={k}>{o}</option>)}
              </select>
              {f.post}
            </div>
          );
        })}
      </div>
      <div className="mt-3 flex items-center gap-3">
        <button className="btn-primary" onClick={() => setChecked(true)} disabled={ans.some((a) => a === "")}>تحقّق</button>
        {checked && <Pill tone={ans.every((a, i) => a === FILL[i].ok) ? "green" : "sand"}>صحيح <span className="num">{ans.filter((a, i) => a === FILL[i].ok).length}</span> من <span className="num">4</span></Pill>}
      </div>
    </div>
  );
}

export default function BookTab() {
  return (
    <div className="space-y-6">
      <TabHeader icon={<BookOpenCheck size={30} />} eyebrow="تطبيقات الكتاب" title="طبّق ما تعلّمته" page="137–140">
        <p>أنشطة الكتاب في الصفحات 137 و139 و140 بصيغة تفاعلية: عُدّ، واكتب الصيغة، وصنّف، ثم تحقّق بنفسك.</p>
      </TabHeader>

      <div className="card">
        <SubTitle icon={<Shapes size={18} />}>صفحة 137: من النموذج إلى الصيغة</SubTitle>
        <p className="prose-ar !mt-0">أدر كلّ نموذج، وعُدّ ذرّاته، ثم اكتب صيغته.</p>
        <div className="mt-3 space-y-4">
          {MODEL_TASKS.map((t) => <ModelTask key={t.id} {...t} />)}
        </div>
      </div>

      <Table139 />
      <Classify140 />
      <FillIdeas />

      <Callout kind="book" title="خلاصة التطبيقات">
        العدد السفلي يخصّ الرمز الذي قبله، وغيابه يعني واحداً، وعند تكرار الرمز نجمع أعداده. وللتصنيف نعدّ <b>أنواع</b> الذرّات: نوع واحد ← عنصر، ونوعان أو أكثر ← مركّب.
      </Callout>
    </div>
  );
}
