import { useState } from "react";
import { ArrowRightLeft, Check, Cog, Minimize2, MoveHorizontal, X } from "lucide-react";
import { MachineIcon, type MachineKind } from "@/components/MachineIcons";
import { M } from "@/components/Math";
import { Callout, Card, H3, P, SectionHead } from "@/components/ui";
import { cn } from "@/utils/cn";
import type { TabProps } from "./types";

const FUNCS = [
  { id: 1, title: "تقليل قوة الجهد", icon: Minimize2, hint: "نغلب مقاومة كبيرة بجهد أصغر", cls: "from-effort-soft to-white border-effort/40 text-[#6b410a]", dot: "bg-effort" },
  { id: 2, title: "تغيير جهة القوة", icon: ArrowRightLeft, hint: "نسحب لأسفل فيرتفع الحمل لأعلى", cls: "from-sky-soft to-white border-sky/40 text-[#1d4660]", dot: "bg-sky" },
  { id: 3, title: "زيادة مسافة حركة المقاومة", icon: MoveHorizontal, hint: "حركة صغيرة لليد، حركة كبيرة للطرف", cls: "from-fulcrum-soft to-white border-fulcrum/40 text-[#124440]", dot: "bg-fulcrum" },
] as const;

type Machine = {
  id: MachineKind;
  name: string;
  secret: string;
  def: string;
  examples: string[];
  funcs: number[];
  tip: string;
};

const MACHINES: Machine[] = [
  {
    id: "incline",
    name: "المستوى المائل",
    secret: "طريق أطول… جهد أقل",
    def: "سطح يميل عن الأفقي، يُستخدم لتقليل قوة الجهد اللازمة لرفع الأجسام في الظروف المناسبة.",
    examples: ["لوح مائل لإدخال جسم ثقيل إلى مركبة", "منحدر تحميل البراميل", "ممرّ الكراسي المتحركة"],
    funcs: [1],
    tip: "نقارن رفع الجسم نفسه إلى الارتفاع نفسه، مع إهمال الاحتكاك.",
  },
  {
    id: "wedge",
    name: "الإسفين",
    secret: "مستوى مائل يتحرك",
    def: "مستوى مائل متحرك، يُستخدم لشق الأجسام أو فصل أجزائها.",
    examples: ["نصل الفأس", "الإزميل", "سكين التقطيع"],
    funcs: [1],
    tip: "الفأس تطبيق للإسفين وليست نوعاً سابعاً مستقلاً.",
  },
  {
    id: "pulley",
    name: "البكرات",
    secret: "تتبّع الحبل لا الأقراص",
    def: "قرص يدور حول محور، وعلى محيطه مجرى يمر فيه حبل أو خيط.",
    examples: ["سارية العلم", "ستائر النوافذ", "رافعات رفع الأثقال"],
    funcs: [1, 2],
    tip: "الثابتة تغيّر الجهة، والمتحركة (فرعان) تُنصّف الجهد في النموذج المثالي.",
  },
  {
    id: "screw",
    name: "البرغي (القلاووظ)",
    secret: "أسنان لولبية تقود التقدّم",
    def: "آلة بسيطة ذات أسنان لولبية، يتحرك إلى داخل الجسم عند تدويره.",
    examples: ["رافعة السيارة ذات البرغي", "المسامير اللولبية للخشب", "غطاء البرطمان"],
    funcs: [1],
    tip: "كلما تقاربت الأسنان قلّ التقدّم في الدورة الواحدة.",
  },
  {
    id: "lever",
    name: "الروافع",
    secret: "جسم صلب يدور حول نقطة الارتكاز",
    def: "جسم صلب ينجز عملاً بالحركة حول نقطة تسمى نقطة الارتكاز.",
    examples: ["المقص", "الأرجوحة والميزان", "كسارة الجوز", "صنارة السمك"],
    funcs: [1, 2, 3],
    tip: "ثلاثة أنواع بحسب العنصر الواقع بين العنصرين الآخرين.",
  },
  {
    id: "wheel",
    name: "العجلة والمحور",
    secret: "قرصان يدوران معاً حول محور واحد",
    def: "جزءان دائريان متصلان يدوران معاً حول محور واحد، ونصف قطر العجلة أكبر من نصف قطر المحور.",
    examples: ["مقود السيارة", "مفتاح الحنفية الدائري", "مقبض فتح الباب"],
    funcs: [1],
    tip: "نطبّق الجهد عند حافة العجلة ونأخذ القوة الناتجة عند المحور.",
  },
];

const CASES: { t: string; a: 1 | 2 | 3; why: string }[] = [
  { t: "دفع برميل ثقيل على لوح مائل بدلاً من رفعه شاقولياً", a: 1, why: "المستوى المائل يسمح بجهد أصغر مقابل طريق أطول." },
  { t: "سحب حبل سارية العلم إلى الأسفل ليرتفع العلم إلى الأعلى", a: 2, why: "البكرة الثابتة تغيّر جهة القوة ولا تضاعف شدتها." },
  { t: "تحريك صنارة السمك: حركة قصيرة لليد تحرّك الطرف الآخر مسافة كبيرة", a: 3, why: "رافعة النوع الثالث تزيد مسافة حركة المقاومة." },
  { t: "فتح غطاء علبة الطلاء باستخدام المفك", a: 1, why: "المفك يتيح فتح الغطاء بجهد أصغر من مقاومة الغطاء." },
  { t: "سحب ستارة النافذة بحبل يمرّ على بكرة ثابتة", a: 2, why: "تغيير جهة القوة هو الفائدة هنا." },
  { t: "تدوير مقود السيارة بدلاً من تدوير محوره مباشرة", a: 1, why: "نصف قطر العجلة أكبر من نصف قطر المحور، فتقلّ قوة الجهد." },
];

export default function Machines({ no, total }: TabProps) {
  const [sel, setSel] = useState<MachineKind>("incline");
  const m = MACHINES.find((x) => x.id === sel)!;
  const [ans, setAns] = useState<Record<number, number>>({});
  const right = Object.entries(ans).filter(([i, a]) => CASES[+i].a === a).length;

  return (
    <>
      <SectionHead
        no={no}
        total={total}
        icon={Cog}
        title="ما الآلة البسيطة؟"
        lead="«بسيطة» تصف المبدأ الميكانيكي، لا قلة الفائدة. أداة صلبة واحدة قد تُغيّر مقدار القوة أو جهتها أو مسافة الحركة — وليست كل الآلات تؤدي الوظيفة نفسها."
        goals={["تعريف الآلة البسيطة", "الوظائف الثلاث", "الأنواع الستة وتطبيقاتها"]}
      />

      <Card>
        <H3 icon={Cog}>التعريف في سطر</H3>
        <div className="rounded-2xl bg-gradient-to-l from-moss-700 to-moss-600 p-5 text-lg font-semibold leading-9 text-white shadow-lg shadow-moss-900/15">
          الآلة البسيطة: <span className="text-sand-200">أداة صلبة تُستعمل للقيام بأعمال مختلفة وتساعد على تسهيل أداء العمل.</span>
        </div>
        <P>نستعملها كل يوم دون أن ننتبه: المفك لفتح علبة الطلاء، والمستوى المائل لرفع برميل، والبكرات لرفع الأثقال. وقد تجمع أداة يومية واحدة أكثر من آلة بسيطة؛ لذلك نصف **الجزء الذي ندرسه** وطريقة تشغيله بدقة.</P>

        <h4 className="mb-3 mt-6 text-lg font-bold text-moss-900">ثلاث وظائف ممكنة — وليست كلها معاً دائماً</h4>
        <div className="grid gap-3 md:grid-cols-3">
          {FUNCS.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={f.id} className={cn("relative overflow-hidden rounded-2xl border-2 bg-gradient-to-b p-4", f.cls)}>
                <span className="absolute -left-3 -top-3 text-7xl font-black opacity-[0.07]">
                  <M t={String(i + 1)} />
                </span>
                <span className={cn("mb-2 grid h-11 w-11 place-items-center rounded-xl text-white shadow", f.dot)}>
                  <Icon size={22} />
                </span>
                <div className="font-bold">{f.title}</div>
                <div className="mt-1 text-sm opacity-85">{f.hint}</div>
              </div>
            );
          })}
        </div>
        <Callout kind="mistake">
          ليست كل آلة بسيطة «مضاعِفة للقوة». قد تغيّر الآلة الجهة فقط (فائدتها الآلية <M t="1" />)، وقد تزيد مسافة الحركة على حساب شدة القوة.
        </Callout>
      </Card>

      <Card>
        <H3 icon={Cog}>أطلس الآلات الست</H3>
        <p className="mb-4 text-moss-700">اضغط على آلة لتتعرّف إليها، ثم انتقل إلى تبويبها لتجرّبها بنفسك.</p>
        <div className="grid gap-5 lg:grid-cols-[1fr_1.15fr]">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
            {MACHINES.map((x) => {
              const on = x.id === sel;
              return (
                <button
                  key={x.id}
                  type="button"
                  onClick={() => setSel(x.id)}
                  aria-pressed={on}
                  className={cn(
                    "group rounded-2xl border-2 p-2.5 text-center transition",
                    on ? "border-moss-600 bg-moss-50 shadow-lg shadow-moss-900/10" : "border-moss-200 bg-white hover:-translate-y-0.5 hover:border-moss-400",
                  )}
                >
                  <MachineIcon kind={x.id} className="mx-auto h-24 w-full max-w-[150px] transition group-hover:scale-105" />
                  <div className={cn("mt-1 text-[0.95rem] font-bold", on ? "text-moss-800" : "text-moss-900")}>{x.name}</div>
                </button>
              );
            })}
          </div>

          <div key={m.id} className="animate-fade-up rounded-2xl border border-moss-200 bg-gradient-to-br from-moss-50 to-white p-5">
            <div className="flex items-center gap-4">
              <div className="rounded-2xl bg-white p-2 ring-1 ring-moss-200">
                <MachineIcon kind={m.id} className="h-20 w-28" />
              </div>
              <div>
                <h4 className="text-2xl font-bold text-moss-900">{m.name}</h4>
                <span className="mt-1 inline-block rounded-full bg-sand-200 px-3 py-0.5 text-sm font-bold text-[#5b4410]">كلمة السر: {m.secret}</span>
              </div>
            </div>
            <p className="mt-4 text-[1.02rem] leading-8 text-moss-900">{m.def}</p>
            <div className="mt-3">
              <div className="mb-1.5 text-sm font-bold text-moss-700">أمثلة من حياتنا</div>
              <ul className="flex flex-wrap gap-2">
                {m.examples.map((e) => (
                  <li key={e} className="rounded-full bg-white px-3 py-1 text-sm ring-1 ring-moss-300">{e}</li>
                ))}
              </ul>
            </div>
            <div className="mt-4">
              <div className="mb-1.5 text-sm font-bold text-moss-700">ماذا قد تقدّم؟</div>
              <div className="flex flex-wrap gap-2">
                {FUNCS.map((f) => {
                  const has = m.funcs.includes(f.id);
                  return (
                    <span key={f.id} className={cn("flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold", has ? "bg-moss-600 text-white" : "bg-moss-100 text-moss-500 line-through decoration-moss-300")}>
                      {has ? <Check size={14} /> : <X size={14} />}
                      {f.title}
                    </span>
                  );
                })}
              </div>
            </div>
            <Callout kind="tip" className="mb-0">{m.tip}</Callout>
          </div>
        </div>
        <Callout kind="book" title="ملاحظة من لوحة الكتاب">
          الفأس في لوحة الكتاب تطبيق للإسفين، وليس نوعاً سابعاً مستقلاً. وتغيير جهة القوة ليس مرادفاً للفائدة الآلية.
        </Callout>
      </Card>

      <Card>
        <H3 icon={ArrowRightLeft}>لعبة: ما الفائدة الرئيسة هنا؟</H3>
        <p className="mb-4 text-moss-700">لكل موقف اختر الوظيفة الأوضح للآلة المستعملة. النتيجة: <strong className="text-moss-900"><M t={`${right}/${CASES.length}`} /></strong></p>
        <div className="space-y-3">
          {CASES.map((c, i) => {
            const chosen = ans[i];
            const ok = chosen === c.a;
            return (
              <div key={i} className={cn("rounded-2xl border p-3.5 transition", chosen === undefined ? "border-moss-200 bg-white" : ok ? "border-moss-400 bg-moss-50" : "border-resist/40 bg-resist-soft/50")}>
                <div className="mb-2.5 flex items-start gap-3">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-moss-700 text-sm font-bold text-white">
                    <M t={String(i + 1)} />
                  </span>
                  <p className="font-medium leading-8">{c.t}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {FUNCS.map((f) => {
                    const picked = chosen === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setAns({ ...ans, [i]: f.id })}
                        className={cn(
                          "rounded-xl px-3 py-1.5 text-sm font-semibold ring-1 transition",
                          picked ? (ok ? "bg-moss-600 text-white ring-moss-600" : "bg-resist text-white ring-resist") : "bg-white text-moss-800 ring-moss-300 hover:bg-moss-100",
                        )}
                      >
                        {f.title}
                      </button>
                    );
                  })}
                </div>
                {chosen !== undefined && (
                  <p className="mt-2.5 text-sm leading-7 animate-fade-up">
                    {ok ? <strong className="text-moss-700">صحيح! </strong> : <strong className="text-resist">الوظيفة الأوضح مختلفة. </strong>}
                    {c.why}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </Card>
    </>
  );
}
