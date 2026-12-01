import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRightLeft, Check, Eraser, FlipHorizontal2, PenLine, Play, RotateCcw, Sparkles, Volume2 } from "lucide-react";
import { cn } from "@/utils/cn";
import { useLab } from "@/state";
import { BookQuote, BookTag, Btn, Callout, Card, Chem, EnrichTag, EqArrow, EqPlus, EqTerm, Feedback, H3, Num, SectionHead, Segmented, Tag, WordEq } from "@/components/ui";

/* ---------------------------------------------------------------- تشريح المعادلة */

const PARTS: { id: string; kind: "r" | "plus" | "arrow" | "p"; word: string; info: ReactNode; say: string }[] = [
  { id: "r1", kind: "r", word: "المغنزيوم", info: "مادة متفاعلة (من مواد البداية). تُكتب قبل السهم.", say: "المغنزيوم" },
  { id: "plus", kind: "plus", word: "+", info: "علامة (+) بين المتفاعلات تعني: «يتفاعل مع».", say: "يتفاعل مع" },
  { id: "r2", kind: "r", word: "الأكسجين", info: "مادة متفاعلة ثانية — الغاز الذي ساعد على الاحتراق.", say: "الأكسجين" },
  { id: "arrow", kind: "arrow", word: "→", info: "السهم يعني: «يعطي / ينتج عنه». فوقه شرط التفاعل «تسخين»، واتجاهه دائماً من اليسار إلى اليمين.", say: "بالتسخين ينتج" },
  { id: "p1", kind: "p", word: "أكسيد المغنزيوم", info: "مادة ناتجة: مادة جديدة تكوّنت بعد التفاعل. تُكتب بعد السهم.", say: "أكسيد المغنزيوم" },
];

function Anatomy() {
  const [sel, setSel] = useState("arrow");
  const [reading, setReading] = useState(-1);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const read = () => {
    if (timer.current) clearInterval(timer.current);
    let i = 0;
    setReading(0);
    setSel(PARTS[0].id);
    timer.current = setInterval(() => {
      i += 1;
      if (i >= PARTS.length) {
        if (timer.current) clearInterval(timer.current);
        setReading(-1);
        return;
      }
      setReading(i);
      setSel(PARTS[i].id);
    }, 1100);
  };
  useEffect(
    () => () => {
      if (timer.current) clearInterval(timer.current);
    },
    [],
  );

  const part = PARTS.find((p) => p.id === sel)!;
  const wrap = (id: string, node: ReactNode, label: string) => (
    <button
      key={id}
      onClick={() => setSel(id)}
      aria-label={label}
      className={cn(
        "rounded-2xl p-1 transition",
        sel === id ? "bg-white shadow-lg ring-2 ring-sun-400" : "hover:bg-white/70",
        reading >= 0 && PARTS[reading].id === id && "scale-110",
      )}
    >
      {node}
    </button>
  );

  return (
    <Card>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <H3 icon={PenLine}>تشريح المعادلة اللفظية</H3>
        <BookTag p="25" label="مخطط الكتاب" />
      </div>
      <p className="mb-4 text-muted">اضغط على أي جزء من المعادلة لتعرف دوره، أو اضغط «اقرأ المعادلة» لتسمعها مقروءة جزءاً جزءاً.</p>
      <div className="rounded-3xl bg-gradient-to-b from-leaf-50 to-white p-5 ring-1 ring-leaf-100">
        <div dir="ltr" className="flex flex-wrap items-start justify-center gap-1">
          {wrap("r1", <EqTerm tone="reactant" role="مادة متفاعلة">المغنزيوم</EqTerm>, "المغنزيوم")}
          {wrap("plus", <EqPlus />, "علامة الجمع")}
          {wrap("r2", <EqTerm tone="reactant" role="مادة متفاعلة">الأكسجين</EqTerm>, "الأكسجين")}
          {wrap("arrow", <EqArrow condition="تسخين" />, "السهم")}
          {wrap("p1", <EqTerm tone="product" role="مادة ناتجة">أكسيد المغنزيوم</EqTerm>, "أكسيد المغنزيوم")}
        </div>
        <div className="mt-4 grid items-center gap-4 md:grid-cols-[1fr_auto]">
          <div className="animate-pop rounded-2xl bg-white p-4 ring-1 ring-leaf-100" key={sel}>
            <p className="mb-1 text-sm font-bold text-sun-700">ما دوره؟</p>
            <p className="text-lg leading-9 text-ink">{part.info}</p>
          </div>
          <Btn variant="sun" onClick={read}>
            <Volume2 size={17} /> اقرأ المعادلة
          </Btn>
        </div>
        <p className="mt-4 rounded-2xl bg-leaf-700 p-3 text-center text-lg font-semibold leading-9 text-white">
          «المغنزيوم يتفاعل مع الأكسجين بالتسخين فينتج أكسيد المغنزيوم»
        </p>
      </div>
    </Card>
  );
}

/* ---------------------------------------------------------------- الاتجاه */

function Direction() {
  const [flip, setFlip] = useState(false);
  return (
    <Card>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <H3 icon={FlipHorizontal2}>لماذا يُكتب السهم دائماً نحو اليمين؟</H3>
        <EnrichTag />
      </div>
      <p className="mb-4 leading-8 text-muted">
        معادلات الكيمياء تُكتب وتُقرأ <b>من اليسار إلى اليمين</b> في العالم كله، حتى داخل كتاب عربي. والسبب أن اتجاه السهم هو الذي يحدّد{" "}
        <b>من البداية ومن النهاية</b>. اقلب المعادلة وراقب كيف ينقلب المعنى!
      </p>
      <div className="rounded-3xl bg-gradient-to-b from-leaf-50 to-white p-5 ring-1 ring-leaf-100">
        <div key={String(flip)} className="animate-pop">
          {!flip ? (
            <WordEq reactants={["المغنزيوم", "الأكسجين"]} products={["أكسيد المغنزيوم"]} condition="تسخين" />
          ) : (
            <WordEq reactants={["أكسيد المغنزيوم"]} products={["المغنزيوم", "الأكسجين"]} condition="تسخين" />
          )}
        </div>
        <div className={cn("mt-3 rounded-2xl p-3 text-center font-semibold leading-8", flip ? "bg-clay-50 text-clay-800" : "bg-leaf-100 text-leaf-900")}>
          {!flip
            ? "تُقرأ: المغنزيوم + الأكسجين يعطيان أكسيد المغنزيوم — وهذا ما شاهدناه في التجربة."
            : "تُقرأ الآن: أكسيد المغنزيوم يعطي المغنزيوم والأكسجين — وهذا عكس ما حصل! (قراءة مقلوبة تغيّر القصة)"}
        </div>
        <div className="mt-3 flex justify-center">
          <Btn variant={flip ? "warn" : "primary"} onClick={() => setFlip((f) => !f)}>
            <FlipHorizontal2 size={17} /> {flip ? "أعد الاتجاه الصحيح" : "اقلب المعادلة"}
          </Btn>
        </div>
      </div>
      <Callout tone="tip" title="حيلة للتذكّر" className="mt-4">
        اقرأ المعادلة كأنها قصة إنجليزية: تبدأ من اليسار. <b>ما قبل السهم هو البداية</b>، وما بعده هو النهاية. السهم يشير دائماً إلى المواد الجديدة.
      </Callout>
    </Card>
  );
}

/* ---------------------------------------------------------------- منشئ المعادلات */

interface Scn {
  id: string;
  page: string;
  text: string;
  r: string[];
  p: string[];
  cond?: string;
  bank: string[];
  book?: boolean;
}
const SCNS: Scn[] = [
  { id: "mg", page: "25", text: "تفاعل احتراق المغنزيوم في الأكسجين بالتسخين.", r: ["المغنزيوم", "الأكسجين"], p: ["أكسيد المغنزيوم"], cond: "تسخين", bank: ["الماء", "الأكسجين", "كبريتيد المغنزيوم", "المغنزيوم", "أكسيد المغنزيوم"], book: true },
  { id: "fe", page: "26", text: "أكتب معادلة لفظية تعبّر عن تفاعل الحديد مع الكبريت وينتج عنه كبريتيد الحديد II.", r: ["الحديد", "الكبريت"], p: ["كبريتيد الحديد II"], bank: ["أكسيد الحديد", "الكبريت", "كبريتيد الحديد II", "الأكسجين", "الحديد"], book: true },
  { id: "h2o", page: "26", text: "أكتب معادلة لفظية تعبّر عن تكوّن الماء من تفاعل غازي الهيدروجين والأكسجين.", r: ["الهيدروجين", "الأكسجين"], p: ["الماء"], bank: ["الآزوت", "الماء", "الأكسجين", "ثنائي أكسيد الكربون", "الهيدروجين"], book: true },
  { id: "c", page: "28", text: "احتراق الكربون بالأكسجين وانطلاق غاز ثنائي أكسيد الكربون.", r: ["الكربون", "الأكسجين"], p: ["ثنائي أكسيد الكربون"], bank: ["أحادي أكسيد الكربون", "الكربون", "الماء", "ثنائي أكسيد الكربون", "الأكسجين"], book: true },
  { id: "n", page: "28", text: "تفاعل الهدروجين مع الآزوت وتكوّن النشادر.", r: ["الهدروجين", "الآزوت"], p: ["النشادر"], bank: ["الماء", "الآزوت", "النشادر", "الهدروجين", "الأكسجين"], book: true },
  { id: "zno", page: "28", text: "تفاعل الزنك مع الأكسجين وتشكّل أكسيد الزنك.", r: ["الزنك", "الأكسجين"], p: ["أكسيد الزنك"], bank: ["كبريتيد الزنك", "الزنك", "الكبريت", "أكسيد الزنك", "الأكسجين"], book: true },
  { id: "zns", page: "28", text: "تفاعل الزنك مع الكبريت، فماذا ينتج؟", r: ["الزنك", "الكبريت"], p: ["كبريتيد الزنك"], bank: ["أكسيد الزنك", "الكبريت", "كبريتيد الزنك", "الأكسجين", "الزنك"], book: true },
  { id: "bu", page: "إثراء", text: "الاحتراق التام لغاز البوتان (الغاز المنزلي) بوفرة الأكسجين: ما النواتج؟", r: ["البوتان", "الأكسجين"], p: ["ثنائي أكسيد الكربون", "الماء"], bank: ["أحادي أكسيد الكربون", "الماء", "البوتان", "الكربون (السخام)", "الأكسجين", "ثنائي أكسيد الكربون"] },
];
const CONDS = ["تسخين", "تبريد", "تحريك"];

function Builder() {
  const { setFlag } = useLab();
  const [si, setSi] = useState(0);
  const s = SCNS[si];
  const n = s.r.length + s.p.length;
  const [slots, setSlots] = useState<(string | null)[]>(Array(n).fill(null));
  const [focus, setFocus] = useState<number | null>(null);
  const [cond, setCond] = useState<string | null>(null);
  const [res, setRes] = useState<null | { ok: boolean; text: ReactNode }>(null);
  const [solved, setSolved] = useState<string[]>([]);

  useEffect(() => {
    setSlots(Array(s.r.length + s.p.length).fill(null));
    setFocus(null);
    setCond(null);
    setRes(null);
  }, [si, s.r.length, s.p.length]);

  useEffect(() => {
    if (solved.length >= 4) setFlag("equations-done", true);
  }, [solved, setFlag]);

  const used = new Set(slots.filter(Boolean) as string[]);
  const put = (w: string) => {
    setRes(null);
    const idx = focus !== null && slots[focus] === null ? focus : slots.findIndex((x) => x === null);
    if (idx < 0) return;
    setSlots((a) => a.map((v, i) => (i === idx ? w : v)));
    setFocus(null);
  };
  const clear = (i: number) => {
    setRes(null);
    setSlots((a) => a.map((v, k) => (k === i ? null : v)));
    setFocus(i);
  };
  const same = (a: string[], b: string[]) => a.length === b.length && a.every((x) => b.includes(x));

  const check = () => {
    const rs = slots.slice(0, s.r.length) as string[];
    const ps = slots.slice(s.r.length) as string[];
    const okR = same(rs, s.r);
    const okP = same(ps, s.p);
    const okC = !s.cond || cond === s.cond;
    if (slots.some((x) => x === null)) {
      setRes({ ok: false, text: "املأ كل الخانات أولاً." });
    } else if (okR && okP && okC) {
      setRes({ ok: true, text: "معادلة صحيحة! المتفاعلات قبل السهم والنواتج بعده، والاتجاه من اليسار إلى اليمين." });
      setSolved((v) => (v.includes(s.id) ? v : [...v, s.id]));
    } else if (!okR && !okP) {
      setRes({ ok: false, text: "كلا الطرفين بحاجة لمراجعة: ما الذي بدأ التفاعل؟ وما الذي تكوّن؟" });
    } else if (!okR) {
      setRes({ ok: false, text: "طرف المتفاعلات (قبل السهم) غير صحيح. تذكّر أنها مواد البداية." });
    } else if (!okP) {
      setRes({ ok: false, text: "طرف النواتج (بعد السهم) غير صحيح. أي مادة جديدة تكوّنت؟" });
    } else {
      setRes({ ok: false, text: "المواد صحيحة! لكن شرط التفاعل فوق السهم غير مناسب." });
    }
  };

  const slot = (i: number) => {
    const v = slots[i];
    return (
      <button
        key={i}
        onClick={() => (v ? clear(i) : setFocus(i))}
        aria-label={v ? `إفراغ الخانة: ${v}` : `خانة فارغة ${i + 1}`}
        className="flex flex-col items-center gap-1"
      >
        <span
          dir="rtl"
          className={cn(
            "flex min-h-12 min-w-[6.2rem] items-center justify-center rounded-2xl border-2 px-3 py-1.5 text-center text-[15px] font-bold leading-6 transition",
            v
              ? i < s.r.length
                ? "border-leaf-300 bg-leaf-50 text-leaf-900"
                : "border-sun-300 bg-sun-50 text-sun-900"
              : "border-dashed bg-white text-leaf-400",
            !v && focus === i ? "border-sun-500 ring-4 ring-sun-200" : !v && "border-leaf-300",
          )}
        >
          {v ?? "؟"}
        </span>
        <span dir="rtl" className="text-[11.5px] font-medium text-muted">
          ({i < s.r.length ? "مادة متفاعلة" : "مادة ناتجة"})
        </span>
      </button>
    );
  };

  return (
    <Card>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <H3 icon={Sparkles}>مصنع المعادلات: اكتب بنفسك</H3>
        <span className="rounded-full bg-leaf-100 px-3 py-1 text-sm font-bold text-leaf-800">
          حللت <Num>{solved.length}</Num> من <Num>{SCNS.length}</Num>
        </span>
      </div>
      <div className="mb-4 flex flex-wrap gap-1.5">
        {SCNS.map((x, i) => (
          <button
            key={x.id}
            onClick={() => setSi(i)}
            className={cn(
              "grid h-10 w-10 place-items-center rounded-xl border-2 font-bold transition",
              i === si ? "border-leaf-600 bg-leaf-700 text-white" : solved.includes(x.id) ? "border-leaf-300 bg-leaf-100 text-leaf-800" : "border-slate-200 bg-white text-slate-600 hover:border-leaf-300",
            )}
            aria-label={`تفاعل ${i + 1}`}
          >
            {solved.includes(x.id) ? <Check size={16} strokeWidth={3.5} /> : <Num>{i + 1}</Num>}
          </button>
        ))}
      </div>

      <div key={s.id} className="animate-fadeup space-y-4">
        <div className="rounded-2xl bg-sand-50 p-4 ring-1 ring-sand-200">
          <p className="mb-1 flex items-center gap-2 text-sm font-bold text-sand-700">
            {s.book ? <BookTag p={s.page} label="صياغة الكتاب" /> : <EnrichTag>تفاعل إثرائي</EnrichTag>}
          </p>
          <p className="text-lg font-semibold leading-9 text-ink">{s.text}</p>
        </div>

        <div className="rounded-3xl bg-gradient-to-b from-leaf-50 to-white p-5 ring-1 ring-leaf-100">
          <div dir="ltr" className="flex flex-wrap items-start justify-center gap-x-1.5 gap-y-3">
            {s.r.map((_, i) => (
              <Fragment key={`r${i}`}>
                {i > 0 && <EqPlus />}
                {slot(i)}
              </Fragment>
            ))}
            <div className="flex flex-col items-center">
              <EqArrow condition={s.cond ? (cond ?? "؟؟") : undefined} />
            </div>
            {s.p.map((_, i) => (
              <Fragment key={`p${i}`}>
                {i > 0 && <EqPlus />}
                {slot(s.r.length + i)}
              </Fragment>
            ))}
          </div>
          {s.cond && (
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <span className="text-sm font-bold text-muted">الشرط فوق السهم:</span>
              {CONDS.map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    setCond(c);
                    setRes(null);
                  }}
                  className={cn("rounded-xl border-2 px-3 py-1 text-sm font-bold transition", cond === c ? "border-sun-500 bg-sun-100 text-sun-800" : "border-slate-200 bg-white hover:border-sun-300")}
                >
                  {c}
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="mb-2 text-sm font-bold text-muted">بنك الكلمات (اضغط لإدخال الكلمة في الخانة المحدّدة أو في أول خانة فارغة):</p>
          <div className="flex flex-wrap gap-2">
            {s.bank.map((w) => (
              <button
                key={w}
                disabled={used.has(w)}
                onClick={() => put(w)}
                className="rounded-2xl border-2 border-leaf-200 bg-white px-3.5 py-2 font-bold text-leaf-900 shadow-sm transition hover:-translate-y-0.5 hover:border-leaf-500 disabled:translate-y-0 disabled:border-slate-100 disabled:bg-slate-50 disabled:text-slate-300 disabled:shadow-none"
              >
                {w}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Btn onClick={check}>
            <Check size={16} /> تحقّق
          </Btn>
          <Btn
            variant="ghost"
            onClick={() => {
              setSlots(Array(n).fill(null));
              setCond(null);
              setRes(null);
              setFocus(null);
            }}
          >
            <Eraser size={16} /> امسح
          </Btn>
          {si < SCNS.length - 1 && res?.ok && (
            <Btn variant="sun" onClick={() => setSi(si + 1)}>
              التفاعل التالي
            </Btn>
          )}
        </div>
        {res && <Feedback ok={res.ok}>{res.text}</Feedback>}
      </div>
    </Card>
  );
}

/* ---------------------------------------------------------------- من الكلمات إلى الرموز */

const SYM = [
  { id: "mg", w: { r: ["المغنزيوم", "الأكسجين"], p: ["أكسيد المغنزيوم"], c: "تسخين" }, s: { r: ["Mg", "O2"], p: ["MgO"] }, full: "2Mg + O2 ->[\\Delta] 2MgO" },
  { id: "fe", w: { r: ["الحديد", "الكبريت"], p: ["كبريتيد الحديد II"], c: undefined }, s: { r: ["Fe", "S"], p: ["FeS"] }, full: "Fe + S -> FeS" },
  { id: "h2o", w: { r: ["الهيدروجين", "الأكسجين"], p: ["الماء"], c: undefined }, s: { r: ["H2", "O2"], p: ["H2O"] }, full: "2H2 + O2 -> 2H2O" },
  { id: "co2", w: { r: ["الكربون", "الأكسجين"], p: ["ثنائي أكسيد الكربون"], c: undefined }, s: { r: ["C", "O2"], p: ["CO2"] }, full: "C + O2 -> CO2" },
];

function ToSymbols() {
  const [k, setK] = useState("mg");
  const [mode, setMode] = useState<"w" | "s">("w");
  const x = SYM.find((y) => y.id === k)!;
  return (
    <Card>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <H3 icon={ArrowRightLeft}>من الكلمات إلى الرموز</H3>
        <EnrichTag>نظرة على ما بعد الدرس</EnrichTag>
      </div>
      <p className="mb-4 leading-8 text-muted">
        المعادلة اللفظية هي الخطوة الأولى. الكيميائيون يختصرون الأسماء برموز وصيغ. بدّل بين الكلمات والرموز لترى كيف تتحوّل — ولا تقلق من الأعداد الكبيرة،
        فتفصيلها وموازنتها في الدرسين التاليين.
      </p>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Segmented
          value={k}
          onChange={setK}
          options={[
            { id: "mg", label: "المغنزيوم" },
            { id: "fe", label: "الحديد + الكبريت" },
            { id: "h2o", label: "الماء" },
            { id: "co2", label: "الكربون" },
          ]}
        />
        <Segmented value={mode} onChange={setMode} options={[{ id: "w", label: "بالكلمات" }, { id: "s", label: "بالرموز" }]} />
      </div>
      <div className="rounded-3xl bg-gradient-to-b from-leaf-50 to-white p-5 ring-1 ring-leaf-100">
        <div key={`${k}-${mode}`} className="animate-pop">
          {mode === "w" ? (
            <WordEq reactants={x.w.r} products={x.w.p} condition={x.w.c} />
          ) : (
            <WordEq
              reactants={x.s.r.map((f) => <Chem key={f} f={f} />)}
              products={x.s.p.map((f) => <Chem key={f} f={f} />)}
              condition={x.w.c ? "Δ" : undefined}
            />
          )}
        </div>
        <div className="mt-4 rounded-2xl bg-white p-3 text-center ring-1 ring-leaf-100">
          <p className="mb-1 text-xs font-bold text-muted">الصورة الكاملة (بعد الموازنة) — للاطّلاع فقط</p>
          <Chem f={x.full} display />
        </div>
      </div>
      <p className="mt-3 flex items-center gap-2 text-sm text-muted">
        <Play size={14} /> لاحظ أن ترتيب الكتابة ثابت: المتفاعلات يسار السهم، والنواتج يمينه.
      </p>
    </Card>
  );
}

export default function Equations() {
  return (
    <>
      <SectionHead
        icon={PenLine}
        kicker="ص 25–28 · أعبّر عن التفاعل بمعادلة لفظية"
        title="المعادلة اللفظية: تحكي قصة التفاعل بالأسماء"
        tags={
          <>
            <Tag tone="white">تشريح</Tag>
            <Tag tone="white">اتجاه القراءة</Tag>
            <Tag tone="white">منشئ معادلات</Tag>
          </>
        }
      >
        نكتب المتفاعلات، ثم سهماً، ثم النواتج. تبدو بسيطة لكنها تحتاج دقة: ماذا نضع قبل السهم؟ وبعده؟ وأين يذهب الشرط؟ هنا ستتدرّب على ذلك خطوة خطوة.
      </SectionHead>

      <Anatomy />
      <Direction />

      <Card>
        <H3 icon={PenLine}>خمس خطوات لكتابة أي معادلة لفظية</H3>
        <ol className="mt-4 grid gap-3 md:grid-cols-5">
          {[
            ["أحدّد المتفاعلات", "من وصف التجربة: مواد البداية."],
            ["أحدّد النواتج", "المواد الجديدة التي تكوّنت."],
            ["أكتب المتفاعلات", "قبل السهم وبينها (+)."],
            ["أكتب النواتج", "بعد السهم وبينها (+)."],
            ["أضع الشرط", "فوق السهم، والاتجاه LTR."],
          ].map(([t, d], i) => (
            <li key={t} className="relative rounded-2xl border border-leaf-200 bg-gradient-to-b from-white to-leaf-50 p-4 text-center">
              <span className="mx-auto mb-2 grid h-10 w-10 place-items-center rounded-2xl bg-leaf-700 text-lg font-bold text-white shadow">
                <Num>{i + 1}</Num>
              </span>
              <p className="font-bold text-leaf-900">{t}</p>
              <p className="mt-1 text-sm leading-6 text-muted">{d}</p>
            </li>
          ))}
        </ol>
        <div className="mt-4">
          <Callout tone="info" title="تنبيه من الكتاب">
            إذا بدأ الوصف بالناتج (مثل: «تكوّن الماء من تفاعل الهيدروجين والأكسجين») فالمتفاعلان هما الهيدروجين والأكسجين، والناتج هو الماء.
          </Callout>
        </div>
      </Card>

      <Builder />
      <ToSymbols />

      <BookQuote p="28">
        أكمل التفاعلات اللفظية الآتية: (1) الأكسجين + المغنزيوم ← ... (2) الزنك + الكبريت ← ... (3) الكبريت + الحديد ← ...
      </BookQuote>
      <p className="-mt-3 flex items-center gap-2 text-sm text-muted">
        <RotateCcw size={14} /> هذه المعادلات الثلاث موجودة في منشئ المعادلات أعلاه (التفاعلات 1 و7 و2) — وتجد باقي أسئلة «أختبر نفسي» في المحطة الأخيرة.
      </p>
    </>
  );
}
