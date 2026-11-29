import { useState } from "react";
import { ArrowLeft, ArrowRight, Target, Hand as HandIcon } from "lucide-react";
import { Card, SectionTitle, Check, Callout } from "../components/ui";
import { M, Q } from "../components/Math";
import { MotionStage, Arrow, SvgMath, SvgTag, C } from "../components/svgKit";

export type TabProps = { go: (id: string) => void };

const SCALE = 3.2;

function HoldBtn({
  active,
  onHold,
  dir,
  strength,
  color,
}: {
  active: boolean;
  onHold: (v: boolean) => void;
  dir: "L" | "R";
  strength: number;
  color: string;
}) {
  return (
    <button
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture?.(e.pointerId);
        onHold(true);
      }}
      onPointerUp={() => onHold(false)}
      onPointerCancel={() => onHold(false)}
      onPointerLeave={() => onHold(false)}
      onContextMenu={(e) => e.preventDefault()}
      className="select-none touch-none cursor-pointer rounded-2xl px-3 py-3 font-bold text-white flex items-center justify-center gap-2 transition active:scale-95 shadow-md"
      style={{ background: color, outline: active ? `4px solid ${color}55` : "none", transform: active ? "scale(0.96)" : undefined }}
    >
      {dir === "L" && <ArrowLeft size={20} />}
      <Q v={strength} />
      {dir === "R" && <ArrowRight size={20} />}
    </button>
  );
}

export default function IntroTab({ go }: TabProps) {
  const [held, setHeld] = useState<{ l: number; r: number }>({ l: 0, r: 0 });
  const F1 = held.l; // نحو اليسار
  const F2 = held.r; // نحو اليمين
  const net = F2 - F1;

  const status =
    F1 === 0 && F2 === 0
      ? "لا توجد قوى مؤثرة — الجسم ساكن"
      : F1 === 0 || F2 === 0
        ? "قوة واحدة فقط — يتحرك الجسم في جهتها"
        : net === 0
          ? "قوتان متساويتان ومتعاكستان — المحصلة صفر والجسم لا يتحرك!"
          : net > 0
            ? "القوتان تتنافسان — تغلب القوة نحو اليمين"
            : "القوتان تتنافسان — تغلب القوة نحو اليسار";

  const goals = [
    { t: "يوضّح بالرسم القوى على حامل واحد", tab: "support" },
    { t: "يحدّد عناصر محصّلة قوتين على حامل واحد وبجهة واحدة", tab: "same" },
    { t: "يحدّد عناصر محصّلة قوتين على حامل واحد وبجهتين متعاكستين", tab: "opposite" },
    { t: "يتعرّف تجريبياً إلى القوتين المتعاكستين مباشرة", tab: "balance" },
    { t: "يشرح بأسلوبه مبدأ الفعل ورد الفعل", tab: "action" },
    { t: "يذكر تطبيقات على الفعل ورد الفعل في الحياة", tab: "action" },
  ];

  return (
    <div className="space-y-6">
      <Card className="p-5 md:p-7">
        <SectionTitle icon={<HandIcon />} title="إذا أثّرت قوتان في اللحظة نفسها، من الذي يحدّد النتيجة؟" sub="جرّب بنفسك قبل أن تقرأ أي قانون: اضغط مع الاستمرار على الأزرار" />
        <MotionStage vTarget={net * SCALE}>
          <Arrow x={400} y={186} len={-F1 * 2.6} color={C.f1} />
          <Arrow x={400} y={210} len={F2 * 2.6} color={C.f2} />
          {F1 > 0 && <SvgMath x={400 - F1 * 2.6 - 8} y={186} anchor="end" tex={`F_1=${F1}\\,\\mathrm{N}`} color={C.f1} />}
          {F2 > 0 && <SvgMath x={400 + F2 * 2.6 + 8} y={210} anchor="start" tex={`F_2=${F2}\\,\\mathrm{N}`} color={C.f2} />}
          <SvgTag x={400} y={40} text="الجسم يتحرك بحسب القوة المحصّلة" color="#2f5837" />
        </MotionStage>

        <div className="mt-4 grid gap-3" dir="ltr">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-f1/10 p-3 border border-f1/30">
              <div className="text-center text-sm font-semibold text-f1 mb-2">قوة نحو اليسار</div>
              <div className="grid grid-cols-2 gap-2">
                <HoldBtn dir="L" strength={20} color={C.f1} active={held.l === 20} onHold={(v) => setHeld((h) => ({ ...h, l: v ? 20 : 0 }))} />
                <HoldBtn dir="L" strength={40} color={C.f1} active={held.l === 40} onHold={(v) => setHeld((h) => ({ ...h, l: v ? 40 : 0 }))} />
              </div>
            </div>
            <div className="rounded-2xl bg-f2/10 p-3 border border-f2/30">
              <div className="text-center text-sm font-semibold text-f2 mb-2">قوة نحو اليمين</div>
              <div className="grid grid-cols-2 gap-2">
                <HoldBtn dir="R" strength={20} color={C.f2} active={held.r === 20} onHold={(v) => setHeld((h) => ({ ...h, r: v ? 20 : 0 }))} />
                <HoldBtn dir="R" strength={40} color={C.f2} active={held.r === 40} onHold={(v) => setHeld((h) => ({ ...h, r: v ? 40 : 0 }))} />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-3 rounded-2xl bg-leaf-50 border border-leaf-200 p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="font-semibold text-leaf-800">{status}</div>
          <div className="text-lg bg-white rounded-xl px-4 py-1 border border-leaf-200">
            <M tex={`F = ${F2} - ${F1} = ${Math.abs(net)}\\,\\mathrm{N}`} />
          </div>
        </div>
        <p className="text-sm text-leaf-600 mt-3">
          اضغط على زر من كل جهة معاً. ماذا يحدث عندما تتساوى القوتان؟ وعندما تختلفان؟ سنكتشف الجواب بالتفصيل في تبويبات هذا المختبر.
        </p>
      </Card>

      <Card className="p-5 md:p-7">
        <SectionTitle icon={<Target />} title="ماذا ستتعلم في هذا الدرس؟" sub="اضغط على أي هدف لتنتقل مباشرة إلى المختبر الخاص به" />
        <div className="grid gap-3 md:grid-cols-2">
          {goals.map((g, i) => (
            <button
              key={i}
              onClick={() => go(g.tab)}
              className="group text-start flex items-center gap-3 rounded-2xl border border-leaf-200 bg-leaf-50/60 hover:bg-leaf-100 hover:border-leaf-400 p-3.5 transition cursor-pointer"
            >
              <span className="w-9 h-9 shrink-0 rounded-xl bg-leaf-700 text-white grid place-items-center font-bold">
                <span className="ltr">{i + 1}</span>
              </span>
              <span className="font-medium text-leaf-900">{g.t}</span>
              <ArrowLeft className="ms-auto text-leaf-500 group-hover:-translate-x-1 transition" size={18} />
            </button>
          ))}
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Check
          question={<>إذا أثّرت قوتان متساويتان ومتعاكستان على نفس الحامل، فإن المحصّلة:</>}
          options={["تساوي المجموع", "تساوي صفراً", "تساوي القوة الأكبر"]}
          correct={1}
          explain="عندما تتساوى شدتا القوتين وتتعاكسان على الحامل نفسه تُلغي كل واحدة أثر الأخرى فتكون المحصّلة صفراً."
        />
        <Callout tone="fact" title="لماذا نتعلم هذا؟">
          كل ما يحيط بنا يتعرّض لعدة قوى في اللحظة نفسها: كتاب على الطاولة، سيارة تسير، سباح في الماء. الفيزيائيون
          يختصرون كل هذه القوى في قوة واحدة تُسمّى <b>المحصّلة</b>، وهي التي تقرّر هل يتحرك الجسم أم يبقى ساكناً. وحدة
          قياس القوة هي النيوتن <M tex="\mathrm{N}" /> تكريماً للعالم إسحاق نيوتن.
        </Callout>
      </div>
    </div>
  );
}
