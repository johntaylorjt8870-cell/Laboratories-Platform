import { useMemo, useState } from "react";
import { Trophy, Check, X, Heart, RotateCcw, Lightbulb, Eye, Flame } from "lucide-react";
import { Callout, Lab, MiniQuiz, SectionTitle, SubTitle, Tag } from "@/components/ui";
import { C, MB, Rich } from "@/lib/tex";
import { ANIONS, CATIONS, buildCompound, partCe, sp, type Built } from "@/data/chem";
import { useProgress } from "@/lib/progress";
import { cn } from "@/utils/cn";

/* ---------------------------------------------------------------------------
   السؤال الثالث: اكتب صيغة كل من المركّبات الآتية — إدخال حرّ مع معاينة KaTeX
   ------------------------------------------------------------------------ */
const normalize = (s: string) =>
  s
    .replace(/\s+/g, "")
    .replace(/[₀-₉]/g, (d) => String(d.charCodeAt(0) - 0x2080))
    .replace(/[（]/g, "(")
    .replace(/[）]/g, ")");

function FormulaWriter({
  id,
  name,
  cat,
  an,
  source,
}: {
  id: string;
  name: string;
  cat: string;
  an: string;
  source: string;
}) {
  const { record } = useProgress();
  const b = useMemo(() => buildCompound(sp(cat), sp(an)), [cat, an]);
  const [val, setVal] = useState("");
  const [state, setState] = useState<"idle" | "ok" | "bad">("idle");
  const [tries, setTries] = useState(0);
  const [hint, setHint] = useState(false);
  const [reveal, setReveal] = useState(false);

  const norm = normalize(val);
  const check = () => {
    if (!norm) return;
    const ok = norm === b.ce;
    setTries((t) => t + 1);
    setState(ok ? "ok" : "bad");
    record(id, ok && tries === 0);
  };

  return (
    <div className="rounded-2xl border border-leaf-200 bg-white p-4 shadow-sm">
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <Tag kind="book">{source}</Tag>
      </div>
      <div className="mb-3 text-[1.05rem] font-semibold text-leaf-950">اكتب صيغة: <span className="text-leaf-700">{name}</span></div>
      <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
        <div>
          <input
            dir="ltr"
            lang="en"
            value={val}
            onChange={(e) => {
              setVal(e.target.value);
              setState("idle");
            }}
            onKeyDown={(e) => e.key === "Enter" && check()}
            placeholder="مثال: NaCl أو Ca(OH)2"
            aria-label={`صيغة ${name}`}
            className={cn(
              "w-full rounded-xl border-2 bg-leaf-50/60 px-4 py-2.5 text-left font-mono text-[1.1rem] outline-none transition",
              state === "idle" && "border-leaf-200 focus:border-leaf-500",
              state === "ok" && "border-leaf-500 bg-leaf-100",
              state === "bad" && "shake border-neg-400 bg-neg-50"
            )}
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
          />
          <div className="mt-2 grid min-h-[3.2rem] place-items-center rounded-xl bg-leaf-50 px-3 py-1.5 ring-1 ring-leaf-100">
            {norm ? <div className="tex-lg text-leaf-950"><C f={norm} /></div> : <span className="text-[0.88rem] text-muted">معاينة صيغتك تظهر هنا</span>}
          </div>
        </div>
        <div className="flex flex-wrap items-start gap-2 sm:flex-col">
          <button type="button" className="btn btn-primary" onClick={check} disabled={!norm}><Check size={16} /> تحقّق</button>
          <button type="button" className="btn btn-soft" onClick={() => setHint((h) => !h)}><Lightbulb size={16} /> تلميح</button>
          <button type="button" className="btn btn-ghost" onClick={() => setReveal(true)}><Eye size={16} /> الحل</button>
        </div>
      </div>

      {hint && (
        <div className="fade-up mt-3 rounded-xl bg-sand-50 p-3 text-[0.97rem] leading-[1.9] ring-1 ring-sand-200">
          <Rich>{`الموجب $ce:${sp(cat).base}$ تكافؤه $${b.a}$، والسالب $ce:${sp(an).base}$ تكافؤه $${b.b}$. بالتبادل يكون عدد الموجب $${b.crossCat}$ وعدد السالب $${b.crossAn}$${b.g > 1 ? " ثم نبسّط" : ""}. ${b.bracket ? "وتذكّر القوس للجذر المتكرّر." : ""}`}</Rich>
        </div>
      )}
      {state === "ok" && (
        <div className="pop-in mt-3 flex items-center gap-2 rounded-xl bg-leaf-50 p-3 font-semibold text-leaf-800 ring-1 ring-leaf-200">
          <Check size={18} /> صحيح! الصيغة <C f={b.ce} /> والتحقق: <span className="ltr-iso"><MB t={b.checkTex} /></span>
        </div>
      )}
      {state === "bad" && (
        <div className="fade-up mt-3 flex items-center gap-2 rounded-xl bg-neg-50 p-3 text-neg-700">
          <X size={18} /> ليست صحيحة بعد. تأكّد من الرموز (الحرف الأول كبير)، ومن الأعداد، ومن القوس إن تكرّر جذر.
        </div>
      )}
      {reveal && (
        <div className="fade-up mt-3 rounded-xl bg-white p-3 ring-1 ring-leaf-200">
          <div className="text-center text-leaf-950"><span className="tex-lg"><C f={b.ce} /></span></div>
          <MB t={b.checkTex} />
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------------------
   السؤال الخامس: ربط الاسم الشائع بالاسم العلمي والصيغة
   ------------------------------------------------------------------------ */
const MATCH = [
  { id: "salt", common: "ملح الطعام", sci: "كلوريد الصوديوم", f: "NaCl" },
  { id: "gyp", common: "الجبس", sci: "كبريتات الكالسيوم", f: "CaSO4" },
  { id: "lime", common: "الحجر الكلسي", sci: "كربونات الكالسيوم", f: "CaCO3" },
  { id: "quick", common: "الكلس الحي", sci: "أكسيد الكالسيوم", f: "CaO" },
  { id: "milk", common: "رائق الكلس", sci: "هيدروكسيد الكالسيوم", f: "Ca(OH)2" },
];
const PALETTE = ["CaCO3", "Ca(OH)2", "NaCl", "CaO", "CaSO4"];

function Matching() {
  const { record } = useProgress();
  const [active, setActive] = useState<string | null>(null);
  const [assign, setAssign] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  const used = Object.values(assign);
  const nameOf = (f: string) => MATCH.find((m) => m.f === f)!.sci;

  const place = (f: string) => {
    if (!active) return;
    setAssign((a) => {
      const copy = { ...a };
      for (const k of Object.keys(copy)) if (copy[k] === f) delete copy[k];
      copy[active] = f;
      return copy;
    });
    setChecked(false);
    setActive(null);
  };
  const verify = () => {
    setChecked(true);
    MATCH.forEach((m) => record(`q5-${m.id}`, assign[m.id] === m.f));
  };
  const allRight = MATCH.every((m) => assign[m.id] === m.f);

  return (
    <div className="rounded-2xl border border-leaf-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="mb-3"><Tag kind="book">السؤال الخامس · ص23</Tag></div>
      <p className="mb-4 text-[1.03rem] font-semibold leading-[1.9] text-leaf-950">ابحث عن الاسم العلمي لكلٍّ من المركّبات الآتية، ثم اكتب الصيغة الكيميائية لكلٍّ منها. <span className="text-[0.9rem] font-normal text-muted">(اختر الاسم الشائع ثم اختر الصيغة المناسبة)</span></p>
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="space-y-2.5">
          {MATCH.map((m) => {
            const f = assign[m.id];
            const ok = checked && f === m.f;
            const bad = checked && f && f !== m.f;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setActive((a) => (a === m.id ? null : m.id))}
                className={cn(
                  "flex w-full items-center justify-between gap-3 rounded-2xl border-2 px-4 py-2.5 text-start transition",
                  active === m.id ? "border-leaf-500 bg-leaf-100 shadow-soft" : "border-leaf-100 bg-leaf-50/40 hover:border-leaf-300",
                  ok && "!border-leaf-500 !bg-leaf-100",
                  bad && "shake !border-neg-400 !bg-neg-50"
                )}
              >
                <span className="text-[1.05rem] font-bold text-leaf-900">{m.common}</span>
                <span className="flex items-center gap-2">
                  {f ? (
                    <span className="rounded-lg bg-white px-3 py-1 ring-1 ring-leaf-200"><span className="tex-lg"><C f={f} /></span></span>
                  ) : (
                    <span className="rounded-lg border-2 border-dashed border-leaf-300 px-3 py-1 text-[0.85rem] text-muted">اختر الصيغة</span>
                  )}
                  {ok && <Check size={18} className="text-leaf-600" />}
                  {bad && <X size={18} className="text-neg-600" />}
                </span>
              </button>
            );
          })}
        </div>
        <div>
          <div className="mb-2 text-[0.92rem] font-semibold text-leaf-800">الصيغ المتاحة {active ? "— اضغط الصيغة المناسبة" : "— اختر أولًا الاسم الشائع"}</div>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {PALETTE.map((f) => (
              <button
                key={f}
                type="button"
                disabled={!active}
                onClick={() => place(f)}
                className={cn(
                  "rounded-2xl border-2 px-3 py-2 text-center transition disabled:opacity-60",
                  used.includes(f) ? "border-leaf-200 bg-leaf-50" : "border-leaf-100 bg-white",
                  active && "hover:-translate-y-0.5 hover:border-leaf-400"
                )}
              >
                <div className="tex-lg text-leaf-950"><C f={f} /></div>
                <div className="text-[0.82rem] text-muted">{nameOf(f)}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button type="button" className="btn btn-primary" disabled={Object.keys(assign).length < MATCH.length} onClick={verify}><Check size={16} /> تحقّق من الإجابات</button>
        <button type="button" className="btn btn-ghost" onClick={() => { setAssign({}); setChecked(false); setActive(null); }}><RotateCcw size={16} /> مسح</button>
        {checked && (allRight ? <span className="pop-in rounded-full bg-leaf-600 px-4 py-1.5 font-bold text-white">رائع! كل الإجابات صحيحة</span> : <span className="text-[0.95rem] text-neg-700">راجع الصفوف الحمراء: الاسم العلمي يُبنى من الجذر ثم الفلزّ، والصيغة من التكافؤات.</span>)}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   تحدّي الصيغة: أسئلة لا تنتهي، ثلاث محاولات
   ------------------------------------------------------------------------ */
const POOL_MAP: Record<string, string[]> = {
  Na: ["Cl", "Br", "OH", "NO3", "SO4", "CO3", "PO4", "S", "O"],
  K: ["Cl", "Br", "OH", "NO3", "SO4", "CO3", "PO4"],
  Ag: ["Cl", "Br", "NO3", "O", "S"],
  NH4: ["Cl", "NO3", "SO4", "CO3", "OH", "PO4"],
  Mg: ["Cl", "O", "OH", "SO4", "CO3", "NO3", "PO4"],
  Ca: ["Cl", "Br", "O", "OH", "NO3", "SO4", "CO3", "PO4", "CH3COO"],
  Zn: ["Cl", "O", "S", "NO3", "SO4", "CO3", "CH3COO", "OH"],
  Al: ["Cl", "O", "NO3", "SO4", "OH", "PO4"],
  Cu2: ["Cl", "O", "S", "NO3", "SO4", "CO3", "OH"],
  Cu1: ["Cl", "O", "Br", "S"],
  Fe2: ["Cl", "O", "S", "SO4", "OH", "CO3", "NO3"],
  Fe3: ["Cl", "O", "NO3", "SO4", "OH", "PO4"],
};
const POOL: Array<[string, string]> = Object.entries(POOL_MAP).flatMap(([c, list]) => list.map((a) => [c, a] as [string, string]));

const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const shuffle = <T,>(arr: T[]): T[] => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

type Q = { kind: "formula" | "name"; b: Built; options: string[]; answer: number };

function makeQuestion(): Q {
  const [c, a] = pick(POOL);
  const cat = sp(c);
  const an = sp(a);
  const b = buildCompound(cat, an);
  const kind = Math.random() < 0.5 ? "formula" : "name";

  if (kind === "formula") {
    const cands = new Set<string>();
    if (b.nc !== b.na) cands.add(`${partCe(cat, b.na)}${partCe(an, b.nc)}`);
    cands.add(`${cat.base}${an.base}`);
    cands.add(`${partCe(cat, b.a)}${partCe(an, b.b)}`);
    cands.add(`${partCe(cat, b.nc * 2)}${partCe(an, b.na * 2)}`);
    if (b.bracket) cands.add(`${cat.base}${b.nc > 1 ? b.nc : ""}${an.base}${b.na > 1 ? b.na : ""}`);
    cands.add(`${partCe(cat, b.nc + 1)}${partCe(an, b.na)}`);
    cands.delete(b.ce);
    let wrong = shuffle([...cands]).slice(0, 3);
    while (wrong.length < 3) {
      const r = buildCompound(sp(pick(POOL)[0]), sp(pick(POOL)[1])).ce;
      if (r !== b.ce && !wrong.includes(r)) wrong.push(r);
    }
    wrong = wrong.slice(0, 3);
    const options = shuffle([b.ce, ...wrong]);
    return { kind, b, options, answer: options.indexOf(b.ce) };
  }

  const metal = cat.ar + (cat.roman ? ` ${cat.roman}` : "");
  const cands = new Set<string>();
  cands.add(`${cat.ar}${cat.roman ? ` ${cat.roman}` : ""} ${an.ar}`);
  const otherAn = pick(ANIONS.filter((x) => x.id !== an.id));
  cands.add(`${otherAn.ar} ${metal}`);
  const otherCat = pick(CATIONS.filter((x) => x.ar !== cat.ar));
  cands.add(`${an.ar} ${otherCat.ar}${otherCat.roman ? ` ${otherCat.roman}` : ""}`);
  if (cat.multi) cands.add(`${an.ar} ${cat.ar} ${cat.roman === "II" ? "III" : cat.roman === "III" ? "II" : "II"}`);
  else cands.add(`${an.ar} ${cat.ar} II`);
  cands.add(`${an.ar} ${metal} ${b.na > 1 ? "اثنين" : "واحد"}`);
  cands.delete(b.name);
  const wrong = shuffle([...cands]).slice(0, 3);
  const options = shuffle([b.name, ...wrong]);
  return { kind, b, options, answer: options.indexOf(b.name) };
}

function Challenge() {
  const [q, setQ] = useState<Q>(() => makeQuestion());
  const [picked, setPicked] = useState<number | null>(null);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(0);
  const [round, setRound] = useState(1);

  const over = lives <= 0 && picked !== null;
  const answered = picked !== null;
  const right = picked === q.answer;

  const choose = (i: number) => {
    if (answered) return;
    setPicked(i);
    if (i === q.answer) {
      setScore((s) => s + 1);
      setStreak((s) => {
        const n = s + 1;
        setBest((b) => Math.max(b, n));
        return n;
      });
    } else {
      setLives((l) => l - 1);
      setStreak(0);
    }
  };
  const next = () => {
    setQ(makeQuestion());
    setPicked(null);
    setRound((r) => r + 1);
  };
  const restart = () => {
    setQ(makeQuestion());
    setPicked(null);
    setLives(3);
    setScore(0);
    setStreak(0);
    setRound(1);
  };

  return (
    <Lab title="تحدّي الصيغة: كم تصمد؟" hint="ثلاث محاولات، وأسئلة جديدة في كل مرة">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5" aria-label={`المحاولات المتبقية ${lives}`}>
          {[0, 1, 2].map((i) => (
            <Heart key={i} size={26} className={cn("transition", i < lives ? "fill-neg-500 text-neg-500" : "text-leaf-200")} />
          ))}
        </div>
        <div className="flex items-center gap-3 text-[0.92rem]">
          <span className="rounded-full bg-leaf-100 px-3 py-1 font-semibold text-leaf-800">النتيجة: <span className="num">{score}</span></span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sand-100 px-3 py-1 font-semibold text-sand-700"><Flame size={15} /> <span className="num">{streak}</span></span>
        </div>
      </div>

      {over ? (
        <div className="pop-in grid place-items-center gap-3 py-5 text-center">
          <div className="grid h-16 w-16 place-items-center rounded-full bg-leaf-600 text-white"><Trophy size={30} /></div>
          <div className="text-[1.35rem] font-bold text-leaf-900">انتهت المحاولات! أجبت <span className="num">{score}</span> إجابة صحيحة</div>
          <div className="text-muted">أطول سلسلة صحيحة: <span className="num font-bold">{best}</span></div>
          <div className="max-w-md rounded-xl bg-white p-3 text-[0.97rem] ring-1 ring-leaf-100">
            آخر سؤال: {q.kind === "formula" ? <>صيغة <b>{q.b.name}</b> هي <C f={q.b.ce} /></> : <>اسم <C f={q.b.ce} /> هو <b>{q.b.name}</b></>}
          </div>
          <button type="button" className="btn btn-primary" onClick={restart}><RotateCcw size={16} /> العب مجددًا</button>
        </div>
      ) : (
        <div key={round} className="fade-up">
          <div className="mb-3 rounded-2xl bg-gradient-to-br from-white to-leaf-50 p-5 text-center ring-1 ring-leaf-100">
            <div className="mb-1 text-[0.85rem] font-semibold text-muted">{q.kind === "formula" ? "ما صيغة هذا المركّب؟" : "ما اسم هذا المركّب؟"}</div>
            {q.kind === "formula" ? (
              <div className="text-[1.7rem] font-bold text-leaf-900">{q.b.name}</div>
            ) : (
              <div className="tex-xl text-leaf-950"><C f={q.b.ce} /></div>
            )}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {q.options.map((o, i) => {
              const isAns = i === q.answer;
              return (
                <button
                  key={`${round}-${i}`}
                  type="button"
                  disabled={answered && !isAns && i !== picked}
                  onClick={() => choose(i)}
                  className={cn(
                    "flex items-center justify-center rounded-2xl border-2 px-3 py-3.5 text-center transition",
                    !answered && "border-leaf-200 bg-white hover:-translate-y-0.5 hover:border-leaf-400 hover:bg-leaf-50",
                    answered && isAns && "border-leaf-500 bg-leaf-100",
                    answered && i === picked && !isAns && "shake border-neg-400 bg-neg-50",
                    answered && !isAns && i !== picked && "opacity-40"
                  )}
                >
                  {q.kind === "formula" ? <span className="tex-lg"><C f={o} /></span> : <span className="text-[1.15rem] font-bold text-leaf-900">{o}</span>}
                </button>
              );
            })}
          </div>
          {answered && (
            <div className={cn("fade-up mt-4 rounded-2xl p-4 ring-1", right ? "bg-leaf-50 ring-leaf-200" : "bg-neg-50 ring-neg-200")}>
              <div className={cn("mb-1 flex items-center gap-2 font-bold", right ? "text-leaf-700" : "text-neg-700")}>
                {right ? <Check size={18} /> : <X size={18} />} {right ? "إجابة صحيحة" : "إجابة خاطئة"}
              </div>
              <div className="text-[0.97rem] leading-[1.9]">
                <Rich>{`الأيون الموجب $ce:${q.b.cat.base}$ بتكافؤ $${q.b.a}$ والسالب $ce:${q.b.an.base}$ بتكافؤ $${q.b.b}$ ⇒ $ce:${q.b.ce}$ — ${q.b.name}.`}</Rich>
              </div>
              <MB t={q.b.checkTex} />
              {lives > 0 && <button type="button" className="btn btn-primary mt-2" onClick={next}>السؤال التالي</button>}
            </div>
          )}
        </div>
      )}
    </Lab>
  );
}

/* ---------------------------------------------------------------------------
   الصفحة
   ------------------------------------------------------------------------ */
export default function Quiz() {
  const { score, answered } = useProgress();
  const pct = answered ? Math.round((score / answered) * 100) : 0;
  return (
    <div className="space-y-9">
      <SectionTitle
        kicker="ص23 · أختبر نفسي"
        title="أسئلة الكتاب الخمسة بتغذية راجعة فورية"
        sub="أجب بنفسك أولًا، وستجد تعليل كل إجابة. ثم اختبر نفسك في تحدّي الصيغة اللانهائي."
        icon={<Trophy size={22} />}
      />

      <div className="flex flex-wrap items-center gap-4 rounded-2xl bg-gradient-to-l from-leaf-700 to-leaf-600 p-4 text-white shadow-lift">
        <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/30"><Trophy size={28} /></div>
        <div>
          <div className="text-[0.85rem] text-leaf-100">إنجازك حتى الآن (في كل التبويبات)</div>
          <div className="text-[1.25rem] font-bold">أصبت من المحاولة الأولى <span className="num">{score}</span> من <span className="num">{answered}</span> سؤالًا</div>
        </div>
        <div className="ms-auto min-w-[160px]">
          <div className="mb-1 flex justify-between text-[0.8rem]"><span>الدقّة</span><span className="num">{pct}%</span></div>
          <div className="h-2.5 overflow-hidden rounded-full bg-white/25"><div className="h-full rounded-full bg-white transition-all duration-700" style={{ width: `${pct}%` }} /></div>
        </div>
      </div>

      <div>
        <SubTitle>السؤال الأول: ضع (✓) أمام العبارة الصحيحة و(✗) أمام الغلط</SubTitle>
        <div className="grid gap-4 lg:grid-cols-2">
          {[
            { id: "b1-1", q: "رمز الصوديوم هو $ce:Na^+$.", ans: 1, ex: "عبارة خاطئة (✗). رمز ذرّة الصوديوم المتعادلة $ce:Na$؛ أما $ce:Na^+$ فهو **أيون** الصوديوم بعد فقد إلكترون. الشحنة تُكتب للأيون فقط.", hint: "هل الشحنة جزء من رمز الذرّة المتعادلة؟", s: "السؤال الأول (1) · ص23" },
            { id: "b1-2", q: "صيغة حمض الكبريت هي $ce:H2SO4$.", ans: 0, ex: "عبارة صحيحة (✓). ومعادلة تأيّنها $H_2SO_4\\rightarrow 2H^++SO_4^{2-}$ تؤكّدها: الجذر $SO_4^{2-}$ تكافؤه $2$ فيعادله $2$ من $H^+$.", hint: "قارن بمعادلة التأيّن في ص20.", s: "السؤال الأول (2) · ص23" },
            { id: "b1-3", q: "تكافؤ البوتاسيوم يساوي $3$.", ans: 1, ex: "عبارة خاطئة (✗). جدول ص20 يعطي البوتاسيوم $ce:K$ تكافؤًا $1$ لأنه يفقد إلكترونًا واحدًا. أما $3$ فهو تكافؤ الألمنيوم $ce:Al$.", hint: "ابحث عن $K$ في جدول التكافؤات.", s: "السؤال الأول (3) · ص23" },
            { id: "b1-4", q: "صيغة الماء هي $ce:H2O$.", ans: 0, ex: "عبارة صحيحة (✓). وهي جواب السؤال التمهيدي في ص18: أكسجين تكافؤه $2$ يرتبط بذرّتي هيدروجين تكافؤ كلٍّ منهما $1$.", hint: "تذكّر سؤال ص18.", s: "السؤال الأول (4) · ص23" },
          ].map((x) => (
            <MiniQuiz key={x.id} id={x.id} q={x.q} options={["صواب (✓)", "خطأ (✗)"]} answer={x.ans} explain={x.ex} hint={x.hint} source={x.s} />
          ))}
        </div>
      </div>

      <div>
        <SubTitle>السؤال الثاني: اختر الإجابة الصحيحة</SubTitle>
        <div className="grid gap-4 lg:grid-cols-2">
          <MiniQuiz
            id="b2-1"
            q="الصيغة $ce:CaCO3$ تسمّى:"
            options={["كربيتيد الكالسيوم.", "كبريتات الكالسيوم.", "كربون أكسيجين الكالسيوم.", "كربونات الكالسيوم."]}
            answer={3}
            explain="الصيغة تحوي أيون الكالسيوم $Ca^{2+}$ وجذر الكربونات $CO_3^{2-}$ (ص21)، فاسمها **كربونات الكالسيوم**. وكبريتات الكالسيوم فيها $SO_4$ لا $CO_3$."
            hint="حدّد الجذر السالب داخل الصيغة: $CO_3^{2-}$."
            source="السؤال الثاني (1) · ص23"
          />
          <MiniQuiz
            id="b2-2"
            q="الصيغة الكيميائية لأكسيد الزنك هي:"
            options={["$ce:ZnCO3$", "$ce:ZnO$", "$ce:ZnSO4$", "$ce:ZnCl2$"]}
            answer={1}
            explain="تكافؤ الزنك $2$ والأكسجين $2$، فتتعادل الشحنتان بذرّة من كلٍّ منهما: $ce:ZnO$ (مثل أكسيد الكالسيوم في ص22)."
            hint="كم ذرّة يلزم من كل عنصر إذا كان تكافؤاهما متساويين؟"
            source="السؤال الثاني (2) · ص23"
          />
        </div>
      </div>

      <div>
        <SubTitle>السؤال الثالث: اكتب صيغة كلٍّ من المركّبات الآتية</SubTitle>
        <p className="mb-3 text-[0.95rem] text-muted"><Rich>اكتب الصيغة بالأحرف اللاتينية والأرقام العادية؛ فالأرقام تُحوَّل إلى أُسّ سفلي تلقائيًا في المعاينة. مثال: $ce:Ca(OH)2$ تُكتب Ca(OH)2.</Rich></p>
        <div className="grid gap-4 lg:grid-cols-2">
          <FormulaWriter id="b3-1" name="كبريتات الكالسيوم" cat="Ca" an="SO4" source="السؤال الثالث (1) · ص23" />
          <FormulaWriter id="b3-2" name="أكسيد النحاس I" cat="Cu1" an="O" source="السؤال الثالث (2) · ص23" />
          <FormulaWriter id="b3-3" name="هيدروكسيد الصوديوم" cat="Na" an="OH" source="السؤال الثالث (3) · ص23" />
          <FormulaWriter id="b3-4" name="خَلّات الزنك" cat="Zn" an="CH3COO" source="السؤال الثالث (4) · ص23" />
        </div>
      </div>

      <div>
        <SubTitle>السؤال الرابع: اكتب اسم كلٍّ من المركّبات الآتية</SubTitle>
        <div className="grid gap-4 lg:grid-cols-2">
          <MiniQuiz id="b4-1" q="اسم المركّب $ce:FeO$:" options={["أكسيد الحديد II", "أكسيد الحديد III", "حديد أكسيد", "أكسيد الحديد"]} answer={0} explain="في $FeO$: $x+(-2)=0$ ⇒ $x=2$، فالحديد بتكافؤ $2$: **أكسيد الحديد II**. وللحديد تكافؤان فالرقم الروماني واجب." hint="احسب تكافؤ الحديد من التعادل." source="السؤال الرابع (1) · ص23" />
          <MiniQuiz id="b4-2" q="اسم المركّب $ce:Al(NO3)3$:" options={["نتريد الألمنيوم", "نترات الألمنيوم", "نترات الألمنيوم ثلاثة", "ألمنيوم نترات"]} answer={1} explain="الجذر $NO_3^-$ اسمه نترات ويُذكر أولًا ثم الألمنيوم. القوس والعدد $3$ لا يظهران في الاسم." hint="القوس لا يظهر في الاسم." source="السؤال الرابع (2) · ص23" />
          <MiniQuiz id="b4-3" q="اسم المركّب $ce:NH4Cl$:" options={["كلوريد الأمونيوم", "أمونيوم الكلور", "كلورات الأمونيوم", "كلوريد النتروجين"]} answer={0} explain="السالب هو الكلور $Cl^-$ ويسمّى كلوريد، والموجب جذر الأمونيوم $NH_4^+$: **كلوريد الأمونيوم**." hint="أيّ الجزأين سالب؟" source="السؤال الرابع (3) · ص23" />
          <MiniQuiz id="b4-4" q="اسم المركّب $ce:ZnSO4$:" options={["كبريتيد الزنك", "كبريتات الزنك", "كبريتات الزنك II", "كربونات الزنك"]} answer={1} explain="الجذر $SO_4^{2-}$ كبريتات، والزنك ذو تكافؤ واحد فلا رقم روماني: **كبريتات الزنك**." hint="الزنك تكافؤه $2$ فقط في الجدول." source="السؤال الرابع (4) · ص23" />
        </div>
      </div>

      <div>
        <SubTitle>السؤال الخامس: الأسماء الشائعة</SubTitle>
        <Matching />
      </div>

      <Challenge />

      <Callout tone="tip" title="نصيحة المعلّم قبل أي امتحان">
        <p><Rich>إذا أخطأت في صيغة، لا تحفظ الجواب؛ **أعد الحساب**: اكتب الأيونين بشحنتيهما، بادل التكافؤين، ثم تحقّق بالضرب والجمع حتى تحصل على $0$.</Rich></p>
      </Callout>
    </div>
  );
}
