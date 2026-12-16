import { useState } from "react";
import { Scale } from "lucide-react";
import { M, MB, SvgMath, fmt } from "@/components/Math";
import { NumAnswer } from "@/components/NumAnswer";
import { Btn, Callout, Card, Example, H3, Legend, P, Predict, SectionHead, Slider, Stage, StatusPill } from "@/components/ui";
import { useSpring } from "@/hooks/usePlayer";
import type { TabProps } from "./types";

const PX = 320;
const PY = 150;
const S = 27;

function Balance({ F1, d1, F2, d2 }: { F1: number; d1: number; F2: number; d2: number }) {
  const tl = F1 * d1;
  const tr = F2 * d2;
  const target = Math.abs(tr - tl) < 1e-9 ? 0 : Math.max(-14, Math.min(14, ((tr - tl) / Math.max(tl, tr, 1)) * 45));
  const th = useSpring(target);
  const r = (th * Math.PI) / 180;
  const pt = (sgn: number, d: number) => ({ x: PX + sgn * d * S * Math.cos(r), y: PY + sgn * d * S * Math.sin(r) });
  const L = pt(-1, d1);
  const R = pt(1, d2);
  const block = (p: { x: number; y: number }, F: number, fill: string, stroke: string, tex: string) => {
    const w = 62 + Math.min(F, 60) * 0.3;
    return (
      <g>
        <line x1={p.x} y1={p.y} x2={p.x} y2={p.y + 28} stroke="#44574f" strokeWidth="3" />
        <circle cx={p.x} cy={p.y} r="4.500" fill="#44574f" />
        <rect x={p.x - w / 2} y={p.y + 28} width={w} height="38" rx="8" fill={fill} stroke={stroke} strokeWidth="2.500" filter="url(#soft-shadow)" />
        <SvgMath x={p.x} y={p.y + 47} tex={tex} w={w} h={26} size={15} color="#fff" bold />
      </g>
    );
  };
  return (
    <svg viewBox="0 0 640 330" role="img" aria-label="رافعة متزنة أو مائلة بحسب حاصل ضرب كل قوة بذراعها">
      <rect x="0" y="296" width="640" height="34" fill="url(#g-ground)" />
      <line x1="0" y1="296" x2="640" y2="296" stroke="#4f9570" strokeWidth="3" />
      <rect x={PX - 12} y="222" width="24" height="74" fill="url(#g-moss)" stroke="#1f6b66" strokeWidth="2.500" />
      <polygon points={`${PX},${PY + 4} ${PX - 30},226 ${PX + 30},226`} fill="url(#g-moss)" stroke="#1f6b66" strokeWidth="3" strokeLinejoin="round" filter="url(#soft-shadow)" />
      {/* العارضة */}
      <g transform={`rotate(${th} ${PX} ${PY})`}>
        <rect x={PX - 10.7 * S} y={PY - 8} width={21.4 * S} height="16" rx="8" fill="#f4f9f5" stroke="#2f5f48" strokeWidth="2.500" />
        {Array.from({ length: 21 }).map((_, i) => (
          <line key={i} x1={PX + (i - 10) * S} y1={PY - 8} x2={PX + (i - 10) * S} y2={PY - (i % 5 === 0 ? 0 : 3)} stroke="#78b08c" strokeWidth={i % 5 === 0 ? 2.500 : 1.600} />
        ))}
      </g>
      <circle cx={PX} cy={PY} r="9" fill="#1f6b66" stroke="#fff" strokeWidth="3.500" />
      {block(L, F1, "url(#g-effort)", "#8a5412", `${fmt(F1, 1)}\\,\\mathrm{N}`)}
      {block(R, F2, "url(#g-resist)", "#7a2a1b", `${fmt(F2, 1)}\\,\\mathrm{N}`)}
      {/* الأذرع */}
      <line x1={PX - d1 * S} y1="252" x2={PX} y2="252" stroke="#3b7ea6" strokeWidth="3" markerStart="url(#ah-sky)" markerEnd="url(#ah-sky)" />
      <line x1={PX} y1="252" x2={PX + d2 * S} y2="252" stroke="#3b7ea6" strokeWidth="3" markerStart="url(#ah-sky)" markerEnd="url(#ah-sky)" />
      <SvgMath x={PX - 10} y={274} anchor="end" tex={`d_1=${fmt(d1, 1)}\\,\\mathrm{cm}`} w={120} h={22} size={14} color="#27597a" bold />
      <SvgMath x={PX + 10} y={274} anchor="start" tex={`d_2=${fmt(d2, 1)}\\,\\mathrm{cm}`} w={120} h={22} size={14} color="#27597a" bold />
      {[-1, 1].map((sg) => (
        <line key={sg} x1={PX + sg * (sg < 0 ? d1 : d2) * S} y1="232" x2={PX + sg * (sg < 0 ? d1 : d2) * S} y2="260" stroke="#3b7ea6" strokeWidth="1.500" strokeDasharray="4 4" opacity=".6" />
      ))}
    </svg>
  );
}

function ArmDiagram() {
  const [al, setAl] = useState(90);
  const a = (al * Math.PI) / 180;
  const P = { x: 90, y: 180 };
  const Lpx = 280;
  const Q = { x: P.x + Lpx, y: P.y };
  const u = { x: Math.cos(a), y: -Math.sin(a) };
  const dcm = 10 * Math.sin(a);
  const F = (20 * 4) / dcm;
  const len = 30 + F * 5.2;
  const foot = { x: Q.x + u.x * (-Lpx * Math.cos(a)), y: Q.y + u.y * (-Lpx * Math.cos(a)) };
  const W = { x: P.x + 4 * 28, y: P.y };
  return (
    <>
      <Stage caption="ذراع القوة هو البعد العمودي">
        <svg viewBox="0 0 640 300" role="img" aria-label="قوة مائلة على رافعة وذراعها العمودي">
          <polygon points={`${P.x},${P.y + 4} ${P.x - 22},${P.y + 54} ${P.x + 22},${P.y + 54}`} fill="url(#g-moss)" stroke="#1f6b66" strokeWidth="3" strokeLinejoin="round" />
          <rect x={P.x - 10} y={P.y - 7} width={Lpx + 30} height="14" rx="7" fill="#f4f9f5" stroke="#2f5f48" strokeWidth="2.500" />
          <circle cx={P.x} cy={P.y} r="8" fill="#1f6b66" stroke="#fff" strokeWidth="3" />
          <line x1={W.x} y1={W.y} x2={W.x} y2={W.y + 28} stroke="#44574f" strokeWidth="3" />
          <rect x={W.x - 28} y={W.y + 28} width="56" height="36" rx="8" fill="url(#g-resist)" stroke="#7a2a1b" strokeWidth="2.500" />
          <SvgMath x={W.x} y={W.y + 46} tex="20\,\mathrm{N}" w={56} h={24} size={14} color="#fff" bold />
          {/* خط عمل القوة */}
          <line x1={Q.x - u.x * 160} y1={Q.y - u.y * 160} x2={Q.x + u.x * (len + 40)} y2={Q.y + u.y * (len + 40)} stroke="#d98a2b" strokeWidth="1.800" strokeDasharray="6 5" opacity=".8" />
          <line x1={Q.x} y1={Q.y} x2={Q.x + u.x * len} y2={Q.y + u.y * len} stroke="#d98a2b" strokeWidth="6" strokeLinecap="round" markerEnd="url(#ah-effort)" />
          <circle cx={Q.x} cy={Q.y} r="6" fill="#d98a2b" stroke="#fff" strokeWidth="2.500" />
          {/* الذراع العمودي */}
          {al < 89 && <line x1={P.x} y1={P.y} x2={foot.x} y2={foot.y} stroke="#3b7ea6" strokeWidth="4" strokeLinecap="round" />}
          {al >= 89 && <line x1={P.x} y1={P.y + 36} x2={Q.x} y2={P.y + 36} stroke="#3b7ea6" strokeWidth="4" markerStart="url(#ah-sky)" markerEnd="url(#ah-sky)" />}
          <SvgMath x={al < 89 ? (P.x + foot.x) / 2 - 8 : (P.x + Q.x) / 2} y={al < 89 ? (P.y + foot.y) / 2 + 22 : P.y + 56} tex={`d=${fmt(dcm, 1)}\\,\\mathrm{cm}`} w={110} h={24} size={15} color="#27597a" bold />
          <SvgMath x={Q.x + u.x * len + 12} y={Q.y + u.y * len - 14} tex={`F=${fmt(F, 1)}\\,\\mathrm{N}`} w={110} h={24} size={15} color="#9a5d0e" anchor="start" bold />
        </svg>
      </Stage>
      <Slider label="زاوية القوة عن العارضة" value={al} min={15} max={90} step={1} unit="{}^{\\circ}" color="var(--color-effort)" onChange={setAl} />
    </>
  );
}

export default function LeverLaw({ no, total }: TabProps) {
  const [F1, setF1] = useState(10);
  const [d1, setD1] = useState(6);
  const [F2, setF2] = useState(20);
  const [d2, setD2] = useState(3);
  const tl = F1 * d1;
  const tr = F2 * d2;
  const ok = Math.abs(tl - tr) < 1e-6;
  const clampF = (v: number) => Math.min(60, Math.max(1, v));
  const clampD = (v: number) => Math.min(10, Math.max(0.5, v));
  const area = (v: number) => v;
  const aw = (d: number) => d * 17;
  const ah = (F: number) => F * 1.9;

  return (
    <>
      <SectionHead
        no={no}
        total={total}
        icon={Scale}
        title="قانون الرافعة: كل قوة × ذراعها"
        lead="تتزن الرافعة حين يتساوى حاصل ضرب كل قوة بذراعها. القوة الأكبر تتّزن مع القوة الأصغر إذا كان ذراع الأولى أقصر — والآن جرّب بنفسك واكتشف السرّ."
        goals={["تعريف الذراع", "تطبيق $F_1d_1=F_2d_2$", "توحيد وحدات الطول"]}
      />

      <Card>
        <H3 icon={Scale}>القانون</H3>
        <P>**ذراع القوة** هو البعد العمودي بين نقطة الارتكاز وحامل القوة. في العارضة الأفقية والقوتين الشاقوليتين يساوي المسافة على العارضة بين الارتكاز ونقطة تأثير كل قوة. نربط كل قوة **بذراعها هي**، لا بالمسافة إلى الطرف الآخر.</P>
        <MB t={String.raw`F_1\,d_1=F_2\,d_2`} />
        <MB t={String.raw`\text{قوة الجهد}\times\text{ذراعها}=\text{قوة المقاومة}\times\text{ذراعها}`} />
        <div className="overflow-x-auto rounded-2xl border border-moss-200">
          <table className="w-full min-w-[24rem] text-[0.95rem]">
            <thead className="bg-moss-700 text-white">
              <tr><th className="p-2.5 text-start">الرمز</th><th className="p-2.5 text-start">معناه</th><th className="p-2.5 text-start">وحدته</th></tr>
            </thead>
            <tbody className="[&_td]:border-t [&_td]:border-moss-100 [&_td]:p-2.5">
              <tr><td><M t="F_1" /></td><td>شدة القوة الأولى</td><td><M t="\mathrm{N}" /></td></tr>
              <tr className="bg-moss-50"><td><M t="d_1" /></td><td>ذراع القوة الأولى</td><td>وحدة طول</td></tr>
              <tr><td><M t="F_2" /></td><td>شدة القوة الثانية</td><td><M t="\mathrm{N}" /></td></tr>
              <tr className="bg-moss-50"><td><M t="d_2" /></td><td>ذراع القوة الثانية</td><td>وحدة طول</td></tr>
            </tbody>
          </table>
        </div>
        <Callout kind="warn" title="شرط أساسي">في النموذج البسيط نهمل وزن الرافعة والاحتكاك. ونستعمل <strong>وحدة طول واحدة</strong> للذراعين: السنتيمتر لكليهما أو المتر لكليهما.</Callout>
      </Card>

      <div className="grid items-start gap-6 lg:grid-cols-[1.8fr_1fr]">
        <Card className="space-y-4">
          <H3>ميزان القوى</H3>
          <Stage caption="الحركة تحاكي ميزاناً حقيقياً">
            <Balance F1={F1} d1={d1} F2={F2} d2={d2} />
          </Stage>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Legend items={["e", "r", "s"]} />
            <StatusPill ok={ok}>{ok ? "الرافعة متزنة" : tr > tl ? "تميل جهة القوة الثانية" : "تميل جهة القوة الأولى"}</StatusPill>
          </div>
          <div className="flex flex-wrap gap-2">
            <Btn variant="soft" size="sm" onClick={() => { setF1(10); setD1(6); setF2(20); setD2(3); }}>تجربة الكتاب</Btn>
            <Btn variant="soft" size="sm" onClick={() => { setF1(30); setD1(5); setF2(15); setD2(10); }}>أرجوحة باسل ودانية (مصغّرة)</Btn>
            <Btn variant="soft" size="sm" onClick={() => { setF1(20); setD1(5); setF2(20); setD2(5); }}>ميزان متساوي الذراعين</Btn>
            <Btn variant="sand" size="sm" onClick={() => setF2(Number(clampF((F1 * d1) / d2).toFixed(2)))}>اضبط <M t="F_2" /> ليتزن</Btn>
            <Btn variant="sand" size="sm" onClick={() => setD2(Number(clampD((F1 * d1) / F2).toFixed(2)))}>اضبط <M t="d_2" /> ليتزن</Btn>
          </div>
        </Card>

        <div className="space-y-6">
          <Card tone="soft">
            <H3>الطرف الأول (الجهد)</H3>
            <Slider label="القوة [[e:$F_1$]]" value={F1} min={1} max={60} step={1} unit="N" color="var(--color-effort)" onChange={setF1} />
            <Slider label="الذراع [[s:$d_1$]]" value={d1} min={0.5} max={10} step={0.5} decimals={1} unit="cm" color="var(--color-sky)" onChange={setD1} />
            <H3 className="mt-3">الطرف الثاني (المقاومة)</H3>
            <Slider label="القوة [[r:$F_2$]]" value={F2} min={1} max={60} step={1} decimals={2} unit="N" color="var(--color-resist)" onChange={setF2} />
            <Slider label="الذراع [[s:$d_2$]]" value={d2} min={0.5} max={10} step={0.5} decimals={2} unit="cm" color="var(--color-sky)" onChange={setD2} />
          </Card>
        </div>
      </div>

      <Card className="space-y-4">
        <H3>الضرب هو السرّ: مساحتان متساويتان</H3>
        <p className="text-moss-700">ارسم كل حاصل ضرب كمستطيل: الارتفاع = القوة، والعرض = الذراع. تتزن الرافعة حين تتساوى <strong>المساحتان</strong> مهما اختلف شكلاهما.</p>
        <Stage>
          <svg viewBox="0 0 640 190" role="img" aria-label="مستطيلان مساحتاهما حاصلا الضرب F1 d1 وF2 d2">
            <line x1="320" y1="20" x2="320" y2="160" stroke="#a6cdb2" strokeWidth="2" strokeDasharray="5 5" />
            <line x1="20" y1="160" x2="620" y2="160" stroke="#6d817a" strokeWidth="2" />
            <rect x={314 - aw(d1)} y={160 - ah(F1)} width={aw(d1)} height={ah(F1)} rx="6" fill="#d98a2b" fillOpacity=".25" stroke="#d98a2b" strokeWidth="3" />
            <rect x="326" y={160 - ah(F2)} width={aw(d2)} height={ah(F2)} rx="6" fill="#c4553f" fillOpacity=".22" stroke="#c4553f" strokeWidth="3" />
            <SvgMath x={314 - aw(d1) / 2} y={160 - ah(F1) / 2} tex={`${fmt(F1, 1)}\\times${fmt(d1, 1)}=${fmt(tl, 1)}`} w={150} h={28} size={15} color="#6b410a" bold />
            <SvgMath x={326 + aw(d2) / 2} y={160 - ah(F2) / 2} tex={`${fmt(F2, 1)}\\times${fmt(d2, 1)}=${fmt(tr, 1)}`} w={150} h={28} size={15} color="#6e2617" bold />
            <SvgMath x={320} y={178} tex={ok ? `${fmt(area(tl), 1)}=${fmt(area(tr), 1)}\\;\\checkmark` : `${fmt(tl, 1)}\\neq${fmt(tr, 1)}`} w={200} h={22} size={14} color={ok ? "#2f5f48" : "#9c3a27"} bold />
          </svg>
        </Stage>
      </Card>

      <Card>
        <H3>أمثلة محلولة</H3>
        <Example
          title="أجرّب وأستنتج"
          source="ص 58"
          steps={[
            "$F_1=10\\,\\mathrm{N},\\ d_1=6\\,\\mathrm{cm}$ و $F_2=20\\,\\mathrm{N},\\ d_2=3\\,\\mathrm{cm}$",
            { math: String.raw`F_1d_1=10\times6=60\,\mathrm{N\,cm}\qquad F_2d_2=20\times3=60\,\mathrm{N\,cm}` },
            "تتزن الرافعة مع اختلاف القوتين؛ لأن القوة الأكبر ذات ذراع أقصر. حاصل الضرب هنا شرط اتزان، وليس عملاً منجزاً مقداره $60$ جولاً.",
          ]}
        />
        <Example
          title="باسل ودانية على الأرجوحة"
          source="ص 58"
          steps={[
            "ثقل باسل $300\\,\\mathrm{N}$ وذراعه $0.5\\,\\mathrm{m}$، وذراع دانية $1\\,\\mathrm{m}$. احسب ثقل دانية.",
            { math: String.raw`300\times0.5=F\times1` },
            { math: String.raw`F=150\,\mathrm{N}` },
            "الثقل الأصغر يقع على الذراع الأطول في هذا الاتزان.",
          ]}
        />
        <Example
          title="الميزان ذو الكفتين"
          steps={["رافعة من النوع الأول ذراعاها متساويان: $d_1=d_2$.", { math: String.raw`w_1d_1=w_2d_2\;\Rightarrow\;w_1=w_2` }, "عند الاتزان يتساوى الثقلان، فتكون فائدته الآلية $1$."]}
        />
        <Callout kind="mistake" title="فخّ الوحدات">
          لا تخلط السنتيمتر بالمتر! مثلاً: <M t={String.raw`10\times6\,\mathrm{cm}`} /> مقابل <M t={String.raw`20\times0.03\,\mathrm{m}`} /> يبدوان مختلفين (<M t="60" /> و <M t="0.6" />) رغم أن <M t={String.raw`0.03\,\mathrm{m}=3\,\mathrm{cm}`} /> وأن الرافعة <strong>متزنة</strong> فعلاً. حوّل أولاً ثم قارن.
        </Callout>
        <NumAnswer q="رافعة متزنة: المقاومة $120\,\mathrm{N}$ وذراعها $0.2\,\mathrm{m}$ وذراع الجهد $0.6\,\mathrm{m}$. احسب الجهد." unit="N" answer={40} explain="$F\times0.6=120\times0.2\Rightarrow F=40\,\mathrm{N}$." hint="اكتب القانون أولاً: الجهد × ذراعه = المقاومة × ذراعها." tag="تحدٍّ" />
        <NumAnswer q="رافعة متزنة: $F_1=25\,\mathrm{N}$ وذراعها $8\,\mathrm{cm}$، وذراع القوة الثانية $5\,\mathrm{cm}$. احسب $F_2$." unit="N" answer={40} explain="$25\times8=F_2\times5\Rightarrow F_2=40\,\mathrm{N}$." tag="احسب" />
        <Predict
          q="تريد رفع مقاومة معيّنة بجهد أصغر على رافعة متزنة. ماذا تفعل؟"
          options={["تقصّر ذراع الجهد", "تطيل ذراع الجهد", "تغيّر وحدة القياس فقط"]}
          correct={1}
          explain="من القانون: $F_E=F_R\\,d_R/d_E$؛ كلما زاد ذراع الجهد $d_E$ نقص الجهد المطلوب."
        />
      </Card>

      <Card className="space-y-4">
        <H3>إثراء: الذراع ليس طول الأداة كلها</H3>
        <Callout kind="enrich" title="خارج الكتاب">
          الذراع هو <strong>البعد العمودي</strong> بين الارتكاز وخط عمل القوة. إذا مالت القوة عن العمودية <strong>قصر ذراعها</strong>، فاحتجنا جهداً أكبر لتحقيق الاتزان نفسه. حرّك الزاوية وانظر! (لهذا نسحب مقبض مفتاح الربط بزاوية قائمة.)
        </Callout>
        <ArmDiagram />
        <MB t={String.raw`F\times\underbrace{(10\sin\alpha)}_{d}=20\times4\;\Rightarrow\;F=\frac{8}{\sin\alpha}`} />
      </Card>
    </>
  );
}
