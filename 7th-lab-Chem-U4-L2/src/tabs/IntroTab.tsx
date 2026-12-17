import { useMemo, useState } from "react";
import { ArrowLeft, Atom, Bird, Blend, CheckCircle2, Coins, Eraser, Expand, Link2, PenTool, Puzzle, RotateCcw, ScanSearch, Sparkles, Target, Type, Undo2, Unlink, Waves, type LucideIcon } from "lucide-react";
import { cn } from "@/utils/cn";
import { F, M } from "@/components/ui/M";
import { Callout, Pill, SubTitle, TabHeader } from "@/components/ui/common";
import { Stepper } from "@/components/ui/MiniCheck";
import { AtomBall } from "@/components/ui/AtomDefs";
import { MoleculeViewer } from "@/components/viz/MoleculeViewer";
import { EL } from "@/data/elements";
import { MAT, STRUCTURE_LABEL, type Material } from "@/data/materials";
import { MODELS } from "@/data/geometry";
import { recognize, texOfCounts } from "@/data/recognize";
import { useProgress } from "@/context/progress";

/* ------------------------------------------------------------------ */
/*  1) خريطة الدرس                                                      */
/* ------------------------------------------------------------------ */
const OBJECTIVES: { t: string; tab: string; icon: LucideIcon }[] = [
  { t: "أشرح معنى الذرّة والجزيء.", tab: "molecule", icon: Atom },
  { t: "أتعرّف الرموز الكيميائية لبعض العناصر.", tab: "symbols", icon: Type },
  { t: "أتعرّف المركّب وأميّزه من العنصر.", tab: "compound", icon: Blend },
  { t: "أقرأ الصيغ وأحدّد أنواع الذرّات وأعدادها.", tab: "formulas", icon: ScanSearch },
  { t: "أميّز رمز العنصر من صيغة المركّب.", tab: "symbols", icon: Sparkles },
];
const KEYWORDS = ["العنصر", "المركّب", "الذرّة", "الجزيء", "الرمز الكيميائي", "الصيغة الكيميائية"];

function LessonMap({ go }: { go: (t: string) => void }) {
  return (
    <div className="card">
      <SubTitle icon={<Target size={18} />}>خريطة الدرس: ماذا سأتعلّم؟</SubTitle>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {OBJECTIVES.map((o, i) => {
          const Icon = o.icon;
          return (
          <button
            key={i}
            onClick={() => go(o.tab)}
            className="group relative cursor-pointer overflow-hidden rounded-2xl border border-forest-100 bg-gradient-to-b from-white to-forest-50 p-4 text-start transition hover:-translate-y-1 hover:border-forest-300 hover:shadow-lg"
          >
            <span className="absolute -top-2 end-2 text-6xl font-black text-forest-100 transition group-hover:text-forest-200 num">{i + 1}</span>
            <div className="relative grid h-12 w-12 place-items-center rounded-2xl bg-forest-100 text-forest-600"><Icon size={26} /></div>
            <div className="relative mt-2 text-[15px] font-bold leading-7 text-forest-900">{o.t}</div>
            <div className="relative mt-2 inline-flex items-center gap-1 text-xs font-bold text-forest-600">
              ابدأ من هنا <ArrowLeft size={14} className="transition group-hover:-translate-x-1" />
            </div>
          </button>
          );
        })}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-sm font-bold text-forest-700">الكلمات المفتاحية:</span>
        {KEYWORDS.map((k) => (
          <span key={k} className="rounded-full border border-forest-200 bg-white px-3 py-1 text-sm font-semibold text-forest-800">
            {k}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  2) من الحروف إلى المادة                                             */
/* ------------------------------------------------------------------ */
const LETTERS = ["ب", "ح", "ر"];
const WORDS: Record<string, { mean: string; icon: LucideIcon }> = {
  "بحر": { mean: "مساحة واسعة من الماء المالح", icon: Waves },
  "حبر": { mean: "سائل نكتب به", icon: PenTool },
  "ربح": { mean: "ما نكسبه من التجارة", icon: Coins },
  "رحب": { mean: "مكان واسع رحب", icon: Expand },
  "حرب": { mean: "كلمة صحيحة أيضاً، لكنّ مختبرنا اليوم للسلام والكيمياء!", icon: Bird },
};

function LettersGame() {
  const { mark } = useProgress();
  const [picked, setPicked] = useState<number[]>([]);
  const [found, setFound] = useState<string[]>([]);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const word = picked.map((i) => LETTERS[i]).join("");

  const pick = (i: number) => {
    if (picked.includes(i)) return;
    const next = [...picked, i];
    setPicked(next);
    setMsg(null);
    if (next.length === 3) {
      const w = next.map((k) => LETTERS[k]).join("");
      if (WORDS[w]) {
        setMsg({ ok: true, text: `«${w}»: ${WORDS[w].mean}` });
        setFound((f) => {
          const nf = f.includes(w) ? f : [...f, w];
          if (nf.length >= 3) mark("letters");
          return nf;
        });
      } else {
        setMsg({ ok: false, text: `«${w}» ليست كلمة مألوفة. رتّب الحروف ترتيباً آخر.` });
      }
    }
  };
  const reset = () => { setPicked([]); setMsg(null); };

  return (
    <div className="card">
      <SubTitle icon={<Puzzle size={18} />}>من الحروف إلى المادة</SubTitle>
      <p className="prose-ar !mt-0 text-forest-800">
        تتكوّن الكلمات من حروف مرتّبة بطرائق مختلفة، وبصورة تشبيهية تدخل ذرّات العناصر في تكوين مواد مختلفة. لنجرّب أولاً مع الحروف.
      </p>
      <div className="mt-4 grid items-stretch gap-5 lg:grid-cols-[1.1fr_1fr]">
        <div className="rounded-2xl bg-gradient-to-b from-forest-50 to-white p-5 ring-1 ring-forest-100">
          <div className="mb-2 text-sm font-bold text-forest-700">اضغط الحروف الثلاثة بالترتيب الذي تريده:</div>
          <div className="flex justify-center gap-3">
            {LETTERS.map((l, i) => (
              <button
                key={l}
                onClick={() => pick(i)}
                disabled={picked.includes(i)}
                className="grid h-20 w-20 cursor-pointer place-items-center rounded-2xl border-2 border-forest-200 bg-white text-5xl font-bold text-forest-800 shadow-[0_8px_0_-2px_var(--color-forest-200)] transition active:translate-y-1 active:shadow-none hover:border-forest-400 disabled:translate-y-1 disabled:border-dashed disabled:opacity-30 disabled:shadow-none"
              >
                {l}
              </button>
            ))}
          </div>
          <div
            aria-live="polite"
            className={cn(
              "mx-auto mt-5 flex h-24 max-w-xs items-center justify-center rounded-2xl border-2 border-dashed text-6xl font-bold tracking-normal transition",
              msg?.ok ? "border-forest-500 bg-forest-100 text-forest-800" : "border-forest-200 bg-white text-forest-900"
            )}
          >
            {word || <span className="text-2xl font-medium text-forest-300">كلمتك هنا</span>}
          </div>
          <div className="mt-3 min-h-[3.2rem] text-center text-[15px] font-semibold">
            {msg && (
              <div className={cn("fade-in", msg.ok ? "text-forest-700" : "text-clay")}>
                {msg.ok && WORDS[word] && (() => { const WI = WORDS[word].icon; return <WI size={20} className="me-1.5 inline align-text-bottom" />; })()}
                {msg.text}
              </div>
            )}
          </div>
          <div className="flex justify-center gap-2">
            <button className="btn" onClick={() => { setPicked((p) => p.slice(0, -1)); setMsg(null); }} disabled={!picked.length}>
              <Undo2 size={16} /> تراجع
            </button>
            <button className="btn" onClick={reset} disabled={!picked.length}>
              <Eraser size={16} /> امسح
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="rounded-2xl border border-forest-100 bg-white p-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-bold text-forest-800">الكلمات التي اكتشفتها</span>
              <Pill tone="green"><span className="num">{found.length}</span> / <span className="num">5</span></Pill>
            </div>
            <div className="flex flex-wrap gap-2">
              {Object.keys(WORDS).map((w) => (
                <span
                  key={w}
                  className={cn(
                    "rounded-xl px-4 py-2 text-xl font-bold transition",
                    found.includes(w) ? "bg-forest-500 text-white [animation:var(--animate-pop)]" : "bg-forest-50 text-forest-300"
                  )}
                >
                  {found.includes(w) ? w : "؟ ؟ ؟"}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-center">
            <div className="rounded-2xl bg-forest-100/70 p-3">
              <div className="text-sm font-bold text-forest-700">الحروف</div>
              <div className="my-1 text-2xl font-bold">ب · ح · ر</div>
              <div className="text-xs text-forest-700">ترتيب مختلف ← كلمة مختلفة</div>
            </div>
            <div className="rounded-2xl bg-sand/80 p-3">
              <div className="text-sm font-bold text-[#7a5f1a]">الذرّات</div>
              <div className="my-1 flex items-center justify-center gap-2 text-2xl">
                <F f="O2" /> <span className="text-lg font-semibold">و</span> <F f="O3" />
              </div>
              <div className="text-xs text-[#7a5f1a]">عدد مختلف ← مادة مختلفة</div>
            </div>
          </div>
          <Callout kind="warn" title="التشبيه يساعد على التخيّل فقط">
            الذرّات لا تتجمّع عشوائياً كما نرتّب الحروف؛ فارتباطها تحكمه خواصّها، ولذلك لا تتكوّن إلا موادّ معيّنة.
          </Callout>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  3) ورشة بناء الجزيئات                                               */
/* ------------------------------------------------------------------ */
const TRAY = ["H", "C", "N", "O", "S", "Cl", "Na", "Ca", "He"];
const CHALLENGES = ["water", "co2", "ozone", "ammonia", "methane", "helium", "oxygen", "so2", "nacl"];
const MAX_ATOMS = 30;

function Flask({ counts }: { counts: Record<string, number> }) {
  const atoms: { sym: string }[] = [];
  TRAY.forEach((s) => { for (let k = 0; k < (counts[s] ?? 0); k++) atoms.push({ sym: s }); });
  return (
    <svg viewBox="0 0 300 270" className="mx-auto block h-auto w-full max-w-[340px]" role="img" aria-label="دورق يحتوي الذرّات التي اخترتها">
      <defs>
        <linearGradient id="flask-liquid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d9f2e5" />
          <stop offset="100%" stopColor="#9ed9bd" />
        </linearGradient>
        <clipPath id="flask-clip">
          <path d="M112 18 H188 V92 C188 108 262 168 262 218 C262 246 242 256 216 256 H84 C58 256 38 246 38 218 C38 168 112 108 112 92 Z" />
        </clipPath>
      </defs>
      <ellipse cx="150" cy="262" rx="104" ry="7" fill="#0f3a2b" opacity="0.12" />
      <g clipPath="url(#flask-clip)">
        <rect x="0" y="120" width="300" height="150" fill="url(#flask-liquid)" opacity="0.55" />
        <path d="M0 124 q18 -9 37 0 t37 0 t37 0 t37 0 t37 0 t37 0 t37 0 t37 0" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="2" />
      </g>
      <path
        d="M112 18 H188 V92 C188 108 262 168 262 218 C262 246 242 256 216 256 H84 C58 256 38 246 38 218 C38 168 112 108 112 92 Z"
        fill="rgba(255,255,255,0.35)"
        stroke="#5fb78f"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <rect x="104" y="10" width="92" height="12" rx="6" fill="#bfe4d0" stroke="#5fb78f" strokeWidth="3" />
      <path d="M64 200 q4 -34 30 -58" fill="none" stroke="#fff" strokeOpacity="0.8" strokeWidth="5" strokeLinecap="round" />
      <g clipPath="url(#flask-clip)">
        {atoms.length === 0 && (
          <text x="150" y="190" textAnchor="middle" fontSize="15" fill="#5a8a73" fontWeight="600">
            أضف ذرّات من الصينية
          </text>
        )}
        {atoms.map((a, i) => {
          const ang = i * 2.39996;
          const rr = 13.5 * Math.sqrt(i + 0.6);
          const x = 150 + rr * Math.cos(ang) * 1.08;
          const y = 200 + rr * Math.sin(ang) * 0.62;
          const e = EL.get(a.sym)!;
          const r = 8 + e.rBall * 9;
          return (
            <g key={i} style={{ animation: `drift ${3.2 + (i % 5) * 0.55}s ease-in-out ${-i * 0.43}s infinite` }}>
              <AtomBall cx={x} cy={y} r={r} sym={a.sym} label={a.sym} />
            </g>
          );
        })}
      </g>
    </svg>
  );
}

function Workshop({ onNeedGo }: { onNeedGo: (t: string) => void }) {
  const { mark } = useProgress();
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [target, setTarget] = useState<string | null>("water");
  const [collected, setCollected] = useState<string[]>([]);
  const [bonded, setBonded] = useState(false);

  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const kinds = Object.values(counts).filter((v) => v > 0).length;
  const rec = useMemo(() => recognize(counts), [counts]);
  const exact = rec.exact;
  const first = rec.multiples[0];

  const set = (sym: string, v: number) => {
    const other = total - (counts[sym] ?? 0);
    const capped = Math.min(v, MAX_ATOMS - other);
    setCounts((c) => ({ ...c, [sym]: capped }));
    setBonded(false);
    // حفظ الاكتشاف
    const next = { ...counts, [sym]: capped };
    const r = recognize(next).exact;
    if (r) {
      if (!collected.includes(r.id)) setCollected([...collected, r.id]);
      if (r.id === "water") mark("workshop");
    }
  };
  const clear = () => { setCounts({}); setBonded(false); };

  const targetMat: Material | undefined = target ? MAT.get(target) : undefined;
  const solved = !!(targetMat && exact && exact.id === targetMat.id);
  const canBond = !!(exact && exact.model && MODELS[exact.model]);

  return (
    <div className="card">
      <SubTitle icon={<Atom size={18} />}>ورشة بناء الجزيئات</SubTitle>
      <p className="prose-ar !mt-0 text-forest-800">
        اختر هدفاً من التحدّيات ثم اقرأ صيغته، وأضف الذرّات التي تطلبها الصيغة. سيتعرّف المختبر على المادة ويصنّفها: <b>عنصر أم مركّب؟</b>
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-sm font-bold text-forest-700">التحدّيات:</span>
        {CHALLENGES.map((id) => {
          const m = MAT.get(id)!;
          const got = collected.includes(id);
          return (
            <button
              key={id}
              onClick={() => setTarget(target === id ? null : id)}
              className={cn("chip", target === id && "chip-on", got && target !== id && "!border-forest-400 !bg-forest-100")}
              title={m.name}
            >
              {got && <CheckCircle2 size={15} className={target === id ? "" : "text-forest-600"} />}
              <F f={m.formula} />
            </button>
          );
        })}
        <Pill tone="sand" className="ms-auto">مجموعتي: <span className="num">{collected.length}</span> / <span className="num">{CHALLENGES.length}</span></Pill>
      </div>

      {targetMat && (
        <div className={cn("mt-3 flex flex-wrap items-center gap-3 rounded-2xl border px-4 py-3", solved ? "border-forest-400 bg-forest-100" : "border-sand-deep/60 bg-sand/60")}>
          <Target size={20} className={solved ? "text-forest-600" : "text-[#7a5f1a]"} />
          <div className="font-bold">
            الهدف: ابنِ <b>{targetMat.name}</b> <F f={targetMat.formula} size="big" />
          </div>
          {solved ? (
            <span className="fade-in ms-auto inline-flex items-center gap-1 font-bold text-forest-700"><Sparkles size={18} /> أحسنت! بنيت {targetMat.name}</span>
          ) : (
            <span className="ms-auto text-sm text-[#7a5f1a]">اقرأ الأعداد السفلية بعد كل رمز</span>
          )}
        </div>
      )}

      <div className="mt-5 grid gap-6 lg:grid-cols-[1.05fr_1fr]">
        {/* الصينية */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="font-bold text-forest-800">صينية الذرّات</span>
            <button className="btn !px-3 !py-1.5" onClick={clear} disabled={!total}><RotateCcw size={15} /> إفراغ</button>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {TRAY.map((s) => {
              const e = EL.get(s)!;
              const n = counts[s] ?? 0;
              return (
                <div key={s} className={cn("rounded-2xl border bg-white p-2.5 text-center transition", n ? "border-forest-400 shadow-md" : "border-forest-100")}>
                  <svg viewBox="0 0 60 60" className="mx-auto h-12 w-12">
                    <AtomBall cx={30} cy={30} r={12 + e.rBall * 14} sym={s} label={s} />
                  </svg>
                  <div className="mt-0.5 text-sm font-bold">{e.ar}</div>
                  <div className="mt-1.5">
                    <Stepper value={n} onChange={(v) => set(s, v)} size="sm" max={MAX_ATOMS} label={`عدد ذرّات ${e.ar}`} />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-2 text-xs text-forest-600">الحدّ الأقصى <span className="num">{MAX_ATOMS}</span> ذرّة في الدورق.</div>
        </div>

        {/* الدورق والنتيجة */}
        <div className="flex flex-col gap-3">
          <div className="relative rounded-3xl bg-gradient-to-b from-forest-50 to-white p-3 ring-1 ring-forest-100">
            {bonded && exact?.model ? (
              <div className="fade-in">
                <MoleculeViewer model={MODELS[exact.model]} ariaLabel={`نموذج ${exact.name}`} />
                <div className="mt-1 text-center text-xs font-semibold text-forest-600">اسحب لتدوير الجزيء</div>
              </div>
            ) : (
              <Flask counts={counts} />
            )}
            <div className="mt-2 flex justify-center">
              <button className="btn-primary" disabled={!canBond} onClick={() => setBonded((b) => !b)}>
                {bonded ? <><Unlink size={16} /> فكّ الارتباط</> : <><Link2 size={16} /> اربط الذرّات</>}
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-forest-200 bg-white p-4" aria-live="polite">
            {total === 0 ? (
              <div className="text-center text-forest-500">الدورق فارغ.</div>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <M t={texOfCounts(counts)} size="big" />
                  <div className="flex gap-2">
                    <Pill tone="sky">أنواع الذرّات: <span className="num">{kinds}</span></Pill>
                    <Pill tone="sand">عدد الذرّات: <span className="num">{total}</span></Pill>
                  </div>
                </div>
                <div className="mt-2 text-[15px] leading-8">
                  {exact ? (
                    <>
                      هذه تركيبة <b>{exact.name}</b>
                      {" — "}
                      <Pill tone={exact.kind === "element" ? "green" : "clay"}>{exact.kind === "element" ? "عنصر" : "مركّب"}</Pill>{" "}
                      <span className="text-forest-700">({STRUCTURE_LABEL[exact.structure]})</span>.
                      <div className="mt-1 text-forest-800">
                        {exact.kind === "element"
                          ? `كلّ الذرّات من نوع واحد (${Object.keys(exact.composition).map((s) => EL.get(s)?.ar ?? s).join("، ")}) ← عنصر، حتى لو وُجدت أكثر من ذرّة.`
                          : `الذرّات من ${kinds} أنواع مختلفة متّحدة كيميائياً ← مركّب.`}
                      </div>
                      <div className="mt-1 text-sm text-forest-600">{exact.desc}</div>
                    </>
                  ) : first ? (
                    <>
                      تُكافئ <b className="num">{first.k}</b> جزيئات (أو وحدات) من <b>{first.m.name}</b> <F f={first.m.formula} />.
                      {rec.multiples.length > 1 && (
                        <span className="text-forest-600"> وقد تكون أيضاً {rec.multiples.slice(1).map((x) => `${x.k} من ${x.m.name}`).join(" أو ")}.</span>
                      )}
                    </>
                  ) : kinds === 1 && total === 1 ? (
                    <>ذرّة واحدة منفردة. لا تستقرّ ذرّات معظم العناصر منفردة، فتتّحد غالباً مع ذرّات أخرى (إلا الهيليوم).</>
                  ) : (
                    <>
                      {kinds === 1 ? "ذرّات من نوع واحد، لكنّ هذا العدد لا يكوّن جزيئاً مألوفاً في الدرس." : `ذرّات من ${kinds} أنواع، لكنّ هذه النسبة لا تكوّن مادة معروفة في الدرس.`}{" "}
                      <span className="text-forest-600">تذكّر: الذرّات لا ترتبط بأيّ نسبة تشاء؛ لكلّ مادة تركيبها المحدّد.</span>
                    </>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {collected.length > 0 && (
        <div className="mt-5 rounded-2xl bg-forest-50 p-4 ring-1 ring-forest-100">
          <div className="mb-2 text-sm font-bold text-forest-700">موادّ بنيتها حتى الآن:</div>
          <div className="flex flex-wrap gap-2">
            {collected.map((id) => {
              const m = MAT.get(id)!;
              return (
                <span key={id} className="fade-in inline-flex items-center gap-2 rounded-xl bg-white px-3 py-1.5 text-sm font-bold shadow-sm ring-1 ring-forest-100">
                  <F f={m.formula} /> {m.name}
                  <Pill tone={m.kind === "element" ? "green" : "clay"}>{m.kind === "element" ? "عنصر" : "مركّب"}</Pill>
                </span>
              );
            })}
          </div>
        </div>
      )}
      <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-forest-700">
        <span>جاهز لرؤية التجربتين العمليتين اللتين يعرضهما الكتاب؟</span>
        <button className="btn-primary" onClick={() => onNeedGo("experiments")}>
          انتقل إلى تجربتا الكتاب <ArrowLeft size={16} />
        </button>
      </div>
    </div>
  );
}

export default function IntroTab({ go }: { go: (t: string) => void }) {
  return (
    <div className="space-y-6">
      <TabHeader icon={<Puzzle size={30} />} eyebrow="تمهيد" title="من الحروف إلى تركيب المادة" page="131–132">
        <p>
          نبدأ من حيث يبدأ الكتاب: كيف تتكوّن المواد المحيطة بنا من لبنات صغيرة؟ جرّب بنفسك، ثم ابنِ موادّك الأولى بالذرّات.
        </p>
      </TabHeader>
      <LessonMap go={go} />
      <LettersGame />
      <Workshop onNeedGo={go} />
    </div>
  );
}
