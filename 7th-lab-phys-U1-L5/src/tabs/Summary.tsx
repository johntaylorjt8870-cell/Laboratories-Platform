import { ListChecks, Printer } from "lucide-react";
import { MachineIcon, type MachineKind } from "@/components/MachineIcons";
import { M, MB, R } from "@/components/Math";
import { Btn, Callout, Card, H3, SectionHead } from "@/components/ui";
import { useStored } from "@/hooks/usePlayer";
import { cn } from "@/utils/cn";
import type { TabProps } from "./types";

const NODES: { k: MachineKind; t: string; s: string }[] = [
  { k: "incline", t: "المستوى المائل", s: "طريق أطول · جهد أقل" },
  { k: "wedge", t: "الإسفين", s: "مستوى مائل متحرك" },
  { k: "pulley", t: "البكرات", s: "عدّ الفروع الحاملة" },
  { k: "screw", t: "البرغي", s: "تقارب الأسنان · تقدّم أقل" },
  { k: "lever", t: "الروافع", s: "F₁d₁ = F₂d₂" },
  { k: "wheel", t: "العجلة والمحور", s: "R ÷ r" },
];

const FORMULAS: { n: string; t: string; note: string; enrich?: boolean }[] = [
  { n: "الفائدة الآلية", t: String.raw`\frac{\text{المقاومة}}{\text{الجهد}}`, note: "عدد بلا وحدة" },
  { n: "قانون الرافعة", t: String.raw`F_1d_1=F_2d_2`, note: "وحدة طول واحدة للذراعين" },
  { n: "العجلة والمحور", t: String.raw`\frac{R}{r}`, note: "الجهد عند العجلة" },
  { n: "العمل", t: String.raw`W=Fh`, note: "الجول J" },
  { n: "الاستطاعة", t: String.raw`P=\frac{W}{t}`, note: "الواط W" },
  { n: "بكرات (إثراء)", t: String.raw`F_E=\frac{W}{n}`, note: "n = الفروع الحاملة", enrich: true },
];

const KEYS = [
  "تُستخدم الآلات البسيطة لتسهيل أداء أعمال مختلفة.",
  "ليست كل آلة بسيطة مقلّلة لمقدار قوة الجهد اللازمة.",
  "الفائدة الآلية نسبة شدة المقاومة إلى شدة الجهد، وهي بلا وحدة.",
  "تغيير جهة القوة ليس هو الفائدة الآلية.",
  "البكرة الثابتة تغيّر الجهة وفائدتها $1$ في النموذج المثالي.",
  "نتيجة البكرة المتحركة تعتمد على الفروع الحاملة وشروط النموذج.",
  "يُحدَّد نوع الرافعة من مواضع الارتكاز والجهد والمقاومة.",
  "تتزن الرافعة حين يتساوى حاصل ضرب كل قوة بذراعها.",
  "نربط كل قوة بذراعها ونوحّد وحدات الطول.",
  "نسبة العجلة والمحور تخص الجهد عند العجلة والقوة الناتجة عند المحور.",
  "الفائدة الآلية ليست استطاعة: الأولى نسبة، والثانية معدل عمل بالواط.",
];

const ASK: [string, string][] = [
  ["كم الفائدة الآلية؟", "نسبة المقاومة إلى الجهد، بلا وحدة"],
  ["ما نوع الرافعة؟", "العنصر الواقع بين العنصرين الآخرين"],
  ["هل تتزن؟", "تساوي حاصل ضرب كل قوة بذراعها"],
  ["لماذا تغيّر جهد البكرة؟", "الفروع الحاملة وشروط النموذج"],
  ["ماذا يعني تقارب أسنان البرغي؟", "تقدّم أقل في الدورة"],
  ["هل زادت الاستطاعة؟", "نقارن العمل بالزمن، لا نسبة القوتين"],
];

const MISTAKES = ["قلب نسبة الفائدة الآلية.", "جمع ذراعي الرافعة بدلاً من ربط كل قوة بذراعها.", "خلط السنتيمتر بالمتر.", "عدّ البكرات بدلاً من الفروع الحاملة.", "خلط شدة الثقل والعمل والواط."];

export default function Summary({ no, total }: TabProps) {
  const [got, setGot] = useStored<number[]>("sm-keys", []);
  const pct = Math.round((got.length / KEYS.length) * 100);
  return (
    <>
      <SectionHead no={no} total={total} icon={ListChecks} title="الخريطة والملخّص" lead="ابدأ بوظيفة الآلة: هل تقلّل الجهد، أم تغيّر جهته، أم تزيد مسافة حركة المقاومة؟ حدّد القوتين ثم احسب نسبتهما إن أعطيت القيم." goals={["خريطة الأفكار", "ورقة القوانين", "أخطاء أتجنبها"]} />

      <Card>
        <H3>خريطة الأفكار</H3>
        <div className="relative mx-auto max-w-4xl">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {NODES.map((n) => (
              <div key={n.k} className="group rounded-2xl border-2 border-moss-200 bg-gradient-to-b from-white to-moss-50 p-3 text-center transition hover:-translate-y-1 hover:border-moss-500 hover:shadow-lg">
                <MachineIcon kind={n.k} className="mx-auto h-20 w-32" />
                <div className="mt-1 font-bold text-moss-900">{n.t}</div>
                <div className="text-sm text-moss-600">{n.s.split(/(F₁d₁ = F₂d₂|R ÷ r)/).map((x, i) => (x === "F₁d₁ = F₂d₂" ? <M key={i} t="F_1d_1=F_2d_2" /> : x === "R ÷ r" ? <M key={i} t="R\div r" /> : <span key={i}>{x}</span>))}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-2xl bg-gradient-to-l from-moss-700 to-moss-600 p-4 text-center text-white shadow-lg">
            <strong className="text-lg">كل الآلات تتشارك فكرة واحدة:</strong>
            <span className="mx-1 text-sand-200">نقايض القوة بالمسافة، أو نغيّر الجهة.</span>
          </div>
        </div>
      </Card>

      <Card>
        <H3>ورقة القوانين</H3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {FORMULAS.map((f) => (
            <div key={f.n} className={cn("rounded-2xl border p-4", f.enrich ? "border-sand-300 bg-sand-50" : "border-moss-200 bg-white")}>
              <div className="mb-1 flex items-center justify-between text-sm font-bold text-moss-700">
                {f.n}
                {f.enrich && <span className="rounded-full bg-sand-500 px-2 py-0.5 text-[0.7rem] text-white">إثراء</span>}
              </div>
              <MB t={f.t} />
              <div className="text-center text-sm text-moss-600">{f.note}</div>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <H3>السؤال الذي أسأله</H3>
          <div className="overflow-hidden rounded-2xl border border-moss-200">
            {ASK.map(([a, b], i) => (
              <div key={a} className={cn("grid grid-cols-2 gap-3 p-3 text-[0.95rem]", i % 2 ? "bg-moss-50" : "bg-white")}>
                <strong className="text-moss-900">{a}</strong>
                <span>{b}</span>
              </div>
            ))}
          </div>
          <Callout kind="mistake" title="أخطاء أتجنبها">
            <ul className="list-inside list-disc space-y-0.5">
              {MISTAKES.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </Callout>
        </Card>

        <Card>
          <div className="mb-3 flex items-center justify-between">
            <H3 className="!mb-0">استنتاجات أساسية — أيها فهمتَ؟</H3>
            <span className="rounded-full bg-moss-700 px-3 py-1 text-sm font-bold text-white"><M t={`${pct}\\%`} /></span>
          </div>
          <div className="mb-3 h-2.5 overflow-hidden rounded-full bg-moss-100">
            <div className="h-full rounded-full bg-gradient-to-l from-sand-300 to-moss-500 transition-all duration-500" style={{ width: `${pct}%` }} />
          </div>
          <ol className="space-y-1.5">
            {KEYS.map((k, i) => {
              const on = got.includes(i);
              return (
                <li key={i}>
                  <button type="button" onClick={() => setGot(on ? got.filter((x) => x !== i) : [...got, i])} className={cn("flex w-full items-start gap-3 rounded-xl border px-3 py-2 text-start text-[0.93rem] leading-7 transition", on ? "border-moss-400 bg-moss-100" : "border-moss-200 bg-white hover:bg-moss-50")}>
                    <span className={cn("mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-bold", on ? "bg-moss-600 text-white" : "bg-moss-100 text-moss-700")}>
                      {on ? "✓" : <M t={String(i + 1)} />}
                    </span>
                    <R>{k}</R>
                  </button>
                </li>
              );
            })}
          </ol>
        </Card>
      </div>

      <div className="no-print flex justify-center">
        <Btn variant="sand" icon={Printer} onClick={() => window.print()}>اطبع الملخّص</Btn>
      </div>
    </>
  );
}
