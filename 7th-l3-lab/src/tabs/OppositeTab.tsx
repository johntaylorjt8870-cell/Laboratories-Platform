import { useState } from "react";
import { Minus, FlaskConical, Layers } from "lucide-react";
import { Card, SectionTitle, Definition, Law, Slider, EqSteps, Callout, Btn, Check } from "../components/ui";
import { M } from "../components/Math";
import { MotionStage, Arrow, SvgMath, SvgTag, SvgDefs, SpringCoil, Hand, C } from "../components/svgKit";
import type { TabProps } from "./IntroTab";

const SC = 2.6;

/** تجربة الحلقة والنابضين (الربيعتين) */
function RingExperiment({ F1, F2 }: { F1: number; F2: number }) {
  const k = 1.3;
  const ring = 400 + k * (F2 - F1);
  const lenL = 46 + F1 * 0.9;
  const lenR = 46 + F2 * 0.9;
  const y = 120;
  const lx2 = ring - 17;
  const lx1 = lx2 - lenL;
  const rx1 = ring + 17;
  const rx2 = rx1 + lenR;
  const ticks = Array.from({ length: 31 }).map((_, i) => 100 + i * 20);
  return (
    <svg viewBox="0 0 800 250" className="w-full rounded-2xl border border-leaf-200 bg-white" style={{ direction: "ltr" }}>
      <SvgDefs />
      <rect width="800" height="250" fill="#f6f8f3" />
      {/* لوحة التجربة */}
      <rect x="16" y="168" width="768" height="62" rx="14" fill="#e8dcc0" stroke="#cdb878" />
      <line x1="100" y1="184" x2="700" y2="184" stroke="#6f5b36" strokeWidth="2" />
      {ticks.map((t, i) => (
        <line key={t} x1={t} y1="184" x2={t} y2={i % 5 === 0 ? 202 : 194} stroke="#6f5b36" strokeWidth="2" />
      ))}
      {/* الوضع الابتدائي */}
      <line x1="400" y1="40" x2="400" y2="205" stroke={C.rose} strokeWidth="2.5" strokeDasharray="7 6" />
      <SvgTag x={400} y={24} text="موضع الحلقة قبل الشدّ" color={C.rose} />
      {/* الإزاحة */}
      {Math.abs(F2 - F1) > 0 && (
        <g>
          <line x1="400" y1="216" x2={ring} y2="216" stroke={C.res} strokeWidth="4" strokeLinecap="round" />
          <circle cx={ring} cy="216" r="5" fill={C.res} />
          <SvgTag x={(400 + ring) / 2} y={216} text="الإزاحة" color={C.res} w={70} size={12} />
        </g>
      )}
      {/* النابض الأيسر */}
      <SpringCoil x1={lx1} x2={lx2} y={y} coils={8} color="#6b7d70" />
      <rect x={lx1 - 70} y={y - 20} width="70" height="40" rx="10" fill="#fff" stroke={C.f1} strokeWidth="3" />
      <SvgMath x={lx1 - 35} y={y} tex={`${F1}\\,\\mathrm{N}`} color={C.f1} w={70} size={15} />
      <Hand x={lx1 - 70 - 26} y={y} dir={1} />
      {/* النابض الأيمن */}
      <SpringCoil x1={rx1} x2={rx2} y={y} coils={8} color="#6b7d70" />
      <rect x={rx2} y={y - 20} width="70" height="40" rx="10" fill="#fff" stroke={C.f2} strokeWidth="3" />
      <SvgMath x={rx2 + 35} y={y} tex={`${F2}\\,\\mathrm{N}`} color={C.f2} w={70} size={15} />
      <Hand x={rx2 + 70 + 26} y={y} dir={-1} />
      {/* الحلقة */}
      <circle cx={ring} cy={y} r="17" fill="none" stroke="#33493a" strokeWidth="7" />
      <circle cx={ring} cy={y} r="17" fill="none" stroke="#9fb7a4" strokeWidth="2" />
      <Arrow x={ring} y={y - 56} len={-F1 * 0.6} color={C.f1} thick={6} />
      <Arrow x={ring} y={y - 56} len={F2 * 0.6} color={C.f2} thick={6} />
    </svg>
  );
}

/** شريط الإلغاء: الكبرى = الصغرى المُلغاة + المحصّلة */
function CancelBar({ F1, F2 }: { F1: number; F2: number }) {
  const big = Math.max(F1, F2);
  const small = Math.min(F1, F2);
  const bigIsRight = F2 >= F1;
  const bigC = bigIsRight ? C.f2 : C.f1;
  const smallC = bigIsRight ? C.f1 : C.f2;
  const s = 6.4;
  const x0 = 80;
  const R = big - small;
  return (
    <svg viewBox="0 0 800 175" className="w-full rounded-2xl border border-leaf-200 bg-white" style={{ direction: "ltr" }}>
      <SvgDefs />
      <text x="780" y="22" textAnchor="end" fontSize="14" fill="#4e8a50" fontWeight="600" direction="rtl">القوة الأكبر = جزء يُلغى بالقوة الأصغر + الباقي هو المحصّلة</text>
      <rect x={x0} y="40" width={Math.max(big * s, 2)} height="32" rx="8" fill={bigC} opacity="0.95" />
      <SvgMath x={x0 + (big * s) / 2} y={56} tex={bigIsRight ? `F_2=${big}` : `F_1=${big}`} color="#fff" w={120} />
      {small > 0 && <rect x={x0} y="92" width={small * s} height="32" rx="8" fill={smallC} />}
      {small > 6 && <SvgMath x={x0 + (small * s) / 2} y={108} tex={bigIsRight ? `F_1=${small}` : `F_2=${small}`} color="#fff" w={110} />}
      {/* منطقة الإلغاء */}
      {small > 0 && (
        <g>
          <rect x={x0} y="40" width={small * s} height="32" rx="8" fill="url(#hatchRose)" stroke={C.rose} strokeWidth="2" />
          <rect x={x0} y="40" width={small * s} height="84" rx="8" fill="none" stroke={C.rose} strokeWidth="2" strokeDasharray="6 5" />
          <SvgTag x={x0 + (small * s) / 2} y={148} text="تُلغي بعضها" color={C.rose} size={13} w={100} />
        </g>
      )}
      {R > 0 && (
        <g>
          <rect x={x0 + small * s} y="40" width={R * s} height="32" rx="8" fill={C.res} />
          <SvgMath x={x0 + small * s + (R * s) / 2} y={56} tex={`F=${R}`} color="#fff" w={90} />
          <path d={`M${x0 + small * s},134 v10 h${R * s} v-10`} fill="none" stroke={C.res} strokeWidth="3" />
          <SvgMath x={x0 + small * s + (R * s) / 2} y={158} tex={`F=${big}-${small}=${R}\\,\\mathrm{N}`} color={C.res} w={190} />
        </g>
      )}
    </svg>
  );
}

export default function OppositeTab({ go }: TabProps) {
  const [F1, setF1] = useState(20);
  const [F2, setF2] = useState(30);
  const net = F2 - F1;
  const R = Math.abs(net);
  const dirText = net > 0 ? "نحو اليمين (جهة القوة الثانية)" : net < 0 ? "نحو اليسار (جهة القوة الأولى)" : "لا جهة: المحصّلة صفر";

  const steps =
    net > 0
      ? [
          { label: "المقارنة", tex: `F_2 = ${F2} > F_1 = ${F1}` },
          { label: "القانون", tex: "F = F_2 - F_1" },
          { label: "التعويض", tex: `F = ${F2} - ${F1}` },
        ]
      : net < 0
        ? [
            { label: "المقارنة", tex: `F_1 = ${F1} > F_2 = ${F2}` },
            { label: "القانون", tex: "F = F_1 - F_2" },
            { label: "التعويض", tex: `F = ${F1} - ${F2}` },
          ]
        : [
            { label: "المقارنة", tex: `F_1 = F_2 = ${F1}` },
            { label: "القانون", tex: "F = F_1 - F_2" },
            { label: "التعويض", tex: `F = ${F1} - ${F2}` },
          ];

  return (
    <div className="space-y-6">
      <Card className="p-5 md:p-7">
        <SectionTitle number="3" title="محصّلة قوتين على حامل واحد وبجهتين متعاكستين" sub="ص 33–34 من الكتاب" />
        <div className="grid gap-4 lg:grid-cols-2">
          <Definition title="المحصّلة في جهتين متعاكستين">
            جهة المحصّلة هي جهة القوة <b>الأكبر</b>، وشدّتها تساوي <b>الفرق</b> بين شدّتي القوتين.
          </Definition>
          <Law
            name="قانون المحصّلة في جهتين متعاكستين"
            tex="F = F_2 - F_1"
            symbols={[
              { sym: "F", meaning: "المحصّلة", unit: "N" },
              { sym: "F_1", meaning: "الأصغر", unit: "N" },
              { sym: "F_2", meaning: "الأكبر", unit: "N" },
            ]}
          />
        </div>
        <p className="text-sm text-leaf-600 mt-3">يُكتب القانون هكذا عندما تكون <M tex="F_2 > F_1" />. وإن كانت الأولى هي الأكبر نكتب <M tex="F = F_1 - F_2" />: نطرح دائماً الأصغر من الأكبر.</p>
      </Card>

      <Card className="p-5 md:p-7">
        <SectionTitle icon={<Minus />} title="مختبر الطرح: شدّ في جهتين متعاكستين" sub="القوة الأولى نحو اليسار والثانية نحو اليمين — اسحب المنزلقين وانظر من يفوز" />
        <MotionStage vTarget={net * 3.2}>
          <line x1="20" y1="198" x2="780" y2="198" stroke={C.f1} strokeWidth="1.5" strokeDasharray="8 7" opacity="0.35" />
          {R > 0 && (
            <>
              <line x1="400" y1="116" x2="400" y2="186" stroke={C.res} strokeWidth="2" strokeDasharray="5 5" />
              <Arrow x={400} y={116} len={net * SC} color={C.res} thick={11} />
              <SvgMath x={400 + Math.sign(net) * (R * SC + 10)} y={116} anchor={net > 0 ? "start" : "end"} tex={`F=${R}\\,\\mathrm{N}`} color={C.res} bg="#fff" w={130} />
            </>
          )}
          <Arrow x={400} y={198} len={-F1 * SC} color={C.f1} />
          <Arrow x={400} y={198} len={F2 * SC} color={C.f2} />
          {F1 > 0 && <SvgMath x={400 - F1 * SC - 10} y={198} anchor="end" tex={`F_1=${F1}\\,\\mathrm{N}`} color={C.f1} w={125} />}
          {F2 > 0 && <SvgMath x={400 + F2 * SC + 10} y={198} anchor="start" tex={`F_2=${F2}\\,\\mathrm{N}`} color={C.f2} w={125} />}
          <SvgTag x={400} y={40} text={dirText} w={dirText.length * 9 + 40} color={net === 0 ? C.rose : C.res} />
        </MotionStage>

        <div className="grid gap-4 md:grid-cols-2 mt-4">
          <Slider label="القوة الأولى (نحو اليسار)" tex="F_1" value={F1} min={0} max={100} step={5} onChange={setF1} color={C.f1} />
          <Slider label="القوة الثانية (نحو اليمين)" tex="F_2" value={F2} min={0} max={100} step={5} onChange={setF2} color={C.f2} />
        </div>
        <div className="flex flex-wrap gap-2 my-4">
          <Btn variant="soft" onClick={() => { setF1(20); setF2(30); }}>مثال الكتاب (20 و 30)</Btn>
          <Btn variant="soft" onClick={() => { setF1(60); setF2(35); }}>القوة الأولى أكبر</Btn>
          <Btn variant="soft" onClick={() => { setF1(45); setF2(45); }}>قوتان متساويتان</Btn>
        </div>

        <div className="grid gap-4 lg:grid-cols-2 items-start">
          <EqSteps steps={steps} result={`F = ${R}\\,\\mathrm{N}`} />
          <div className="rounded-2xl bg-white border border-leaf-200 p-4 space-y-1.5 text-[0.95rem]">
            <div className="font-bold text-leaf-800">عناصر المحصّلة</div>
            <div>• <b>الحامل:</b> هو الحامل المشترك للقوتين.</div>
            <div>• <b>الجهة:</b> {dirText}.</div>
            <div>• <b>الشدّة:</b> <M tex={`|${F2}-${F1}|=${R}\\,\\mathrm{N}`} /></div>
            {net === 0 && (
              <div className="pt-2">
                <Btn onClick={() => go("balance")}>القوتان متساويتان تماماً ← انظر التوازن</Btn>
              </div>
            )}
          </div>
        </div>
      </Card>

      <Card className="p-5 md:p-7">
        <SectionTitle icon={<FlaskConical />} title="تجربة الكتاب: الحلقة والنابضان (الربيعتان)" sub="كل نابض يُظهر شدّة القوة التي يشدّ بها. الحلقة تتحرك نحو القوة الأكبر" />
        <RingExperiment F1={F1} F2={F2} />
        <p className="text-sm text-leaf-600 mt-3">
          لاحظ أن إزاحة الحلقة تتناسب مع <b>فرق</b> القوتين وليس مع مجموعهما. عندما <M tex="F_1=F_2" /> تبقى الحلقة عند الموضع الابتدائي رغم أن النابضين مشدودان!
        </p>
      </Card>

      <Card className="p-5 md:p-7">
        <SectionTitle icon={<Layers />} title="لماذا نطرح؟ تصوّر الإلغاء" sub="جزء من القوة الأكبر يُلغى بالقوة الأصغر والباقي هو المحصّلة" />
        <CancelBar F1={F1} F2={F2} />
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Check
          question={<>قوتان متعاكستان على حامل واحد شدّتاهما <M tex="50\,\mathrm{N}" /> و <M tex="80\,\mathrm{N}" />. ما شدّة المحصّلة؟</>}
          options={[<M key="a" tex="130\,\mathrm{N}" />, <M key="b" tex="30\,\mathrm{N}" />, <M key="c" tex="0\,\mathrm{N}" />]}
          correct={1}
          explain={<><M tex="F = 80 - 50 = 30\,\mathrm{N}" /> وتكون الجهة جهة القوة الأكبر.</>}
        />
        <Check
          question={<>في تجربة الحلقة، النابض الأيسر يقرأ <M tex="35\,\mathrm{N}" /> والأيمن <M tex="15\,\mathrm{N}" />. نحو أي جهة تتحرك الحلقة؟</>}
          options={["نحو اليمين", "نحو اليسار", "لا تتحرك"]}
          correct={1}
          explain={<>القوة الأكبر <M tex="35\,\mathrm{N}" /> نحو اليسار، فالمحصّلة <M tex="35-15=20\,\mathrm{N}" /> نحو اليسار.</>}
        />
      </div>
      <Callout tone="fact" title="إثراء: ماذا لو غيّرنا الأدوار؟">
        في قانون الكتاب نرمز للقوة الأكبر بـ <M tex="F_2" />. لكن الطبيعة لا تعرف «الأولى» و«الثانية»! القاعدة العامة:
        <b> المحصّلة = الأكبر − الأصغر</b>، وجهتها جهة الأكبر. وفي تبويب «المحصّلة الجبرية» سنكتشف طريقة رياضية أنيقة تُغنينا عن المقارنة.
        <div className="mt-3"><Btn onClick={() => go("balance")}>التالي: التوازن</Btn></div>
      </Callout>
    </div>
  );
}
