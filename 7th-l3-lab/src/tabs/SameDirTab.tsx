import { useState } from "react";
import { Plus, Users, Target, Dices } from "lucide-react";
import { Card, SectionTitle, Definition, Law, Slider, EqSteps, Callout, Btn, Check } from "../components/ui";
import { M } from "../components/Math";
import { MotionStage, Arrow, SvgMath, SvgTag, SvgDefs, Person, C } from "../components/svgKit";
import { Car } from "../components/Car";
import type { TabProps } from "./IntroTab";

const SC = 2.6; // px لكل نيوتن

/** شريط الجمع: F1 ثم F2 متتاليتان على مسطرة، وتحتهما المحصّلة */
function SumBar({ F1, F2 }: { F1: number; F2: number }) {
  const s = 3.4;
  const x0 = 40;
  const total = F1 + F2;
  const ticks = Array.from({ length: 21 }).map((_, i) => i * 10);
  return (
    <svg viewBox="0 0 800 190" className="w-full rounded-2xl border border-leaf-200 bg-white" style={{ direction: "ltr" }}>
      <SvgDefs />
      <text x="780" y="22" textAnchor="end" fontSize="14" fill="#4e8a50" fontWeight="600" direction="rtl">القوتان متتاليتان على مسطرة القوى (رأس السهم عند ذنب الآخر)</text>
      {/* F1 + F2 */}
      <rect x={x0} y="38" width={F1 * s} height="30" rx="8" fill={C.f1} />
      <rect x={x0 + F1 * s} y="38" width={F2 * s} height="30" rx="8" fill={C.f2} />
      {F1 > 8 && <SvgMath x={x0 + (F1 * s) / 2} y={53} tex={`F_1=${F1}`} color="#fff" w={100} />}
      {F2 > 8 && <SvgMath x={x0 + F1 * s + (F2 * s) / 2} y={53} tex={`F_2=${F2}`} color="#fff" w={100} />}
      {/* المحصلة */}
      <rect x={x0} y="84" width={Math.max(total * s, 2)} height="30" rx="8" fill={C.res} />
      {total > 0 && <SvgMath x={x0 + (total * s) / 2} y={99} tex={`F=F_1+F_2=${total}`} color="#fff" w={180} />}
      {/* مسطرة */}
      <line x1={x0} y1="136" x2={x0 + 200 * s} y2="136" stroke="#2f5837" strokeWidth="2" />
      {ticks.map((t) => (
        <g key={t}>
          <line x1={x0 + t * s} y1="136" x2={x0 + t * s} y2={t % 50 === 0 ? 150 : 143} stroke="#2f5837" strokeWidth="2" />
          {t % 50 === 0 && <SvgMath x={x0 + t * s} y={166} tex={String(t)} size={14} w={40} color="#2f5837" />}
        </g>
      ))}
      <line x1={x0 + F1 * s} y1="30" x2={x0 + F1 * s} y2="136" stroke="#2f5837" strokeDasharray="4 5" opacity="0.5" />
      <line x1={x0 + total * s} y1="84" x2={x0 + total * s} y2="136" stroke={C.res} strokeDasharray="4 5" />
    </svg>
  );
}

const PULLERS = [
  { v: 30, shirt: "#2f7fb0", skin: "#e8b98f", hair: "#3b2a1e" },
  { v: 25, shirt: "#3b6f40", skin: "#c68a63", hair: "#222" },
  { v: 40, shirt: "#d98324", skin: "#f0c9a3", hair: "#6b4a2a" },
  { v: 20, shirt: "#8a4fa0", skin: "#e8b98f", hair: "#222" },
  { v: 35, shirt: "#c9566b", skin: "#c68a63", hair: "#3b2a1e" },
];

function PullersLab() {
  const [on, setOn] = useState([true, true, false, false, false]);
  const active = PULLERS.filter((_, i) => on[i]);
  const total = active.reduce((a, p) => a + p.v, 0);
  const lastIdx = Math.max(...on.map((v, i) => (v ? i : -1)));
  const expr = active.length ? active.map((p) => p.v).join(" + ") + ` = ${total}` : "0";
  return (
    <Card className="p-5 md:p-7">
      <SectionTitle icon={<Users />} title="شدّ السيارة: كلّما تعاون الأشخاص كبرت المحصّلة" sub="اضغط على الأشخاص لتضمّهم إلى الفريق (كلٌّ يشدّ بقوة مختلفة)" />
      <MotionStage vTarget={total * 2.2} showTrolley={false}>
        <Car x={290} off={0} />
        {lastIdx >= 0 && (
          <path d={`M514,206 L${600 + lastIdx * 44 - 34},194`} stroke="#a5834f" strokeWidth="6" fill="none" strokeLinecap="round" />
        )}
        {PULLERS.map((p, i) =>
          on[i] ? (
            <g key={i}>
              <Person x={600 + i * 44} y={252} dir={-1} lean={6 + p.v * 0.3} shirt={p.shirt} skin={p.skin} hair={p.hair} scale={0.82} />
              <SvgMath x={600 + i * 44} y={282} tex={`${p.v}\\,\\mathrm{N}`} size={13} w={70} color="#fff" bg={p.shirt} />
            </g>
          ) : null
        )}
        <Arrow x={402} y={105} len={total * 2.0} color={C.res} thick={10} />
        {total > 0 && <SvgMath x={402 + total * 2.0 + 10} y={105} anchor="start" tex={`F=${total}\\,\\mathrm{N}`} color={C.res} bg="#fff" w={140} />}
        <SvgTag x={150} y={44} text="المحصّلة تسحب السيارة نحو اليمين" w={260} color={C.res} />
      </MotionStage>
      <div className="mt-4 flex flex-wrap gap-2 justify-center" dir="ltr">
        {PULLERS.map((p, i) => (
          <button
            key={i}
            onClick={() => setOn((s) => s.map((v, j) => (j === i ? !v : v)))}
            className="flex items-center gap-2 rounded-full ps-1.5 pe-4 py-1.5 border-2 text-sm font-bold cursor-pointer transition"
            style={{ borderColor: p.shirt, background: on[i] ? p.shirt : "#fff", color: on[i] ? "#fff" : p.shirt }}
          >
            <span className="w-7 h-7 rounded-full grid place-items-center" style={{ background: on[i] ? "#ffffff44" : p.shirt + "22" }}>
              <Plus size={14} className={on[i] ? "rotate-45 transition" : "transition"} />
            </span>
            <M tex={`${p.v}\\,\\mathrm{N}`} />
          </button>
        ))}
      </div>
      <div className="mt-3 rounded-2xl bg-leaf-50 border border-leaf-200 p-3 text-center text-xl">
        <M tex={`F = ${expr}\\,\\mathrm{N}`} />
      </div>
    </Card>
  );
}

function TargetChallenge({ F1, F2 }: { F1: number; F2: number }) {
  const [target, setTarget] = useState(70);
  const ok = F1 + F2 === target;
  return (
    <div className={`rounded-2xl border-2 p-4 flex flex-wrap items-center gap-3 transition ${ok ? "border-leaf-500 bg-leaf-100" : "border-dashed border-leaf-300 bg-white"}`}>
      <Target className="text-leaf-600" />
      <div className="font-semibold">
        تحدٍّ: اضبط المنزلقين لتكون المحصّلة <M tex={`F=${target}\\,\\mathrm{N}`} />
      </div>
      <div className="ms-auto flex items-center gap-2">
        {ok ? <span className="font-bold text-leaf-700 pop-in">أحسنت! الجمع صحيح ✓</span> : <span className="text-sm text-leaf-600">حالياً: <M tex={`${F1 + F2}\\,\\mathrm{N}`} /></span>}
        <Btn variant="soft" onClick={() => setTarget(10 * (5 + Math.floor(Math.random() * 12)))}>
          <Dices size={16} /> تحدٍّ جديد
        </Btn>
      </div>
    </div>
  );
}

export default function SameDirTab({ go }: TabProps) {
  const [F1, setF1] = useState(20);
  const [F2, setF2] = useState(30);
  const R = F1 + F2;
  return (
    <div className="space-y-6">
      <Card className="p-5 md:p-7">
        <SectionTitle number="2" title="محصّلة قوتين على حامل واحد وبجهة واحدة" sub="ص 31–32 من الكتاب" />
        <div className="grid gap-4 lg:grid-cols-2">
          <Definition title="المحصّلة في الجهة نفسها">
            هي قوة واحدة عناصرها: نقطة التأثير المشتركة، والحامل نفسه، والجهة نفسها، وشدّتها <b>مجموع</b> شدّتي القوتين.
          </Definition>
          <Law
            name="قانون المحصّلة في الجهة نفسها"
            tex="F = F_1 + F_2"
            symbols={[
              { sym: "F", meaning: "المحصّلة", unit: "N" },
              { sym: "F_1", meaning: "الأولى", unit: "N" },
              { sym: "F_2", meaning: "الثانية", unit: "N" },
            ]}
          />
        </div>
      </Card>

      <Card className="p-5 md:p-7">
        <SectionTitle icon={<Plus />} title="مختبر الجمع" sub="كلتا القوتين نحو اليمين: غيّر الشدتين وراقب الحركة والمحصّلة" />
        <MotionStage vTarget={R * 3.2}>
          <line x1="20" y1="198" x2="780" y2="198" stroke={C.f1} strokeWidth="1.5" strokeDasharray="8 7" opacity="0.35" />
          <line x1="400" y1="116" x2="400" y2="186" stroke={C.res} strokeWidth="2" strokeDasharray="5 5" />
          <Arrow x={400} y={116} len={R * SC} color={C.res} thick={11} />
          <SvgMath x={400 + R * SC + 10} y={116} anchor="start" tex={`F=${R}\\,\\mathrm{N}`} color={C.res} bg="#fff" w={130} />
          <Arrow x={400} y={186} len={F1 * SC} color={C.f1} />
          <Arrow x={400} y={212} len={F2 * SC} color={C.f2} />
          {F1 > 0 && <SvgMath x={400 + F1 * SC + 10} y={186} anchor="start" tex={`F_1=${F1}\\,\\mathrm{N}`} color={C.f1} w={125} />}
          {F2 > 0 && <SvgMath x={400 + F2 * SC + 10} y={212} anchor="start" tex={`F_2=${F2}\\,\\mathrm{N}`} color={C.f2} w={125} />}
          <SvgTag x={110} y={40} text="الحامل نفسه · الجهة نفسها" w={190} color="#2f5837" />
        </MotionStage>
        <p className="text-xs text-leaf-500 mt-2">ملاحظة: نرسم القوتين متجاورتين للتوضيح فقط، فهما تؤثران على الحامل نفسه وفي نقطة التأثير نفسها.</p>

        <div className="grid gap-4 md:grid-cols-2 mt-4">
          <Slider label="القوة الأولى" tex="F_1" value={F1} min={0} max={100} step={5} onChange={setF1} color={C.f1} />
          <Slider label="القوة الثانية" tex="F_2" value={F2} min={0} max={100} step={5} onChange={setF2} color={C.f2} />
        </div>
        <div className="flex flex-wrap gap-2 my-4">
          <Btn variant="soft" onClick={() => { setF1(20); setF2(30); }}>مثال الكتاب (20 و 30)</Btn>
          <Btn variant="soft" onClick={() => { setF1(50); setF2(50); }}>قوتان متساويتان</Btn>
          <Btn variant="soft" onClick={() => { setF1(0); setF2(60); }}>قوة واحدة فقط</Btn>
        </div>

        <SumBar F1={F1} F2={F2} />

        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <EqSteps
            steps={[
              { label: "القانون", tex: "F = F_1 + F_2" },
              { label: "التعويض", tex: `F = ${F1} + ${F2}` },
            ]}
            result={`F = ${R}\\,\\mathrm{N}`}
          />
          <div className="rounded-2xl bg-white border border-leaf-200 p-4 space-y-2 text-[0.95rem]">
            <div className="font-bold text-leaf-800">عناصر المحصّلة</div>
            <ul className="space-y-1.5">
              <li>• <b>نقطة التأثير:</b> المشتركة بين القوتين.</li>
              <li>• <b>الحامل:</b> هو حامل القوتين نفسه.</li>
              <li>• <b>الجهة:</b> نحو اليمين (جهة القوتين).</li>
              <li>• <b>الشدّة:</b> <M tex={`${F1}+${F2}=${R}\\,\\mathrm{N}`} /></li>
            </ul>
          </div>
        </div>
        <div className="mt-4"><TargetChallenge F1={F1} F2={F2} /></div>
      </Card>

      <PullersLab />

      <div className="grid gap-4 md:grid-cols-2">
        <Check
          question={<>قوتان على حامل واحد وبجهة واحدة شدّتاهما <M tex="45\,\mathrm{N}" /> و <M tex="25\,\mathrm{N}" />. شدّة المحصّلة:</>}
          options={[<M key="a" tex="20\,\mathrm{N}" />, <M key="b" tex="70\,\mathrm{N}" />, <M key="c" tex="1125\,\mathrm{N}" />]}
          correct={1}
          explain={<><M tex="F=45+25=70\,\mathrm{N}" /> لأن القوتين في الجهة نفسها فنجمع.</>}
        />
        <Callout tone="fact" title="إثراء: المحصّلة تعوّض عدة قوى">
          لو شدّ ثلاثة أشخاص عربة بقوى <M tex="10,\,15,\,25\,\mathrm{N}" /> فإن شخصاً واحداً يشدّ بقوة <M tex="50\,\mathrm{N}" /> في الجهة نفسها يُحدث الأثر نفسه تماماً.
          لذلك تُسمّى المحصّلة «القوة المكافئة».
          <div className="mt-3"><Btn onClick={() => go("opposite")}>التالي: القوى المتعاكسة</Btn></div>
        </Callout>
      </div>
    </div>
  );
}
