import { useState } from "react";
import { Drill, Pause, Play, RotateCcw } from "lucide-react";
import { M, MB, SvgMath, fmt } from "@/components/Math";
import { NumAnswer } from "@/components/NumAnswer";
import { Btn, Callout, Card, H3, P, Predict, SectionHead, Slider, Stage, Stat } from "@/components/ui";
import { usePlayer } from "@/hooks/usePlayer";
import type { TabProps } from "./types";

const PXMM = 6.5; // بكسل لكل ملم
const SURF = 196;
const SHAFT = 130;
const MAXT = 4;

function ScrewFig({ cx, pitch, turns, id, title, color }: { cx: number; pitch: number; turns: number; id: string; title: string; color: string }) {
  const pp = pitch * PXMM;
  const depth = turns * pp;
  const tipY = SURF + depth;
  const count = Math.ceil(SHAFT / pp) + 1;
  const ang = turns * 360;
  return (
    <g>
      {/* الخشب (مقطع) */}
      <rect x={cx - 100} y={SURF} width="200" height="150" rx="6" fill="url(#g-wood)" stroke="#7a5a2f" strokeWidth="2.500" />
      <rect x={cx - 100} y={SURF} width="200" height="150" rx="6" fill="url(#grain)" />
      <line x1={cx - 112} y1={SURF} x2={cx + 112} y2={SURF} stroke="#4f9570" strokeWidth="3" />
      {/* البرغي */}
      <g transform={`translate(0 ${tipY})`}>
        <defs>
          <clipPath id={`clip-${id}`}>
            <path d={`M${cx - 14} ${-SHAFT - 16} H${cx + 14} V-16 L${cx} 0 L${cx - 14} -16 Z`} />
          </clipPath>
        </defs>
        <path d={`M${cx - 14} ${-SHAFT - 16} H${cx + 14} V-16 L${cx} 0 L${cx - 14} -16 Z`} fill="url(#g-metal)" stroke="#44574f" strokeWidth="2.500" strokeLinejoin="round" />
        <g clipPath={`url(#clip-${id})`}>
          {Array.from({ length: count }).map((_, k) => {
            const y = -k * pp - 2;
            return (
              <g key={k}>
                <line x1={cx - 16} y1={y + pp / 2} x2={cx + 16} y2={y - pp / 2} stroke="#44574f" strokeWidth="3.600" strokeLinecap="round" />
                <line x1={cx - 16} y1={y + pp / 2 - 2.500} x2={cx + 16} y2={y - pp / 2 - 2.500} stroke="#fff" strokeOpacity=".75" strokeWidth="1.400" />
              </g>
            );
          })}
        </g>
        <rect x={cx - 32} y={-SHAFT - 32} width="64" height="16" rx="6" fill="url(#g-metal-d)" stroke="#44574f" strokeWidth="2.500" />
        <line x1={cx - 16} y1={-SHAFT - 24} x2={cx + 16} y2={-SHAFT - 24} stroke="#2a3a34" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* التقدّم */}
      {depth > 2 && (
        <>
          <line x1={cx + 70} y1={SURF} x2={cx + 70} y2={tipY} stroke="#3b7ea6" strokeWidth="3" markerStart="url(#ah-sky)" markerEnd="url(#ah-sky)" />
          <line x1={cx + 14} y1={SURF} x2={cx + 80} y2={SURF} stroke="#3b7ea6" strokeWidth="1.500" strokeDasharray="4 3" />
          <line x1={cx} y1={tipY} x2={cx + 80} y2={tipY} stroke="#3b7ea6" strokeWidth="1.500" strokeDasharray="4 3" />
          <rect x={cx + 76} y={(SURF + tipY) / 2 - 14} width="90" height="28" rx="14" fill="#e0eef6" stroke="#3b7ea6" strokeWidth="1.500" />
          <SvgMath x={cx + 121} y={(SURF + tipY) / 2} tex={`${fmt(turns * pitch, 1)}\\,\\mathrm{mm}`} w={90} h={26} size={14} color="#27597a" bold />
        </>
      )}
      {/* نظرة من الأعلى */}
      <g transform={`translate(${cx - 70} 78)`}>
        <circle r="30" fill="#fff" stroke={color} strokeWidth="4" />
        <circle r="24" fill="url(#g-metal)" stroke="#44574f" strokeWidth="2" />
        <g transform={`rotate(${ang})`}>
          <line x1="-18" y1="0" x2="18" y2="0" stroke="#2a3a34" strokeWidth="5" strokeLinecap="round" />
          <polygon points="18,-6 18,6 28,0" fill="#d98a2b" />
        </g>
        <text y="52" textAnchor="middle" fontSize="12" fontWeight="600" fill="#3b7859">نظرة من الأعلى</text>
      </g>
      <rect x={cx - 100} y={SURF + 160} width="200" height="30" rx="15" fill={color} />
      <text x={cx} y={SURF + 180} textAnchor="middle" fontSize="14.500" fontWeight="700" fill="#fff">{title}</text>
    </g>
  );
}

function Unroll({ w }: { w: number }) {
  const bx = 30;
  const by = 232;
  const base = 300;
  const hgt = 96;
  const cx = 500;
  const r = 46;
  const turns = 2;
  const pts = Array.from({ length: 121 }).map((_, i) => {
    const t = i / 120;
    const th = 2 * Math.PI * turns * t;
    return { x: cx + r * Math.sin(th), y: by - t * hgt, front: Math.cos(th) > 0 };
  });
  const seg = (front: boolean) => {
    let d = "";
    pts.forEach((p, i) => {
      if (i === 0) return;
      const q = pts[i - 1];
      if (p.front === front && q.front === front) d += `M${q.x.toFixed(1)} ${q.y.toFixed(1)}L${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
    });
    return d;
  };
  const dot = pts[Math.round(w * 120)];
  const tx = bx + base * w;
  const ty = by - hgt * w;
  return (
    <svg viewBox="0 0 640 290" role="img" aria-label="مثلث قائم يُلفّ حول أسطوانة فيصير حلزوناً هو سنّ البرغي">
      <line x1="0" y1={by} x2="640" y2={by} stroke="#a6cdb2" strokeWidth="2" />
      {/* المثلث */}
      <polygon points={`${bx},${by} ${bx + base},${by} ${bx + base},${by - hgt}`} fill="#e6f1e9" stroke="#2f5f48" strokeWidth="2.500" strokeLinejoin="round" />
      <line x1={bx} y1={by} x2={bx + base} y2={by - hgt} stroke="#d98a2b" strokeWidth="5" strokeLinecap="round" />
      <line x1={bx} y1={by} x2={tx} y2={ty} stroke="#c4553f" strokeWidth="5" strokeLinecap="round" />
      <circle cx={tx} cy={ty} r="8" fill="#c4553f" stroke="#fff" strokeWidth="3" />
      <SvgMath x={bx + base / 2} y={by + 24} tex={String.raw`2\times(2\pi r)`} w={150} h={26} size={15} color="#27597a" bold />
      <SvgMath x={bx + base + 34} y={by - hgt / 2} tex={String.raw`2p`} w={50} h={26} size={15} color="#27597a" bold />
      {/* الأسطوانة */}
      <rect x={cx - r} y={by - 130} width={2 * r} height="130" fill="url(#g-metal)" opacity=".9" />
      <ellipse cx={cx} cy={by} rx={r} ry="11" fill="#a9b6b0" />
      <ellipse cx={cx} cy={by - 130} rx={r} ry="11" fill="#dfe7e3" stroke="#6d817a" strokeWidth="1.500" />
      <line x1={cx - r} y1={by - 130} x2={cx - r} y2={by} stroke="#6d817a" strokeWidth="2" />
      <line x1={cx + r} y1={by - 130} x2={cx + r} y2={by} stroke="#6d817a" strokeWidth="2" />
      <path d={seg(false)} stroke="#d98a2b" strokeOpacity=".4" strokeWidth="3" strokeDasharray="4 4" fill="none" />
      <path d={seg(true)} stroke="#d98a2b" strokeWidth="5" strokeLinecap="round" fill="none" />
      <circle cx={dot.x} cy={dot.y} r="8" fill="#c4553f" stroke="#fff" strokeWidth="3" opacity={dot.front ? 1 : 0.45} />
      <line x1={tx + 10} y1={ty} x2={dot.x - 12} y2={dot.y} stroke="#c4553f" strokeOpacity=".35" strokeWidth="2" strokeDasharray="5 5" />
      <text x={cx} y={by + 26} textAnchor="middle" fontSize="14" fontWeight="700" fill="#2f5f48">السنّ اللولبي</text>
    </svg>
  );
}

export default function Screw({ no, total }: TabProps) {
  const pl = usePlayer(4800);
  const turns = MAXT * pl.p;
  const [pB, setPB] = useState(4);
  const pA = 1.5;
  const uw = usePlayer(5200);

  return (
    <>
      <SectionHead
        no={no}
        total={total}
        icon={Drill}
        title="البرغي: من الدوران إلى التقدّم"
        lead="للبرغي أسنان لولبية، وعند تدويره يتقدّم داخل الجسم. تخيّل برغيين متشابهين يختلفان في تقارب الأسنان: الأكثر تقارباً يتقدّم أقل في الدورة الواحدة — لا يعني ذلك أنه لا يتحرك، بل أن التقدّم لكل دورة أصغر."
        goals={["ربط الدوران بالتقدّم", "أثر تقارب الأسنان", "البرغي مستوى مائل ملفوف"]}
      />

      <div className="grid items-start gap-6 lg:grid-cols-[1.9fr_1fr]">
        <Card className="space-y-4">
          <H3 icon={Drill}>مختبر البرغيّين</H3>
          <Stage caption="مقطع في الخشب — لقطة من الأمام">
            <svg viewBox="0 0 640 420" role="img" aria-label="برغيّان بتباعد أسنان مختلف يدخلان في الخشب">
              <ScrewFig cx={170} pitch={pA} turns={turns} id="a" title="أسنان متقاربة" color="#2f5f48" />
              <ScrewFig cx={470} pitch={pB} turns={turns} id="b" title="أسنان متباعدة" color="#c4553f" />
            </svg>
          </Stage>
          <div className="flex flex-wrap items-center gap-2">
            <Btn onClick={pl.toggle} icon={pl.playing ? Pause : Play}>{pl.playing ? "إيقاف مؤقت" : pl.p >= 1 ? "أعد التدوير" : "دوّر البرغيّين"}</Btn>
            <Btn variant="ghost" icon={RotateCcw} onClick={pl.reset}>إعادة الضبط</Btn>
          </div>
        </Card>

        <div className="space-y-6">
          <Card tone="soft">
            <H3>تحكّم</H3>
            <Slider label="[[g:عدد الدورات]]" value={Number(turns.toFixed(2))} min={0} max={MAXT} step={0.25} decimals={2} color="var(--color-moss-600)" onChange={(v) => pl.seek(v / MAXT)} />
            <Slider label="تباعد أسنان البرغي الأيمن" value={pB} min={2.5} max={5} step={0.5} decimals={1} unit="mm" color="var(--color-resist)" onChange={setPB} />
          </Card>
          <div className="grid grid-cols-2 gap-2.5">
            <Stat tone="fulcrum" label="تقدّم الأيسر / دورة" tex={`${fmt(pA, 1)}\\,\\mathrm{mm}`} />
            <Stat tone="resist" label="تقدّم الأيمن / دورة" tex={`${fmt(pB, 1)}\\,\\mathrm{mm}`} />
            <Stat tone="fulcrum" label="تقدّم الأيسر الكلي" tex={`${fmt(turns * pA, 1)}\\,\\mathrm{mm}`} />
            <Stat tone="resist" label="تقدّم الأيمن الكلي" tex={`${fmt(turns * pB, 1)}\\,\\mathrm{mm}`} />
          </div>
          <Callout kind="tip">
            راقب القرص العلوي: كلا البرغيّين يُدار <strong>العدد نفسه من الدورات</strong>، لكن الأقرب أسناناً يتقدّم أقل.
          </Callout>
        </div>
      </div>

      <Card>
        <H3>تقارب الأسنان = تقدّم أقل في الدورة</H3>
        <MB t={String.raw`\text{التقدّم}=\text{عدد الدورات}\times\text{التقدّم في الدورة الواحدة}`} />
        <P>
          عند <M t="4" /> دورات: الأيسر <M t={`4\\times${fmt(pA, 1)}=${fmt(4 * pA, 1)}\\,\\mathrm{mm}`} /> والأيمن <M t={`4\\times${fmt(pB, 1)}=${fmt(4 * pB, 1)}\\,\\mathrm{mm}`} />. هذه علاقة <strong>نوعية</strong> في البرغي البسيط الذي يدرسه الكتاب، وليست مسألة حسابية جديدة.
        </P>
        <Predict
          q="أي برغي يتقدّم أقل في الدورة الواحدة؟"
          options={["الأكثر تقارباً في الأسنان", "الأكثر تباعداً في الأسنان", "لا أثر لتباعد الأسنان"]}
          correct={0}
          explain="هذه علاقة نوعية في البرغي البسيط الذي يدرسه الكتاب: الأسنان المتقاربة تعني تقدماً أقل في الدورة الواحدة."
        />
        <NumAnswer q="أُديرَ برغيّ $3$ دورات وكان تقدّمه $2\,\mathrm{mm}$ في كل دورة. كم تقدّم في المجموع؟" unit="mm" answer={6} explain="$3\times2=6\,\mathrm{mm}$." hint="اضرب عدد الدورات في التقدّم في الدورة الواحدة." tag="جرّب" />
        <Callout kind="book" title="من الدفتر">
          من تطبيقات البرغي <strong>رافعة السيارة ذات البرغي</strong> التي تُستخدم لرفع السيارة عند تغيير العجلة: دورات كثيرة بيدك تقابلها رفعة صغيرة للسيارة. وللسلامة: لا تجرّب رافعة سيارة عملياً في هذا النشاط.
        </Callout>
      </Card>

      <Card className="space-y-4">
        <H3>إثراء: البرغي مستوى مائل… ملفوف!</H3>
        <Callout kind="enrich" title="فكرة جميلة خارج الكتاب">
          قصَّ مثلثاً قائماً من الورق وألصِق طرفه عند قاعدة قلم رصاص ثم لُفّه حوله: وتر المثلث يرسم <strong>حلزوناً</strong> هو سنّ البرغي! لذلك قلنا إن البرغي قريب القرابة من المستوى المائل: الطريق الحلزوني أطول من الارتفاع، تماماً كما رأينا في المنحدر.
        </Callout>
        <Stage caption="لُفّ المثلث">
          <Unroll w={uw.p} />
        </Stage>
        <div className="flex flex-wrap items-center gap-3">
          <Btn onClick={uw.toggle} icon={uw.playing ? Pause : Play}>{uw.playing ? "إيقاف مؤقت" : uw.p >= 1 ? "أعد اللفّ" : "لُفّ المثلث"}</Btn>
          <Btn variant="ghost" icon={RotateCcw} onClick={uw.reset}>إعادة</Btn>
          <div className="min-w-[14rem] flex-1">
            <Slider label="موضع النقطة على الوتر" value={Number((uw.p * 100).toFixed(0))} min={0} max={100} step={1} unit="\\%" color="var(--color-effort)" onChange={(v) => uw.seek(v / 100)} />
          </div>
        </div>
        <P>النقطة الحمراء تسير على وتر المثلث وتحاكيها نقطة على الأسطوانة: كلما ارتفعت دارت حول المحور. الارتفاع الذي تكسبه في كل دورة كاملة هو <strong>خطوة السنّ</strong> <M t="p" />.</P>
      </Card>
    </>
  );
}
