import { ListChecks, Printer, RotateCcw, Award, Compass, Zap, Hexagon, PenLine, Trophy, Lock } from "lucide-react";
import { Callout, Lab, SectionTitle, SubTitle, Tag } from "@/components/ui";
import { C, M, MB, Rich } from "@/lib/tex";
import { ELEMENT_TABLE, RADICAL_TABLE } from "@/data/chem";
import { useProgress } from "@/lib/progress";
import { TABS } from "./meta";
import { cn } from "@/utils/cn";

const LEARNED = [
  "التكافؤ الكيميائي في المركّبات الأيونيّة: هو عدد الإلكترونات التي تفقدها أو تكتسبها ذرّة عنصر ما عند ارتباطها بذرّة عنصر آخر في المركّب الأيونيّ.",
  "التكافؤ الكيميائي في المركّبات ذات الروابط المشتركة: عدد الأزواج الإلكترونية التي اشتركت بها الذرّة مع ذرة أخرى.",
  "الجذر الكيميائي: مجموعة ذرّية مترابطة تسلك سلوك ذرّة واحدة.",
  "مراحل كتابة صيغة كيميائية: 1. أكتبُ رموز (صيغ أو جذور) مكوّنات الصيغة. 2. أكتبُ التكافؤات. 3. أبادلُ بين تكافؤات مكونات الصيغة بحيث يتحقق التعادل الكهربائي. 4. أحصلُ على الصيغة المطلوبة.",
];

function MindMap() {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-leaf-50 via-white to-sand-50 p-4 ring-1 ring-leaf-100 lg:h-[600px] lg:p-0">
      <svg className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        {[
          [50, 50, 20, 22],
          [50, 50, 80, 22],
          [50, 50, 20, 78],
          [50, 50, 80, 78],
        ].map(([x1, y1, x2, y2], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#6db07f" strokeWidth={2.5} strokeDasharray="1.2 1.6" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="dash-flow" />
        ))}
      </svg>

      <div className="relative z-10 mx-auto mb-4 grid w-full max-w-[280px] place-items-center rounded-[2rem] bg-gradient-to-br from-leaf-600 to-leaf-800 p-5 text-center text-white shadow-lift lg:absolute lg:left-1/2 lg:top-1/2 lg:mb-0 lg:-translate-x-1/2 lg:-translate-y-1/2">
        <div className="text-[0.8rem] text-leaf-100">الدرس الثالث</div>
        <div className="text-[1.3rem] font-bold leading-snug">صيغةُ المركّباتِ الكيميائيَّةِ</div>
        <div className="mt-2 rounded-xl bg-white/15 px-3 py-1 text-white"><M t="\sum q = 0" /></div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:contents">
        <div className="card relative z-10 p-4 lg:absolute lg:left-[3%] lg:top-[4%] lg:w-[34%]">
          <div className="mb-1 text-[1.05rem] font-bold text-sand-700">الرمز والصيغة</div>
          <ul className="space-y-1 text-[0.93rem] leading-[1.8]">
            <li><C f="Na" /> رمز: ذرّة واحدة</li>
            <li><C f="Na^+" /> أيون: ذرّة بشحنة</li>
            <li><C f="H2O" /> صيغة: نسبة الذرّات</li>
            <li><Rich>الأُسّ السفلي: عدد الذرّات، والمعامل: عدد الجزيئات</Rich></li>
          </ul>
        </div>
        <div className="card relative z-10 p-4 lg:absolute lg:right-[3%] lg:top-[4%] lg:w-[34%]">
          <div className="mb-1 text-[1.05rem] font-bold text-pos-700">التكافؤ</div>
          <ul className="space-y-1 text-[0.93rem] leading-[1.8]">
            <li><Rich>مشترك: عدد **الأزواج** المشتركة ($ce:CH4$: $4$)</Rich></li>
            <li><Rich>أيوني: عدد **الإلكترونات** المفقودة/المكتسبة ($ce:Ca^2+$: $2$)</Rich></li>
            <li><Rich>ليس هو عدد إلكترونات السطح</Rich></li>
          </ul>
        </div>
        <div className="card relative z-10 p-4 lg:absolute lg:bottom-[4%] lg:left-[3%] lg:w-[34%]">
          <div className="mb-1 text-[1.05rem] font-bold text-neg-700">الجذور</div>
          <ul className="space-y-1 text-[0.93rem] leading-[1.8]">
            <li><Rich>مجموعة ذرّات تتصرف كأيون واحد</Rich></li>
            <li><Rich>تكافؤ الجذر = شحنته ($ce:SO4^2-$: $2$)</Rich></li>
            <li><Rich>$ce:NH4^+$ هو الجذر الموجب الوحيد</Rich></li>
            <li><Rich>القوس إذا تكرّر الجذر: $ce:Ca(OH)2$</Rich></li>
          </ul>
        </div>
        <div className="card relative z-10 p-4 lg:absolute lg:bottom-[4%] lg:right-[3%] lg:w-[34%]">
          <div className="mb-1 text-[1.05rem] font-bold text-leaf-700">الكتابة والتسمية</div>
          <ul className="space-y-1 text-[0.93rem] leading-[1.8]">
            <li><Rich>الصيغة: رموز ← تكافؤات ← تبادل ← صيغة</Rich></li>
            <li><Rich>تحقّق: مجموع الشحنات $=0$</Rich></li>
            <li><Rich>الاسم: السالب أولًا ثم الموجب</Rich></li>
            <li><Rich>رقم روماني فقط لفلزّ بتكافؤين</Rich></li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function Badges() {
  const { visited, answers, reset } = useProgress();
  const firstTry = (prefix: string) => Object.entries(answers).filter(([k, v]) => k.startsWith(prefix) && v).length;
  const total = Object.values(answers).filter(Boolean).length;
  const list = [
    { id: "explorer", icon: <Compass size={22} />, name: "مستكشف المختبر", d: "زُر جميع التبويبات", n: visited.length, t: TABS.length },
    { id: "ionic", icon: <Zap size={22} />, name: "سيّد التكافؤ", d: "أجب عن 4 أسئلة تكافؤ صحيحة من المحاولة الأولى", n: firstTry("cov-q") + firstTry("ion-q") + firstTry("val-q"), t: 4 },
    { id: "radical", icon: <Hexagon size={22} />, name: "ملك الجذور", d: "أجب عن 3 أسئلة جذور صحيحة من المحاولة الأولى", n: firstTry("rad-"), t: 3 },
    { id: "writer", icon: <PenLine size={22} />, name: "كاتب الصيغ", d: "اكتب صيغ السؤال الثالث الأربع صحيحة", n: firstTry("b3-"), t: 4 },
    { id: "star", icon: <Trophy size={22} />, name: "نجم الاختبار", d: "اجمع 15 إجابة صحيحة من المحاولة الأولى", n: total, t: 15 },
  ];
  return (
    <Lab title="شاراتك" hint="تُحفظ في متصفّحك">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((b) => {
          const done = b.n >= b.t;
          return (
            <div key={b.id} className={cn("rounded-2xl border-2 p-4 transition", done ? "pop-in border-sand-300 bg-gradient-to-br from-sand-50 to-white shadow-soft" : "border-leaf-100 bg-white")}>
              <div className="mb-2 flex items-center gap-3">
                <span className={cn("grid h-12 w-12 place-items-center rounded-2xl", done ? "bg-gradient-to-br from-sand-300 to-sand-500 text-white" : "bg-leaf-100 text-leaf-500")}>
                  {done ? b.icon : <Lock size={20} />}
                </span>
                <div>
                  <div className="font-bold text-leaf-900">{b.name}</div>
                  <div className="text-[0.82rem] text-muted"><Rich>{b.d}</Rich></div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-leaf-100">
                  <div className={cn("h-full rounded-full transition-all duration-700", done ? "bg-sand-400" : "bg-leaf-500")} style={{ width: `${Math.min(100, (b.n / b.t) * 100)}%` }} />
                </div>
                <span className="num text-[0.82rem] font-semibold text-leaf-800">{Math.min(b.n, b.t)}/{b.t}</span>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-4">
        <button type="button" className="btn btn-ghost" onClick={() => reset()}><RotateCcw size={16} /> إعادة ضبط التقدّم</button>
      </div>
    </Lab>
  );
}

export default function Summary() {
  return (
    <div className="space-y-9">
      <SectionTitle
        kicker="ص22 · تعلّمتُ"
        title="الخلاصة: كل الدرس في صفحة"
        sub="راجع ما تعلّمته، وخذ ورقة المراجعة معك قبل الامتحان."
        icon={<ListChecks size={22} />}
      />

      <div className="card p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center gap-2"><Tag kind="book">تعلّمتُ · ص22 (نصّ الكتاب)</Tag></div>
        <ol className="space-y-3">
          {LEARNED.map((t, i) => (
            <li key={i} className="fade-up flex items-start gap-3" style={{ animationDelay: `${i * 80}ms` }}>
              <span className="num mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-leaf-600 text-[0.95rem] font-bold text-white">{i + 1}</span>
              <p className="text-[1.02rem] leading-[1.95]"><Rich>{t}</Rich></p>
            </li>
          ))}
        </ol>
      </div>

      <div>
        <SubTitle>الخريطة الذهنية</SubTitle>
        <MindMap />
      </div>

      <div className="card p-5 sm:p-6" id="cheat">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <SubTitle>بطاقة المراجعة السريعة</SubTitle>
          <button type="button" className="btn btn-soft no-print" onClick={() => window.print()}><Printer size={16} /> اطبع البطاقة</button>
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          <div>
            <div className="mb-2 font-bold text-leaf-800">تكافؤات العناصر</div>
            <div className="flex flex-wrap gap-2">
              {ELEMENT_TABLE.map((e) => (
                <span key={e.key} className={cn("inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1 ring-1", e.sign > 0 ? "bg-pos-50 ring-pos-100" : "bg-neg-50 ring-neg-100")}>
                  <C f={`${e.sym}^${e.valence === 1 ? "" : e.valence}${e.sign > 0 ? "+" : "-"}`} />
                  {e.roman && <span className="text-[0.7rem] font-bold text-sand-700"><M t={e.roman} /></span>}
                </span>
              ))}
            </div>
            <div className="mb-2 mt-4 font-bold text-leaf-800">الجذور</div>
            <div className="flex flex-wrap gap-2">
              {RADICAL_TABLE.map((r) => (
                <span key={r.id} className="inline-flex flex-col items-center rounded-xl bg-leaf-50 px-2.5 py-1 ring-1 ring-leaf-100">
                  <C f={r.ce} />
                  <span className="text-[0.7rem] text-muted">{r.ar.replace("جذور ", "")}</span>
                </span>
              ))}
            </div>
          </div>
          <div className="space-y-3">
            <div className="rounded-2xl bg-leaf-50 p-4 ring-1 ring-leaf-100">
              <div className="mb-1 font-bold text-leaf-800">طريقة كتابة الصيغة</div>
              <MB t="\ce{Al^3+} \;,\; \ce{SO4^2-} \;\Rightarrow\; \ce{Al2(SO4)3}" />
              <div className="mt-1 text-center text-[0.9rem] text-muted"><Rich>التحقّق: $(+3)\times 2+(-2)\times 3=0$</Rich></div>
            </div>
            <div className="rounded-2xl bg-sand-50 p-4 ring-1 ring-sand-200 text-[0.97rem] leading-[1.9]">
              <div className="mb-1 font-bold text-sand-700">قواعد ذهبية</div>
              <ul className="list-disc space-y-1 ps-5">
                <li><Rich>الرقم $1$ لا يُكتب.</Rich></li>
                <li><Rich>القوس فقط عند تكرار الجذر.</Rich></li>
                <li><Rich>الصيغة بأبسط نسبة.</Rich></li>
                <li><Rich>الاسم: السالب أولًا، والرقم الروماني لفلزّ بتكافؤين.</Rich></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <Badges />

      <Callout tone="key" title="أنت الآن قادر على أن...">
        <ul className="list-disc space-y-1 ps-5">
          <li>تفسّر معنى التكافؤ في المركّبات المشتركة والأيونية.</li>
          <li>تتعرّف الجذور الثمانية وتكافؤاتها وتقرأ تأيّن الحموض والأسس.</li>
          <li>تكتب صيغة أي مركّب أيوني بالتبادل وتتحقّق منها بالجمع.</li>
          <li>تميّز بين الرمز والصيغة والأيون، وتسمّي المركّبات بدقّة.</li>
        </ul>
        <div className="flex items-center gap-2 text-leaf-800"><Award size={18} /> أحسنت — الآن جرّب «تحدّي الصيغة» في تبويب أختبر نفسي.</div>
      </Callout>
    </div>
  );
}
