import { useState } from "react";
import { CircleDot, Eye, EyeOff, Pause, Play, RotateCcw } from "lucide-react";
import { Arrow, PulleyWheel } from "@/components/Art";
import { M, MB, SvgMath, fmt } from "@/components/Math";
import { Btn, Callout, Card, H3, Legend, P, Predict, SectionHead, Segmented, Slider, Stage, Stat } from "@/components/ui";
import { usePlayer } from "@/hooks/usePlayer";
import type { TabProps } from "./types";

type Cfg = { id: string; label: string; n: number; redirect: boolean; enrich?: boolean; note: string };
const CFGS: Cfg[] = [
  { id: "fixed", label: "بكرة ثابتة", n: 1, redirect: true, note: "المحور ثابت: نسحب إلى الأسفل فيرتفع الحمل. تغيّر الجهة ولا تضاعف الشدة." },
  { id: "movable", label: "بكرة متحركة", n: 2, redirect: false, note: "تنتقل البكرة مع الحمل، ويسندها فرعان رأسيان: الجهد نصف المقاومة (نموذج مثالي)." },
  { id: "combo", label: "ثابتة + متحركة", n: 2, redirect: true, note: "الفرعان الحاملان نفسهما، مع بكرة ثابتة تُحوّل جهة السحب إلى الأسفل." },
  { id: "t3", label: "مجموعة $3$ فروع", n: 3, redirect: true, enrich: true, note: "إثراء: ثلاثة فروع تحمل المجموعة المتحركة، فالجهد ثلث المقاومة." },
  { id: "t4", label: "مجموعة $4$ فروع", n: 4, redirect: true, enrich: true, note: "إثراء: أربعة فروع تحمل المجموعة المتحركة، فالجهد ربع المقاومة." },
];

const D = 40;
const RAD = 20;
const X0 = 190;
const YT = 84;
const YB0 = 292;
const HMAX = 50;
const TOPA = 62;

function Rig({ cfg, p, W, show }: { cfg: Cfg; p: number; W: number; show: boolean }) {
  const { n, redirect } = cfg;
  const odd = n % 2 === 1;
  const T = W / n;
  const S = n * HMAX * p;
  const h = HMAX * p;
  const yB = YB0 - h;
  const yH = redirect ? 170 + S : 214 - S;
  const x = (i: number) => X0 + i * D;
  const dir = (i: number): "up" | "down" => (odd ? (i % 2 === 0 ? "up" : "down") : i % 2 === 0 ? "down" : "up");
  const endOf = (i: number) => (i === n - 1 && !redirect ? yH : dir(i) === "up" ? YT : yB);

  let path = odd ? `M ${x(0)} ${yB} L ${x(0)} ${endOf(0)}` : `M ${x(0)} ${TOPA} L ${x(0)} ${endOf(0)}`;
  for (let i = 0; i < n - 1; i++) {
    if (dir(i) === "up") path += ` A ${RAD} ${RAD} 0 0 1 ${x(i + 1)} ${YT} L ${x(i + 1)} ${endOf(i + 1)}`;
    else path += ` A ${RAD} ${RAD} 0 0 0 ${x(i + 1)} ${yB} L ${x(i + 1)} ${endOf(i + 1)}`;
  }
  if (redirect) path += ` A ${RAD} ${RAD} 0 0 1 ${x(n)} ${YT} L ${x(n)} ${yH}`;

  const wheels: { cx: number; cy: number; top: boolean }[] = [];
  const last = redirect ? n - 1 : n - 2;
  for (let i = 0; i <= last; i++) {
    const top = dir(i) === "up";
    if (i === n - 1 && !redirect) break;
    wheels.push({ cx: (x(i) + x(i + 1)) / 2, cy: top ? YT : yB, top });
  }
  const topW = wheels.filter((w) => w.top);
  const botW = wheels.filter((w) => !w.top);
  const cxL = (x(0) + x(n - 1)) / 2;
  const lenT = 22 + T * 0.07;
  const lenW = 22 + W * 0.07;
  const topX1 = Math.max(...topW.map((w) => w.cx + RAD + 8), x(0) + 14);
  const topX0 = Math.min(...topW.map((w) => w.cx - RAD - 8), x(0) - 14);
  const rot = (S * 3) % 360;

  return (
    <svg viewBox="0 0 520 470" role="img" aria-label={`نظام بكرات يحمل فيه ${n} فروع الحمل`}>
      {/* الأرض */}
      <rect x="0" y="438" width="520" height="32" fill="url(#g-ground)" />
      <line x1="0" y1="438" x2="520" y2="438" stroke="#4f9570" strokeWidth="3" />
      {/* السقف */}
      <rect x={Math.min(topX0, x(0) - 30) - 14} y="16" width={Math.max(topX1, x(n) + 30) - Math.min(topX0, x(0) - 30) + 28} height="28" rx="4" fill="url(#hatch)" stroke="#2f5f48" strokeWidth="2.500" />
      {/* الكتلة العلوية */}
      <rect x={topX0} y="44" width={topX1 - topX0} height={TOPA - 44 + 4} rx="4" fill="url(#g-metal-d)" stroke="#44574f" strokeWidth="2" />
      {topW.map((w, i) => (
        <line key={i} x1={w.cx} y1={TOPA} x2={w.cx} y2={w.cy} stroke="#5d726a" strokeWidth="5" strokeLinecap="round" />
      ))}
      {/* أثر الحبل الثابت والحبل نفسه */}
      <path d={path} fill="none" stroke="#7d5f22" strokeWidth="6.500" strokeLinecap="round" strokeLinejoin="round" />
      <path d={path} fill="none" stroke="#d3a64a" strokeWidth="3.600" strokeLinecap="round" strokeLinejoin="round" />
      <path d={path} fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="1.600" strokeLinecap="round" strokeDasharray="2 9" className={p > 0 && p < 1 ? "rope-flow" : ""} />
      {/* الفروع الحاملة */}
      {show &&
        Array.from({ length: n }).map((_, i) => {
          const yTop = i === n - 1 && !redirect ? yH : !odd && i === 0 ? TOPA : YT;
          const ym = (yTop + yB) / 2;
          return (
            <g key={i}>
              <line x1={x(i)} y1={yTop} x2={x(i)} y2={yB} stroke="#3b7ea6" strokeOpacity=".4" strokeWidth="14" strokeLinecap="round" />
              <circle cx={x(i)} cy={ym} r="12" fill="#3b7ea6" stroke="#fff" strokeWidth="2.500" />
              <SvgMath x={x(i)} y={ym} tex={String(i + 1)} w={24} h={24} size={14} color="#fff" bold />
            </g>
          );
        })}
      {/* البكرات */}
      {topW.map((w, i) => (
        <PulleyWheel key={`t${i}`} cx={w.cx} cy={w.cy} r={RAD - 1} spin={rot} />
      ))}
      {/* الكتلة المتحركة */}
      {botW.length > 0 ? (
        <rect x={Math.min(...botW.map((w) => w.cx)) - RAD - 6} y={yB - 5} width={Math.max(...botW.map((w) => w.cx)) - Math.min(...botW.map((w) => w.cx)) + 2 * RAD + 12} height="10" rx="5" fill="url(#g-metal-d)" stroke="#44574f" strokeWidth="2" />
      ) : (
        <circle cx={x(0)} cy={yB} r="7" fill="#5d726a" stroke="#fff" strokeWidth="2" />
      )}
      {botW.map((w, i) => (
        <PulleyWheel key={`b${i}`} cx={w.cx} cy={w.cy} r={RAD - 1} spin={-rot} />
      ))}
      {/* خطّاف + حمل */}
      <line x1={cxL} y1={yB} x2={cxL} y2={yB + 34} stroke="#44574f" strokeWidth="4" />
      <g opacity=".35">
        <rect x={cxL - 30} y={YB0 + 34} width="60" height="46" rx="7" fill="none" stroke="#c4553f" strokeWidth="2.500" strokeDasharray="6 5" />
      </g>
      <g filter="url(#soft-shadow)">
        <rect x={cxL - 30} y={yB + 34} width="60" height="46" rx="7" fill="url(#g-resist)" stroke="#7a2a1b" strokeWidth="2" />
        <rect x={cxL - 24} y={yB + 40} width="48" height="34" rx="4" fill="none" stroke="#fff" strokeOpacity=".4" strokeDasharray="5 4" strokeWidth="1.500" />
      </g>
      {/* سهم الثقل */}
      <Arrow x1={cxL} y1={yB + 57} x2={cxL} y2={yB + 57 + lenW} color="resist" width={5} />
      <SvgMath x={cxL - 40} y={yB + 57 + lenW / 2 + 4} tex={`F_R=${fmt(W)}\\,\\mathrm{N}`} w={116} h={24} size={14} color="#9c3a27" anchor="end" bold />
      {/* أسهم الشدّ على الكتلة المتحركة */}
      {Array.from({ length: n }).map((_, i) => (
        <Arrow key={i} x1={x(i) + 13} y1={yB - 8} x2={x(i) + 13} y2={yB - 8 - lenT} color="effort" width={2.600} />
      ))}
      {/* المقبض واليد */}
      <g>
        <rect x={(redirect ? x(n) : x(n - 1)) - 10} y={yH - 4} width="20" height="12" rx="5" fill="url(#g-effort)" stroke="#8a5412" strokeWidth="1.500" />
      </g>
      {redirect ? (
        <>
          <Arrow x1={x(n) + 22} y1={yH} x2={x(n) + 22} y2={yH + lenT} color="effort" width={5} />
          <SvgMath x={x(n) + 32} y={yH + lenT / 2} tex={`F_E=${fmt(T, 1)}\\,\\mathrm{N}`} w={120} h={24} size={14} color="#9a5d0e" anchor="start" bold />
        </>
      ) : (
        <>
          <Arrow x1={x(n - 1) + 22} y1={yH + 4} x2={x(n - 1) + 22} y2={yH + 4 - lenT} color="effort" width={5} />
          <SvgMath x={x(n - 1) + 32} y={yH + 4 - lenT / 2} tex={`F_E=${fmt(T, 1)}\\,\\mathrm{N}`} w={120} h={24} size={14} color="#9a5d0e" anchor="start" bold />
        </>
      )}
      {/* مسار اليد وارتفاع الحمل */}
      {p > 0.01 && (
        <>
          <line x1={cxL - 46} y1={YB0 + 57} x2={cxL - 46} y2={yB + 57} stroke="#3b7ea6" strokeWidth="3" markerEnd="url(#ah-sky)" />
          <SvgMath x={cxL - 54} y={(YB0 + yB) / 2 + 57} tex={`h=${fmt(h, 0)}\\,\\mathrm{cm}`} w={90} h={22} size={13} color="#27597a" anchor="end" bold />
        </>
      )}
      <SvgMath x={460} y={44} tex={`s=${fmt(S, 0)}\\,\\mathrm{cm}`} w={110} h={24} size={14} color="#27597a" anchor="end" bold />
      <text x="460" y="66" textAnchor="end" fontSize="12" fill="#3b7ea6" fontWeight="600">المسافة التي يسحبها الحبل</text>
    </svg>
  );
}

export default function Pulleys({ no, total }: TabProps) {
  const [cid, setCid] = useState("combo");
  const [W, setW] = useState(100);
  const [show, setShow] = useState(true);
  const pl = usePlayer(3600);
  const cfg = CFGS.find((c) => c.id === cid)!;
  const n = cfg.n;
  const T = W / n;
  const S = n * HMAX * pl.p;

  return (
    <>
      <SectionHead
        no={no}
        total={total}
        icon={CircleDot}
        title="البكرات: تتبّع الحبل لا عدد الأقراص"
        lead="البكرة قرص يدور حول محور وفي محيطه مجرى يمر فيه حبل. الثابتة تغيّر جهة السحب، والمتحركة يُسندها فرعان من الحبل فتُنصّف الجهد — لكن شرط ذلك أن نعدّ **الفروع الحاملة** لا الأقراص."
        goals={["الفرق بين البكرة الثابتة والمتحركة", "عدّ الفروع الحاملة", "ربط الجهد بعدد الفروع"]}
      />

      <div className="grid items-start gap-6 lg:grid-cols-[1.45fr_1fr]">
        <Card className="space-y-4">
          <H3 icon={CircleDot}>مختبر البكرات</H3>
          <Segmented options={CFGS.map((c) => ({ id: c.id, label: c.label }))} value={cid} onChange={(v) => { setCid(v); pl.reset(); }} />
          <Stage caption={cfg.enrich ? "إثراء — خارج الكتاب" : "من الكتاب"}>
            <Rig cfg={cfg} p={pl.p} W={W} show={show} />
          </Stage>
          <Legend items={["e", "r", "s"]} />
          <div className="flex flex-wrap items-center gap-2">
            <Btn onClick={pl.toggle} icon={pl.playing ? Pause : Play}>{pl.playing ? "إيقاف مؤقت" : pl.p >= 1 ? "أعد السحب" : "اسحب الحبل"}</Btn>
            <Btn variant="ghost" icon={RotateCcw} onClick={pl.reset}>إعادة الضبط</Btn>
            <Btn variant="sand" icon={show ? EyeOff : Eye} onClick={() => setShow(!show)}>{show ? "أخفِ" : "أظهر"} عدّ الفروع الحاملة</Btn>
          </div>
          <p className="rounded-xl bg-moss-50 p-3 text-[0.95rem] leading-7 text-moss-800 ring-1 ring-moss-200">{cfg.note}</p>
        </Card>

        <div className="space-y-6">
          <Card tone="soft">
            <H3>تحكّم</H3>
            <Slider label="[[r:ثقل الحمل]] (المقاومة)" value={W} min={50} max={800} step={10} unit="N" color="var(--color-resist)" onChange={setW} />
            <Slider
              label="[[e:المسافة التي سحبتها]]"
              value={Math.round(S)}
              min={0}
              max={n * HMAX}
              step={1}
              unit="cm"
              color="var(--color-effort)"
              onChange={(v) => pl.seek(v / (n * HMAX))}
            />
            <button type="button" onClick={() => setW(100)} className="mt-1 text-sm font-semibold text-moss-700 underline decoration-dotted">اضبط الحمل على <M t="100\,\mathrm{N}" /> كمثال الكتاب</button>
          </Card>
          <div className="grid grid-cols-2 gap-2.5">
            <Stat tone="sky" label="الفروع الحاملة" tex={String(n)} sub="تلامس المجموعة المتحركة" />
            <Stat tone="moss" label="الفائدة الآلية" tex={fmt(n)} sub="مقاومة ÷ جهد" />
            <Stat tone="effort" label="قوة الجهد" tex={`${fmt(T, 1)}\\,\\mathrm{N}`} />
            <Stat tone="resist" label="قوة المقاومة" tex={`${fmt(W)}\\,\\mathrm{N}`} />
          </div>
          <Card>
            <h4 className="mb-2 font-bold text-moss-900">لاحظ أثناء السحب</h4>
            <ul className="space-y-1.5 text-[0.95rem] leading-7 text-moss-800">
              <li>• المسافة المسحوبة: <M t={`s=${fmt(S, 0)}\\,\\mathrm{cm}`} /></li>
              <li>• ارتفاع الحمل: <M t={`h=${fmt(S / n, 0)}\\,\\mathrm{cm}`} /></li>
              <li>• النسبة <M t={`s/h=${n}`} /> — تساوي عدد الفروع الحاملة.</li>
            </ul>
          </Card>
        </div>
      </div>

      <Card>
        <H3>الثابتة والمتحركة وجهاً لوجه</H3>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border-2 border-sky/40 bg-sky-soft/50 p-4">
            <h4 className="mb-1 text-lg font-bold text-[#1d4660]">البكرة الثابتة</h4>
            <p className="leading-8">محور دورانها ثابت في مكانه. تساعد على رفع الجسم <strong>بتغيير جهة قوة الجهد</strong>: نسحب الحبل إلى الأسفل فيرتفع الحمل.</p>
            <MB t={String.raw`\text{شدة قوة الجهد}=\text{شدة قوة المقاومة}\;\Rightarrow\;\text{الفائدة الآلية}=1`} />
          </div>
          <div className="rounded-2xl border-2 border-effort/40 bg-effort-soft/50 p-4">
            <h4 className="mb-1 text-lg font-bold text-[#6b410a]">البكرة المتحركة</h4>
            <p className="leading-8">تتحرك مع الحمل. في التكوين المدروس يسندها <strong>فرعان رأسيان</strong> من الحبل، فيكون الجهد نصف المقاومة (مع إهمال الاحتكاك ووزن الأجزاء).</p>
            <MB t={String.raw`100\,\mathrm{N}\;\to\;50\,\mathrm{N}\;\Rightarrow\;\text{الفائدة الآلية}=\frac{100}{50}=2`} />
          </div>
        </div>
        <Callout kind="warn" title="تنبيه من الدفتر">
          هذه النتيجة تخصّ <strong>التكوين المحدّد ذي فرعي الحبل الحاملين</strong>، ولا تعني أن الفائدة الآلية لكل جهاز يحتوي بكرة متحركة تساوي اثنين. يمكن الجمع بين ثابتة ومتحركة للاستفادة من تغيير الجهة وتقليل الشدة معاً.
        </Callout>
        <Predict
          q="لماذا تفيد البكرة الثابتة رغم أن فائدتها الآلية تساوي واحداً؟"
          options={["لأنها تلغي الثقل", "لأنها تغيّر جهة الجهد", "لأنها ترفع الحمل دون قوة"]}
          correct={1}
          explain="يمكن السحب إلى الأسفل ليرتفع الحمل؛ تغيير الجهة لا يساوي مضاعفة الشدة."
        />
        <Predict
          q="هل تكفي عبارة «بكرة متحركة» للحكم بأن الفائدة الآلية دائماً اثنان؟"
          options={["نعم مهما كان التكوين", "لا؛ نراجع الفروع الحاملة وشروط النموذج", "نعم لأن كل قرص يحمل نصف الحمل"]}
          correct={1}
          explain="القيمة اثنان تخص تكوين الفرعين الحاملين في الشروط المثالية، ولا نعممها على أي جهاز."
        />
        <Callout kind="mistake" title="عدّ الفروع لا الأقراص">
          في وضع «ثابتة + متحركة» يوجد <strong>قرصان</strong> لكن الفروع الحاملة <strong>اثنان</strong> فقط (الفرع الذي ينتهي بيدك لا يلامس المجموعة المتحركة). جرّب الضغط على «أظهر عدّ الفروع» لترى الأرقام.
        </Callout>
        <Callout kind="enrich">
          <p>عند إهمال الاحتكاك ووزن الأجزاء يتوزع الثقل بالتساوي على الفروع الحاملة، وشدّ الحبل واحد في كل أجزائه، لذلك:</p>
          <MB t={String.raw`F_E=\frac{W}{n}\qquad s=n\times h`} />
          <p>أي إننا نسحب الحبل مسافة أكبر <M t="n" /> مرة من ارتفاع الحمل. ما نكسبه في القوة ندفع ثمنه في المسافة — هذه هي «المقايضة الذهبية» التي سنراها في تبويب لاحق.</p>
        </Callout>
        <P>**أين نراها؟** سارية العلم، ستائر النوافذ، رافعات البناء، والأنظمة التي ترفع الأثقال في الورش.</P>
      </Card>
    </>
  );
}
