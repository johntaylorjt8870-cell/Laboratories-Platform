import { useState } from "react";
import { Footprints, PersonStanding } from "lucide-react";
import { Arrow } from "@/components/Art";
import { M, MB, SvgMath, fmt } from "@/components/Math";
import { Callout, Card, H3, Legend, P, Predict, SectionHead, Segmented, Slider, Stage, Stat } from "@/components/ui";
import { useStored } from "@/hooks/usePlayer";
import { cn } from "@/utils/cn";
import type { TabProps } from "./types";

const S = 7;

function Forearm({ W, dE, dR }: { W: number; dE: number; dR: number }) {
  const F = (W * dR) / dE;
  const ex = 110;
  const ey = 190;
  const ax = ex + dE * S;
  const hx = ex + dR * S;
  return (
    <svg viewBox="0 0 640 330" role="img" aria-label="الساعد كرافعة من النوع الثالث">
      <rect x="0" y="292" width="640" height="38" fill="url(#g-ground)" />
      {/* العضد */}
      <rect x={ex - 22} y="40" width="44" height={ey - 40 + 14} rx="20" fill="#f2d3b3" stroke="#b98a5e" strokeWidth="3" />
      {/* الساعد */}
      <rect x={ex - 22} y={ey - 22} width={hx - ex + 56} height="44" rx="22" fill="#f2d3b3" stroke="#b98a5e" strokeWidth="3" />
      <circle cx={hx + 34} cy={ey} r="22" fill="#e8b98f" stroke="#a8733f" strokeWidth="3" />
      {/* العضلة ذات الرأسين */}
      <path d={`M${ex + 20} 70 C ${ex + 62} 98 ${ex + 62} 150 ${ax} ${ey - 22}`} fill="none" stroke="#a8412d" strokeWidth="20" strokeLinecap="round" opacity=".85" />
      <path d={`M${ex + 20} 70 C ${ex + 62} 98 ${ex + 62} 150 ${ax} ${ey - 22}`} fill="none" stroke="#d9705a" strokeWidth="8" strokeLinecap="round" />
      <text x={ex + 74} y="84" fontSize="13" fontWeight="700" fill="#9c3a27">العضلة</text>
      {/* الارتكاز */}
      <circle cx={ex} cy={ey} r="11" fill="#1f6b66" stroke="#fff" strokeWidth="3.500" />
      <text x={ex - 34} y={ey + 52} textAnchor="middle" fontSize="13" fontWeight="700" fill="#1f6b66">المرفق: الارتكاز</text>
      {/* الجهد */}
      <Arrow x1={ax} y1={ey - 24} x2={ax} y2={ey - 66 - Math.min(F, 900) * 0.02} color="effort" width={6} />
      <SvgMath x={ax + 62} y={ey - 52} tex={`F_E=${fmt(F, 0)}\\,\\mathrm{N}`} w={130} h={24} size={14} color="#9a5d0e" anchor="start" bold />
      {/* المقاومة */}
      <g filter="url(#soft-shadow)">
        <rect x={hx + 12} y={ey - 64} width="44" height="12" rx="4" fill="#44574f" />
        <rect x={hx + 4} y={ey - 72} width="12" height="28" rx="3" fill="#2a3a34" />
        <rect x={hx + 52} y={ey - 72} width="12" height="28" rx="3" fill="#2a3a34" />
      </g>
      <Arrow x1={hx + 34} y1={ey - 56} x2={hx + 34} y2={ey - 56 + 24 + Math.min(W, 150) * 0.2} color="resist" width={6} />
      <SvgMath x={hx + 34} y={ey - 82} tex={`F_R=${fmt(W)}\\,\\mathrm{N}`} w={120} h={24} size={14} color="#9c3a27" bold />
      {/* الأذرع */}
      <line x1={ex} y1="262" x2={ax} y2="262" stroke="#3b7ea6" strokeWidth="3" markerStart="url(#ah-sky)" markerEnd="url(#ah-sky)" />
      <line x1={ex} y1="284" x2={hx} y2="284" stroke="#3b7ea6" strokeWidth="3" markerStart="url(#ah-sky)" markerEnd="url(#ah-sky)" />
      <SvgMath x={ax + 66} y={256} tex={`d_E=${fmt(dE, 1)}\\,\\mathrm{cm}`} w={120} h={22} size={13} color="#27597a" bold />
      <SvgMath x={(ex + hx) / 2 + 20} y={276} tex={`d_R=${fmt(dR, 0)}\\,\\mathrm{cm}`} w={120} h={22} size={13} color="#27597a" bold />
    </svg>
  );
}

function Foot({ W }: { W: number }) {
  const th = (22 * Math.PI) / 180;
  const fx = 190;
  const fy = 284;
  const at = (cm: number) => ({ x: fx + cm * S * Math.cos(th), y: fy - cm * S * Math.sin(th) });
  const ankle = at(12);
  const heel = at(20);
  const F = (W * 12) / 20;
  return (
    <svg viewBox="0 0 640 330" role="img" aria-label="القدم كرافعة من النوع الثاني عند الوقوف على أطراف الأصابع">
      <rect x="0" y="284" width="640" height="46" fill="url(#g-ground)" />
      <line x1="0" y1="284" x2="640" y2="284" stroke="#4f9570" strokeWidth="3" />
      {/* الساق */}
      <rect x={ankle.x - 20} y="30" width="40" height={ankle.y - 30} rx="18" fill="#f2d3b3" stroke="#b98a5e" strokeWidth="3" />
      {/* القدم */}
      <polygon points={`${fx - 40},${fy} ${fx + 4},${fy - 14} ${ankle.x + 10},${ankle.y - 16} ${heel.x + 18},${heel.y - 10} ${heel.x + 10},${heel.y + 22} ${fx + 6},${fy}`} fill="#e8b98f" stroke="#a8733f" strokeWidth="3" strokeLinejoin="round" />
      {/* وتر العقب */}
      <line x1={heel.x + 8} y1={heel.y - 6} x2={heel.x + 8} y2="80" stroke="#a8412d" strokeWidth="14" strokeLinecap="round" opacity=".85" />
      <line x1={heel.x + 8} y1={heel.y - 6} x2={heel.x + 8} y2="80" stroke="#d9705a" strokeWidth="6" strokeLinecap="round" />
      <text x={heel.x + 40} y="110" fontSize="13" fontWeight="700" fill="#9c3a27">وتر العقب</text>
      <circle cx={fx} cy={fy} r="10" fill="#1f6b66" stroke="#fff" strokeWidth="3.500" />
      <text x={fx - 4} y={fy + 34} textAnchor="middle" fontSize="13" fontWeight="700" fill="#1f6b66">مقدمة القدم: الارتكاز</text>
      <Arrow x1={ankle.x} y1={60} x2={ankle.x} y2={ankle.y - 24} color="resist" width={6} />
      <SvgMath x={ankle.x - 12} y={46} tex={`F_R=${fmt(W)}\\,\\mathrm{N}`} w={120} h={24} size={14} color="#9c3a27" anchor="end" bold />
      <Arrow x1={heel.x + 34} y1={heel.y + 46} x2={heel.x + 34} y2={heel.y - 12} color="effort" width={6} />
      <SvgMath x={heel.x + 46} y={heel.y + 46} tex={`F_E=${fmt(F, 0)}\\,\\mathrm{N}`} w={120} h={24} size={14} color="#9a5d0e" anchor="start" bold />
      <line x1={fx} y1="262" x2={ankle.x} y2="262" stroke="#3b7ea6" strokeWidth="3" markerStart="url(#ah-sky)" markerEnd="url(#ah-sky)" opacity="0" />
    </svg>
  );
}

const CHECKS = ["حدّدتُ الجهد والمقاومة في الموقف", "رسمتُ مسار الحجر على المستوى المائل", "ذكرتُ دور الرافعة في رفع الحجر", "فصلتُ بين التفسير الفيزيائي والادعاء التاريخي", "راعيتُ السلامة: لا تجارب بأحجار ثقيلة"];

export default function Human({ no, total }: TabProps) {
  const [mode, setMode] = useState<"arm" | "foot">("arm");
  const [W, setW] = useState(50);
  const [dE, setDE] = useState(4);
  const [dR, setDR] = useState(35);
  const [WF, setWF] = useState(500);
  const [txt, setTxt] = useStored<string>("sm-pyramid-text", "");
  const [ticks, setTicks] = useStored<number[]>("sm-pyramid-ticks", []);
  const F = (W * dR) / dE;

  return (
    <>
      <SectionHead
        no={no}
        total={total}
        icon={PersonStanding}
        title="الآلات في جسمك… وفي الأهرامات"
        lead="لسنا بحاجة إلى مصنع لنرى الروافع: ساعدك وقدمك آلتان بسيطتان! ثم نعود إلى سؤال قديم: كيف نُقلت أحجار ضخمة وارتفعت إلى أعلى؟"
        goals={["الساعد: رافعة من النوع الثالث", "القدم: رافعة من النوع الثاني", "نشاط الأهرامات بحذر علمي"]}
      />

      <Card className="space-y-4">
        <H3 icon={Footprints}>رافعات جسم الإنسان</H3>
        <Segmented
          options={[
            { id: "arm", label: "الساعد عند حمل ثقل (نوع ثالث)", icon: PersonStanding },
            { id: "foot", label: "القدم عند الوقوف على الأصابع (نوع ثانٍ)", icon: Footprints },
          ]}
          value={mode}
          onChange={setMode}
        />
        <div className="grid items-start gap-6 lg:grid-cols-[1.7fr_1fr]">
          <div className="space-y-3">
            <Stage caption="رسم تخطيطي مبسّط">{mode === "arm" ? <Forearm W={W} dE={dE} dR={dR} /> : <Foot W={WF} />}</Stage>
            <Legend items={["e", "r", "f", "s"]} />
          </div>
          <div className="space-y-4">
            {mode === "arm" ? (
              <>
                <Card tone="soft" className="!p-4">
                  <Slider label="[[r:ثقل الحمل]] في اليد" value={W} min={10} max={100} step={5} unit="N" color="var(--color-resist)" onChange={setW} />
                  <Slider label="[[s:بُعد اتصال العضلة]] عن المرفق" value={dE} min={3} max={6} step={0.5} decimals={1} unit="cm" color="var(--color-sky)" onChange={setDE} />
                  <Slider label="[[s:بُعد الحمل]] عن المرفق" value={dR} min={25} max={40} step={1} unit="cm" color="var(--color-sky)" onChange={setDR} />
                </Card>
                <div className="grid grid-cols-2 gap-2.5">
                  <Stat tone="effort" label="شدّ العضلة اللازم" tex={`${fmt(F, 0)}\\,\\mathrm{N}`} />
                  <Stat tone="moss" label="الفائدة الآلية" tex={fmt(dE / dR, 2)} sub="أصغر من 1" />
                </div>
              </>
            ) : (
              <>
                <Card tone="soft" className="!p-4">
                  <Slider label="[[r:ثقل الجسم]] المنقول إلى القدم" value={WF} min={300} max={800} step={10} unit="N" color="var(--color-resist)" onChange={setWF} />
                </Card>
                <div className="grid grid-cols-2 gap-2.5">
                  <Stat tone="effort" label="شدّ وتر العقب" tex={`${fmt((WF * 12) / 20, 0)}\\,\\mathrm{N}`} />
                  <Stat tone="moss" label="الفائدة الآلية" tex={fmt(20 / 12, 2)} sub="أكبر من 1" />
                </div>
              </>
            )}
          </div>
        </div>
        {mode === "arm" ? (
          <>
            <P>عند ثني الساعد وحمل ثقل في اليد: **الارتكاز** مفصل المرفق، و**الجهد** شدّ العضلة عند موضع اتصالها بالساعد، و**المقاومة** ثقل الحمل في اليد. يقع موضع تأثير الجهد بين المرفق والحمل؛ لذلك هذا **رافعة من النوع الثالث**.</P>
            <Callout kind="enrich" title="مفاجأة رقمية">
              <p>بتطبيق قانون الرافعة على قيم تقريبية (للتوضيح، وليست قياساً طبياً):</p>
              <MB t={String.raw`F_E\times d_E=F_R\times d_R\;\Rightarrow\;F_E=F_R\,\frac{d_R}{d_E}`} />
              <p>حمل <M t={`${fmt(W)}\\,\\mathrm{N}`} /> (نحو <M t={`${fmt(W / 10, 0)}\\,\\mathrm{kg}`} />) يتطلب شدّاً عضلياً يقارب <M t={`${fmt(F, 0)}\\,\\mathrm{N}`} />! نخسر في القوة لكننا نكسب في سرعة ومسافة حركة اليد — ولهذا تتحرك يدك مسافة كبيرة بانقباض صغير للعضلة.</p>
            </Callout>
          </>
        ) : (
          <>
            <P>عند رفع العقب والوقوف على أطراف الأصابع: **الارتكاز** موضع تماس مقدمة القدم مع الأرض، و**الجهد** قوة شدّ وتر العقب المنقولة إلى مؤخرة القدم، و**المقاومة** القوة الناتجة عن ثقل الجسم عند منطقة مفصل الكاحل. تقع المقاومة بين الارتكاز والجهد؛ لذلك هذا **رافعة من النوع الثاني**.</P>
            <Callout kind="enrich">
              في الرافعة من النوع الثاني ذراع الجهد أطول دائماً، فيكون الشدّ أقل من الحمل: <M t={String.raw`F_E=F_R\times\frac{12}{20}=0.6\,F_R`} /> بقيم تقريبية توضيحية.
            </Callout>
          </>
        )}
        <Predict
          q="في الساعد الذي يحمل ثقلاً، أيّ العناصر يقع بين الارتكاز والحمل؟"
          options={["الجهد (موضع اتصال العضلة)", "الارتكاز", "المقاومة"]}
          correct={0}
          explain="العنصر الأوسط هو الجهد؛ لذلك النوع الثالث."
        />
      </Card>

      <Card className="space-y-4">
        <H3>نشاط الأهرامات</H3>
        <P>اكتب فقرة تصف كيف يمكن لـ**مستوى مائل** و**رافعة** أن يساعدا على نقل أحجار كبيرة ورفعها. ارسم مسار الحجر وحدّد الجهد والمقاومة. وافصل بين تفسير فيزيائي محتمل وبين ادعاء تاريخي يحتاج مصدراً.</P>
        <svg viewBox="0 0 640 220" className="mx-auto w-full max-w-2xl rounded-2xl border border-moss-200 bg-gradient-to-b from-white to-moss-50" aria-label="حجر على منحدر وعتلة">
          <rect x="0" y="180" width="640" height="40" fill="url(#g-ground)" />
          <polygon points="40,180 420,180 420,60" fill="url(#hatch)" stroke="#2f5f48" strokeWidth="2.500" />
          <g transform="translate(250 117.500) rotate(-17.500)">
            <rect x="-34" y="-46" width="68" height="46" rx="6" fill="#d8c9a3" stroke="#8a7a50" strokeWidth="2.500" />
            <path d="M-34 -23 H34 M0 -46 V0" stroke="#8a7a50" strokeWidth="1.500" opacity=".6" />
          </g>
          <Arrow x1={150} y1={155} x2={212} y2={132} color="effort" width={5} />
          <Arrow x1={250} y1={85} x2={250} y2={128} color="resist" width={5} />
          <text x="130" y="148" fontSize="13" fontWeight="700" fill="#9a5d0e">جهد</text>
          <text x="262" y="82" fontSize="13" fontWeight="700" fill="#9c3a27">مقاومة</text>
          {/* عتلة */}
          <polygon points="540,180 526,180 533,166" fill="#1f6b66" />
          <rect x="470" y="152" width="140" height="8" rx="4" fill="#9b7a45" transform="rotate(-12 533 166)" />
          <rect x="452" y="136" width="36" height="30" rx="4" fill="#d8c9a3" stroke="#8a7a50" strokeWidth="2" transform="rotate(-12 470 150)" />
          <text x="533" y="204" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1f6b66">رافعة (عتلة)</text>
        </svg>
        <textarea
          value={txt}
          onChange={(e) => setTxt(e.target.value)}
          placeholder="اكتب فقرتك هنا… (تُحفظ تلقائياً في متصفحك)"
          rows={5}
          className="w-full rounded-2xl border-2 border-moss-300 bg-white p-4 leading-8 outline-none transition focus:border-moss-600 focus:ring-4 focus:ring-moss-200"
        />
        <div className="grid gap-2 sm:grid-cols-2">
          {CHECKS.map((c, i) => {
            const on = ticks.includes(i);
            return (
              <button key={i} type="button" onClick={() => setTicks(on ? ticks.filter((x) => x !== i) : [...ticks, i])} className={cn("flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-start transition", on ? "border-moss-500 bg-moss-100" : "border-moss-200 bg-white hover:bg-moss-50")}>
                <span className={cn("grid h-6 w-6 shrink-0 place-items-center rounded-md border-2 text-sm font-bold", on ? "border-moss-600 bg-moss-600 text-white" : "border-moss-300")}>{on && "✓"}</span>
                <span className="text-[0.95rem]">{c}</span>
              </button>
            );
          })}
        </div>
        <Callout kind="safe">
          لا تثبت صفحات الدرس طريقة تاريخية تفصيلية واحدة لبناء الأهرامات. استخدم مكتبة المدرسة أو مصادر يراجعها المعلم، <strong>ولا تجرّب تحريك أحجار ثقيلة</strong>.
        </Callout>
      </Card>
    </>
  );
}
