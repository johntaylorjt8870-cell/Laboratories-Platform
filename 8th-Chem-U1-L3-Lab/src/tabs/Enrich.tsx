import { useMemo, useState } from "react";
import { Sparkles, History, AlertOctagon, Calculator, Grid3x3, Gem, Lightbulb } from "lucide-react";
import { BallDefs, Ball } from "@/components/art";
import { Callout, Counter, Lab, SectionTitle, SubTitle, Tag } from "@/components/ui";
import { C, M, MB, P, Rich } from "@/lib/tex";
import { buildCompound, gcd, lcm, sp } from "@/data/chem";
import { cn } from "@/utils/cn";

/* ---------------------------------------------------------------------------
   1) قصة التكافؤ
   ------------------------------------------------------------------------ */
const HISTORY = [
  {
    y: "1852",
    t: "«قدرة الاتحاد»",
    who: "إدوارد فرانكلاند",
    d: "لاحظ الكيميائي الإنجليزي فرانكلاند أن لكل عنصر «قدرة اتحاد» محدّدة: ذرّة النتروجين مثلًا ترتبط بعدد ثابت من الذرّات الأخرى. كانت هذه بداية فكرة **التكافؤ**.",
  },
  {
    y: "1858",
    t: "الكربون رباعي التكافؤ",
    who: "أوغست كيكولي",
    d: "اقترح كيكولي أن ذرّة الكربون تستطيع تكوين **أربع** روابط، وأنها تتصل بذرّات الكربون الأخرى فتبني سلاسل. هذه الفكرة فتحت الطريق إلى الكيمياء العضوية ($ce:CH4$ الميتان أبسط مثال).",
  },
  {
    y: "1869",
    t: "الجدول الدوري",
    who: "ديمتري مندلييف",
    d: "رتّب مندلييف العناصر بحسب كتلها الذرّية وتكرّر خصائصها، ومنها قدرتها على الاتحاد، فتجاورت العناصر ذات التكافؤ المتشابه في العمود نفسه تقريبًا.",
  },
  {
    y: "1916",
    t: "الإلكترونات تفسّر الروابط",
    who: "لويس وكوسل",
    d: "فسّر **غيلبرت لويس** الرابطة المشتركة بزوج إلكترونات تتشاركه ذرّتان، وفسّر **والتر كوسل** الرابطة الأيونية بانتقال إلكترونات من ذرّة إلى أخرى. وهذان هما بالضبط تعريفا التكافؤ في كتابك.",
  },
  {
    y: "1919",
    t: "قاعدة الثمانية",
    who: "إيرفينغ لانغموير",
    d: "طوّر لانغموير أفكار لويس وشاع اسم «قاعدة الثمانية»: الذرّات تميل إلى سوية أخيرة فيها $8$ إلكترونات (و$2$ للهيدروجين)، وهي التي استخدمناها لتفسير النقص والتكافؤ.",
  },
];

function Timeline() {
  const [i, setI] = useState(3);
  const h = HISTORY[i];
  return (
    <Lab title="قصة التكافؤ: من الملاحظة إلى تفسير الإلكترونات" hint="اختر محطة من الخط الزمني">
      <div dir="ltr" className="relative mb-6 px-2 pt-3">
        <div className="absolute inset-x-6 top-[1.65rem] h-1 rounded-full bg-leaf-200" />
        <div className="absolute start-6 top-[1.65rem] h-1 rounded-full bg-leaf-500 transition-all duration-500" style={{ width: `calc((100% - 3rem) * ${i / (HISTORY.length - 1)})` }} />
        <div className="relative flex justify-between">
          {HISTORY.map((x, k) => (
            <button key={x.y} type="button" onClick={() => setI(k)} aria-pressed={i === k} className="group flex flex-col items-center gap-1.5">
              <span className={cn("grid h-9 w-9 place-items-center rounded-full border-4 border-white shadow transition", k <= i ? "bg-leaf-600" : "bg-leaf-200", i === k && "scale-125 ring-4 ring-leaf-300")}>
                <span className="h-2 w-2 rounded-full bg-white" />
              </span>
              <span className={cn("num text-[0.95rem] font-bold transition", i === k ? "text-leaf-800" : "text-muted")}>{x.y}</span>
            </button>
          ))}
        </div>
      </div>
      <div key={h.y} className="fade-up rounded-2xl bg-white p-5 ring-1 ring-leaf-100">
        <div className="mb-1 flex flex-wrap items-center gap-2">
          <span className="num rounded-full bg-sand-100 px-3 py-0.5 text-[0.9rem] font-bold text-sand-700">{h.y}</span>
          <h4 className="text-[1.15rem] font-bold text-leaf-900">{h.t}</h4>
          <span className="text-[0.9rem] text-muted">— {h.who}</span>
        </div>
        <p className="text-[1.02rem] leading-[1.95]"><Rich>{h.d}</Rich></p>
      </div>
    </Lab>
  );
}

/* ---------------------------------------------------------------------------
   2) رياضيات التبادل: لماذا يعمل؟
   ------------------------------------------------------------------------ */
function Tiles({ groups, size, tone }: { groups: number; size: number; tone: "pos" | "neg" }) {
  return (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: groups }).map((_, g) => (
        <div key={g} className={cn("flex gap-[3px] rounded-lg p-1", tone === "pos" ? "bg-pos-100" : "bg-neg-100")}>
          {Array.from({ length: size }).map((_, s) => (
            <span key={s} className={cn("num grid h-6 w-6 place-items-center rounded-md text-[0.85rem] font-bold text-white", tone === "pos" ? "bg-pos-600" : "bg-neg-600")}>
              {tone === "pos" ? "+" : "−"}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

function CrossMath() {
  const [a, setA] = useState(3);
  const [b, setB] = useState(2);
  const g = gcd(a, b);
  const l = lcm(a, b);
  const nc = l / a;
  const na = l / b;
  const sub = (n: number) => (n === 1 ? "" : `_{${n}}`);
  const generic = `\\mathrm{X}${sub(nc)}\\mathrm{Y}${sub(na)}`;

  return (
    <Lab title="الرياضيات خلف التبادل المتقاطع" hint="غيّر شحنتي الأيونين وراقب الأعداد والمضاعف المشترك">
      <div className="mb-4 flex flex-wrap items-center gap-4 rounded-2xl bg-white p-4 ring-1 ring-leaf-100">
        <Counter tone="pos" min={1} max={4} value={a} onChange={setA} label={<span>شحنة الموجب <M t="a" /></span>} />
        <Counter tone="neg" min={1} max={4} value={b} onChange={setB} label={<span>شحنة السالب <M t="b" /></span>} />
        <div className="ms-auto flex items-center gap-2 rounded-2xl bg-leaf-100 px-4 py-2 text-leaf-900">
          الصيغة العامة <span className="tex-lg"><M t={generic} /></span>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl bg-gradient-to-b from-white to-leaf-50 p-4 ring-1 ring-leaf-100">
        <div key={`${a}-${b}`} className="fade-up min-w-fit space-y-3" dir="ltr">
          <div className="flex items-center gap-3">
            <span className="w-28 shrink-0 text-end text-[0.88rem] font-semibold text-pos-700" dir="rtl">الشحنات الموجبة</span>
            <Tiles groups={nc} size={a} tone="pos" />
            <span className="rounded-lg bg-pos-600 px-2 py-0.5 text-white"><M t={`${nc}\\times ${a}=${l}`} /></span>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-28 shrink-0 text-end text-[0.88rem] font-semibold text-neg-700" dir="rtl">الشحنات السالبة</span>
            <Tiles groups={na} size={b} tone="neg" />
            <span className="rounded-lg bg-neg-600 px-2 py-0.5 text-white"><M t={`${na}\\times ${b}=${l}`} /></span>
          </div>
        </div>
        <p className="mt-3 text-center text-[0.9rem] text-muted">الصفّان متساويا الطول دائمًا: هذا معنى التعادل الكهربائي. كل مجموعة داخل صندوق تمثّل أيونًا واحدًا بشحنته.</p>
      </div>

      <div className="mt-4 grid gap-3 lg:grid-cols-3">
        <div className="rounded-2xl bg-white p-3 ring-1 ring-leaf-100">
          <div className="text-center text-[0.85rem] font-semibold text-muted">1) شرط التعادل</div>
          <MB t={`n_{+}\\times ${a} = n_{-}\\times ${b}`} />
        </div>
        <div className="rounded-2xl bg-white p-3 ring-1 ring-leaf-100">
          <div className="text-center text-[0.85rem] font-semibold text-muted">2) أصغر مضاعف مشترك</div>
          <MB t={`\\operatorname{lcm}(${a},${b}) = ${l}`} />
        </div>
        <div className="rounded-2xl bg-white p-3 ring-1 ring-leaf-100">
          <div className="text-center text-[0.85rem] font-semibold text-muted">3) عدد كل أيون</div>
          <MB t={`n_{+}=\\dfrac{${l}}{${a}}=${nc},\\quad n_{-}=\\dfrac{${l}}{${b}}=${na}`} />
        </div>
      </div>

      <div className="mt-3 rounded-2xl bg-leaf-100 p-4 text-[1rem] leading-[1.95] ring-1 ring-leaf-200">
        <div className="mb-1 font-bold text-leaf-900">الاختصار الذي نستعمله في الكتاب</div>
        <Rich>{`بدل البحث عن المضاعف المشترك نستخدم «التبادل»: عدد الموجب $=\\dfrac{b}{\\gcd(a,b)}$ وعدد السالب $=\\dfrac{a}{\\gcd(a,b)}$. هنا $\\gcd(${a},${b})=${g}$ فنحصل على $n_+=${b / g}$ و$n_-=${a / g}$. ${g > 1 ? "وبما أن القاسم المشترك أكبر من $1$ فإن التبادل الأعمى (" + b + " و" + a + ") كان سيعطي نسبة غير مبسّطة، ولهذا نقسم على $" + g + "$." : "القاسم المشترك $1$ فلا حاجة إلى تبسيط."}`}</Rich>
      </div>
    </Lab>
  );
}

/* ---------------------------------------------------------------------------
   3) خريطة أنماط الصيغ
   ------------------------------------------------------------------------ */
const EXAMPLES: Record<string, Array<[string, string]>> = {
  "1-1": [["Na", "Cl"], ["K", "Br"], ["Ag", "NO3"]],
  "1-2": [["Na", "O"], ["K", "SO4"], ["Ag", "S"]],
  "1-3": [["Na", "PO4"], ["K", "PO4"]],
  "2-1": [["Ca", "Cl"], ["Mg", "OH"], ["Zn", "NO3"]],
  "2-2": [["Ca", "O"], ["Zn", "SO4"], ["Mg", "CO3"]],
  "2-3": [["Ca", "PO4"], ["Mg", "PO4"]],
  "3-1": [["Al", "Cl"], ["Al", "OH"], ["Fe3", "NO3"]],
  "3-2": [["Al", "O"], ["Al", "SO4"], ["Fe3", "SO4"]],
  "3-3": [["Al", "PO4"], ["Fe3", "PO4"]],
};

function PatternMap() {
  const [sel, setSel] = useState<[number, number]>([3, 2]);
  const [a, b] = sel;
  const g = gcd(a, b);
  const nc = b / g;
  const na = a / g;
  const sub = (n: number) => (n === 1 ? "" : `_{${n}}`);
  const gen = (x: number, y: number) => {
    const gg = gcd(x, y);
    return `\\mathrm{X}${sub(y / gg)}\\mathrm{Y}${sub(x / gg)}`;
  };

  return (
    <Lab title="خريطة أنماط الصيغ: تسع حالات تغطي كل شيء" hint="اضغط أي خانة لترى أمثلتها الحقيقية">
      <div dir="ltr" className="mb-2 flex items-center justify-center gap-3 text-[0.9rem] text-muted">
        <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-pos-500" /> الصفوف: شحنة الموجب <M t="\mathrm{X}" /></span>
        <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-neg-500" /> الأعمدة: شحنة السالب <M t="\mathrm{Y}" /></span>
      </div>

      <div dir="ltr" className="mx-auto grid max-w-3xl grid-cols-[3.2rem_repeat(3,1fr)] gap-2.5">
        <div />
        {[1, 2, 3].map((y) => (
          <div key={y} className="grid place-items-center rounded-xl bg-neg-100 py-2 font-bold text-neg-700"><M t={`${y}-`} /></div>
        ))}
        {[1, 2, 3].map((x) => (
          <div key={`r${x}`} className="contents">
            <div className="grid place-items-center rounded-xl bg-pos-100 font-bold text-pos-700"><M t={`${x}+`} /></div>
            {[1, 2, 3].map((y) => {
              const on = sel[0] === x && sel[1] === y;
              return (
                <button
                  key={`${x}-${y}`}
                  type="button"
                  onClick={() => setSel([x, y])}
                  aria-pressed={on}
                  className={cn(
                    "relative grid min-h-[84px] place-items-center rounded-2xl border-2 px-1 py-3 transition",
                    on ? "border-leaf-600 bg-leaf-100 shadow-lift" : x === y ? "border-sand-200 bg-sand-50 hover:border-sand-300" : "border-leaf-100 bg-white hover:border-leaf-300"
                  )}
                >
                  <span className="tex-lg text-leaf-950"><M t={gen(x, y)} /></span>
                  {x === y && <span className="absolute -top-2 end-2 rounded-full bg-sand-300 px-2 text-[0.68rem] font-bold text-sand-700">النسبة <span className="num">1:1</span></span>}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <div key={`${a}-${b}`} className="fade-up mx-auto mt-5 grid max-w-3xl gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-white p-4 ring-1 ring-leaf-100">
          <div className="mb-1 text-[0.88rem] font-semibold text-muted">النمط المختار</div>
          <MB t={`(+${a})\\times ${nc} + (-${b})\\times ${na} = 0`} />
          <p className="text-center text-[0.95rem]"><Rich>{`عدد الموجب $${nc}$ وعدد السالب $${na}$${a === b ? ": الشحنتان متساويتان فتكفي ذرّة من كلٍّ" : ""}.`}</Rich></p>
        </div>
        <div className="rounded-2xl bg-white p-4 ring-1 ring-leaf-100">
          <div className="mb-2 text-[0.88rem] font-semibold text-muted">أمثلة حقيقية</div>
          <div className="flex flex-wrap gap-2">
            {EXAMPLES[`${a}-${b}`].map(([c, an]) => {
              const bb = buildCompound(sp(c), sp(an));
              return (
                <span key={`${c}${an}`} className="inline-flex flex-col items-center rounded-xl bg-leaf-50 px-3 py-1.5 ring-1 ring-leaf-200">
                  <span className="tex-lg text-leaf-950"><C f={bb.ce} /></span>
                  <span className="text-[0.78rem] text-leaf-800">{bb.name}</span>
                </span>
              );
            })}
          </div>
        </div>
      </div>
      <p className="mt-4 text-center text-[0.95rem] text-muted"><Rich>لاحظ أن **القطر** (الشحنتان المتساويتان) يعطي دائمًا $XY$، وأن الشحنتين المتبادلتين مثل $2$ و$3$ تعطيان $X_3Y_2$ ثم $X_2Y_3$.</Rich></p>
    </Lab>
  );
}

/* ---------------------------------------------------------------------------
   4) مركّبات من حياتنا
   ------------------------------------------------------------------------ */
type Life = { cat: string; an: string; group: "food" | "farm" | "build" | "lab"; use: string; warn?: string };
const LIFE: Life[] = [
  { cat: "Na", an: "Cl", group: "food", use: "ملح الطعام: نكهة وحفظ للطعام، وضروري لتوازن السوائل في الجسم." },
  { cat: "Mg", an: "OH", group: "food", use: "حليب المغنيسيا: مضاد شائع للحموضة في المعدة." },
  { cat: "Ca", an: "CO3", group: "food", use: "الحجر الكلسي والرخام وقشر البيض والطباشير وأصداف البحر." },
  { cat: "NH4", an: "NO3", group: "farm", use: "سماد غني بالنتروجين يمدّ النبات بالنترات.", warn: "يُخزَّن بعناية بعيدًا عن الحرارة." },
  { cat: "NH4", an: "SO4", group: "farm", use: "سماد يمدّ التربة بالنتروجين والكبريت." },
  { cat: "K", an: "SO4", group: "farm", use: "سماد بوتاسي يحسّن جودة الثمار." },
  { cat: "Ca", an: "SO4", group: "build", use: "الجبس: جبائر الكسور وألواح الجصّ والزخرفة الداخلية." },
  { cat: "Ca", an: "O", group: "build", use: "الكلس الحي: مكوّن في صناعة الإسمنت والفولاذ.", warn: "يتفاعل مع الماء بحرارة شديدة." },
  { cat: "Fe3", an: "O", group: "build", use: "مكوّن الصدأ وخام الحديد (الهيماتيت) ومسحوق التلوين الأحمر." },
  { cat: "Al", an: "O", group: "build", use: "الألومينا: مادة شديدة الصلابة، ومنها الياقوت والصفير بشوائب ملوِّنة." },
  { cat: "Na", an: "OH", group: "build", use: "الصودا الكاوية: تدخل في صناعة الصابون والمنظّفات.", warn: "مادة كاوية، ممنوع لمسها." },
  { cat: "Zn", an: "O", group: "lab", use: "يدخل في كريمات الحماية من الشمس والمراهم الجلدية." },
  { cat: "Ca", an: "OH", group: "lab", use: "رائق الكلس: يتعكّر بغاز $ce:CO2$ فيكشف عنه." },
  { cat: "Ag", an: "NO3", group: "lab", use: "يكشف عن الكلوريد بتكوين راسب أبيض من كلوريد الفضة.", warn: "يبقّع الجلد والملابس." },
  { cat: "Cu2", an: "SO4", group: "lab", use: "في صورته المائية بلّورات زرقاء، ويُستعمل مبيدًا فطريًا.", warn: "سامّ عند البلع." },
  { cat: "Mg", an: "O", group: "lab", use: "ناتج احتراق المغنزيوم: مسحوق أبيض (من تجربة الدرس الرابع)." },
];
const GROUPS = [
  { id: "all", label: "الكل" },
  { id: "food", label: "غذاء وصحة" },
  { id: "farm", label: "زراعة" },
  { id: "build", label: "بناء وصناعة" },
  { id: "lab", label: "مختبر" },
];

function LifeCompounds() {
  const [g, setG] = useState("all");
  const list = LIFE.filter((x) => g === "all" || x.group === g);
  return (
    <Lab title="مركّبات من حياتنا: صيغتها من حسابك أنت" hint="كل صيغة هنا تُبنى بمراحل الكتاب الأربع">
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="تصفية">
        {GROUPS.map((x) => (
          <button key={x.id} type="button" aria-pressed={g === x.id} onClick={() => setG(x.id)} className="chip">{x.label}</button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((x, i) => {
          const b = buildCompound(sp(x.cat), sp(x.an));
          return (
            <div key={b.ce} className="fade-up card flex flex-col gap-2 p-4" style={{ animationDelay: `${i * 40}ms` }}>
              <div className="flex items-center justify-between gap-2">
                <div className="tex-lg text-leaf-950"><C f={b.ce} /></div>
                {x.warn && <span className="inline-flex items-center gap-1 rounded-full bg-neg-50 px-2 py-0.5 text-[0.72rem] font-bold text-neg-700 ring-1 ring-neg-200"><AlertOctagon size={13} /> حذر</span>}
              </div>
              <div className="text-[1.02rem] font-bold text-leaf-900">{b.name}</div>
              <p className="text-[0.93rem] leading-[1.85] text-ink/90"><Rich>{x.use}</Rich></p>
              {x.warn && <p className="rounded-lg bg-neg-50 px-2 py-1 text-[0.85rem] text-neg-700">{x.warn}</p>}
              <div className="mt-auto rounded-xl bg-leaf-50 px-1 ring-1 ring-leaf-100"><MB t={b.checkTex} className="!text-[0.7em]" /></div>
            </div>
          );
        })}
      </div>
    </Lab>
  );
}

/* ---------------------------------------------------------------------------
   5) بلّورة كلوريد الصوديوم: الصيغة تمثّل النسبة لا الجزيء
   ------------------------------------------------------------------------ */
function CrystalLab() {
  const [n, setN] = useState(6);
  const cell = 46;
  const size = n * cell + 24;
  const each = (n * n) / 2;
  const items = useMemo(() => {
    const arr: Array<{ x: number; y: number; na: boolean; k: number }> = [];
    for (let r = 0; r < n; r++)
      for (let c = 0; c < n; c++) arr.push({ x: 12 + cell / 2 + c * cell, y: 12 + cell / 2 + r * cell, na: (r + c) % 2 === 0, k: r * n + c });
    return arr;
  }, [n]);

  return (
    <Lab title="بلّورة ملح الطعام: شريحة ثنائية الأبعاد" hint="كبّر البلّورة وراقب النسبة">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <span className="text-[0.95rem] font-semibold text-leaf-800">حجم البلّورة:</span>
        {[2, 4, 6, 8].map((v) => (
          <button key={v} type="button" aria-pressed={n === v} onClick={() => setN(v)} className="chip">
            <span className="num">{v}×{v}</span>
          </button>
        ))}
      </div>
      <div className="grid items-center gap-5 md:grid-cols-[auto_1fr]">
        <div className="mx-auto overflow-hidden rounded-2xl bg-gradient-to-br from-white to-pos-50 ring-1 ring-leaf-100" style={{ width: Math.min(size, 420) }}>
          <svg key={n} viewBox={`0 0 ${size} ${size}`} className="diagram w-full" role="img" aria-label="شريحة من بلّورة كلوريد الصوديوم">
            <BallDefs />
            {items.map((p) => (
              <g key={p.k} className="pop-in" style={{ animationDelay: `${(p.k % 24) * 18}ms`, transformOrigin: `${p.x}px ${p.y}px` }}>
                <Ball x={p.x} y={p.y} r={p.na ? 12 : 18} el={p.na ? "Na" : "Cl"} fillId={p.na ? "ball-pos" : "ball-neg"} shadow={false} fs={p.na ? 10 : 14} label={p.na ? "+" : "−"} />
              </g>
            ))}
          </svg>
        </div>
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3 text-center">
            <div className="rounded-2xl bg-pos-50 p-3 ring-1 ring-pos-100"><div className="text-pos-700"><C f="Na+" /></div><div className="num text-[1.8rem] font-bold text-pos-700">{each}</div></div>
            <div className="rounded-2xl bg-neg-50 p-3 ring-1 ring-neg-100"><div className="text-neg-700"><C f="Cl-" /></div><div className="num text-[1.8rem] font-bold text-neg-700">{each}</div></div>
          </div>
          <div className="rounded-2xl bg-white p-3 ring-1 ring-leaf-100"><MB t={`${each}\\times(+1)+${each}\\times(-1)=0`} /></div>
          <p className="text-[1rem] leading-[1.95]"><Rich>مهما كبرت البلّورة تبقى النسبة $1:1$. كل أيون صوديوم تحيط به أيونات كلوريد (وكذلك العكس)، فلا يوجد «جزيء» $ce:NaCl$ منفصل: الصيغة **تُمثّل النسبة** وتُسمّى وحدة الصيغة.</Rich></p>
          <p className="text-[0.9rem] text-muted"><Rich>الشريحة هنا مبسّطة؛ البلّورة الحقيقية ثلاثية الأبعاد وكل أيون فيها يحيط به ستة أيونات مخالفة.</Rich></p>
        </div>
      </div>
    </Lab>
  );
}

/* ---------------------------------------------------------------------------
   6) مفاهيم خاطئة
   ------------------------------------------------------------------------ */
const MYTHS = [
  { m: "التكافؤ يساوي عدد إلكترونات السطح دائمًا.", fix: "لا. هذا صحيح للكربون مصادفةً ($4$ و$4$). الأكسجين سطحه $6$ وتكافؤه $2$. التكافؤ يقيس **ما تفقده أو تكسبه أو تشارك به** الذرّة." },
  { m: "$ce:NaCl$ جزيء مثل $ce:H2O$.", fix: "لا. $H_2O$ جزيء حقيقي، أما $NaCl$ فبلّورة أيونية لا نهائية؛ صيغتها تمثّل **النسبة** $1:1$ فقط." },
  { m: "الرقم الروماني في الاسم يعني عدد الذرّات.", fix: "لا. «أكسيد الحديد III» يعني أن **تكافؤ** الحديد $3$، وصيغته $Fe_2O_3$ فيها ذرّتا حديد." },
  { m: "تُكتب الأقواس مع كل جذر.", fix: "لا. القوس لا يظهر إلا حين **يتكرّر** الجذر: $NaOH$ بلا قوس، و$Ca(OH)_2$ بقوس." },
  { m: "$ce:Ca2O2$ صيغة أدقّ من $ce:CaO$ لأنها تُظهر التعادل صراحةً.", fix: "لا. الصيغة الأيونية تُكتب بـ**أبسط نسبة** صحيحة، و$Ca_2O_2$ تكرار للنسبة نفسها." },
  { m: "الشحنة جزء من رمز الذرّة المتعادلة.", fix: "لا. الشحنة تُكتب للأيون فقط: ذرّة $Na$ لا شحنة لها، أما أيونها فهو $Na^+$." },
];

function Myths() {
  const [open, setOpen] = useState<number[]>([]);
  const toggle = (i: number) => setOpen((o) => (o.includes(i) ? o.filter((x) => x !== i) : [...o, i]));
  return (
    <div>
      <div className="mb-3 flex items-center gap-2"><SubTitle icon={<Lightbulb size={20} />}>مفاهيم خاطئة شائعة: صحّحها بنفسك</SubTitle></div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {MYTHS.map((x, i) => {
          const on = open.includes(i);
          return (
            <button
              key={i}
              type="button"
              onClick={() => toggle(i)}
              aria-pressed={on}
              className={cn("min-h-[170px] rounded-2xl border-2 p-4 text-start transition-all duration-500", on ? "border-leaf-400 bg-leaf-50 shadow-lift" : "border-neg-200 bg-neg-50/60 hover:-translate-y-1 hover:shadow-soft")}
            >
              <div className={cn("mb-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[0.76rem] font-bold", on ? "bg-leaf-600 text-white" : "bg-neg-500 text-white")}>
                {on ? "التصحيح" : "اعتقاد خاطئ"}
              </div>
              <div className="text-[1rem] leading-[1.9] text-ink/90">
                <Rich>{on ? x.fix : x.m}</Rich>
              </div>
              {!on && <div className="mt-3 text-[0.82rem] font-semibold text-neg-700">اضغط لتعرف الصواب</div>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   الصفحة
   ------------------------------------------------------------------------ */
export default function Enrich() {
  return (
    <div className="space-y-10">
      <SectionTitle
        kicker="إضافة من المنصّة — خارج نصّ الكتاب"
        title="إثراء وتوسّع"
        sub="هنا نذهب أبعد من الكتاب: تاريخ الفكرة، رياضياتها، خريطة تغطي كل أنماط الصيغ، وتطبيقاتها في حياتنا."
        icon={<Sparkles size={22} />}
      />

      <div className="flex flex-wrap items-center gap-2"><Tag kind="enrich">محتوى إثرائي من إعداد المنصّة</Tag><span className="text-[0.88rem] text-muted">لا يدخل في أسئلة الكتاب لكنه يعمّق الفهم</span></div>

      <div>
        <div className="mb-3 flex items-center gap-2"><SubTitle icon={<History size={20} />}>1) كيف وُلد مفهوم التكافؤ؟</SubTitle></div>
        <Timeline />
      </div>

      <div>
        <div className="mb-3 flex items-center gap-2"><SubTitle icon={<Calculator size={20} />}>2) لماذا ينجح «التبادل»؟ الرياضيات خلفه</SubTitle></div>
        <CrossMath />
      </div>

      <div>
        <div className="mb-3 flex items-center gap-2"><SubTitle icon={<Grid3x3 size={20} />}>3) خريطة أنماط الصيغ الأيونية</SubTitle></div>
        <PatternMap />
      </div>

      <div>
        <div className="mb-3 flex items-center gap-2"><SubTitle icon={<Gem size={20} />}>4) النسبة لا الجزيء: بلّورة الملح</SubTitle></div>
        <CrystalLab />
      </div>

      <LifeCompounds />

      <Myths />

      <Callout tone="key" title="خلاصة الإثراء">
        <P>الصيغة الأيونية تمثّل **نسبة** تحقّق التعادل الكهربائي، وتأتي من حساب بسيط على الشحنات؛ وكلما فهمت **سبب** التبادل (المضاعف المشترك) قلّ اعتمادك على الحفظ وزادت ثقتك في أي صيغة جديدة تقابلها.</P>
      </Callout>
    </div>
  );
}
