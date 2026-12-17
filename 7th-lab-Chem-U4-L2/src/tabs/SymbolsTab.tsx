import { useMemo, useState } from "react";
import { CheckCircle2, Flame, RefreshCcw, Search, Table2, Type, XCircle } from "lucide-react";
import { cn } from "@/utils/cn";
import { F, M, Ltr } from "@/components/ui/M";
import { Callout, Pill, Segmented, SubTitle, TabHeader, Verdict } from "@/components/ui/common";
import { AtomBall } from "@/components/ui/AtomDefs";
import { BOOK_TABLE, ELEMENTS, EL, inkOf } from "@/data/elements";
import { ELEMENTS_118, SYMBOL_MAP, type Category } from "@/data/periodic";
import { coloredTex, parseFormula, nameOfSymbol } from "@/data/chem";
import { useProgress } from "@/context/progress";

/* ------------------------------------------------------------------ */
/*  قاعدة كتابة الرمز                                                   */
/* ------------------------------------------------------------------ */
function RuleCard() {
  const ex = [
    { s: "C", n: "كربون" }, { s: "Cl", n: "كلور" }, { s: "Ca", n: "كالسيوم" }, { s: "Cu", n: "نحاس" },
  ];
  return (
    <div className="card bg-gradient-to-br from-forest-50 to-white">
      <div className="eyebrow">القاعدة</div>
      <h3 className="mt-2 text-2xl font-bold text-forest-800">الرمز الكيميائي اختصار يدلّ على العنصر</h3>
      <div className="mt-4 grid gap-5 md:grid-cols-[1.1fr_1fr]">
        <div className="space-y-3">
          <p className="prose-ar !mt-0 text-lg">
            يُكتب الحرف الأول <b className="rounded-lg bg-forest-600 px-2 py-0.5 text-white">كبيراً</b>، وإذا وُجد حرف ثانٍ يُكتب <b className="rounded-lg bg-clay px-2 py-0.5 text-white">صغيراً</b>.
          </p>
          <Callout kind="warn" title="حالة الحرف تغيّر المعنى!">
            <F f="C" /> يدلّ على الكربون، و<F f="Cl" /> يدلّ على الكلور، و<F f="Ca" /> على الكالسيوم. لا تهمل حالة الحرف أبداً.
          </Callout>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {ex.map((x) => (
            <div key={x.s} className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-forest-100">
              <div dir="ltr" className="font-math text-4xl font-bold">
                <span className="text-forest-600">{x.s[0]}</span>
                <span className="text-clay">{x.s.slice(1)}</span>
              </div>
              <div className="text-sm font-bold text-forest-800">{x.n}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  جدول الكتاب: بطاقات قابلة للقلب                                    */
/* ------------------------------------------------------------------ */
function BookCards() {
  const [filter, setFilter] = useState<"all" | "latin" | "english">("all");
  const [flipped, setFlipped] = useState<Set<string>>(new Set());
  const list = BOOK_TABLE.filter((e) => filter === "all" || e.origin === filter);
  const toggle = (s: string) =>
    setFlipped((f) => {
      const n = new Set(f);
      if (n.has(s)) n.delete(s); else n.add(s);
      return n;
    });
  return (
    <div className="card">
      <SubTitle icon={<Type size={18} />}>جدول رموز الكتاب (ستة عشر عنصراً)</SubTitle>
      <p className="prose-ar !mt-0">اقلب كلّ بطاقة لترى الرمز واسم الكتاب. لاحظ أنّ بعض الرموز <b>لا تشبه</b> الاسم العربي ولا الإنكليزي!</p>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <Segmented
          value={filter}
          onChange={setFilter}
          options={[{ v: "all", label: "الكل (16)" }, { v: "latin", label: "أصل لاتيني (8)" }, { v: "english", label: "من الاسم الإنكليزي (8)" }]}
        />
        <button className="btn !py-1.5" onClick={() => setFlipped(flipped.size ? new Set() : new Set(list.map((e) => e.sym)))}>
          <RefreshCcw size={15} /> {flipped.size ? "أعد القلب" : "اقلب الكل"}
        </button>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {list.map((e) => {
          const on = flipped.has(e.sym);
          return (
            <div key={e.sym} className="flip-scene h-52">
              <button
                onClick={() => toggle(e.sym)}
                aria-pressed={on}
                aria-label={`بطاقة ${e.ar}`}
                className={cn("flip-card h-full w-full cursor-pointer text-start", on && "flipped")}
              >
                <div className="flip-face grid place-items-center rounded-3xl border border-forest-100 bg-gradient-to-b from-white to-forest-50 p-3 text-center shadow-md">
                  <div>
                    <svg viewBox="0 0 80 80" className="mx-auto h-20 w-20" aria-hidden="true">
                      <AtomBall cx={40} cy={40} r={14 + e.rBall * 20} sym={e.sym} />
                    </svg>
                    <div className="text-xl font-bold text-forest-900">{e.ar}</div>
                    <div className="mt-1 text-xs font-semibold text-forest-500">اضغط لتعرف رمزه</div>
                  </div>
                </div>
                <div className="flip-face flip-back flex flex-col items-center justify-center rounded-3xl border border-forest-600 bg-gradient-to-b from-forest-700 to-forest-900 p-3 text-center text-white shadow-md">
                  <div className="font-math text-6xl font-bold leading-none" dir="ltr">
                    <span>{e.sym[0]}</span>
                    <span className="text-[#ffb58f]">{e.sym.slice(1)}</span>
                  </div>
                  <Ltr className="mt-1 text-base font-semibold italic text-forest-100">{e.bookName}</Ltr>
                  <Pill tone={e.origin === "latin" ? "sand" : "sky"} className="mt-1.5">{e.origin === "latin" ? "أصل لاتيني" : "من الاسم الإنكليزي"}</Pill>
                  <p className="mt-1.5 line-clamp-3 text-[11.5px] leading-5 text-forest-100/95">{e.fact}</p>
                </div>
              </button>
            </div>
          );
        })}
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <Callout kind="info" title="لماذا Na للصوديوم؟">
          لأنّ اسمه اللاتيني <Ltr>Natrium</Ltr>. وكذلك <F f="K" /> من <Ltr>Kalium</Ltr>، و<F f="Fe" /> من <Ltr>Ferrum</Ltr>، و<F f="Au" /> من <Ltr>Aurum</Ltr>… ثمانية رموز تعود إلى أسماء لاتينية.
        </Callout>
        <Callout kind="book" title="تصحيح علمي من المنهاج المعتمد">
          كُتب اسم النحاس في الصفحة 136 بصورة غير صحيحة؛ <b>الصواب</b> <Ltr>Cuprum</Ltr>. وذكر الكتاب تسمية 112 عنصراً، وهي معلومة تاريخية لا تعبّر عن الوضع الراهن؛ فالمعروف اليوم <b>118</b> عنصراً.
        </Callout>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  تحدّي الرموز                                                         */
/* ------------------------------------------------------------------ */
type Q = { target: string; options: string[] };
const POOL = ELEMENTS.map((e) => e.sym);
const shuffle = <T,>(a: T[]) => {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
};
function makeQ(mode: "s2n" | "n2s", prev?: string): Q {
  const cands = POOL.filter((s) => s !== prev);
  const target = cands[Math.floor(Math.random() * cands.length)];
  let others = POOL.filter((s) => s !== target);
  if (mode === "n2s") {
    // مشتّتات تشبه الصحيح (الحرف الأول نفسه) أولاً
    const similar = others.filter((s) => s[0] === target[0]);
    const rest = shuffle(others.filter((s) => s[0] !== target[0]));
    others = [...shuffle(similar), ...rest];
  } else others = shuffle(others);
  return { target, options: shuffle([target, ...others.slice(0, 3)]) };
}

function MatchGame() {
  const { mark } = useProgress();
  const [mode, setMode] = useState<"s2n" | "n2s">("n2s");
  const [q, setQ] = useState<Q>(() => makeQ("n2s"));
  const [ans, setAns] = useState<string | null>(null);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(0);
  const [score, setScore] = useState({ ok: 0, total: 0 });

  const target = EL.get(q.target)!;
  const answer = (s: string) => {
    if (ans) return;
    setAns(s);
    const ok = s === q.target;
    setScore((x) => ({ ok: x.ok + (ok ? 1 : 0), total: x.total + 1 }));
    if (ok) {
      const ns = streak + 1;
      setStreak(ns);
      setBest((b) => Math.max(b, ns));
      if (ns >= 5) mark("symbols");
    } else setStreak(0);
  };
  const next = () => { setQ(makeQ(mode, q.target)); setAns(null); };
  const changeMode = (m: "s2n" | "n2s") => { setMode(m); setQ(makeQ(m)); setAns(null); };

  return (
    <div className="card">
      <SubTitle icon={<Flame size={18} />}>تحدّي الرموز</SubTitle>
      <div className="flex flex-wrap items-center gap-3">
        <Segmented value={mode} onChange={changeMode} options={[{ v: "n2s", label: "اسم ← رمز" }, { v: "s2n", label: "رمز ← اسم" }]} />
        <div className="ms-auto flex flex-wrap gap-2">
          <Pill tone="clay"><Flame size={13} /> تتابع: <span className="num">{streak}</span></Pill>
          <Pill tone="sand">أفضل: <span className="num">{best}</span></Pill>
          <Pill tone="green"><span className="num">{score.ok}</span> / <span className="num">{score.total}</span></Pill>
        </div>
      </div>
      <div className="mt-4 grid items-center gap-5 md:grid-cols-[auto_1fr]">
        <div className="mx-auto grid h-44 w-56 place-items-center rounded-3xl bg-gradient-to-br from-forest-700 to-forest-900 p-4 text-center text-white shadow-xl">
          {mode === "n2s" ? (
            <div>
              <svg viewBox="0 0 80 80" className="mx-auto h-16 w-16" aria-hidden="true"><AtomBall cx={40} cy={40} r={14 + target.rBall * 20} sym={target.sym} /></svg>
              <div className="text-3xl font-bold">{target.ar}</div>
              <div className="text-sm text-forest-200">ما رمزه؟</div>
            </div>
          ) : (
            <div>
              <div className="font-math text-7xl font-bold" dir="ltr">{target.sym}</div>
              <div className="text-sm text-forest-200">أيّ عنصر يمثّل هذا الرمز؟</div>
            </div>
          )}
        </div>
        <div className="grid grid-cols-2 gap-3">
          {q.options.map((s) => {
            const e = EL.get(s)!;
            const isT = s === q.target;
            const chosen = ans === s;
            return (
              <button
                key={s}
                onClick={() => answer(s)}
                disabled={!!ans}
                className={cn(
                  "min-h-16 cursor-pointer rounded-2xl border-2 px-3 py-3 text-2xl font-bold transition disabled:cursor-default",
                  !ans && "border-forest-100 bg-white hover:-translate-y-0.5 hover:border-forest-400 hover:shadow-md",
                  ans && isT && "border-forest-500 bg-forest-100 text-forest-900",
                  ans && chosen && !isT && "shake border-clay bg-clay/10 text-[#8a3d1f]",
                  ans && !chosen && !isT && "border-forest-100 bg-white opacity-50"
                )}
              >
                {mode === "n2s" ? <M t={`\\mathrm{${s}}`} size="big" /> : e.ar}
              </button>
            );
          })}
        </div>
      </div>
      <div className="mt-3 min-h-14" aria-live="polite">
        {ans && (
          <div className="flex flex-wrap items-center gap-3">
            <Verdict ok={ans === q.target}>
              {ans === q.target ? "صحيح! " : "ليست هذه. "}
              <b>{target.ar}</b> رمزه <M t={`\\mathrm{${target.sym}}`} />
              {target.bookName ? <> (<Ltr>{target.bookName}</Ltr>)</> : null}.
            </Verdict>
            <button className="btn-primary" onClick={next}>السؤال التالي</button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  رمز أم صيغة؟                                                         */
/* ------------------------------------------------------------------ */
const CASES = ["Co", "CO", "No", "NO", "Cl", "CL", "cl", "Ca", "CA", "O", "O2", "H2O"];

function CaseLab() {
  const [txt, setTxt] = useState("Co");
  const s = txt.trim();
  const isSym = /^[A-Z][a-z]?$/.test(s) && SYMBOL_MAP.has(s);
  const p = useMemo(() => parseFormula(s), [s]);
  return (
    <div className="card">
      <SubTitle icon={<Search size={18} />}>رمز عنصر أم صيغة مركّب؟ حالة الحرف تحسم</SubTitle>
      <p className="prose-ar !mt-0">
        <F f="Co" /> عنصر الكوبالت، بينما <F f="CO" /> مركّب أحادي أكسيد الكربون. الفرق: حرف صغير! جرّب الأمثلة أو اكتب بنفسك:
      </p>
      <div className="mt-3 grid gap-5 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <input
            dir="ltr" value={txt} onChange={(e) => setTxt(e.target.value)} spellCheck={false}
            className="num block w-full rounded-2xl border-2 border-forest-200 bg-white px-4 py-3 text-center text-3xl font-bold tracking-widest outline-none transition focus:border-forest-500 focus:ring-4 focus:ring-forest-100"
            aria-label="اكتب رمزاً أو صيغة"
          />
          <div className="mt-3 flex flex-wrap gap-1.5" dir="ltr">
            {CASES.map((c) => (
              <button key={c} onClick={() => setTxt(c)} className={cn("chip num !px-3 !py-1 font-math", txt === c && "chip-on")}>{c}</button>
            ))}
          </div>
        </div>
        <div className="min-h-40 rounded-3xl bg-forest-50 p-4 ring-1 ring-forest-100" aria-live="polite">
          {isSym ? (
            <div className="fade-in space-y-2 text-center">
              <Pill tone="green">رمز عنصر</Pill>
              <M block size="huge" t={`\\mathrm{${s}}`} />
              <div className="text-xl font-bold text-forest-800">{nameOfSymbol(s)}</div>
              <div className="text-sm text-forest-600">ذرّة واحدة من نوع واحد ← عنصر</div>
            </div>
          ) : p.ok ? (
            <div className="fade-in space-y-2 text-center">
              <Pill tone={p.kinds === 1 ? "green" : "clay"}>{p.kinds === 1 ? "صيغة جزيء عنصر" : "صيغة مركّب"}</Pill>
              <M block size="huge" t={coloredTex(p.nodes, inkOf)} />
              <div className="text-[15px] font-semibold text-forest-800">
                {p.order.map((x) => `${nameOfSymbol(x)} (${p.counts[x]})`).join(" + ")}
              </div>
              <div className="text-sm text-forest-600">
                {p.kinds === 1 ? "نوع واحد من الذرّات ← عنصر" : `${p.kinds === 2 ? "نوعان" : p.kinds + " أنواع"} من الذرّات ← مركّب`}
              </div>
              {/^[A-Z]{2}$/.test(s) && SYMBOL_MAP.has(s[0] + s[1].toLowerCase()) && (
                <div className="mx-auto w-fit rounded-xl bg-sand px-3 py-1.5 text-sm font-semibold text-[#7a5f1a]">
                  لو كان الحرف الثاني صغيراً <M t={`\\mathrm{${s[0]}${s[1].toLowerCase()}}`} /> لصار رمز <b>{nameOfSymbol(s[0] + s[1].toLowerCase())}</b>.
                </div>
              )}
            </div>
          ) : (
            <div className="fade-in">
              <Verdict ok={false}>{p.error}</Verdict>
              <p className="mt-2 text-sm text-forest-600">تذكّر: حرف كبير أولاً، ثم حرف صغير اختياري. مثلاً <F f="Cl" /> وليس <Ltr>CL</Ltr> أو <Ltr>cl</Ltr>.</p>
            </div>
          )}
        </div>
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {[
          { f: "O", t: "رمز", d: "ذرّة أكسجين (رمز العنصر)", tone: "bg-forest-100" },
          { f: "O2", t: "صيغة عنصر", d: "جزيء من ذرّتي أكسجين", tone: "bg-sky/20" },
          { f: "H2O", t: "صيغة مركّب", d: "جزيء من ذرّتي هيدروجين وذرّة أكسجين", tone: "bg-clay/15" },
        ].map((x) => (
          <div key={x.f} className={cn("rounded-2xl p-4 text-center", x.tone)}>
            <F f={x.f} size="huge" />
            <div className="mt-1 font-bold text-forest-800">{x.t}</div>
            <div className="text-sm text-forest-700">{x.d}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  الجدول الدوري (نظرة أولى — إثراء)                                    */
/* ------------------------------------------------------------------ */
const CAT: Record<Category, { bg: string; label: string }> = {
  metal: { bg: "#d4e9dc", label: "فلزات" },
  nonmetal: { bg: "#f5e6b6", label: "لا فلزات" },
  metalloid: { bg: "#c9e6ee", label: "أشباه فلزات" },
  noble: { bg: "#e3dbf6", label: "غازات نبيلة" },
};
const BOOK_SET = new Set(BOOK_TABLE.map((e) => e.sym));
const LESSON_SET = new Set(ELEMENTS.map((e) => e.sym));

function PeriodicPreview() {
  const [sel, setSel] = useState<string>("Cu");
  const [letter, setLetter] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const letters = useMemo(() => [...new Set(ELEMENTS_118.map((e) => e.sym[0]))].sort(), []);
  const match = (e: (typeof ELEMENTS_118)[number]) => {
    if (letter) return e.sym[0] === letter;
    const t = q.trim();
    if (!t) return true;
    return e.sym.toLowerCase().startsWith(t.toLowerCase()) || e.ar.includes(t);
  };
  const active = letter || q.trim();
  const list = ELEMENTS_118.filter(match);
  const cur = SYMBOL_MAP.get(sel)!;
  const vis = EL.get(sel);

  return (
    <div className="card">
      <SubTitle icon={<Table2 size={18} />}>نظرة أولى على الجدول الدوري <Pill tone="plum">إثراء</Pill></SubTitle>
      <p className="prose-ar !mt-0">
        جُمعت رموز العناصر المعروفة كلّها (<span className="num">118</span> عنصراً) في جدول واحد، ستدرسه لاحقاً بالتفصيل. هنا فقط نبحث عن رموزنا: المضيئة بالإطار هي عناصر درسنا.
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <label className="relative">
          <Search size={16} className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-forest-400" />
          <input
            value={q}
            onChange={(e) => { setQ(e.target.value); setLetter(null); }}
            placeholder="ابحث بالاسم أو بالرمز…"
            className="w-56 rounded-xl border border-forest-200 bg-white py-2 pe-3 ps-9 text-sm outline-none focus:border-forest-500 focus:ring-2 focus:ring-forest-100"
            aria-label="بحث في العناصر"
          />
        </label>
        <div className="flex flex-wrap gap-1" dir="ltr">
          {letters.map((l) => (
            <button key={l} onClick={() => { setLetter(letter === l ? null : l); setQ(""); }} className={cn("num h-8 w-8 cursor-pointer rounded-lg border text-sm font-bold transition", letter === l ? "border-forest-600 bg-forest-600 text-white" : "border-forest-100 bg-white text-forest-800 hover:border-forest-400")}>{l}</button>
          ))}
        </div>
      </div>
      {active && (
        <div className="mt-2 text-sm text-forest-700">
          {list.length} عنصراً: {list.slice(0, 14).map((e) => e.sym).join("، ")}{list.length > 14 ? "…" : ""}
          {letter && letter.length === 1 && <span className="font-semibold"> — لهذا نحتاج حرفاً ثانياً صغيراً للتمييز بينها!</span>}
        </div>
      )}

      <div className="mt-3 grid gap-4 xl:grid-cols-[1fr_230px]">
        <div className="scroll-thin overflow-x-auto rounded-2xl bg-white p-2 ring-1 ring-forest-100">
          <div
            dir="ltr"
            className="grid min-w-[760px] gap-[3px]"
            style={{ gridTemplateColumns: "repeat(18, minmax(0, 1fr))", gridTemplateRows: "repeat(7, auto) 8px repeat(2, auto)" }}
          >
            {ELEMENTS_118.map((e) => {
              const row = e.row <= 7 ? e.row : e.row + 1;
              const on = match(e);
              const inBook = BOOK_SET.has(e.sym);
              const inLesson = !inBook && LESSON_SET.has(e.sym);
              return (
                <button
                  key={e.z}
                  onClick={() => setSel(e.sym)}
                  title={`${e.ar} (${e.sym})`}
                  style={{ gridColumn: e.col, gridRow: row, background: CAT[e.cat].bg }}
                  className={cn(
                    "relative flex aspect-square cursor-pointer flex-col items-center justify-center rounded-md border transition hover:z-10 hover:scale-125 hover:shadow-lg",
                    !on && "opacity-25",
                    sel === e.sym ? "border-forest-900 ring-2 ring-forest-900" : "border-black/5",
                    inBook && "!border-clay ring-2 ring-clay/70",
                    inLesson && "!border-forest-600 ring-2 ring-forest-500/60"
                  )}
                >
                  <span className="font-math text-[8px] leading-none text-forest-700/80">{e.z}</span>
                  <span className="font-math text-[13px] font-bold leading-tight text-forest-950">{e.sym}</span>
                </button>
              );
            })}
          </div>
        </div>
        <div className="space-y-3">
          <div className="rounded-2xl bg-gradient-to-b from-forest-800 to-forest-950 p-4 text-center text-white">
            <div className="text-xs font-bold text-forest-200">العدد الذرّي <span className="num">{cur.z}</span></div>
            <div className="font-math text-6xl font-bold" dir="ltr">{cur.sym}</div>
            <div className="text-xl font-bold">{cur.ar}</div>
            <Pill tone="green" className="mt-1">{CAT[cur.cat].label}</Pill>
            {vis?.bookName && <div className="mt-1 text-sm text-forest-100"><Ltr>{vis.bookName}</Ltr></div>}
            {vis && <p className="mt-2 text-xs leading-5 text-forest-100/90">{vis.fact}</p>}
          </div>
          <div className="rounded-2xl bg-white p-3 text-xs ring-1 ring-forest-100">
            <div className="mb-1.5 font-bold text-forest-700">مفتاح الألوان</div>
            <div className="grid grid-cols-2 gap-1.5">
              {(Object.keys(CAT) as Category[]).map((k) => (
                <span key={k} className="inline-flex items-center gap-1.5"><i className="h-3.5 w-3.5 rounded" style={{ background: CAT[k].bg }} />{CAT[k].label}</span>
              ))}
            </div>
            <div className="mt-2 flex flex-col gap-1">
              <span className="inline-flex items-center gap-1.5"><i className="h-3.5 w-3.5 rounded ring-2 ring-clay/80" /> جدول الكتاب (16)</span>
              <span className="inline-flex items-center gap-1.5"><i className="h-3.5 w-3.5 rounded ring-2 ring-forest-500/70" /> عناصر أخرى في الدرس</span>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-3 flex items-start gap-2 text-sm text-forest-700">
        {BOOK_SET.has(sel) || LESSON_SET.has(sel) ? <CheckCircle2 size={18} className="mt-1.5 text-forest-500" /> : <XCircle size={18} className="mt-1.5 text-forest-300" />}
        <span>{BOOK_SET.has(sel) || LESSON_SET.has(sel) ? "هذا العنصر مذكور في درسنا." : "هذا العنصر غير مذكور في درسنا، لكنّه موجود في الجدول."}</span>
      </div>
    </div>
  );
}

export default function SymbolsTab() {
  return (
    <div className="space-y-6">
      <TabHeader icon={<Table2 size={30} />} eyebrow="الرموز الكيميائية" title="لغة الكيميائيين: الرموز" page="136">
        <p>لكل عنصر رمز اختصاري متّفق عليه في العالم كلّه. نتعلّم قاعدة كتابته، ونفرّق بين <b>رمز العنصر</b> و<b>صيغة المركّب</b>.</p>
      </TabHeader>
      <RuleCard />
      <BookCards />
      <MatchGame />
      <CaseLab />
      <PeriodicPreview />
    </div>
  );
}
