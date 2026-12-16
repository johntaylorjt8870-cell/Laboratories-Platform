import { useState } from "react";
import { Pause, Play, RotateCcw, ShipWheel } from "lucide-react";
import { Arrow } from "@/components/Art";
import { M, MB, SvgMath, fmt } from "@/components/Math";
import { NumAnswer } from "@/components/NumAnswer";
import { Btn, Callout, Card, H3, Legend, P, Predict, SectionHead, Slider, Stage, Stat } from "@/components/ui";
import { ease, usePlayer } from "@/hooks/usePlayer";
import type { TabProps } from "./types";

const S = 6.5;
const C = { x: 330, y: 150 };

const pol = (R: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return { x: C.x + R * Math.cos(a), y: C.y - R * Math.sin(a) };
};
const arc = (R: number, a1: number, a2: number) => {
  // قوس بعكس عقارب الساعة بصرياً من a1 إلى a2 (زاويتان رياضيتان)
  const p1 = pol(R, a1);
  const p2 = pol(R, a2);
  const span = Math.abs(a2 - a1);
  return `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} A ${R} ${R} 0 ${span > 180 ? 1 : 0} ${a2 > a1 ? 0 : 1} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
};

function Rig({ Rc, rc, W, p, rev }: { Rc: number; rc: number; W: number; p: number; rev: boolean }) {
  const Rp = Rc * S;
  const rp = rc * S;
  const phiMax = (rev ? 120 : 150) / Rp;
  const phi = (rev ? -1 : 1) * ease(p) * phiMax;
  const deg = (phi * 180) / Math.PI;
  const xW = C.x - Rp;
  const xA = C.x + rp;
  const yW = C.y + (rev ? 176 : 56) + Rp * phi;
  const yA = C.y + (rev ? 40 : 150) - rp * phi;
  const F = rev ? (W * Rc) / rc : (W * rc) / Rc;
  const lenF = 16 + Math.min(F, 200) * 0.18;
  const lenW = 16 + Math.min(W, 200) * 0.18;

  const handle = (x: number, y: number, sd: 1 | -1) => (
    <g>
      <rect x={x - 12} y={y} width="24" height="14" rx="6" fill="url(#g-effort)" stroke="#8a5412" strokeWidth="2" />
      <Arrow x1={x + sd * 26} y1={y + 2} x2={x + sd * 26} y2={y + 2 + lenF} color="effort" width={5} />
      <SvgMath x={x + sd * 36} y={y + 2 + lenF / 2 + 8} tex={`F_E=${fmt(F, 1)}\\,\\mathrm{N}`} w={120} h={24} size={14} color="#9a5d0e" anchor={sd > 0 ? "start" : "end"} bold />
    </g>
  );
  const crate = (x: number, y: number, sd: 1 | -1) => (
    <g>
      <rect x={x - 22} y={y} width="44" height="36" rx="7" fill="url(#g-resist)" stroke="#7a2a1b" strokeWidth="2.500" filter="url(#soft-shadow)" />
      <Arrow x1={x + sd * 30} y1={y + 4} x2={x + sd * 30} y2={y + 4 + lenW} color="resist" width={5} />
      <SvgMath x={x + sd * 40} y={y + 4 + lenW / 2 + 8} tex={`F_R=${fmt(W)}\\,\\mathrm{N}`} w={120} h={24} size={14} color="#9c3a27" anchor={sd > 0 ? "start" : "end"} bold />
    </g>
  );
  const wheelEnd = rev ? crate(xW, yW, -1) : handle(xW, yW, -1);
  const axleEnd = rev ? handle(xA, yA, 1) : crate(xA, yA, 1);
  return (
    <svg viewBox="0 0 660 440" role="img" aria-label="عجلة ومحور يدوران معاً وحبلان يتحركان بمسافتين مختلفتين">
      <rect x="0" y="404" width="660" height="36" fill="url(#g-ground)" />
      <line x1="0" y1="404" x2="660" y2="404" stroke="#4f9570" strokeWidth="3" />
      {/* الحوامل */}
      <polygon points={`${C.x - 6},${C.y} ${C.x - 60},404 ${C.x + 60},404 ${C.x + 6},${C.y}`} fill="#e6f1e9" stroke="#2f5f48" strokeWidth="2" opacity=".7" />
      {/* العجلة */}
      <g filter="url(#soft-shadow)">
        <circle cx={C.x} cy={C.y} r={Rp} fill="#eef6f0" stroke="#2f5f48" strokeWidth="4" />
        <g transform={`rotate(${-deg} ${C.x} ${C.y})`}>
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <line key={a} x1={C.x} y1={C.y} x2={C.x + (Rp - 4) * Math.cos((a * Math.PI) / 180)} y2={C.y + (Rp - 4) * Math.sin((a * Math.PI) / 180)} stroke="#78b08c" strokeWidth="4" strokeLinecap="round" />
          ))}
          <circle cx={C.x + (Rp - 14) * Math.cos(0.5)} cy={C.y + (Rp - 14) * Math.sin(0.5)} r="5" fill="#d98a2b" stroke="#fff" strokeWidth="2" />
        </g>
        <circle cx={C.x} cy={C.y} r={Rp - 8} fill="none" stroke="#a6cdb2" strokeWidth="2" />
      </g>
      {/* الحبل على العجلة */}
      <path d={arc(Rp, 30 + deg, 180)} fill="none" stroke="#7d5f22" strokeWidth="7" strokeLinecap="round" />
      <path d={arc(Rp, 30 + deg, 180)} fill="none" stroke="#d3a64a" strokeWidth="4" strokeLinecap="round" />
      <line x1={xW} y1={C.y} x2={xW} y2={yW} stroke="#7d5f22" strokeWidth="7" strokeLinecap="round" />
      <line x1={xW} y1={C.y} x2={xW} y2={yW} stroke="#d3a64a" strokeWidth="4" strokeLinecap="round" />
      {/* المحور */}
      <g>
        <circle cx={C.x} cy={C.y} r={rp} fill="#cfa95c" stroke="#8a6a1c" strokeWidth="4" />
        <circle cx={C.x} cy={C.y} r={rp * 0.45} fill="#e8d196" />
      </g>
      <path d={arc(rp, 60 + deg, 0)} fill="none" stroke="#7d5f22" strokeWidth="6" strokeLinecap="round" />
      <path d={arc(rp, 60 + deg, 0)} fill="none" stroke="#d3a64a" strokeWidth="3.200" strokeLinecap="round" />
      <line x1={xA} y1={C.y} x2={xA} y2={yA} stroke="#7d5f22" strokeWidth="6" strokeLinecap="round" />
      <line x1={xA} y1={C.y} x2={xA} y2={yA} stroke="#d3a64a" strokeWidth="3.200" strokeLinecap="round" />
      <circle cx={C.x} cy={C.y} r="6" fill="#10261c" stroke="#fff" strokeWidth="2.500" />
      {wheelEnd}
      {axleEnd}
      {/* أنصاف الأقطار */}
      <line x1={C.x} y1={C.y} x2={C.x - Rp * Math.cos(0.9)} y2={C.y - Rp * Math.sin(0.9)} stroke="#3b7ea6" strokeWidth="3" markerEnd="url(#ah-sky)" />
      <SvgMath x={C.x - Rp * 0.55 * Math.cos(0.9) - 24} y={C.y - Rp * 0.55 * Math.sin(0.9) - 8} tex={`R=${fmt(Rc, 1)}\\,\\mathrm{cm}`} w={110} h={22} size={13} color="#27597a" bold />
      <line x1={C.x} y1={C.y} x2={C.x + rp * Math.cos(0.9)} y2={C.y + rp * Math.sin(0.9)} stroke="#3b7ea6" strokeWidth="3" markerEnd="url(#ah-sky)" />
      <SvgMath x={C.x + rp + 14} y={C.y + rp * 0.9 + 6} tex={`r=${fmt(rc, 1)}\\,\\mathrm{cm}`} w={100} h={22} size={13} color="#27597a" anchor="start" bold />
    </svg>
  );
}

export default function WheelAxle({ no, total }: TabProps) {
  const [Rc, setR] = useState(16);
  const [rc, setr] = useState(4);
  const [W, setW] = useState(80);
  const [rev, setRev] = useState(false);
  const pl = usePlayer(3600);
  const r2 = Math.min(rc, Rc - 2);
  const ma = rev ? r2 / Rc : Rc / r2;
  const F = W / ma;
  const phiMax = (rev ? 120 : 150) / (Rc * S);
  const phi = ease(pl.p) * phiMax;
  const sE = (rev ? r2 : Rc) * phi * S;
  const sL = (rev ? Rc : r2) * phi * S;

  return (
    <>
      <SectionHead
        no={no}
        total={total}
        icon={ShipWheel}
        title="العجلة والمحور: قرصان يدوران معاً"
        lead="يتصل جزء دائري كبير بآخر أصغر ويدوران معاً حول محور واحد. عندما نطبّق الجهد عند حافة العجلة ونأخذ القوة الناتجة عند المحور، تكون نسبة نصفي القطر هي الفائدة الآلية في النموذج المثالي."
        goals={["نسبة نصفي القطر", "أثر عكس التشغيل", "مسافتا الحبلين"]}
      />

      <div className="grid items-start gap-6 lg:grid-cols-[1.75fr_1fr]">
        <Card className="space-y-4">
          <H3 icon={ShipWheel}>مختبر العجلة والمحور</H3>
          <Stage caption={rev ? "الجهد على المحور — تشغيل معكوس" : "الجهد عند العجلة — كما في الدرس"}>
            <Rig Rc={Rc} rc={r2} W={W} p={pl.p} rev={rev} />
          </Stage>
          <Legend items={["e", "r", "s"]} />
          <div className="flex flex-wrap items-center gap-2">
            <Btn onClick={pl.toggle} icon={pl.playing ? Pause : Play}>{pl.playing ? "إيقاف مؤقت" : pl.p >= 1 ? "أعد التدوير" : "أدِر العجلة"}</Btn>
            <Btn variant="ghost" icon={RotateCcw} onClick={pl.reset}>إعادة الضبط</Btn>
            <Btn variant="sand" onClick={() => { setRev(!rev); pl.reset(); }}>{rev ? "عُد إلى الجهد عند العجلة" : "اعكس التشغيل (الجهد على المحور)"}</Btn>
          </div>
        </Card>

        <div className="space-y-6">
          <Card tone="soft">
            <H3>المتغيّرات</H3>
            <Slider label="[[s:نصف قطر العجلة]] R" value={Rc} min={8} max={20} step={1} unit="cm" color="var(--color-sky)" onChange={(v) => { setR(v); pl.reset(); }} />
            <Slider label="[[s:نصف قطر المحور]] r" value={r2} min={2} max={8} step={0.5} decimals={1} unit="cm" color="var(--color-sky)" onChange={(v) => { setr(v); pl.reset(); }} />
            <Slider label="[[r:ثقل الحمل]]" value={W} min={20} max={200} step={10} unit="N" color="var(--color-resist)" onChange={setW} />
            <p className="mt-1 text-sm leading-7 text-moss-700">ملاحظة: نُبقي نصف قطر العجلة أكبر من نصف قطر المحور دائماً.</p>
          </Card>
          <div className="grid grid-cols-2 gap-2.5">
            <Stat tone="moss" label="الفائدة الآلية" tex={fmt(ma, 2)} sub={rev ? "r ÷ R في التشغيل المعكوس" : "R ÷ r"} />
            <Stat tone="effort" label="قوة الجهد" tex={`${fmt(F, 1)}\\,\\mathrm{N}`} />
            <Stat tone="effort" label="مسافة حبل الجهد" tex={`${fmt(sE / S, 1)}\\,\\mathrm{cm}`} />
            <Stat tone="resist" label="ارتفاع الحمل" tex={`${fmt(sL / S, 1)}\\,\\mathrm{cm}`} />
          </div>
        </div>
      </div>

      <Card>
        <H3>الفائدة الآلية في الدرس</H3>
        <MB t={String.raw`\text{الفائدة الآلية}=\frac{\text{نصف قطر العجلة}}{\text{نصف قطر المحور}}`} />
        <P>يجب قياس نصفي القطر بوحدة طول واحدة. ولأن نصف قطر العجلة أكبر، تكون الفائدة الآلية <strong>أكبر من الواحد</strong> في هذه الحالة. والفائدة الآلية <strong>عدد بلا وحدة</strong> — ليست قوة بالنيوتن ولا استطاعة بالواط.</P>
        <Callout kind="warn" title="تنبيه من الدفتر">
          لا نستخدم هذه النسبة بالترتيب نفسه إذا <strong>عكسنا</strong> موضع تطبيق الجهد وموضع أخذ القوة الناتجة. جرّب زرّ «اعكس التشغيل»: تصير الفائدة <M t={`\\dfrac{r}{R}=${fmt(r2 / Rc, 2)}`} /> أي أصغر من <M t="1" />، فيحتاج الجهد إلى قوة أكبر، لكن الحمل يتحرك مسافة أكبر.
        </Callout>
        <NumAnswer q="الجهد عند عجلة نصف قطرها $16\,\mathrm{cm}$ والقوة الناتجة عند محور نصف قطره $4\,\mathrm{cm}$. احسب الفائدة الآلية المثالية." answer={4} explain="$16\div4=4$. هذه النسبة تخص الجهد عند العجلة." hint="قسمة نصف قطر العجلة على نصف قطر المحور." />
        <Predict
          q="لماذا يسهّل مقود السيارة الكبير تدوير المحور مقارنة بتدوير المحور باليد مباشرة؟"
          options={["لأن نصف قطر المقود أكبر فتكون الفائدة أكبر من الواحد", "لأن المقود أثقل", "لأن المحور يتوقف عن الدوران"]}
          correct={0}
          explain="مقود السيارة مثال مبسّط في الكتاب: نطبّق الجهد عند الحافة الكبيرة فنحتاج قوة أصغر لتدوير المحور."
        />
        <Callout kind="enrich">
          <p>العجلة والمحور «رافعة تدور باستمرار»: نصفا القطر هما <strong>الذراعان</strong> وحبل الجهد وحبل الحمل قوتان عموديتان عليهما. لذلك يتحقق الاتزان بنفس منطق قانون الرافعة:</p>
          <MB t={String.raw`F_E\times R=F_R\times r\;\Rightarrow\;\text{الفائدة}=\frac{F_R}{F_E}=\frac{R}{r}`} />
          <p>ومن الحركة: حين تدور العجلة زاوية <M t="\varphi" /> يتحرك حبل الجهد <M t="R\varphi" /> وحبل الحمل <M t="r\varphi" />؛ فنسبة المسافتين هي نسبة نصفي القطر نفسها — ما نربحه في القوة نخسره في المسافة.</p>
        </Callout>
      </Card>
    </>
  );
}
