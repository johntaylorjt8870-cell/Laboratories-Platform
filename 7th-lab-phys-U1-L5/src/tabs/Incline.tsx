import { useState } from "react";
import { ListPlus, Mountain, Pause, Play, RotateCcw, Trash2 } from "lucide-react";
import { Arrow, Crate } from "@/components/Art";
import { M, MB, SvgMath, fmt } from "@/components/Math";
import { Btn, Callout, Card, H3, Legend, P, Predict, SectionHead, Slider, Stage, Stat } from "@/components/ui";
import { ease, usePlayer } from "@/hooks/usePlayer";
import type { TabProps } from "./types";

const K = 78; // بكسل لكل متر
const GROUND = 300;
const XB = 516;

type Trial = { h: number; L: number; W: number; F: number };

export default function Incline({ no, total }: TabProps) {
  const [h, setH] = useState(1);
  const [L, setL] = useState(3);
  const [W, setW] = useState(400);
  const [trials, setTrials] = useState<Trial[]>([]);
  const pl = usePlayer(3200);

  const Lc = Math.max(L, h * 1.05);
  const run = Math.sqrt(Lc * Lc - h * h);
  const F = (W * h) / Lc;
  const th = Math.asin(h / Lc);
  const deg = (th * 180) / Math.PI;
  const topY = GROUND - h * K;
  const XA = XB - run * K;
  const d = { x: Math.cos(th), y: -Math.sin(th) };
  const n = { x: -Math.sin(th), y: -Math.cos(th) }; // الناظم نحو الأعلى
  const s = 24 + ease(pl.p) * (Lc * K - 48);
  const pos = { x: XA + d.x * s, y: GROUND + d.y * s };
  const c = { x: pos.x + n.x * 17, y: pos.y + n.y * 17 };
  const lenW = 20 + W * 0.1;
  const lenF = 14 + F * 0.1;
  const eStart = { x: pos.x - d.x * 26 + n.x * 17 - d.x * lenF, y: pos.y - d.y * 26 + n.y * 17 - d.y * lenF };
  const eEnd = { x: pos.x - d.x * 26 + n.x * 17, y: pos.y - d.y * 26 + n.y * 17 };
  const mid = { x: (XA + XB) / 2, y: (GROUND + topY) / 2 };
  const lblL = { x: mid.x + n.x * 34, y: mid.y + n.y * 34 };

  const addTrial = () => {
    const t = { h, L: Lc, W, F };
    if (trials.some((x) => x.h === t.h && x.L === t.L && x.W === t.W)) return;
    setTrials([...trials.slice(-5), t]);
  };
  const sameCtl = trials.filter((t) => t.h === trials[trials.length - 1]?.h && t.W === trials[trials.length - 1]?.W);
  const sorted = [...sameCtl].sort((a, b) => a.L - b.L);
  const monotone = sorted.length >= 2 && sorted.every((t, i) => i === 0 || t.F < sorted[i - 1].F);

  return (
    <>
      <SectionHead
        no={no}
        total={total}
        icon={Mountain}
        title="المستوى المائل: طريق أطول إلى الارتفاع نفسه"
        lead="عند تحميل برميل على منصة يمكنك رفعه مباشرة إلى الأعلى أو دفعه على لوح مائل. نقارن الجسم نفسه والارتفاع نفسه، فنكتشف أن الطريق المائل الأطول يوفّر قوة جهد أقل — لكنه ليس طريقاً أقصر."
        goals={["الفرق بين الارتفاع وطول الطريق", "أثر طول المنحدر في الجهد", "تسجيل نتائج تجربة والاستنتاج منها"]}
      />

      <div className="grid items-start gap-6 lg:grid-cols-[1.7fr_1fr]">
        <Card className="space-y-4">
          <H3 icon={Mountain}>مختبر المنحدر</H3>
          <Stage caption="نموذج مثالي — بلا احتكاك وبحركة بطيئة">
            <svg viewBox="0 0 640 345" role="img" aria-label="صندوق يُدفع على مستوى مائل إلى منصة ارتفاعها h">
              {/* الأرض */}
              <rect x="0" y={GROUND} width="640" height="45" fill="url(#g-ground)" />
              <line x1="0" y1={GROUND} x2="640" y2={GROUND} stroke="#4f9570" strokeWidth="3" />
              {/* المنصة */}
              <rect x={XB} y={topY} width={640 - XB} height={GROUND - topY} fill="#e6f1e9" stroke="#2f5f48" strokeWidth="2.500" />
              <rect x={XB} y={topY - 8} width={640 - XB} height="10" rx="3" fill="url(#g-metal-d)" />
              {/* جسم المنحدر */}
              <polygon points={`${XA},${GROUND} ${XB},${GROUND} ${XB},${topY}`} fill="url(#hatch)" stroke="#2f5f48" strokeWidth="2.500" strokeLinejoin="round" />
              <line x1={XA} y1={GROUND} x2={XB} y2={topY} stroke="#8a6a3a" strokeWidth="7" strokeLinecap="round" />
              <line x1={XA} y1={GROUND} x2={XB} y2={topY} stroke="#d9b27a" strokeWidth="3.500" strokeLinecap="round" />
              {/* الصندوق */}
              <g transform={`translate(${pos.x} ${pos.y}) rotate(${-deg})`}>
                <Crate x={-20} y={-34} w={40} h={34} />
              </g>
              {/* الجهد (موازٍ للمنحدر) */}
              <Arrow x1={eStart.x} y1={eStart.y} x2={eEnd.x} y2={eEnd.y} color="effort" width={5} />
              <circle cx={eStart.x} cy={eStart.y} r="8" fill="#e8b98f" stroke="#a8733f" strokeWidth="2" />
              {/* الثقل */}
              <Arrow x1={c.x} y1={c.y} x2={c.x} y2={c.y + lenW} color="resist" width={5} />
              <SvgMath x={c.x - 10} y={c.y + lenW / 2 + 4} tex="F_R=w" w={70} h={24} size={15} color="#9c3a27" anchor="end" bold />
              {/* الارتفاع h */}
              <line x1={XB + 22} y1={topY} x2={XB + 22} y2={GROUND} stroke="#3b7ea6" strokeWidth="3" markerStart="url(#ah-sky)" markerEnd="url(#ah-sky)" />
              <line x1={XB} y1={topY} x2={XB + 30} y2={topY} stroke="#3b7ea6" strokeWidth="1.500" strokeDasharray="4 3" />
              <rect x={XB + 30} y={(topY + GROUND) / 2 - 15} width="84" height="30" rx="15" fill="#e0eef6" stroke="#3b7ea6" strokeWidth="1.500" />
              <SvgMath x={XB + 72} y={(topY + GROUND) / 2} tex={`h=${fmt(h, 1)}\\,\\mathrm{m}`} w={84} h={28} size={15} color="#27597a" bold />
              {/* طول الطريق L */}
              <g transform={`translate(${lblL.x} ${lblL.y}) rotate(${-deg})`}>
                <rect x="-48" y="-14" width="96" height="28" rx="14" fill="#e0eef6" stroke="#3b7ea6" strokeWidth="1.500" />
                <SvgMath x={0} y={0} tex={`L=${fmt(Lc, 1)}\\,\\mathrm{m}`} w={96} h={28} size={15} color="#27597a" bold />
              </g>
              {/* مسار الرفع المباشر */}
              <text x="590" y="332" textAnchor="middle" fontSize="12" fontWeight="600" fill="#3b7859">منصة التحميل</text>
            </svg>
          </Stage>
          <Legend items={["e", "r", "s"]} />
          <div className="flex flex-wrap items-center gap-2">
            <Btn onClick={pl.toggle} icon={pl.playing ? Pause : Play}>
              {pl.playing ? "إيقاف مؤقت" : pl.p >= 1 ? "أعد الدفع" : "ادفع الصندوق"}
            </Btn>
            <Btn variant="ghost" icon={RotateCcw} onClick={pl.reset}>إعادة الضبط</Btn>
            <Btn variant="sand" icon={ListPlus} onClick={addTrial}>سجّل هذه التجربة</Btn>
          </div>
        </Card>

        <div className="space-y-6">
          <Card tone="soft">
            <H3>المتغيّرات</H3>
            <Slider label="[[s:ارتفاع المنصة]] h" value={h} min={0.5} max={1.5} step={0.1} decimals={1} unit="m" color="var(--color-sky)" onChange={(v) => setH(v)} />
            <Slider label="[[s:طول المنحدر]] L" value={Lc} min={1} max={6} step={0.1} decimals={1} unit="m" color="var(--color-sky)" onChange={setL} />
            <Slider label="[[r:ثقل الصندوق]]" value={W} min={100} max={800} step={50} unit="N" color="var(--color-resist)" onChange={setW} />
            <p className="mt-2 rounded-xl bg-white p-3 text-sm leading-7 text-moss-700 ring-1 ring-moss-200">
              لتتعلّم بشكل صحيح: غيّر <strong>متغيّراً واحداً فقط</strong> في كل مرة، وسجّل النتيجة.
            </p>
          </Card>

          <Card>
            <H3>الجهد مقابل الرفع المباشر</H3>
            <div className="space-y-4">
              <div>
                <div className="mb-1 flex items-center justify-between text-sm font-semibold">
                  <span>رفع مباشر</span>
                  <span className="text-[#9a5d0e]"><M t={`F=${fmt(W)}\\,\\mathrm{N}`} /></span>
                </div>
                <div className="h-4 overflow-hidden rounded-full bg-moss-100"><div className="h-full rounded-full bg-effort" style={{ width: "100%" }} /></div>
              </div>
              <div>
                <div className="mb-1 flex items-center justify-between text-sm font-semibold">
                  <span>على المنحدر</span>
                  <span className="text-[#9a5d0e]"><M t={`F=${fmt(F, 0)}\\,\\mathrm{N}`} /></span>
                </div>
                <div className="h-4 overflow-hidden rounded-full bg-moss-100"><div className="h-full rounded-full bg-effort transition-all duration-300" style={{ width: `${(F / W) * 100}%` }} /></div>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <Stat tone="sky" label="مسافة الرفع المباشر" tex={`${fmt(h, 1)}\\,\\mathrm{m}`} />
                <Stat tone="sky" label="مسافة المنحدر" tex={`${fmt(Lc, 1)}\\,\\mathrm{m}`} />
              </div>
            </div>
          </Card>
        </div>
      </div>

      <Card>
        <H3>الارتفاع شيء… وطول الطريق شيء آخر</H3>
        <P>
          **الارتفاع** هو الفرق الرأسي بين موضعي البداية والنهاية. أما **طول المنحدر** فهو المسافة الفعلية على اللوح. قد نزيد طول اللوح مع بقاء ارتفاع المنصة نفسه — وهذا بالضبط ما تفعله عندما تحرّك المنزلق الثاني في المختبر.
        </P>
        <Predict
          q="ثبّتنا ارتفاع المنصة وثقل الصندوق، ثم **زدنا طول المنحدر**. ما المتوقع في النموذج المثالي؟"
          options={["قوة جهد أقل وطريق أطول", "قوة جهد أقل وطريق أقصر", "تضاعف ارتفاع المنصة", "اختفاء المقاومة"]}
          correct={0}
          explain="المقارنة عند الارتفاع والحمل نفسيهما مع إهمال الاحتكاك: تقليل القوة يقابله طريق أطول."
        />
        <div className="mt-2 grid gap-5 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h4 className="mb-2 font-bold text-moss-900">سجلّ تجاربك</h4>
            {trials.length === 0 ? (
              <p className="rounded-2xl border-2 border-dashed border-moss-300 bg-moss-50 p-5 text-center text-moss-600">
                غيّر طول المنحدر واضغط «سجّل هذه التجربة» عدّة مرات (مع إبقاء h والثقل ثابتين).
              </p>
            ) : (
              <div className="overflow-hidden rounded-2xl border border-moss-200">
                <table className="w-full text-[0.95rem]">
                  <thead className="bg-moss-700 text-white">
                    <tr>
                      <th className="p-2.5"><M t="h\,(\mathrm{m})" /></th>
                      <th className="p-2.5"><M t="L\,(\mathrm{m})" /></th>
                      <th className="p-2.5"><M t="W\,(\mathrm{N})" /></th>
                      <th className="p-2.5">الجهد <M t="(\mathrm{N})" /></th>
                    </tr>
                  </thead>
                  <tbody>
                    {trials.map((t, i) => (
                      <tr key={i} className="border-t border-moss-100 text-center odd:bg-white even:bg-moss-50">
                        <td className="p-2"><M t={fmt(t.h, 1)} /></td>
                        <td className="p-2"><M t={fmt(t.L, 1)} /></td>
                        <td className="p-2"><M t={fmt(t.W)} /></td>
                        <td className="p-2 font-bold text-[#9a5d0e]"><M t={fmt(t.F, 0)} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {trials.length > 0 && (
              <button type="button" onClick={() => setTrials([])} className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-resist hover:underline">
                <Trash2 size={14} /> مسح السجل
              </button>
            )}
            {monotone && (
              <Callout kind="tip" title="استنتاجك">
                مع ثبات الارتفاع والثقل، كلما <strong>زاد طول المنحدر نقصت قوة الجهد</strong>. 👏 هذا ما يقوله الكتاب: طريق أطول مقابل جهد أقل.
              </Callout>
            )}
          </div>
          <div>
            <Callout kind="book" title="من الدفتر">
              المستوى المائل: سطح يميل عن الأفقي، ويُستخدم لتقليل قوة الجهد اللازمة لرفع الأجسام في الظروف المناسبة. مثال: لوح مائل لإدخال جسم ثقيل إلى مركبة بدلاً من رفعه مباشرة. ولا نضيف في الدرس قانوناً حسابياً جديداً لقوة الدفع.
            </Callout>
            <Callout kind="enrich">
              <p>لو أردنا تقديراً عددياً في النموذج المثالي (بلا احتكاك): الشغل المبذول على المنحدر يساوي الشغل في الرفع المباشر.</p>
              <MB t={String.raw`F\times L=W\times h\;\Rightarrow\;F=W\times\frac{h}{L}`} />
              <p>ومنه الفائدة الآلية المثالية <M t={String.raw`\dfrac{W}{F}=\dfrac{L}{h}`} /> — وهي القيمة <M t={fmt(Lc / h, 2)} /> في وضعك الحالي.</p>
            </Callout>
          </div>
        </div>
      </Card>
    </>
  );

}
