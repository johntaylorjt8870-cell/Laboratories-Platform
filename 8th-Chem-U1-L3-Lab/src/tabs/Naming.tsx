import { useMemo, useState } from "react";
import { Tags, ArrowDownUp, Utensils, BrickWall, Mountain, Flame, Droplets, RotateCcw } from "lucide-react";
import { Callout, Lab, MiniQuiz, SectionTitle, SubTitle, Tag } from "@/components/ui";
import { C, M, MB, P, Rich } from "@/lib/tex";
import { ACID_NAMES, buildCompound, chargeCe, sp } from "@/data/chem";
import { cn } from "@/utils/cn";

/* ---------------------------------------------------------------------------
   مختبر تفكيك الاسم: الصيغة يسارًا ← الاسم يمينًا
   ------------------------------------------------------------------------ */
const LIST: Array<[string, string]> = [
  ["Zn", "O"],
  ["Fe2", "O"],
  ["Fe3", "O"],
  ["Cu1", "O"],
  ["Ca", "Cl"],
  ["K", "SO4"],
  ["Al", "NO3"],
  ["NH4", "NO3"],
  ["NH4", "Cl"],
  ["Zn", "SO4"],
  ["Ca", "OH"],
  ["Na", "OH"],
  ["Zn", "CH3COO"],
  ["Ca", "CO3"],
  ["Na", "PO4"],
  ["Al", "SO4"],
];

function DecomposeLab() {
  const [i, setI] = useState(6);
  const [cId, aId] = LIST[i];
  const cat = sp(cId);
  const an = sp(aId);
  const b = useMemo(() => buildCompound(cat, an), [cat, an]);

  const catPartTex = b.nc > 1 && cat.kind === "radical" ? `(${cat.base})${b.nc}` : `${cat.base}${b.nc > 1 ? b.nc : ""}`;
  const anPartTex = b.na > 1 && an.kind === "radical" ? `(${an.base})${b.na}` : `${an.base}${b.na > 1 ? b.na : ""}`;

  return (
    <Lab title="مختبر التسمية: الصيغة والاسم وجهان متقابلان" hint="اختر مركّبًا وراقب كيف ينعكس الترتيب">
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="اختر المركّب">
        {LIST.map(([c, a], k) => {
          const bb = buildCompound(sp(c), sp(a));
          return (
            <button key={k} type="button" aria-pressed={i === k} onClick={() => setI(k)} className="chip">
              <C f={bb.ce} />
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl bg-gradient-to-b from-white to-leaf-50 p-4 ring-1 ring-leaf-100 sm:p-6">
        <div key={`${cId}-${aId}`} className="fade-up mx-auto max-w-2xl">
          {/* صفّ الصيغة: من اليسار إلى اليمين */}
          <div className="mb-1 text-center text-[0.82rem] font-semibold text-muted">الصيغة تُقرأ من اليسار إلى اليمين ←</div>
          <div dir="ltr" className="grid grid-cols-2 gap-4">
            <div className="relative rounded-2xl bg-pos-50 p-4 text-center ring-2 ring-pos-200">
              <span className="num absolute -top-3 start-3 grid h-7 w-7 place-items-center rounded-full bg-pos-600 text-[0.85rem] font-bold text-white">1</span>
              <div className="tex-xl text-pos-700"><C f={catPartTex} /></div>
              <div className="mt-1 text-[0.9rem] text-pos-700"><C f={`${cat.base}^${chargeCe(cat.charge)}`} /></div>
              <div className="text-[0.8rem] font-semibold text-pos-600">الجزء الموجب</div>
            </div>
            <div className="relative rounded-2xl bg-neg-50 p-4 text-center ring-2 ring-neg-200">
              <span className="num absolute -top-3 start-3 grid h-7 w-7 place-items-center rounded-full bg-neg-600 text-[0.85rem] font-bold text-white">2</span>
              <div className="tex-xl text-neg-700"><C f={anPartTex} /></div>
              <div className="mt-1 text-[0.9rem] text-neg-700"><C f={`${an.base}^${chargeCe(an.charge)}`} /></div>
              <div className="text-[0.8rem] font-semibold text-neg-600">الجزء السالب</div>
            </div>
          </div>

          <div dir="ltr" className="grid grid-cols-2 gap-4 py-2 text-leaf-400">
            <div className="grid place-items-center"><ArrowDownUp size={26} /></div>
            <div className="grid place-items-center"><ArrowDownUp size={26} /></div>
          </div>

          {/* صفّ الاسم: من اليمين إلى اليسار — فيتقابل الموجب مع الموجب والسالب مع السالب */}
          <div dir="rtl" className="grid grid-cols-2 gap-4">
            <div className="relative rounded-2xl bg-neg-100 p-4 text-center ring-2 ring-neg-200">
              <span className="num absolute -top-3 start-3 grid h-7 w-7 place-items-center rounded-full bg-neg-600 text-[0.85rem] font-bold text-white">1</span>
              <div className="text-[1.45rem] font-bold text-neg-700">{an.ar}</div>
              <div className="text-[0.8rem] font-semibold text-neg-600">يُذكر أولًا</div>
            </div>
            <div className="relative rounded-2xl bg-pos-100 p-4 text-center ring-2 ring-pos-200">
              <span className="num absolute -top-3 start-3 grid h-7 w-7 place-items-center rounded-full bg-pos-600 text-[0.85rem] font-bold text-white">2</span>
              <div className="text-[1.45rem] font-bold text-pos-700">
                {cat.ar}
                {cat.roman && <> <span className="rounded-lg bg-sand-200 px-2 text-[1.1rem] text-sand-700"><M t={cat.roman} /></span></>}
              </div>
              <div className="text-[0.8rem] font-semibold text-pos-600">{cat.roman ? "مع الرقم الروماني" : "بلا رقم روماني"}</div>
            </div>
          </div>
          <div className="mt-1 text-center text-[0.82rem] font-semibold text-muted">← الاسم يُقرأ من اليمين إلى اليسار</div>

          <div className="mt-5 grid place-items-center rounded-2xl bg-leaf-600 px-4 py-3 text-white shadow-lg">
            <div className="text-[0.8rem] opacity-80">اسم المركّب</div>
            <div className="text-[1.5rem] font-bold">{b.name}</div>
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <div className="rounded-2xl bg-white p-4 text-[0.99rem] leading-[1.95] ring-1 ring-leaf-100">
          <Rich>
            {b.bracket
              ? `القوس في $ce:${b.ce}$ **لا يظهر في الاسم**: نقول «${b.name}» ولا نقول «${b.name} اثنين».`
              : b.water
              ? "هذا المركّب هو الماء."
              : an.kind === "radical" || cat.kind === "radical"
              ? "الجذر يُسمّى باسمه الخاص ثم يُذكر الفلزّ."
              : "المركّب ثنائي العناصر: اسم اللافلزّ ينتهي بـ«يد» ثم اسم الفلزّ."}
          </Rich>
        </div>
        <div className="rounded-2xl bg-white p-4 text-[0.99rem] leading-[1.95] ring-1 ring-leaf-100">
          <Rich>
            {cat.multi
              ? `للفلزّ هنا أكثر من تكافؤ، فيُكتب تكافؤه **${cat.roman}** بين الأسماء. حسابه: $${b.nc === 1 ? "" : b.nc}x+${b.na}\\times(-${b.b})=0$ ⇒ $x=${b.a}$.`
              : `تكافؤ ${cat.ar} واحد فقط في الجدول، فلا حاجة إلى رقم روماني.`}
          </Rich>
        </div>
      </div>
    </Lab>
  );
}

/* ---------------------------------------------------------------------------
   حلّال التكافؤ المجهول
   ------------------------------------------------------------------------ */
const SOLVE: Array<[string, string]> = [
  ["Fe2", "O"],
  ["Fe3", "O"],
  ["Cu2", "O"],
  ["Cu1", "O"],
  ["Fe2", "Cl"],
  ["Fe3", "Cl"],
  ["Cu1", "Cl"],
  ["Cu2", "SO4"],
  ["Fe3", "SO4"],
];

function ValenceSolver() {
  const [i, setI] = useState(1);
  const [step, setStep] = useState(0);
  const [cId, aId] = SOLVE[i];
  const cat = sp(cId);
  const an = sp(aId);
  const b = buildCompound(cat, an);
  const m = b.nc;
  const k = b.na;
  const c = b.b;
  const mx = m === 1 ? "x" : `${m}x`;
  const kc = k * c;
  const x = kc / m;

  const lines = [
    { t: "نفترض تكافؤ الفلزّ مجهولًا $x$ ونطبّق قاعدة التعادل.", tex: `${mx} + ${k}\\times(-${c}) = 0` },
    { t: "ننقل الحدّ السالب إلى الطرف الآخر.", tex: `${mx} = ${k}\\times ${c} = ${kc}` },
    { t: "نقسم على عدد ذرّات الفلزّ.", tex: m === 1 ? `x = ${kc}` : `x = \\dfrac{${kc}}{${m}} = ${x}` },
  ];

  const pick = (k2: number) => {
    setI(k2);
    setStep(0);
  };

  return (
    <Lab title="حلّال التكافؤ المجهول: من الصيغة إلى الرقم الروماني" hint="اكشف الخطوات واحدة واحدة">
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="اختر المركّب">
        {SOLVE.map(([c2, a2], k2) => {
          const bb = buildCompound(sp(c2), sp(a2));
          return (
            <button key={k2} type="button" aria-pressed={i === k2} onClick={() => pick(k2)} className="chip">
              <C f={bb.ce} />
            </button>
          );
        })}
      </div>

      <div className="grid gap-5 md:grid-cols-[auto_1fr]">
        <div className="grid min-w-[220px] place-items-center rounded-2xl bg-gradient-to-br from-white to-leaf-50 p-5 ring-1 ring-leaf-100">
          <div className="text-[0.82rem] font-semibold text-muted">المركّب</div>
          <div className="tex-xl text-leaf-950"><C f={b.ce} /></div>
          <div className="mt-2 text-[0.88rem] text-muted"><Rich>{`الأيون السالب: $ce:${an.base}^${chargeCe(an.charge)}$ (تكافؤه $${c}$)`}</Rich></div>
          <div className="mt-1 text-[0.88rem] text-muted">الفلزّ: <span className="font-bold text-leaf-800">{cat.ar}</span> = <M t="x" /> ؟</div>
        </div>

        <div className="space-y-2.5">
          {lines.map((l, idx) => (
            <div
              key={idx}
              className={cn("rounded-2xl bg-white p-3 ring-1 ring-leaf-100 transition-all duration-500", idx < step ? "opacity-100" : "pointer-events-none h-0 overflow-hidden p-0 opacity-0 ring-0")}
              aria-hidden={idx >= step}
            >
              <div className="flex items-start gap-2 text-[0.97rem]">
                <span className="num mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-leaf-600 text-[0.8rem] font-bold text-white">{idx + 1}</span>
                <span><Rich>{l.t}</Rich></span>
              </div>
              <MB t={l.tex} />
            </div>
          ))}
          {step >= 3 && (
            <div className="pop-in rounded-2xl bg-leaf-100 p-3 text-center ring-1 ring-leaf-300">
              <div className="text-[0.82rem] font-semibold text-leaf-700">تكافؤ {cat.ar} = <span className="num font-bold">{x}</span> ⇒ الرقم الروماني <span className="rounded bg-sand-200 px-1.5 font-bold text-sand-700"><M t={cat.roman ?? ""} /></span></div>
              <div className="text-[1.3rem] font-bold text-leaf-900">{b.name}</div>
            </div>
          )}
          <div className="flex gap-2 pt-1">
            <button type="button" className="btn btn-primary" disabled={step >= 3} onClick={() => setStep((s) => s + 1)}>اكشف الخطوة التالية</button>
            <button type="button" className="btn btn-ghost" disabled={step === 0} onClick={() => setStep(0)}><RotateCcw size={16} /> إعادة</button>
          </div>
        </div>
      </div>
    </Lab>
  );
}

/* ---------------------------------------------------------------------------
   الأسماء الشائعة (السؤال الخامس ص23) — بطاقات تنقلب
   ------------------------------------------------------------------------ */
const COMMON = [
  { id: "salt", common: "ملح الطعام", sci: "كلوريد الصوديوم", cat: "Na", an: "Cl", icon: <Utensils size={26} />, fact: "يُستخرج من ماء البحر والمناجم، ونحتاج منه كميات صغيرة لتوازن السوائل في أجسامنا." },
  { id: "gyp", common: "الجبس", sci: "كبريتات الكالسيوم", cat: "Ca", an: "SO4", icon: <BrickWall size={26} />, fact: "يُستخدم في الجبائر وألواح الجصّ والبناء. في الطبيعة يحمل ماءً متبلورًا ($ce:CaSO4.2H2O$)، أما في مستوى الدرس فنكتب $ce:CaSO4$." },
  { id: "lime", common: "الحجر الكلسي", sci: "كربونات الكالسيوم", cat: "Ca", an: "CO3", icon: <Mountain size={26} />, fact: "منه الرخام والطباشير وقشر البيض وأصداف البحر. وعند التسخين الشديد يتفكّك إلى الكلس الحي وغاز $ce:CO2$." },
  { id: "quick", common: "الكلس الحي", sci: "أكسيد الكالسيوم", cat: "Ca", an: "O", icon: <Flame size={26} />, fact: "ينتج من تسخين الحجر الكلسي، ويتفاعل مع الماء بشدّة مُطلقًا حرارة؛ تعامل معه بحذر شديد." },
  { id: "milk", common: "رائق الكلس", sci: "هيدروكسيد الكالسيوم", cat: "Ca", an: "OH", icon: <Droplets size={26} />, fact: "محلوله الرائق (ماء الكلس) **يتعكّر** عند تمرير غاز $ce:CO2$ فيه، فنستعمله للكشف عنه." },
];

function CommonCards() {
  const [open, setOpen] = useState<string[]>([]);
  const toggle = (id: string) => setOpen((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]));
  return (
    <Lab title="الأسماء الشائعة والأسماء العلمية" hint="اقلب البطاقة لتكشف الاسم العلمي والصيغة">
      <div className="mb-3"><Tag kind="book">السؤال الخامس · ص23: ابحث عن الاسم العلمي ثم اكتب الصيغة</Tag></div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {COMMON.map((x) => {
          const b = buildCompound(sp(x.cat), sp(x.an));
          const on = open.includes(x.id);
          return (
            <button
              key={x.id}
              type="button"
              onClick={() => toggle(x.id)}
              aria-pressed={on}
              className={cn(
                "group relative min-h-[260px] overflow-hidden rounded-3xl border-2 p-4 text-start transition-all duration-500",
                on ? "border-leaf-400 bg-gradient-to-br from-leaf-50 to-white shadow-lift" : "border-leaf-100 bg-white hover:-translate-y-1 hover:border-leaf-300 hover:shadow-soft"
              )}
            >
              <div className="mb-3 flex items-center gap-3">
                <span className={cn("grid h-12 w-12 place-items-center rounded-2xl transition", on ? "bg-leaf-600 text-white" : "bg-sand-100 text-sand-700")}>{x.icon}</span>
                <div>
                  <div className="text-[0.78rem] font-semibold text-muted">الاسم الشائع</div>
                  <div className="text-[1.2rem] font-bold text-leaf-900">{x.common}</div>
                </div>
              </div>
              {!on ? (
                <div className="grid place-items-center py-8 text-[0.95rem] font-semibold text-leaf-600">
                  <span className="rounded-full bg-leaf-100 px-4 py-1.5">اضغط لتقلب البطاقة</span>
                </div>
              ) : (
                <div className="fade-up space-y-2.5">
                  <div className="flex items-center justify-between gap-3 rounded-xl bg-white px-3 py-2 ring-1 ring-leaf-100">
                    <div>
                      <div className="text-[0.75rem] text-muted">الاسم العلمي</div>
                      <div className="font-bold text-leaf-900">{x.sci}</div>
                    </div>
                    <div className="tex-lg text-leaf-950"><C f={b.ce} /></div>
                  </div>
                  <div className="rounded-xl bg-leaf-50 p-2 ring-1 ring-leaf-100"><MB t={b.checkTex} /></div>
                  <p className="text-[0.92rem] leading-[1.85] text-ink/90"><Rich>{x.fact}</Rich></p>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </Lab>
  );
}

/* ---------------------------------------------------------------------------
   دورة الكلس (إثراء): ثلاث مواد وثلاث تفاعلات
   ------------------------------------------------------------------------ */
function LimeCycle() {
  return (
    <div className="card p-5 sm:p-6">
      <div className="mb-3 flex flex-wrap items-center gap-2"><SubTitle>دورة الكلس: ثلاثة أسماء شائعة في حلقة واحدة</SubTitle><Tag kind="enrich" /></div>
      <div className="grid items-center gap-6 lg:grid-cols-[1fr_1fr]">
        <div className="relative mx-auto aspect-square w-full max-w-[360px]">
          <svg viewBox="0 0 360 360" className="diagram absolute inset-0 h-full w-full" aria-hidden>
            <defs>
              <marker id="lc" markerWidth="10" markerHeight="10" refX="6" refY="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#3a784e" /></marker>
            </defs>
            <circle cx="180" cy="180" r="118" fill="rgba(198,227,205,.25)" stroke="none" />
            <path d="M180 62 A118 118 0 0 1 282 240" fill="none" stroke="#3a784e" strokeWidth="3.5" strokeLinecap="round" markerEnd="url(#lc)" className="dash-flow" />
            <path d="M282 252 A118 118 0 0 1 78 252" fill="none" stroke="#3a784e" strokeWidth="3.5" strokeLinecap="round" markerEnd="url(#lc)" className="dash-flow" />
            <path d="M72 238 A118 118 0 0 1 172 62" fill="none" stroke="#3a784e" strokeWidth="3.5" strokeLinecap="round" markerEnd="url(#lc)" className="dash-flow" />
          </svg>
          <div className="absolute left-1/2 top-[6%] -translate-x-1/2 rounded-2xl bg-white px-3 py-2 text-center shadow-lift ring-2 ring-leaf-300">
            <div className="text-[0.7rem] font-semibold text-muted">الحجر الكلسي</div>
            <div className="text-leaf-950"><C f="CaCO3" /></div>
          </div>
          <div className="absolute bottom-[10%] right-[2%] rounded-2xl bg-white px-3 py-2 text-center shadow-lift ring-2 ring-sand-300">
            <div className="text-[0.7rem] font-semibold text-muted">الكلس الحي</div>
            <div className="text-leaf-950"><C f="CaO" /></div>
          </div>
          <div className="absolute bottom-[10%] left-[2%] rounded-2xl bg-white px-3 py-2 text-center shadow-lift ring-2 ring-pos-200">
            <div className="text-[0.7rem] font-semibold text-muted">رائق الكلس</div>
            <div className="text-leaf-950"><C f="Ca(OH)2" /></div>
          </div>
          <div className="absolute right-[6%] top-[38%] rounded-full bg-neg-50 px-2 py-0.5 text-[0.72rem] font-bold text-neg-700 ring-1 ring-neg-200">تسخين</div>
          <div className="absolute bottom-[0%] left-1/2 -translate-x-1/2 rounded-full bg-pos-50 px-2 py-0.5 text-[0.72rem] font-bold text-pos-700 ring-1 ring-pos-200">+ ماء</div>
          <div className="absolute left-[2%] top-[38%] rounded-full bg-leaf-100 px-2 py-0.5 text-[0.72rem] font-bold text-leaf-800 ring-1 ring-leaf-300"><Rich>+ $ce:CO2$</Rich></div>
        </div>
        <div className="space-y-2">
          <div className="rounded-xl bg-white p-2 ring-1 ring-leaf-100"><MB t="\ce{CaCO3 ->[\Delta] CaO + CO2 ^}" /></div>
          <div className="rounded-xl bg-white p-2 ring-1 ring-leaf-100"><MB t="\ce{CaO + H2O -> Ca(OH)2}" /></div>
          <div className="rounded-xl bg-white p-2 ring-1 ring-leaf-100"><MB t="\ce{Ca(OH)2 + CO2 -> CaCO3 v + H2O}" /></div>
          <p className="text-[0.92rem] leading-[1.9] text-muted"><Rich>الكالسيوم $ce:Ca^2+$ هو الثابت في الأسماء الثلاثة، والجزء السالب هو ما يتغيّر: كربونات، أكسيد، هيدروكسيد. (سنتعلّم موازنة هذه المعادلات في درس لاحق، وهي هنا للإثراء.)</Rich></p>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   الصفحة
   ------------------------------------------------------------------------ */
export default function Naming() {
  const hAcid = Object.entries(ACID_NAMES).slice(0, 4);
  return (
    <div className="space-y-9">
      <SectionTitle
        kicker="الهدف 5 · يسمّي بعض المركّبات الكيميائية"
        title="تسمية المركّبات الكيميائية"
        sub="التسمية عملية عكسية لكتابة الصيغة: نفكّك الصيغة إلى موجب وسالب، ثم نذكر السالب أولًا."
        icon={<Tags size={22} />}
      />

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { t: "فلزّ بتكافؤ واحد", r: "لا رقم روماني", ex: "ZnO", nm: "أكسيد الزنك", trap: "لا نكتب «أكسيد الزنك II»", c: "border-leaf-200 bg-leaf-50" },
          { t: "فلزّ بأكثر من تكافؤ", r: "الرقم الروماني واجب", ex: "FeO", nm: "أكسيد الحديد II", trap: "إسقاط الرقم يخلط المركّبين", c: "border-sand-200 bg-sand-50" },
          { t: "مركّب فيه جذر", r: "يُسمّى الجذر ثم الفلزّ", ex: "Al(NO3)3", nm: "نترات الألمنيوم", trap: "القوس لا يظهر في الاسم", c: "border-pos-200 bg-pos-50" },
        ].map((x, i) => (
          <div key={x.t} className={cn("fade-up rounded-2xl border p-4", x.c)} style={{ animationDelay: `${i * 90}ms` }}>
            <div className="mb-1 text-[1.05rem] font-bold text-leaf-900">{x.t}</div>
            <div className="mb-2 text-[0.92rem] font-semibold text-muted">{x.r}</div>
            <div className="mb-2 grid place-items-center rounded-xl bg-white py-2"><div className="tex-lg"><C f={x.ex} /></div></div>
            <div className="text-center text-[1.1rem] font-bold text-leaf-800">{x.nm}</div>
            <div className="mt-2 rounded-lg bg-white/70 px-2 py-1 text-center text-[0.84rem] text-neg-700">{x.trap}</div>
          </div>
        ))}
      </div>

      <DecomposeLab />

      <div className="grid gap-5 lg:grid-cols-2">
        <Callout tone="key" title="لماذا ينعكس الترتيب بين الصيغة والاسم؟">
          <P>الصيغة تُكتب بترتيب اللغة العلمية الدولية: **الموجب أولًا** من اليسار. أما العربية فتُقرأ من اليمين، وقاعدة التسمية العربية تذكر **السالب أولًا**. والنتيجة الجميلة أنهما يتقابلان مرآويًّا: الموجب على اليسار في الصيغة والاسم، والسالب على اليمين فيهما.</P>
        </Callout>
        <Callout tone="tip" title="قاعدة الرقم الروماني العملية">
          <P>إذا ظهر في الاسم رقم روماني بين الأسماء فهو **تكافؤ الفلزّ**. وإن لم يظهر فالفلزّ ذو تكافؤ واحد، أو يُستنتج تكافؤه من الصيغة بالتعادل الكهربائي.</P>
        </Callout>
      </div>

      <ValenceSolver />
      <CommonCards />
      <LimeCycle />

      <div>
        <SubTitle>ورشة التسمية: من الصيغة إلى الاسم</SubTitle>
        <div className="grid gap-4 lg:grid-cols-2">
          <MiniQuiz
            id="nm-q1"
            q="ما اسم المركّب $ce:CaCl2$؟"
            options={["كلوريد الكالسيوم", "كالسيوم كلوريد اثنين", "كلوريد الكالسيوم II", "كربونات الكالسيوم"]}
            answer={0}
            explain="الجزء السالب $Cl^-$ كلوريد يُذكر أولًا ثم الكالسيوم. والعدد $2$ في الصيغة لا يظهر في الاسم، والكالسيوم ذو تكافؤ واحد فلا رقم روماني."
            hint="اذكر السالب أولًا، ولا تضف رقمًا لفلزّ بتكافؤ واحد."
          />
          <MiniQuiz
            id="nm-q2"
            q="ما اسم المركّب $ce:K2SO4$؟"
            options={["كبريتيد البوتاسيوم", "كبريتات البوتاسيوم", "كربونات البوتاسيوم", "كبريتات الكالسيوم"]}
            answer={1}
            explain="الجذر $SO_4^{2-}$ اسمه كبريتات، والفلزّ البوتاسيوم $K^+$؛ فهو كبريتات البوتاسيوم."
            hint="ميّز كبريتات $SO_4$ عن كبريتيد $S$."
          />
          <MiniQuiz
            id="nm-q3"
            q="ما اسم المركّب $ce:Cu2O$؟"
            options={["أكسيد النحاس II", "أكسيد النحاس I", "أكسيد النحاس", "نحاس أكسيد اثنين"]}
            answer={1}
            explain="في $Cu_2O$: $2x+(-2)=0$ ⇒ $x=1$، فالنحاس هنا بتكافؤ $1$: أكسيد النحاس I."
            hint="احسب تكافؤ النحاس من التعادل: $2x-2=0$."
          />
          <MiniQuiz
            id="nm-q4"
            q="ما اسم المركّب $ce:NH4NO3$؟"
            options={["نترات الأمونيوم", "أمونيوم النترات", "نتريد الأمونيا", "نترات النتروجين"]}
            answer={0}
            explain="جذر النترات $NO_3^-$ هو الجزء السالب فيُذكر أولًا، ثم جذر الأمونيوم $NH_4^+$ الموجب: نترات الأمونيوم."
            hint="اسم السالب أولًا: أيّ الجذرين سالب؟"
          />
        </div>
      </div>

      <Callout tone="enrich" title="إثراء: حين يكون الأيون الموجب هو الهيدروجين">
        <p><Rich>المركّب الذي يتكوّن من $ce:H+$ مع جذر سالب يُسمّى «حمضًا» إذا ذاب في الماء، وله أسماء خاصة:</Rich></p>
        <div className="grid gap-2 sm:grid-cols-2">
          {hAcid.map(([id, nm]) => {
            const bb = buildCompound(sp("H"), sp(id));
            return (
              <div key={id} className="flex items-center justify-between gap-2 rounded-xl bg-white px-3 py-2 ring-1 ring-pos-100">
                <span className="font-semibold text-pos-700">{nm}</span>
                <span className="text-leaf-950"><C f={bb.ce} /></span>
              </div>
            );
          })}
        </div>
      </Callout>
    </div>
  );
}
