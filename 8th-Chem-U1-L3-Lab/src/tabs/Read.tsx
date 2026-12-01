import { useMemo, useState } from "react";
import { ScanSearch } from "lucide-react";
import { Callout, Lab, MiniQuiz, SectionTitle, SubTitle, Tag, Triage } from "@/components/ui";
import { C, M, MB, P, Rich } from "@/lib/tex";
import { cn } from "@/utils/cn";

/* ---------------------------------------------------------------------------
   مشرّح الصيغة: تلوين أجزاء الصيغة بحسب وظيفتها
   ------------------------------------------------------------------------ */
type Mode = "symbols" | "subs" | "brackets" | "coef" | "all";

type Pal = { s: string; b: string; p: string; k: string };

const FAINT = "#b7c4bb";
const COL = { s: "#2f6141", b: "#b88a34", p: "#256c85", k: "#b24f3d" };

const palFor = (m: Mode): Pal =>
  m === "all"
    ? COL
    : {
        s: m === "symbols" ? COL.s : FAINT,
        b: m === "subs" ? COL.b : FAINT,
        p: m === "brackets" ? COL.p : FAINT,
        k: m === "coef" ? COL.k : FAINT,
      };

type FormulaDef = {
  id: string;
  title: string;
  hasBracket: boolean;
  hasCoef: boolean;
  tex: (c: Pal) => string;
  bars: Array<{ el: string; expr: string; n: number }>;
  sum: string;
  total: number;
  note: string;
};

const col = (c: string, x: string) => `\\textcolor{${c}}{${x}}`;
const sy = (c: Pal, x: string) => col(c.s, `\\mathrm{${x}}`);

const FORMULAS: FormulaDef[] = [
  {
    id: "water",
    title: "الماء",
    hasBracket: false,
    hasCoef: false,
    tex: (c) => `${sy(c, "H")}_{${col(c.b, "2")}}${sy(c, "O")}`,
    bars: [
      { el: "H", expr: "2", n: 2 },
      { el: "O", expr: "1", n: 1 },
    ],
    sum: "2+1=3",
    total: 3,
    note: "الأكسجين ذرّة واحدة فلا رقم بعد رمزه.",
  },
  {
    id: "water3",
    title: "ثلاثة جزيئات ماء",
    hasBracket: false,
    hasCoef: true,
    tex: (c) => `${col(c.k, "3")}\\,${sy(c, "H")}_{${col(c.b, "2")}}${sy(c, "O")}`,
    bars: [
      { el: "H", expr: "3\\times 2", n: 6 },
      { el: "O", expr: "3\\times 1", n: 3 },
    ],
    sum: "6+3=9",
    total: 9,
    note: "المعامل قبل الصيغة يضاعف كل ما فيها: $3$ جزيئات × $3$ ذرّات = $9$ ذرّات.",
  },
  {
    id: "caoh2",
    title: "هيدروكسيد الكالسيوم",
    hasBracket: true,
    hasCoef: false,
    tex: (c) => `${sy(c, "Ca")}${col(c.p, "(")}${sy(c, "O")}${sy(c, "H")}${col(c.p, ")")}_{${col(c.p, "2")}}`,
    bars: [
      { el: "Ca", expr: "1", n: 1 },
      { el: "O", expr: "2\\times 1", n: 2 },
      { el: "H", expr: "2\\times 1", n: 2 },
    ],
    sum: "1+2+2=5",
    total: 5,
    note: "القوس يجمع الجذر $OH$ كله، والعدد $2$ بعد القوس يضرب الأكسجين والهيدروجين معًا.",
  },
  {
    id: "also4",
    title: "كبريتات الألمنيوم",
    hasBracket: true,
    hasCoef: false,
    tex: (c) =>
      `${sy(c, "Al")}_{${col(c.b, "2")}}${col(c.p, "(")}${sy(c, "S")}${sy(c, "O")}_{${col(c.b, "4")}}${col(c.p, ")")}_{${col(c.p, "3")}}`,
    bars: [
      { el: "Al", expr: "2", n: 2 },
      { el: "S", expr: "3\\times 1", n: 3 },
      { el: "O", expr: "3\\times 4", n: 12 },
    ],
    sum: "2+3+12=17",
    total: 17,
    note: "العدد $2$ يخصّ الألمنيوم وحده، والعدد $4$ يخصّ الأكسجين داخل الجذر، والعدد $3$ خارج القوس يضرب الجذر كله.",
  },
  {
    id: "nh4so4",
    title: "كبريتات الأمونيوم",
    hasBracket: true,
    hasCoef: false,
    tex: (c) =>
      `${col(c.p, "(")}${sy(c, "N")}${sy(c, "H")}_{${col(c.b, "4")}}${col(c.p, ")")}_{${col(c.p, "2")}}${sy(c, "S")}${sy(c, "O")}_{${col(c.b, "4")}}`,
    bars: [
      { el: "N", expr: "2\\times 1", n: 2 },
      { el: "H", expr: "2\\times 4", n: 8 },
      { el: "S", expr: "1", n: 1 },
      { el: "O", expr: "4", n: 4 },
    ],
    sum: "2+8+1+4=15",
    total: 15,
    note: "الجذر الموجب $NH_4$ هو الذي يتكرّر هنا، فوُضع بين قوسين.",
  },
];

const MODES: Array<{ id: Mode; label: string; color: string; explain: string }> = [
  { id: "symbols", label: "الرموز", color: COL.s, explain: "كل **رمز** يمثّل عنصرًا: حرف كبير وقد يتبعه حرف صغير، مثل $ce:Ca$ و$ce:O$." },
  { id: "subs", label: "الأُسّ السفلي", color: COL.b, explain: "العدد الصغير أسفل يمين الرمز هو **عدد ذرّات** العنصر الذي قبله مباشرة." },
  { id: "brackets", label: "القوس", color: COL.p, explain: "القوس **يجمع جذرًا كاملًا** يتكرّر، والعدد بعد القوس يضرب كل ما بداخله." },
  { id: "coef", label: "المعامل", color: COL.k, explain: "العدد الكبير **قبل** الصيغة هو عدد الجزيئات أو الوحدات كلّها، ويُسمّى معاملًا." },
  { id: "all", label: "الكل معًا", color: "#5c7164", explain: "اقرأ الصيغة من **اليسار إلى اليمين**: معامل، ثم رمز، ثم عدد ذرّاته، ثم القوس إن وُجد." },
];

function Anatomy() {
  const [fid, setFid] = useState("also4");
  const [mode, setMode] = useState<Mode>("symbols");
  const f = FORMULAS.find((x) => x.id === fid)!;
  const m = MODES.find((x) => x.id === mode)!;
  const tex = useMemo(() => f.tex(palFor(mode)), [f, mode]);
  const max = Math.max(...f.bars.map((b) => b.n));
  const missing =
    (mode === "brackets" && !f.hasBracket) || (mode === "coef" && !f.hasCoef);

  return (
    <Lab title="مشرّح الصيغة: اقرأ الصيغة طبقةً طبقة" hint="اختر صيغة ثم اختر ما تريد إبرازه">
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="اختيار الصيغة">
        {FORMULAS.map((x) => (
          <button key={x.id} type="button" aria-pressed={fid === x.id} onClick={() => setFid(x.id)} className="chip">
            {x.title}
          </button>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
        <div className="flex flex-col gap-3">
          <div className="grid min-h-[170px] place-items-center rounded-2xl bg-gradient-to-br from-white to-leaf-50 p-4 ring-1 ring-leaf-100">
            <div className="tex-xl max-w-full overflow-x-auto"><M t={tex} /></div>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="ما الذي تريد إبرازه؟">
            {MODES.map((x) => (
              <button
                key={x.id}
                type="button"
                aria-pressed={mode === x.id}
                onClick={() => setMode(x.id)}
                className="chip"
                style={mode === x.id ? { background: x.color, borderColor: x.color } : { borderColor: x.color + "66" }}
              >
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: x.color }} />
                {x.label}
              </button>
            ))}
          </div>
          <div className={cn("rounded-2xl p-4 text-[1rem] leading-[1.95] ring-1", missing ? "bg-sand-50 ring-sand-200" : "bg-white ring-leaf-100")} aria-live="polite">
            {missing ? (
              <Rich>{mode === "coef" ? "لا يوجد معامل في هذه الصيغة (المعامل $1$ لا يُكتب). اختر «ثلاثة جزيئات ماء»." : "لا يوجد قوس في هذه الصيغة. اختر هيدروكسيد الكالسيوم أو كبريتات الألمنيوم."}</Rich>
            ) : (
              <Rich>{m.explain}</Rich>
            )}
          </div>
        </div>

        <div className="rounded-2xl bg-white p-4 ring-1 ring-leaf-100">
          <div className="mb-3 text-[1rem] font-bold text-leaf-800">عدّ الذرّات في الصيغة</div>
          <div className="space-y-3">
            {f.bars.map((b) => (
              <div key={b.el} className="grid grid-cols-[3rem_1fr_6.2rem] items-center gap-3">
                <div className="text-center text-leaf-900"><C f={b.el} /></div>
                <div className="h-5 overflow-hidden rounded-full bg-leaf-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-l from-leaf-500 to-leaf-400 transition-all duration-700"
                    style={{ width: `${(b.n / max) * 100}%` }}
                  />
                </div>
                <div className="text-end text-leaf-900"><M t={`${b.expr}${b.expr === String(b.n) ? "" : `=${b.n}`}`} /></div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between rounded-xl bg-leaf-50 px-3 py-2 ring-1 ring-leaf-100">
            <span className="text-[0.95rem] font-semibold text-leaf-800">مجموع الذرّات</span>
            <M t={f.sum} />
          </div>
          <p className="mt-3 text-[0.93rem] leading-[1.85] text-muted"><Rich>{f.note}</Rich></p>
        </div>
      </div>
    </Lab>
  );
}

/* ---------------------------------------------------------------------------
   الصفحة
   ------------------------------------------------------------------------ */
export default function Read() {
  return (
    <div className="space-y-9">
      <SectionTitle
        kicker="الهدف 4 · يميّز بين الرمز والصيغة"
        title="كيف أقرأ الصيغة الكيميائية؟"
        sub="الصيغة لغة عالمية مختصرة. بعد هذا التبويب ستقرأ أي صيغة كما يقرؤها الكيميائي في أي بلد."
        icon={<ScanSearch size={22} />}
      />

      <div className="grid gap-5 md:grid-cols-2">
        <div className="card p-5">
          <SubTitle>ماذا تقول الصيغة؟</SubTitle>
          <P>الاسم «ماء» لا يخبرنا كم ذرّة هيدروجين وكم ذرّة أكسجين في الجزيء. أما الصيغة فتقول ذلك بدقّة، فهي تصف **نسبة** ذرّات كل عنصر في الجزيء (أو الوحدة) الواحدة.</P>
          <div className="mt-3 grid place-items-center rounded-2xl bg-leaf-50 py-3"><div className="tex-lg"><C f="H2O" /></div></div>
          <p className="mt-3 text-center text-[0.95rem] text-muted"><Rich>$2$ هيدروجين + $1$ أكسجين في كل جزيء</Rich></p>
        </div>
        <div className="card p-5">
          <SubTitle>اتجاه القراءة</SubTitle>
          <P>النص العربي يُقرأ من اليمين إلى اليسار، لكن **الصيغ والمعادلات والأعداد تُقرأ دائمًا من اليسار إلى اليمين**، حتى لو ظهرت وسط جملة عربية. لذلك نعزل كل صيغة في صندوق LTR.</P>
          <div className="mt-3 rounded-2xl bg-sand-50 p-3 ring-1 ring-sand-200">
            <p className="text-center"><Rich>الصيغة $ce:Ca(OH)2$ تُقرأ: كالسيوم، ثم قوس، ثم أكسجين وهيدروجين، ثم $2$.</Rich></p>
          </div>
        </div>
      </div>

      <Anatomy />

      <div>
        <div className="mb-3 flex items-center gap-2"><SubTitle>ثلاثة أنواع من الأرقام حول الرموز</SubTitle></div>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { name: "أُسّ سفلي", where: "أسفل الرمز وبعده مباشرة", mean: "عدد ذرّات العنصر في الوحدة الواحدة", ex: "H2O", exTxt: "ذرّتا هيدروجين", c: "border-sand-300 bg-sand-50", tag: "text-sand-700" },
            { name: "معامل", where: "قبل الصيغة كاملة", mean: "عدد الجزيئات أو الوحدات", ex: "2H2O", exTxt: "جزيئان من الماء", c: "border-neg-200 bg-neg-50", tag: "text-neg-700" },
            { name: "شحنة", where: "أعلى يمين الرمز (للأيون)", mean: "مقدار الشحنة وإشارتها", ex: "Na^+", exTxt: "فقد إلكترونًا واحدًا", c: "border-pos-200 bg-pos-50", tag: "text-pos-700" },
          ].map((x, i) => (
            <div key={x.name} className={cn("fade-up rounded-2xl border p-4", x.c)} style={{ animationDelay: `${i * 90}ms` }}>
              <div className={cn("mb-1 text-[1.1rem] font-bold", x.tag)}>{x.name}</div>
              <div className="grid place-items-center rounded-xl bg-white py-3"><div className="tex-lg"><C f={x.ex} /></div></div>
              <ul className="mt-3 space-y-1 text-[0.96rem] leading-[1.85]">
                <li><strong>الموضع:</strong> {x.where}</li>
                <li><strong>المعنى:</strong> {x.mean}</li>
                <li><strong>مثال:</strong> {x.exTxt}</li>
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <SubTitle>الرمز والصيغة والأيون: ثلاث حالات لا تُخلَط</SubTitle>
          </div>
          <div className="card overflow-hidden">
            <table className="w-full text-start text-[0.97rem]">
              <thead className="bg-leaf-100 text-leaf-900">
                <tr>
                  <th className="px-3 py-2.5 text-start">الحالة</th>
                  <th className="px-3 py-2.5 text-start">كيف تُكتب</th>
                  <th className="px-3 py-2.5 text-start">ماذا تمثّل</th>
                  <th className="px-3 py-2.5 text-start">مثال</th>
                </tr>
              </thead>
              <tbody className="[&_td]:px-3 [&_td]:py-2.5 [&_tr]:border-t [&_tr]:border-leaf-100">
                <tr>
                  <td className="font-bold text-leaf-800">رمز عنصر</td>
                  <td>حرف أو حرفان بلا رقم</td>
                  <td>ذرّة واحدة من العنصر</td>
                  <td><C f="Na" />، <C f="O" />، <C f="Cl" /></td>
                </tr>
                <tr>
                  <td className="font-bold text-leaf-800">صيغة مركّب</td>
                  <td>رموز عنصرين فأكثر مع أُسّ سفلي</td>
                  <td>نسبة ذرّات المركّب</td>
                  <td><C f="NaCl" />، <C f="H2O" /></td>
                </tr>
                <tr>
                  <td className="font-bold text-leaf-800">رمز أيون</td>
                  <td>رمز مع شحنة أعلى اليمين</td>
                  <td>ذرّة فقدت أو اكتسبت إلكترونات</td>
                  <td><C f="Na^+" />، <C f="Cl^-" /></td>
                </tr>
              </tbody>
            </table>
          </div>
          <Callout tone="warn" title="فخّ مألوف في أسئلة الكتاب" className="mt-4">
            <p><Rich>العبارة «رمز الصوديوم هو $ce:Na^+$» **خاطئة**: رمز الذرّة المتعادلة $ce:Na$، أما $ce:Na^+$ فهو **أيون** الصوديوم بعد أن فقد إلكترونًا.</Rich></p>
          </Callout>
        </div>

        <div>
          <div className="mb-3 flex flex-wrap items-center gap-2"><SubTitle>لعبة الفرز السريع</SubTitle><Tag kind="game" /></div>
          <Triage
            idPrefix="read-triage"
            prompt="ما نوع هذا التعبير؟"
            cats={[
              { id: "sym", label: "رمز عنصر" },
              { id: "for", label: "صيغة مركّب" },
              { id: "ion", label: "أيون" },
            ]}
            items={[
              { id: "na", content: "$ce:Na$", cat: "sym", why: "حرفان بلا رقم ولا شحنة: **ذرّة** صوديوم واحدة." },
              { id: "nap", content: "$ce:Na^+$", cat: "ion", why: "الشحنة $+$ أعلى الرمز تدلّ على **أيون**: صوديوم فقد إلكترونًا." },
              { id: "nacl", content: "$ce:NaCl$", cat: "for", why: "عنصران مختلفان معًا: **صيغة** مركّب كلوريد الصوديوم." },
              { id: "clm", content: "$ce:Cl^-$", cat: "ion", why: "كلور اكتسب إلكترونًا فصار أيونًا سالبًا." },
              { id: "h2o", content: "$ce:H2O$", cat: "for", why: "عنصران مع أُسّ سفلي: صيغة الماء." },
              { id: "ca", content: "$ce:Ca$", cat: "sym", why: "رمز الكالسيوم المتعادل، لا شحنة عليه." },
              { id: "mg", content: "$ce:Mg^2+$", cat: "ion", why: "شحنة $2+$: مغنزيوم فقد إلكترونين." },
              { id: "cao", content: "$ce:CaO$", cat: "for", why: "كالسيوم وأكسجين معًا: صيغة أكسيد الكالسيوم." },
            ]}
          />
        </div>
      </div>

      <div>
        <SubTitle>تحقّق من فهمك</SubTitle>
        <div className="grid gap-4 lg:grid-cols-2">
          <MiniQuiz
            id="read-q1"
            q="كم ذرّة أكسجين في الصيغة $ce:Al2(SO4)3$؟"
            options={["$4$", "$7$", "$12$", "$3$"]}
            answer={2}
            explain="العدد $3$ خارج القوس يضرب كل ما في الجذر: $3\times 4=12$ ذرّة أكسجين."
            hint="اضرب العدد خارج القوس في عدد الأكسجين داخله."
          />
          <MiniQuiz
            id="read-q2"
            q="ماذا يعني العدد $2$ الكبير في $ce:2H2O$؟"
            options={["ذرّتا أكسجين في الجزيء", "جزيئان من الماء", "شحنة الماء $2+$", "ذرّتا هيدروجين فقط"]}
            answer={1}
            explain="العدد قبل الصيغة **معامل**: يعني جزيئين كاملين من الماء، فيها $4$ ذرّات هيدروجين و$2$ ذرّتا أكسجين."
            hint="العدد الذي يسبق الصيغة كلّها يخصّ عدد الجزيئات."
          />
        </div>
      </div>

      <Callout tone="enrich" title="لماذا نقول «ذرّات الجزيء» ولا نقول «ذرّات الملح»؟">
        <p><Rich>في المركّبات الجزيئية مثل الماء تتصل الذرّات في **جزيء** منفصل. أما ملح الطعام $ce:NaCl$ فهو بلّورة من أيونات لا نهاية لها، ولا يوجد فيه «جزيء NaCl». هنا تُمثّل الصيغة **أبسط نسبة** بين الأيونات ($1:1$)، وتُسمّى وحدة الصيغة. سنرى ذلك مجسَّمًا في تبويب «إثراء وتوسّع».</Rich></p>
        <MB t="\ce{Na+}\;:\;\ce{Cl-}\;=\;1\;:\;1" />
      </Callout>
    </div>
  );
}
