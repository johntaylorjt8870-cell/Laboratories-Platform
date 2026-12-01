import { useMemo, useState } from "react";
import { Table2, RotateCcw, Flame, Check, X } from "lucide-react";
import { Callout, Lab, MiniQuiz, SectionTitle, SubTitle, Tag } from "@/components/ui";
import { C, M, MB, Rich } from "@/lib/tex";
import { ELEMENT_TABLE, buildCompound, chargeCe, sp, type ElementRow } from "@/data/chem";
import { cn } from "@/utils/cn";

type Filter = "all" | "v1" | "v2" | "v3" | "metal" | "nonmetal" | "multi";

const FILTERS: Array<{ id: Filter; label: string; test: (e: ElementRow) => boolean }> = [
  { id: "all", label: "الكل", test: () => true },
  { id: "v1", label: "تكافؤ 1", test: (e) => e.valence === 1 },
  { id: "v2", label: "تكافؤ 2", test: (e) => e.valence === 2 },
  { id: "v3", label: "تكافؤ 3", test: (e) => e.valence === 3 },
  { id: "metal", label: "فلزّات", test: (e) => e.type === "metal" },
  { id: "nonmetal", label: "لافلزّات", test: (e) => e.type === "nonmetal" },
  { id: "multi", label: "عنصر بتكافؤين", test: (e) => !!e.roman },
];

const ionOf = (e: ElementRow) => `${e.sym}^${chargeCe(e.sign * e.valence)}`;
const eqOf = (e: ElementRow) =>
  e.sign > 0
    ? `${e.sym} -> ${ionOf(e)} + ${e.valence === 1 ? "" : e.valence}e-`
    : `${e.sym} + ${e.valence === 1 ? "" : e.valence}e- -> ${ionOf(e)}`;

const exampleOf = (e: ElementRow) => {
  const self = sp(e.speciesId);
  if (e.sign > 0) return buildCompound(self, sp("O"));
  return buildCompound(sp("Na"), self);
};

/* ---------------------------------------------------------------------------
   الأيدي: تمثيل بصري للتكافؤ
   ------------------------------------------------------------------------ */
function Hands({ n, sign }: { n: number; sign: 1 | -1 }) {
  return (
    <div className="flex items-center justify-center gap-1.5" aria-label={`تكافؤ ${n}`}>
      {Array.from({ length: n }).map((_, i) => (
        <span
          key={i}
          className={cn("pop-in h-7 w-3.5 rounded-full", sign > 0 ? "bg-gradient-to-b from-pos-400 to-pos-600" : "bg-gradient-to-b from-neg-400 to-neg-600")}
          style={{ animationDelay: `${i * 90}ms` }}
        />
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------------------
   مستكشف الجدول
   ------------------------------------------------------------------------ */
function Explorer() {
  const [filter, setFilter] = useState<Filter>("all");
  const [sel, setSel] = useState<string>("Na");
  const test = FILTERS.find((f) => f.id === filter)!.test;
  const e = ELEMENT_TABLE.find((x) => x.key === sel)!;
  const ex = exampleOf(e);

  return (
    <Lab title="جدول تكافؤات بعض العناصر (ص20): استكشفه" hint="انقر على أي عنصر لتفتح بطاقته">
      <div className="mb-4 flex flex-wrap items-center gap-2" role="group" aria-label="تصفية الجدول">
        {FILTERS.map((f) => (
          <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)} className="chip">
            <Rich>{f.label}</Rich>
          </button>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {ELEMENT_TABLE.map((x, i) => {
              const on = test(x);
              const picked = sel === x.key;
              return (
                <button
                  key={x.key}
                  type="button"
                  onClick={() => setSel(x.key)}
                  aria-pressed={picked}
                  aria-label={`${x.ar} ${x.roman ?? ""} تكافؤه ${x.valence}`}
                  className={cn(
                    "fade-up group relative flex flex-col items-center rounded-2xl border-2 px-2 pb-2.5 pt-3 transition duration-300",
                    x.sign > 0 ? "bg-pos-50 border-pos-100" : "bg-neg-50 border-neg-100",
                    picked && (x.sign > 0 ? "!border-pos-500 shadow-lift -translate-y-1" : "!border-neg-500 shadow-lift -translate-y-1"),
                    !on && "scale-95 opacity-25 grayscale",
                    on && !picked && "hover:-translate-y-0.5 hover:shadow-soft"
                  )}
                  style={{ animationDelay: `${i * 30}ms` }}
                >
                  <span className={cn("num absolute start-2 top-1.5 grid h-6 w-6 place-items-center rounded-full text-[0.85rem] font-bold text-white", x.sign > 0 ? "bg-pos-600" : "bg-neg-600")}>
                    {x.valence}
                  </span>
                  {x.roman && (
                    <span className="absolute end-2 top-1.5 rounded-full bg-sand-200 px-1.5 text-[0.7rem] font-bold text-sand-700">
                      <M t={x.roman} />
                    </span>
                  )}
                  <div className="mt-2 text-[1.6rem] text-leaf-950"><C f={x.sym} /></div>
                  <div className="text-[0.82rem] font-semibold text-leaf-800">{x.ar}</div>
                  <div className="mt-0.5 text-[0.9rem] text-leaf-900"><C f={ionOf(x)} /></div>
                </button>
              );
            })}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-4 text-[0.85rem] text-muted">
            <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded-full bg-pos-500" /> يكوّن أيونًا موجبًا</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded-full bg-neg-500" /> يكوّن أيونًا سالبًا</span>
            <span className="inline-flex items-center gap-1.5"><span className="rounded-full bg-sand-200 px-1.5 text-[0.7rem] font-bold text-sand-700">II</span> رقم روماني للتكافؤ</span>
          </div>
        </div>

        <div key={e.key} className={cn("fade-up rounded-2xl border-2 p-4", e.sign > 0 ? "border-pos-200 bg-gradient-to-b from-pos-50 to-white" : "border-neg-200 bg-gradient-to-b from-neg-50 to-white")}>
          <div className="mb-2 flex items-center justify-between">
            <div>
              <div className="text-[1.25rem] font-bold text-leaf-900">{e.ar}{e.roman ? ` (${e.roman})` : ""}</div>
              <div className="text-[0.85rem] text-muted">{e.type === "metal" ? "فلزّ" : "لافلزّ"} · العدد الذرّي <span className="num">{e.Z}</span></div>
            </div>
            <div className="tex-xl text-leaf-950"><C f={e.sym} /></div>
          </div>
          <div className="my-3 rounded-xl bg-white p-3 ring-1 ring-leaf-100">
            <div className="mb-2 text-center text-[0.85rem] font-semibold text-muted">التكافؤ <span className="num text-[1.15rem] font-bold text-leaf-900">{e.valence}</span> = عدد الأيدي</div>
            <Hands n={e.valence} sign={e.sign} />
          </div>
          <div className="rounded-xl bg-white p-2 ring-1 ring-leaf-100"><MB t={`\\ce{${eqOf(e)}}`} /></div>
          <div className="mt-3 rounded-xl bg-leaf-50 p-3 ring-1 ring-leaf-100">
            <div className="mb-1 text-[0.82rem] font-semibold text-leaf-700">مثال على مركّب</div>
            <div className="flex items-center justify-between gap-2">
              <div className="tex-lg text-leaf-950"><C f={ex.ce} /></div>
              <div className="text-end text-[0.95rem] font-bold text-leaf-800">{ex.name}</div>
            </div>
          </div>
        </div>
      </div>
    </Lab>
  );
}

/* ---------------------------------------------------------------------------
   الفلزّان ثنائيّا التكافؤ
   ------------------------------------------------------------------------ */
const DUAL = {
  Fe: {
    ar: "الحديد",
    states: [
      { id: "Fe2", roman: "II", ox: "FeO", name: "أكسيد الحديد II", color: "#2c2f2d", fact: "مسحوق أسود، يتكوّن عند ارتفاع الحرارة الشديدة." },
      { id: "Fe3", roman: "III", ox: "Fe2O3", name: "أكسيد الحديد III", color: "#a4502f", fact: "مسحوق بنّي محمرّ؛ وهو المكوّن الأساسي للصدأ (مع الماء)." },
    ],
  },
  Cu: {
    ar: "النحاس",
    states: [
      { id: "Cu1", roman: "I", ox: "Cu2O", name: "أكسيد النحاس I", color: "#c4552f", fact: "مسحوق أحمر برتقالي." },
      { id: "Cu2", roman: "II", ox: "CuO", name: "أكسيد النحاس II", color: "#26302c", fact: "مسحوق أسود؛ يتكوّن عند تسخين النحاس في الهواء." },
    ],
  },
} as const;

function DualLab() {
  const [metal, setMetal] = useState<"Fe" | "Cu">("Fe");
  const [which, setWhich] = useState(1);
  const d = DUAL[metal];
  const st = d.states[which];
  const cat = sp(st.id);
  const built = buildCompound(cat, sp("O"));

  return (
    <Lab title="لماذا يحتاج الحديد والنحاس رقمًا رومانيًا؟" hint="بدّل بين التكافؤين وراقب الصيغة والاسم واللون">
      <div className="mb-4 flex flex-wrap gap-2">
        {(["Fe", "Cu"] as const).map((m) => (
          <button key={m} type="button" aria-pressed={metal === m} onClick={() => { setMetal(m); setWhich(0); }} className="chip">
            <C f={m} /> {DUAL[m].ar}
          </button>
        ))}
        <span className="mx-1 hidden h-8 w-px bg-leaf-200 sm:block" />
        {d.states.map((s, i) => (
          <button key={s.id} type="button" aria-pressed={which === i} onClick={() => setWhich(i)} className="chip is-pos">
            التكافؤ <M t={s.roman} />
          </button>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-[1fr_1.1fr]">
        <div className="grid place-items-center rounded-2xl bg-gradient-to-br from-white to-leaf-50 p-5 ring-1 ring-leaf-100">
          <div key={st.id} className="pop-in relative grid h-44 w-44 place-items-center">
            <div className="absolute inset-0 rounded-full opacity-25 blur-xl" style={{ background: st.color }} />
            <div className="absolute inset-3 rounded-full shadow-inner" style={{ background: `radial-gradient(circle at 35% 30%, ${st.color}cc, ${st.color})`, boxShadow: "inset 0 -10px 24px rgba(0,0,0,.28), 0 12px 24px -10px rgba(0,0,0,.35)" }} />
            <div className="tex-lg relative text-white drop-shadow"><C f={built.ce} /></div>
          </div>
          <div className="mt-2 text-center text-[0.88rem] text-muted">لون مسحوق المركّب (إثراء)</div>
        </div>
        <div className="space-y-3">
          <div className="rounded-2xl bg-white p-3 ring-1 ring-leaf-100">
            <div className="grid place-items-center"><MB t={`\\ce{${cat.base}^${chargeCe(cat.charge)}} \\;+\\; \\ce{O^2-} \\;\\longrightarrow\\; \\ce{${built.ce}}`} /></div>
          </div>
          <div className="rounded-2xl bg-white p-3 ring-1 ring-leaf-100">
            <div className="text-center text-[0.82rem] font-semibold text-muted">التحقّق من التعادل</div>
            <MB t={built.checkTex} />
          </div>
          <div className="rounded-2xl bg-leaf-100 p-3 text-center ring-1 ring-leaf-200">
            <div className="text-[1.1rem] font-bold text-leaf-900">{built.name}</div>
          </div>
          <p className="text-[0.97rem] leading-[1.9]"><Rich>{st.fact}</Rich></p>
        </div>
      </div>

      <Callout tone="key" title="الدرس المستفاد" className="mt-4">
        <p><Rich>للحديد مركّبان مع الأكسجين بصيغتين ولونين وخصائص مختلفة: $ce:FeO$ و$ce:Fe2O3$. لو كتبنا «أكسيد الحديد» فقط لما عرفنا أيّهما نقصد، لذلك يُضاف **الرقم الروماني** (تكافؤ الفلزّ) إلى الاسم. أما الزنك فتكافؤه $2$ فقط، فيكفي «أكسيد الزنك».</Rich></p>
      </Callout>
    </Lab>
  );
}

/* ---------------------------------------------------------------------------
   سباق التكافؤ
   ------------------------------------------------------------------------ */
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function Sprint() {
  const [round, setRound] = useState(0);
  const queue = useMemo(() => shuffle(ELEMENT_TABLE).slice(0, 10), [round]);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(0);

  const done = i >= queue.length;
  const e = queue[Math.min(i, queue.length - 1)];
  const answered = picked !== null;
  const right = picked === e.valence;

  const choose = (v: number) => {
    if (answered) return;
    setPicked(v);
    if (v === e.valence) {
      setScore((s) => s + 1);
      setStreak((s) => {
        const n = s + 1;
        setBest((b) => Math.max(b, n));
        return n;
      });
    } else setStreak(0);
  };
  const next = () => {
    setI((x) => x + 1);
    setPicked(null);
  };
  const again = () => {
    setRound((r) => r + 1);
    setI(0);
    setPicked(null);
    setScore(0);
    setStreak(0);
  };

  return (
    <Lab title="سباق التكافؤ: عشرة عناصر، أجبْ بسرعة" hint="اختر التكافؤ الصحيح لكل عنصر">
      {done ? (
        <div className="pop-in grid place-items-center gap-3 py-4 text-center">
          <div className="grid h-16 w-16 place-items-center rounded-full bg-leaf-600 text-white"><Flame size={30} /></div>
          <div className="text-[1.3rem] font-bold text-leaf-900">نتيجتك: <span className="num">{score}</span> من <span className="num">10</span></div>
          <div className="text-muted">أطول سلسلة إجابات صحيحة متتالية: <span className="num font-bold">{best}</span></div>
          <button type="button" onClick={again} className="btn btn-primary"><RotateCcw size={16} /> جولة جديدة</button>
        </div>
      ) : (
        <div className="grid items-center gap-5 md:grid-cols-[auto_1fr]">
          <div key={`${round}-${i}`} className="pop-in mx-auto grid h-40 w-40 place-items-center rounded-3xl bg-gradient-to-br from-white to-leaf-50 shadow-soft ring-1 ring-leaf-100">
            <div>
              <div className="tex-xl text-center text-leaf-950"><C f={e.sym} /></div>
              <div className="text-center text-[0.95rem] font-semibold text-leaf-800">{e.ar}{e.roman ? ` (${e.roman})` : ""}</div>
            </div>
          </div>
          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[0.92rem] text-muted">
              <span>السؤال <span className="num font-bold text-leaf-800">{i + 1}</span> من <span className="num">10</span></span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sand-100 px-3 py-0.5 font-semibold text-sand-700"><Flame size={15} /> السلسلة: <span className="num">{streak}</span></span>
            </div>
            <div className="mb-3 text-[1.05rem] font-semibold text-leaf-900">ما تكافؤ هذا العنصر في جدول الكتاب؟</div>
            <div className="grid grid-cols-3 gap-3">
              {[1, 2, 3].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => choose(v)}
                  disabled={answered && v !== e.valence && v !== picked}
                  className={cn(
                    "num rounded-2xl border-2 py-4 text-[1.8rem] font-bold transition",
                    !answered && "border-leaf-200 bg-white hover:-translate-y-0.5 hover:border-leaf-400 hover:bg-leaf-50",
                    answered && v === e.valence && "border-leaf-500 bg-leaf-100 text-leaf-800",
                    answered && v === picked && v !== e.valence && "shake border-neg-400 bg-neg-50 text-neg-700",
                    answered && v !== e.valence && v !== picked && "opacity-40"
                  )}
                >
                  {v}
                </button>
              ))}
            </div>
            {answered && (
              <div className={cn("fade-up mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl px-4 py-2.5 text-[0.98rem]", right ? "bg-leaf-50 text-leaf-900 ring-1 ring-leaf-200" : "bg-neg-50 text-neg-700")}>
                <span className="inline-flex items-center gap-2">
                  {right ? <Check size={18} /> : <X size={18} />}
                  <Rich>{right ? `صحيح! أيون ${e.ar}: $ce:${ionOf(e)}$` : `تكافؤ ${e.ar}${e.roman ? ` ${e.roman}` : ""} هو **${e.valence}**.`}</Rich>
                </span>
                <button type="button" onClick={next} className="btn btn-primary">{i + 1 === queue.length ? "النتيجة" : "التالي"}</button>
              </div>
            )}
          </div>
        </div>
      )}
    </Lab>
  );
}

/* ---------------------------------------------------------------------------
   الصفحة
   ------------------------------------------------------------------------ */
export default function ValenceTable() {
  return (
    <div className="space-y-9">
      <SectionTitle
        kicker="ص20 · جدول تكافؤات بعض العناصر"
        title="جدول التكافؤات: أداة عمل لا قائمة للحفظ"
        sub="حين تريد كتابة صيغة، ابحث عن العنصر في الجدول، واقرأ تكافؤه، ثم انتقل إلى الشريك. الأعداد كلّها صغيرة ($1$ أو $2$ أو $3$)."
        icon={<Table2 size={22} />}
      />

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="card p-5">
          <div className="mb-2"><Tag kind="book">جدول تكافؤات بعض العناصر · ص20</Tag></div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[420px] text-center text-[0.97rem]">
              <thead className="bg-leaf-100 text-leaf-900">
                <tr>
                  <th className="px-2 py-2">العنصر</th>
                  <th className="px-2 py-2">التكافؤ</th>
                  <th className="px-2 py-2">العنصر</th>
                  <th className="px-2 py-2">التكافؤ</th>
                </tr>
              </thead>
              <tbody className="[&_td]:px-2 [&_td]:py-1.5 [&_tr]:border-t [&_tr]:border-leaf-100">
                {[
                  ["\\ce{Na}", 1, "\\ce{Ca}", 2],
                  ["\\ce{H}", 1, "\\ce{O}", 2],
                  ["\\ce{Br}", 1, "\\ce{Zn}", 2],
                  ["\\ce{K}", 1, "\\ce{Al}", 3],
                  ["\\ce{Cl}", 1, "\\ce{Fe}\\,(\\mathrm{III})", 3],
                  ["\\ce{Ag}", 1, "\\ce{Fe}\\,(\\mathrm{II})", 2],
                  ["\\ce{S}", 2, "\\ce{Cu}\\,(\\mathrm{II})", 2],
                  ["\\ce{Mg}", 2, "\\ce{Cu}\\,(\\mathrm{I})", 1],
                ].map(([a, va, b, vb], ri) => (
                  <tr key={ri}>
                    <td><M t={String(a)} /></td>
                    <td><M t={String(va)} /></td>
                    <td><M t={String(b)} /></td>
                    <td><M t={String(vb)} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="space-y-4">
          <Callout tone="tip" title="كيف تقرأ الجدول؟">
            <ul className="list-disc space-y-1.5 ps-5">
              <li><Rich>العنصر ذو تكافؤ واحد ($ce:Na$ و$ce:Ca$ و$ce:Zn$...) يُكتب اسمه بلا رقم روماني.</Rich></li>
              <li><Rich>العنصر ذو تكافؤين ($ce:Fe$ و$ce:Cu$) يظهر مرتين بين قوسين: $ce:Fe(III)$ و$ce:Fe(II)$.</Rich></li>
              <li><Rich>الجدول فيه «بعض العناصر» فقط، فلا تعمّمه على عنصر غير مذكور.</Rich></li>
            </ul>
          </Callout>
          <Callout tone="warn" title="انتبه إلى الأكسجين">
            <p><Rich>تكافؤ الأكسجين في المركّبات الأيونية $2$ لأنه يكتسب إلكترونين، وهذا لا يعني أن سطحه فيه إلكترونان (سطحه $6$).</Rich></p>
          </Callout>
        </div>
      </div>

      <Explorer />
      <DualLab />
      <Sprint />

      <div>
        <SubTitle>تحقّق من فهمك</SubTitle>
        <div className="grid gap-4 lg:grid-cols-2">
          <MiniQuiz
            id="val-q1"
            q="أيّ هذه العناصر تكافؤه $3$ في جدول الكتاب؟"
            options={["$ce:Mg$", "$ce:Al$", "$ce:Zn$", "$ce:Cl$"]}
            answer={1}
            explain="الألمنيوم $ce:Al$ يفقد ثلاثة إلكترونات فيكوّن $ce:Al^3+$، فتكافؤه $3$."
            hint="الألمنيوم هو العنصر الوحيد بين الخيارات الذي يفقد $3$ إلكترونات."
          />
          <MiniQuiz
            id="val-q2"
            q="لماذا نكتب «أكسيد الحديد III» ولا نكتب «أكسيد الزنك II»؟"
            options={["لأن الحديد أثقل من الزنك", "لأن للحديد تكافؤين فيلزم تحديد أحدهما، وللزنك تكافؤ واحد فقط", "لأن الزنك لا يرتبط بالأكسجين", "لأن الرقم الروماني يدلّ على عدد الذرّات"]}
            answer={1}
            explain="الرقم الروماني يُحدّد تكافؤ الفلزّ عندما يكون له أكثر من تكافؤ. الزنك تكافؤه $2$ فقط فلا التباس."
            hint="متى يلزمنا رقم لتحديد المركّب؟"
          />
        </div>
      </div>

      <Callout tone="enrich" title="إثراء: من أين يأتي تكافؤان للعنصر الواحد؟">
        <p><Rich>الحديد والنحاس من «العناصر الانتقالية»: سويّتها الخارجية وما قبلها قريبتان في الطاقة، فيمكن أن تفقد الذرّة إلكترونين أو ثلاثة (الحديد)، أو واحدًا أو اثنين (النحاس). لذلك نحتاج مجموعتين من القيم في الجدول.</Rich></p>
        <MB t="\ce{Fe -> Fe^2+ + 2e-}\qquad\ce{Fe -> Fe^3+ + 3e-}" />
      </Callout>
    </div>
  );
}
