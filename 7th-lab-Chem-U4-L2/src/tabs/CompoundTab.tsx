import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Blend, Cog, GitBranch, Grid3x3, Scale, Trophy, X, Zap } from "lucide-react";
import { cn } from "@/utils/cn";
import { F, M } from "@/components/ui/M";
import { Callout, Pill, SubTitle, TabHeader, Verdict } from "@/components/ui/common";
import { MiniCheck } from "@/components/ui/MiniCheck";
import { MiniMol } from "@/components/viz/MiniMol";
import { MoleculeViewer } from "@/components/viz/MoleculeViewer";
import { MATERIALS, MAT, kindsOf, atomsIn, type Material } from "@/data/materials";
import { naclLattice } from "@/data/geometry";
import { EL, colorOf, inkOf } from "@/data/elements";
import { coloredTex, parseFormula, nameOfSymbol } from "@/data/chem";
import { useProgress } from "@/context/progress";

/* ------------------------------------------------------------------ */
/*  حكم سريع: كم نوعاً من الذرّات؟                                      */
/* ------------------------------------------------------------------ */
const QUICK = ["O3", "CO2", "Ag", "H2SO4", "N2", "CaO", "Cl2", "HNO3"];

function QuickJudge() {
  const [txt, setTxt] = useState("O3");
  const r = useMemo(() => parseFormula(txt), [txt]);
  return (
    <div className="card">
      <SubTitle icon={<GitBranch size={18} />}>القاعدة الذهبية: عدّ أنواع الذرّات لا عدد الذرّات</SubTitle>
      <div className="grid gap-5 lg:grid-cols-2">
        <div>
          <label className="block text-sm font-bold text-forest-700">
            اكتب صيغة (بحرف كبير أولاً ثم الأعداد السفلية بعد الرمز) أو اختر مثالاً:
            <input
              dir="ltr"
              value={txt}
              onChange={(e) => setTxt(e.target.value)}
              spellCheck={false}
              className="num mt-1.5 block w-full rounded-2xl border-2 border-forest-200 bg-white px-4 py-3 text-center text-2xl font-bold tracking-widest outline-none transition focus:border-forest-500 focus:ring-4 focus:ring-forest-100"
              aria-label="الصيغة الكيميائية"
              placeholder="H2O"
            />
          </label>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {QUICK.map((q) => (
              <button key={q} className={cn("chip !px-3 !py-1", txt === q && "chip-on")} onClick={() => setTxt(q)}>
                <F f={q} />
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-3xl bg-forest-50 p-4 ring-1 ring-forest-100" aria-live="polite">
          {r.ok ? (
            <div className="fade-in space-y-3">
              <M block size="huge" t={coloredTex(r.nodes, inkOf)} />
              <div className="flex flex-wrap justify-center gap-2">
                {r.order.map((s) => (
                  <span key={s} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-sm font-bold shadow-sm ring-1 ring-forest-100">
                    <span className="h-3.5 w-3.5 rounded-full ring-1 ring-black/20" style={{ background: colorOf(s) }} /> {nameOfSymbol(s)}
                  </span>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="rounded-2xl bg-white p-2.5 ring-1 ring-forest-100"><div className="text-xs font-bold text-forest-600">أنواع الذرّات</div><div className="num text-3xl font-bold">{r.kinds}</div></div>
                <div className="rounded-2xl bg-white p-2.5 ring-1 ring-forest-100"><div className="text-xs font-bold text-forest-600">عدد الذرّات</div><div className="num text-3xl font-bold">{r.total}</div></div>
              </div>
              <div className={cn("rounded-2xl px-4 py-3 text-center text-lg font-bold", r.kinds === 1 ? "bg-forest-600 text-white" : "bg-clay text-white")}>
                {r.kinds === 1 ? "نوع واحد من الذرّات ← عنصر" : `${r.kinds === 2 ? "نوعان" : `${r.kinds} أنواع`} من الذرّات ← مركّب`}
              </div>
              {r.kinds === 1 && r.total > 1 && <div className="text-center text-sm text-forest-700">انتبه: فيه {r.total} ذرّات لكنّها من نوع واحد، فهو ما زال <b>عنصراً</b>.</div>}
            </div>
          ) : (
            <Verdict ok={false}>{r.error}</Verdict>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  المحلّل الكيميائي                                                   */
/* ------------------------------------------------------------------ */
const ANALYZE_IDS = ["oxygen", "ozone", "nitrogen", "silver", "helium", "water", "nacl", "caco3", "co2", "ammonia", "methane", "sulfuric"];

type Prod = { key?: string; syms?: string[]; label: string };
const PRODUCTS: Record<string, Prod[]> = {
  water: [{ key: "H2", label: "H2" }, { key: "H2", label: "H2" }, { key: "O2", label: "O2" }],
  nacl: [{ syms: ["Na"], label: "Na" }, { syms: ["Na"], label: "Na" }, { key: "Cl2", label: "Cl2" }],
  caco3: [{ syms: ["Ca", "O"], label: "CaO" }, { key: "CO2", label: "CO2" }],
};

function Analyzer() {
  const { mark } = useProgress();
  const [id, setId] = useState("water");
  const [phase, setPhase] = useState<"idle" | "run" | "done">("idle");
  const [tried, setTried] = useState<{ c: boolean; e: boolean }>({ c: false, e: false });
  const timer = useRef<number | undefined>(undefined);
  const m = MAT.get(id)!;

  useEffect(() => () => window.clearTimeout(timer.current), []);
  const pick = (x: string) => { window.clearTimeout(timer.current); setId(x); setPhase("idle"); };
  const run = () => {
    setPhase("run");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setPhase("done");
      setTried((t) => {
        const n = m.kind === "compound" ? { ...t, c: true } : { ...t, e: true };
        if (n.c && n.e) mark("analyzer");
        return n;
      });
    }, 1700);
  };

  const prods = PRODUCTS[id];
  const elementsOfM = Object.keys(m.composition);
  const isEl = m.kind === "element";

  return (
    <div className="card">
      <SubTitle icon={<Cog size={18} />}>المحلّل الكيميائي: هل يمكن تحليل المادّة إلى مواد أبسط؟</SubTitle>
      <p className="prose-ar !mt-0">
        المركّب <b>يمكن</b> تحليله كيميائياً إلى مواد أبسط، أمّا العنصر فـ<b>لا</b>. ضع مادّة في الجهاز واضغط «حلّل» لترى النتيجة.
      </p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {ANALYZE_IDS.map((x) => {
          const mm = MAT.get(x)!;
          return (
            <button key={x} onClick={() => pick(x)} className={cn("chip !px-3 !py-1", id === x && "chip-on")} title={mm.name}>
              <F f={mm.formula} />
              <span className={cn("h-2 w-2 rounded-full", mm.kind === "element" ? "bg-forest-400" : "bg-clay")} aria-hidden="true" />
            </button>
          );
        })}
      </div>
      <div className="mt-1 text-xs text-forest-500">النقطة الخضراء: عنصر · البرتقالية: مركّب (ستكتشف ذلك بنفسك عند التحليل)</div>

      <div className="mt-4 overflow-hidden rounded-3xl bg-gradient-to-b from-forest-900 to-forest-800 p-3 text-white ring-1 ring-forest-700">
        <div className="grid items-center gap-3 md:grid-cols-[1fr_auto_1fr]" dir="ltr">
          {/* المدخل */}
          <div className="rounded-2xl bg-white/8 p-3 text-center">
            <div className="mb-1 text-xs font-bold text-forest-200">المادّة المُدخَلة</div>
            <div className={cn("flex items-center justify-center gap-1", phase === "run" && "[animation:jiggle_0.25s_linear_infinite]", phase === "done" && isEl && "[animation:shake_0.5s_ease-out]")}>
              {[0, 1, 2].map((i) => (
                <MiniMol key={i} modelKey={m.model} syms={m.model ? undefined : (m.structure === "ionic" ? Object.entries(m.composition).flatMap(([s, n]) => Array(Math.min(n, 3)).fill(s)) : [Object.keys(m.composition)[0]])} size={m.model ? 66 : 60} className="drop-shadow" />
              ))}
            </div>
            <div className="mt-1"><F f={m.formula} size="big" className="text-white" /></div>
            <div className="text-sm text-forest-100" dir="rtl">{m.name}</div>
          </div>

          {/* الجهاز */}
          <div className="mx-auto flex w-40 flex-col items-center gap-2" dir="rtl">
            <div className="relative w-full rounded-2xl border-2 border-forest-400 bg-forest-950 p-3 text-center shadow-[inset_0_0_30px_rgba(95,183,143,0.25)]">
              <div className="mb-2 flex justify-center gap-2">
                <span className={cn("h-3 w-3 rounded-full", phase === "run" ? "bg-yellow-300 [animation:alarm_0.35s_infinite]" : "bg-forest-700")} />
                <span className={cn("h-3 w-3 rounded-full", phase === "done" ? (isEl ? "bg-clay" : "bg-[#5df08a]") : "bg-forest-700")} />
              </div>
              <Cog size={46} className={cn("mx-auto text-forest-300", phase === "run" && "animate-spin")} />
              <div className="mt-1 text-xs font-bold text-forest-200">
                {phase === "idle" && "جاهز"}
                {phase === "run" && "يحلّل…"}
                {phase === "done" && (isEl ? "لا تحليل!" : "تمّ التحليل")}
              </div>
            </div>
            <button className="btn-primary w-full" onClick={run} disabled={phase === "run"}>
              <Zap size={16} /> حلّل كيميائياً
            </button>
          </div>

          {/* المخرج */}
          <div className="min-h-36 rounded-2xl bg-white/8 p-3 text-center">
            <div className="mb-1 text-xs font-bold text-forest-200" dir="rtl">النواتج</div>
            {phase !== "done" ? (
              <div className="grid h-24 place-items-center text-sm text-forest-300" dir="rtl">{phase === "run" ? "…" : "لا شيء بعد"}</div>
            ) : isEl ? (
              <div className="fade-in grid place-items-center gap-1 py-2" dir="rtl">
                <div className="grid h-14 w-14 place-items-center rounded-full bg-clay/90"><X size={32} strokeWidth={3} /></div>
                <div className="text-sm leading-6 text-forest-100">لا مواد أبسط: كلّ الذرّات من نوع واحد</div>
              </div>
            ) : (
              <div className="fade-in" dir="rtl">
                <div className="flex flex-wrap items-center justify-center gap-2 py-1" dir="ltr">
                  {prods
                    ? prods.map((p, i) => (
                        <div key={i} className="rounded-xl bg-white/90 p-1 text-forest-900 [animation:var(--animate-pop)]" style={{ animationDelay: `${i * 0.15}s` }}>
                          <MiniMol modelKey={p.key} syms={p.syms} size={54} />
                          <F f={p.label} />
                        </div>
                      ))
                    : elementsOfM.map((s, i) => (
                        <div key={s} className="rounded-xl bg-white/90 p-1 px-2 text-forest-900 [animation:var(--animate-pop)]" style={{ animationDelay: `${i * 0.15}s` }}>
                          <MiniMol syms={[s]} size={48} labels />
                          <div className="text-xs font-bold">{nameOfSymbol(s)}</div>
                        </div>
                      ))}
                </div>
                <div className="text-sm text-forest-100">{prods ? m.decomposes!.productsLabel : "عناصر المركّب"}</div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div aria-live="polite" className="mt-4">
        {phase === "done" && (
          isEl ? (
            <Verdict ok>
              <b>{m.name}</b> عنصر: ذرّاته من نوع واحد (<b>{nameOfSymbol(elementsOfM[0])}</b>)، فلا يمكن تحليله كيميائياً إلى مواد أبسط. ظهر ذلك لأنّ عدد أنواع الذرّات = <span className="num">1</span>.
            </Verdict>
          ) : (
            <div className="space-y-2">
              <Verdict ok>
                <b>{m.name}</b> مركّب: فيه <span className="num">{kindsOf(m)}</span> أنواع من الذرّات ({elementsOfM.map(nameOfSymbol).join(" + ")}) متّحدة كيميائياً، لذلك يمكن تحليله إلى مواد أبسط.
              </Verdict>
              {m.decomposes && (
                <div className="rounded-2xl bg-forest-50 p-3 text-center ring-1 ring-forest-100">
                  <M block size="big" t={m.decomposes.tex} />
                  <div className="text-sm font-semibold text-forest-700">{m.decomposes.note}</div>
                </div>
              )}
              {id === "caco3" && (
                <Callout kind="enrich" title="تنبيه علمي (إثراء)">
                  ناتجا تحليل كربونات الكالسيوم هما <F f="CaO" /> و<F f="CO2" />، وهما مركّبان أيضاً — فالمركّب قد يتحلّل أولاً إلى مركّبات أبسط، ثمّ يمكن تحليلها لاحقاً إلى عناصر.
                </Callout>
              )}
            </div>
          )
        )}
      </div>
      <div className="mt-2 flex flex-wrap gap-2 text-xs font-semibold text-forest-600">
        <Pill tone={tried.c ? "green" : "gray"}>{tried.c ? "✓" : "○"} حلّلتَ مركّباً</Pill>
        <Pill tone={tried.e ? "green" : "gray"}>{tried.e ? "✓" : "○"} جرّبتَ تحليل عنصر</Pill>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  لعبة التصنيف                                                         */
/* ------------------------------------------------------------------ */
const SORT_IDS = ["oxygen", "water", "ozone", "co2", "helium", "silver", "nacl", "cao", "nitrogen", "nitric", "sulfur", "methane"];

function explainWrong(m: Material, bin: "element" | "compound") {
  const k = kindsOf(m);
  const n = atomsIn(m);
  if (bin === "compound") {
    return `${m.name} فيه ${k === 1 ? "نوع واحد فقط" : k + " أنواع"} من الذرّات${n > 1 && m.structure === "molecule" ? ` (رغم أنّ جزيئه يحوي ${n} ذرّات)` : ""} ← عنصر وليس مركّباً.`;
  }
  return `${m.name} فيه ${k} أنواع مختلفة من الذرّات متّحدة كيميائياً ← مركّب وليس عنصراً.`;
}

function Sorting() {
  const { mark } = useProgress();
  const [placed, setPlaced] = useState<Record<string, "element" | "compound">>({});
  const [sel, setSel] = useState<string | null>(null);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [shakeId, setShakeId] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);

  const rest = SORT_IDS.filter((x) => !placed[x]);
  const done = rest.length === 0;
  useEffect(() => { if (done) mark("sorting"); }, [done, mark]);

  const drop = (bin: "element" | "compound", cardId = sel) => {
    if (!cardId) { setMsg({ ok: false, text: "اختر بطاقة أولاً بالضغط عليها (أو اسحبها إلى الصندوق)." }); return; }
    const m = MAT.get(cardId)!;
    if (m.kind === bin) {
      setPlaced((p) => ({ ...p, [cardId]: bin }));
      setMsg({ ok: true, text: bin === "element" ? `${m.name}: ${m.desc}` : `${m.name}: ${kindsOf(m)} أنواع من الذرّات ← مركّب.` });
      setSel(null);
    } else {
      setMistakes((x) => x + 1);
      setShakeId(cardId);
      window.setTimeout(() => setShakeId(null), 500);
      setMsg({ ok: false, text: explainWrong(m, bin) });
    }
  };

  const Bin = ({ bin }: { bin: "element" | "compound" }) => {
    const items = SORT_IDS.filter((x) => placed[x] === bin);
    const isEl = bin === "element";
    return (
      <div
        onDragOver={(e) => { e.preventDefault(); setHover(bin); }}
        onDragLeave={() => setHover(null)}
        onDrop={(e) => { e.preventDefault(); setHover(null); drop(bin, e.dataTransfer.getData("text/plain") || sel); }}
        onClick={() => drop(bin)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); drop(bin); } }}
        aria-label={isEl ? "صندوق العناصر" : "صندوق المركّبات"}
        className={cn(
          "min-h-44 cursor-pointer rounded-3xl border-[3px] border-dashed p-3 transition",
          isEl ? "border-forest-400 bg-forest-50" : "border-clay/60 bg-[#fdf1ea]",
          hover === bin && "scale-[1.02] shadow-xl",
          sel && "ring-4 ring-forest-200"
        )}
      >
        <div className={cn("mb-2 flex items-center justify-between rounded-xl px-3 py-1.5 text-lg font-bold text-white", isEl ? "bg-forest-600" : "bg-clay")}>
          <span>{isEl ? "عناصر" : "مركّبات"}</span>
          <span className="rounded-full bg-white/25 px-2 text-sm"><span className="num">{items.length}</span></span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {items.map((x) => {
            const mm = MAT.get(x)!;
            return (
              <span key={x} className="fade-in inline-flex items-center gap-1.5 rounded-xl bg-white px-2.5 py-1 text-sm font-bold shadow-sm ring-1 ring-black/5">
                <F f={mm.formula} /> <span className="text-xs text-forest-600">{mm.name}</span>
              </span>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="card">
      <SubTitle icon={<Grid3x3 size={18} />}>لعبة التصنيف: عنصر أم مركّب؟</SubTitle>
      <p className="prose-ar !mt-0">اضغط على بطاقة ثم على الصندوق المناسب (أو اسحبها إليه). تعلّم من تفسير كلّ خطأ.</p>
      <div className="mt-3 flex min-h-32 flex-wrap items-center gap-2.5 rounded-3xl bg-white p-3 ring-1 ring-forest-100">
        {done ? (
          <div className="fade-in w-full p-4 text-center">
            <Trophy size={40} className="mx-auto text-[#d49a1a]" />
            <div className="text-xl font-bold text-forest-800">أتممتَ تصنيف المواد!</div>
            <div className="text-forest-700">عدد المحاولات الخاطئة: <span className="num font-bold">{mistakes}</span></div>
            <button className="btn mt-3" onClick={() => { setPlaced({}); setMistakes(0); setMsg(null); setSel(null); }}>أعد اللعبة</button>
          </div>
        ) : (
          rest.map((x) => {
            const mm = MAT.get(x)!;
            return (
              <button
                key={x}
                draggable
                onDragStart={(e) => { e.dataTransfer.setData("text/plain", x); setSel(x); }}
                onClick={() => setSel(sel === x ? null : x)}
                className={cn(
                  "cursor-grab rounded-2xl border-2 bg-gradient-to-b from-white to-forest-50 px-4 py-2 text-center shadow-sm transition active:cursor-grabbing",
                  sel === x ? "-translate-y-1.5 border-forest-500 shadow-lg ring-4 ring-forest-200" : "border-forest-100 hover:-translate-y-0.5 hover:border-forest-300",
                  shakeId === x && "shake border-clay"
                )}
              >
                <F f={mm.formula} size="big" />
                <div className="text-xs font-semibold text-forest-700">{mm.name}</div>
              </button>
            );
          })
        )}
      </div>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <Bin bin="element" />
        <Bin bin="compound" />
      </div>
      <div className="mt-3 min-h-12" aria-live="polite">{msg && <Verdict ok={msg.ok}>{msg.text}</Verdict>}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  شبكة كلوريد الصوديوم                                                */
/* ------------------------------------------------------------------ */
function Lattice() {
  const [n, setN] = useState(2);
  const [mode, setMode] = useState<"ball" | "space">("ball");
  const model = useMemo(() => naclLattice(n), [n]);
  const na = model.atoms.filter((a) => a.s === "Na").length;
  const cl = model.atoms.length - na;
  return (
    <div className="card">
      <SubTitle icon={<Grid3x3 size={18} />}>ليست كلّ المركّبات جزيئات: شبكة كلوريد الصوديوم <F f="NaCl" /></SubTitle>
      <p className="prose-ar !mt-0">
        ملح الطعام <F f="NaCl" /> مركّب ذو <b>شبكة أيونية</b>: أيونات صوديوم وكلور تتناوب في ثلاثة أبعاد. لا يوجد «جزيء NaCl» منفرد؛ والصيغة تعطي <b>أبسط نسبة</b> بين المكوّنات.
      </p>
      <div className="mt-3 grid items-center gap-5 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <MoleculeViewer key={n + mode} model={model} mode={mode} labels auto ariaLabel="شبكة كلوريد الصوديوم" />
          <div className="mt-2 flex flex-wrap items-center gap-3 text-sm">
            <span className="inline-flex items-center gap-1.5"><span className="h-4 w-4 rounded-full ring-1 ring-black/20" style={{ background: EL.get("Na")!.color }} />صوديوم (+)</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-5 w-5 rounded-full ring-1 ring-black/20" style={{ background: EL.get("Cl")!.color }} />كلور (−)</span>
            <button className={cn("chip ms-auto", mode === "space" && "chip-on")} onClick={() => setMode(mode === "ball" ? "space" : "ball")}>نموذج ممتلئ</button>
          </div>
        </div>
        <div className="space-y-3">
          <label className="block text-sm font-bold text-forest-700">
            حجم القطعة المعروضة: <span className="num">{n}×{n}×{n}</span>
            <input type="range" min={2} max={4} value={n} onChange={(e) => setN(+e.target.value)} className="mt-2 w-full" aria-label="حجم الشبكة" />
          </label>
          <div className="rounded-2xl bg-forest-50 p-4 text-center ring-1 ring-forest-100">
            <M block size="big" t={`\\mathrm{Na}:\\mathrm{Cl}=${na}:${cl}${na === cl ? "=1:1" : "\\;\\approx\\;1:1"}`} />
            <div className="text-sm text-forest-700">
              {na === cl ? "في هذه القطعة العدد متساوٍ تماماً." : "في قطعة صغيرة يزيد أحد النوعين عند الحواف بواحد، وكلّما كبرت البلّورة اقتربت النسبة من 1 : 1."}
            </div>
          </div>
          <Callout kind="book" title="كيف نقرأ NaCl؟">
            الصيغة <F f="NaCl" /> تعني: لكلّ أيون صوديوم أيون كلور واحد. وهي «<b>أبسط نسبة</b>» وليست جزيئاً منفرداً كجزيء الماء.
          </Callout>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
const ROWS: [string, ReactNode, ReactNode][] = [
  ["نوع الذرّات", "نوع واحد", "نوعان أو أكثر"],
  ["التحليل الكيميائي", "لا يُحلَّل إلى مواد أبسط", "يمكن تحليله إلى مواد أبسط"],
  ["الجزيء", <>قد يتكوّن من ذرّات متماثلة مثل <F f="O2" /></>, <>قد يتكوّن من ذرّات مختلفة مثل <F f="H2O" /></>],
  [
    "أمثلة",
    <span className="inline-flex flex-wrap gap-x-3">{["Cu", "Ag", "O2", "O3", "He"].map((x) => <F key={x} f={x} />)}</span>,
    <span className="inline-flex flex-wrap gap-x-3">{["H2O", "CO2", "NaCl", "NH3"].map((x) => <F key={x} f={x} />)}</span>,
  ],
  ["ملاحظة", "قد يكون ذرّات منفردة أو جزيئات", "قد يكون شبكة أيونية لا جزيئات منفردة"],
];

export default function CompoundTab() {
  return (
    <div className="space-y-6">
      <TabHeader icon={<Blend size={30} />} eyebrow="المركّب" title="المركّب: عناصر متّحدة كيميائياً" page="134">
        <p>المركّب مادّة نقيّة من عنصرين مختلفين أو أكثر متّحدين كيميائياً بنسب محدّدة، ويمكن تحليلها كيميائياً إلى مواد أبسط.</p>
      </TabHeader>

      <div className="card relative overflow-hidden bg-gradient-to-br from-[#fff7f1] to-white">
        <div className="eyebrow !bg-clay/15 !text-[#a04a28]">تعريف</div>
        <div className="mt-2 grid items-center gap-4 md:grid-cols-[1fr_auto]">
          <div>
            <h3 className="text-2xl font-bold text-forest-800">المركّب</h3>
            <p className="prose-ar text-lg">
              مادّة نقيّة تتكوّن من <b className="text-[#c0603a]">عنصرين مختلفين أو أكثر</b> متّحدين كيميائياً بنسب محدّدة، ويمكن <b className="text-[#c0603a]">تحليلها كيميائياً</b> إلى مواد أبسط.
            </p>
            <Callout kind="warn" title="وجود أكثر من ذرّة لا يكفي">
              المهمّ هو وجود <b>نوعين مختلفين أو أكثر</b> من الذرّات. فـ<F f="O3" /> فيه ثلاث ذرّات لكنّه عنصر، و<F f="H2O" /> مركّب.
            </Callout>
          </div>
          <div className="flex items-end gap-3">
            {["water", "co2", "nacl"].map((id) => {
              const m = MATERIALS.find((x) => x.id === id)!;
              return (
                <div key={id} className="rounded-2xl bg-white p-2 text-center shadow-sm ring-1 ring-forest-100">
                  <MiniMol modelKey={m.model} syms={m.model ? undefined : ["Na", "Cl"]} size={64} />
                  <F f={m.formula} />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <QuickJudge />
      <Analyzer />
      <Sorting />
      <Lattice />

      <div className="card">
        <SubTitle icon={<Scale size={18} />}>مقارنة بين العنصر والمركّب</SubTitle>
        <div className="overflow-x-auto rounded-2xl ring-1 ring-forest-100">
          <table className="w-full min-w-[34rem] border-collapse text-[15px]">
            <thead>
              <tr className="bg-forest-700 text-white">
                <th className="p-3 text-start">وجه المقارنة</th>
                <th className="p-3 text-start">العنصر</th>
                <th className="bg-clay p-3 text-start">المركّب</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([a, b, c], i) => (
                <tr key={i} className={i % 2 ? "bg-forest-50/60" : "bg-white"}>
                  <td className="p-3 font-bold text-forest-800">{a}</td>
                  <td className="p-3">{b}</td>
                  <td className="p-3">{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4">
          <MiniCheck
            q="أي ممّا يلي يحتوي على أكثر من نوعين من الذرّات؟"
            options={[<F key="a" f="HNO3" />, <F key="b" f="CaO" />, <F key="c" f="N2" />]}
            correct={0}
            explain="يحتوي حمض النتريك على الهيدروجين والنتروجين والأكسجين: ثلاثة أنواع."
          />
        </div>
      </div>
    </div>
  );
}
