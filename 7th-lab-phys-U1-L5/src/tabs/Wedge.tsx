import { useState } from "react";
import { Axe, Check, Pause, Play, RotateCcw, Triangle } from "lucide-react";
import { Arrow, Crate } from "@/components/Art";
import { M, MB, fmt } from "@/components/Math";
import { Btn, Callout, Card, H3, Legend, P, Predict, SectionHead, Slider, Stage } from "@/components/ui";
import { ease, usePlayer } from "@/hooks/usePlayer";
import { cn } from "@/utils/cn";
import type { TabProps } from "./types";

const L = 120; // طول الإسفين
const SURF = 190;
const BOTTOM = 290;
const TARGET = 20; // عرض الشق المطلوب

function Log({ x0, b, d, name, color }: { x0: number; b: number; d: number; name: string; color: string }) {
  const w0 = (b * d) / L;
  const cx = x0 + 150;
  const tip = SURF + d;
  const top = SURF - L + d;
  const done = w0 >= TARGET;
  const crackEnd = Math.min(BOTTOM, tip + 26);
  return (
    <g>
      {/* نصفا الجذع */}
      <polygon points={`${cx - 100},${SURF} ${cx - w0 / 2},${SURF} ${cx},${tip} ${cx},${BOTTOM} ${cx - 100},${BOTTOM}`} fill="url(#g-wood)" stroke="#7a5a2f" strokeWidth="2.500" strokeLinejoin="round" />
      <polygon points={`${cx + 100},${SURF} ${cx + w0 / 2},${SURF} ${cx},${tip} ${cx},${BOTTOM} ${cx + 100},${BOTTOM}`} fill="url(#g-wood)" stroke="#7a5a2f" strokeWidth="2.500" strokeLinejoin="round" />
      <rect x={cx - 100} y={SURF} width="200" height={BOTTOM - SURF} fill="url(#grain)" opacity=".7" pointerEvents="none" />
      {/* الشق خلف الرأس */}
      {d > 4 && <line x1={cx} y1={tip} x2={cx} y2={crackEnd} stroke="#3d2a12" strokeWidth="2.500" strokeDasharray="5 3" />}
      {/* علامة عرض الشق المطلوب */}
      <line x1={cx - TARGET / 2} y1={SURF - 8} x2={cx + TARGET / 2} y2={SURF - 8} stroke="#3b7ea6" strokeWidth="3" markerStart="url(#ah-sky)" markerEnd="url(#ah-sky)" opacity="0" />
      {/* الإسفين */}
      <polygon points={`${cx - b / 2},${top} ${cx + b / 2},${top} ${cx},${tip}`} fill="url(#g-metal)" stroke="#44574f" strokeWidth="2.500" strokeLinejoin="round" filter="url(#soft-shadow)" />
      <rect x={cx - b / 2 + 2} y={top - 6} width={b - 4} height="8" rx="3" fill="#8fa39a" stroke="#44574f" strokeWidth="1.500" />
      {/* الجهد */}
      <Arrow x1={cx} y1={top - 56} x2={cx} y2={top - 10} color="effort" width={5} />
      {/* حركة الخشب */}
      {d > 8 && (
        <>
          <Arrow x1={cx - 70} y1={BOTTOM - 22} x2={cx - 96} y2={BOTTOM - 22} color="sky" width={3.5} dashed />
          <Arrow x1={cx + 70} y1={BOTTOM - 22} x2={cx + 96} y2={BOTTOM - 22} color="sky" width={3.5} dashed />
        </>
      )}
      {/* مقاومة الخشب على وجهي الإسفين */}
      {d > 14 &&
        [-1, 1].map((sgn) => {
          const yy = SURF + d * 0.5;
          const hw = (b * (d * 0.5)) / (2 * L);
          return <Arrow key={sgn} x1={cx + sgn * (hw + 46)} y1={yy} x2={cx + sgn * (hw + 6)} y2={yy} color="resist" width={4.500} />;
        })}
      {/* التسمية */}
      <rect x={cx - 70} y={BOTTOM + 8} width="140" height="26" rx="13" fill={color} />
      <text x={cx} y={BOTTOM + 26} textAnchor="middle" fontSize="14" fontWeight="700" fill="#fff">{name}</text>
      {done && (
        <g>
          <rect x={cx - 62} y={SURF - 36} width="124" height="26" rx="13" fill="#2f5f48" />
          <text x={cx} y={SURF - 18} textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff">فُتح الشق المطلوب ✓</text>
        </g>
      )}
    </g>
  );
}

function MovingIncline({ p }: { p: number }) {
  const e = ease(p);
  const slope = 0.4;
  const ang = (Math.atan(slope) * 180) / Math.PI;
  // لوحة أ: مستوى مائل ثابت
  const xa = 52 + e * 100;
  const ya = 190 - (xa - 20) * slope;
  // لوحة ب: إسفين متحرك
  const x0 = 490 - 160 * e;
  const xb = 440;
  const yb = xb < x0 ? 190 : 190 - (xb - x0) * slope;
  return (
    <svg viewBox="0 0 660 240" role="img" aria-label="مقارنة المستوى المائل الثابت بالإسفين المتحرك">
      <rect x="0" y="190" width="660" height="40" fill="url(#g-ground)" />
      <line x1="0" y1="190" x2="660" y2="190" stroke="#4f9570" strokeWidth="3" />
      <line x1="330" y1="20" x2="330" y2="230" stroke="#a6cdb2" strokeWidth="2" strokeDasharray="6 6" />
      {/* أ */}
      <polygon points="20,190 170,190 170,130" fill="url(#hatch)" stroke="#2f5f48" strokeWidth="2.500" strokeLinejoin="round" />
      <g transform={`translate(${xa} ${ya}) rotate(${-ang})`}>
        <Crate x={-18} y={-30} w={36} h={30} />
      </g>
      <Arrow x1={xa - 40} y1={ya + 4} x2={xa - 6} y2={ya - 8} color="sky" width={3.500} dashed />
      <rect x="50" y="26" width="220" height="30" rx="15" fill="#2f5f48" />
      <text x="160" y="46" textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff">مستوى مائل: هو الثابت</text>
      <text x="160" y="76" textAnchor="middle" fontSize="13" fill="#3b7859">الجسم هو الذي يتحرك على السطح</text>
      {/* ب */}
      <line x1="418" y1="100" x2="418" y2="190" stroke="#5d726a" strokeWidth="3" strokeDasharray="3 5" />
      <line x1="462" y1="100" x2="462" y2="190" stroke="#5d726a" strokeWidth="3" strokeDasharray="3 5" />
      <polygon points={`${x0},190 ${x0 + 150},190 ${x0 + 150},130`} fill="url(#g-metal)" stroke="#44574f" strokeWidth="2.500" strokeLinejoin="round" filter="url(#soft-shadow)" />
      <g transform={`translate(${xb} ${yb}) rotate(${xb < x0 ? 0 : -ang})`}>
        <Crate x={-18} y={-30} w={36} h={30} />
      </g>
      <Arrow x1={x0 + 120} y1={176} x2={x0 + 70} y2={176} color="effort" width={4.500} />
      <rect x="380" y="26" width="240" height="30" rx="15" fill="#d98a2b" />
      <text x="500" y="46" textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff">إسفين: مستوى مائل يتحرّك</text>
      <text x="500" y="76" textAnchor="middle" fontSize="13" fill="#9a5d0e">يدخل تحت الجسم ويرفعه أو يفصل أجزاءه</text>
    </svg>
  );
}

export default function Wedge({ no, total }: TabProps) {
  const [depth, setDepth] = useState(0);
  const pl = usePlayer(3400);
  const pa = usePlayer(3000);
  const D = pl.p > 0 ? pl.p * 100 : depth;

  const bs = 30;
  const bb = 80;
  const need = (b: number) => (TARGET * L) / b;

  return (
    <>
      <SectionHead
        no={no}
        total={total}
        icon={Triangle}
        title="الإسفين: المستوى المائل حين يتحرّك"
        lead="في المنحدر يتحرك الجسم فوق سطح مائل ثابت. أما الإسفين فهو مستوى مائل متحرك يدخل في المادة ويساعد على فصل أجزائها. نصل الفأس والإزميل مثالان."
        goals={["الفرق بين المنحدر والإسفين", "قراءة اتجاهات القوى والحركة", "أثر حدّة الإسفين"]}
      />

      <Card className="space-y-4">
        <H3 icon={Triangle}>الشكل نفسه… وظيفة مختلفة</H3>
        <Stage>
          <MovingIncline p={pa.p} />
        </Stage>
        <div className="flex flex-wrap items-center gap-2">
          <Btn onClick={pa.toggle} icon={pa.playing ? Pause : Play}>{pa.playing ? "إيقاف مؤقت" : pa.p >= 1 ? "أعد العرض" : "شغّل المقارنة"}</Btn>
          <Btn variant="ghost" icon={RotateCcw} onClick={pa.reset}>إعادة الضبط</Btn>
        </div>
        <P>
          لاحظ أن المثلث نفسه في الحالتين، وأن الصندوق يرتفع على سطحه المائل في الحالتين. الفرق في **من يتحرك**: ثابت في المنحدر، ومتحرك في الإسفين. لذلك نصفه بأنه «مستوى مائل متحرك».
        </P>
      </Card>

      <div className="grid items-start gap-6 lg:grid-cols-[1.9fr_1fr]">
        <Card className="space-y-4">
          <H3 icon={Axe}>مختبر الشقّ: إسفينان بحدّتين مختلفتين</H3>
          <Stage caption="المطلوب: شقّ بعرض محدّد">
            <svg viewBox="0 0 660 340" role="img" aria-label="إسفين رفيع وإسفين عريض يدخلان في جذعين متماثلين">
              <Log x0={-20} b={bs} d={D} name="إسفين حادّ (رفيع)" color="#2f5f48" />
              <Log x0={310} b={bb} d={D} name="إسفين عريض" color="#c4553f" />
            </svg>
          </Stage>
          <div className="flex flex-wrap items-center gap-3">
            <Legend items={["e", "r", "s"]} />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Btn onClick={pl.toggle} icon={pl.playing ? Pause : Play}>{pl.playing ? "إيقاف مؤقت" : pl.p >= 1 ? "أعد الدفع" : "ادفع الإسفينين"}</Btn>
            <Btn variant="ghost" icon={RotateCcw} onClick={() => { pl.reset(); setDepth(0); }}>إعادة الضبط</Btn>
          </div>
        </Card>

        <div className="space-y-6">
          <Card tone="soft">
            <H3>تحكّم يدوياً</H3>
            <Slider
              label="[[s:عمق دخول]] الإسفين في الخشب"
              value={Math.round(D)}
              min={0}
              max={100}
              step={1}
              unit="px"
              color="var(--color-sky)"
              onChange={(v) => {
                pl.reset();
                setDepth(v);
              }}
            />
            <p className="mt-1 text-sm leading-7 text-moss-700">
              الهدف: شقّ بعرض <M t={`${TARGET}\\,\\mathrm{px}`} /> على سطح الجذع. أي الإسفينين يحقّقه أولاً؟
            </p>
          </Card>
          <Card>
            <H3>النتيجة عند هذا العمق</H3>
            <div className="space-y-3 text-[0.95rem]">
              {[
                { n: "الحادّ", b: bs, c: "bg-moss-600" },
                { n: "العريض", b: bb, c: "bg-resist" },
              ].map((x) => {
                const gap = (x.b * D) / L;
                const ok = gap >= TARGET;
                return (
                  <div key={x.n} className={cn("rounded-2xl border p-3 transition", ok ? "border-moss-400 bg-moss-50" : "border-moss-200")}>
                    <div className="flex items-center justify-between font-bold">
                      <span>الإسفين {x.n}</span>
                      {ok && <span className="inline-flex items-center gap-1 text-sm text-moss-700"><Check size={15} /> بلغ الهدف</span>}
                    </div>
                    <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-moss-100">
                      <div className={cn("h-full rounded-full transition-all", x.c)} style={{ width: `${Math.min(100, (gap / TARGET) * 100)}%` }} />
                    </div>
                    <div className="mt-1.5 text-sm text-moss-700">
                      عرض الشق: <M t={`${fmt(gap, 1)}\\,\\mathrm{px}`} />
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      </div>

      <Card>
        <H3>اقرأ الأسهم بعناية</H3>
        <div className="grid gap-3 md:grid-cols-3">
          <div className="rounded-2xl border-2 border-effort/40 bg-effort-soft/60 p-4">
            <strong className="text-[#9a5d0e]">السهم البرتقالي ↓</strong>
            <p className="mt-1 text-[0.95rem] leading-7">قوة الدفع تدفع الإسفين <strong>إلى الداخل</strong> (إلى الأسفل).</p>
          </div>
          <div className="rounded-2xl border-2 border-sky/40 bg-sky-soft/60 p-4">
            <strong className="text-[#27597a]">الأسهم المتقطعة ↔</strong>
            <p className="mt-1 text-[0.95rem] leading-7">أجزاء الخشب تتباعد <strong>إلى الجانبين</strong>، وليس في جهة دخول الفأس.</p>
          </div>
          <div className="rounded-2xl border-2 border-resist/40 bg-resist-soft/60 p-4">
            <strong className="text-[#9c3a27]">الأسهم الحمراء ⇥</strong>
            <p className="mt-1 text-[0.95rem] leading-7">مقاومة الخشب <strong>تضغط على وجهي</strong> الإسفين نحو الداخل.</p>
          </div>
        </div>
        <Callout kind="mistake" title="سبب الأسهم الثلاثة">
          هذه الجهات المختلفة هي سبب حاجتنا إلى أسهم واضحة؛ فلا يصحّ أن نرسم سهماً واحداً يوحي بأن الخشب يتحرك في جهة دخول الفأس فقط.
        </Callout>
        <Predict
          q="إسفينان لهما الطول نفسه، أحدهما أرفع من الآخر. أيهما يحتاج قوة دفع أقل لشقّ الخشب نفسه؟"
          options={["الأرفع (الأحدّ) — مقابل دخول مسافة أطول", "الأعرض — مقابل دخول مسافة أقصر", "لا فرق بينهما إطلاقاً"]}
          correct={0}
          explain="الإسفين يقلّل قوة الجهد مقابل دخوله مسافة أطول. وكلما كان أحدّ كان التأثير أوضح — وهذا ما رأيته في المختبر: الحادّ يحتاج عمقاً أكبر لفتح الشق نفسه."
        />
        <Callout kind="book" title="من الدفتر">
          الإسفين: مستوى مائل متحرك، يُستخدم لشق الأجسام أو فصل أجزائها. ومن أمثلته: <strong>الإزميل ونصل الفأس</strong>. وعند استخدام الفأس لشق جذع شجرة تكون المقاومة كبيرة؛ فيساعد الإسفين، وفق التفسير المبسط في الدرس، على تقليل قوة الجهد مقابل دخوله مسافة أطول في الجذع.
        </Callout>
        <Callout kind="enrich">
          <p>في النموذج المثالي نقارن العمل: الجهد <M t="F" /> على طول الدخول <M t="\ell" /> يساوي مقاومة الخشب الجانبية <M t="R" /> على فتحة الشق <M t="b" /> (عرض الإسفين عند قاعدته):</p>
          <MB t={String.raw`F\,\ell=R\,b\;\Rightarrow\;\frac{F}{R}=\frac{b}{\ell}`} />
          <p>
            للإسفين الحادّ <M t={`\\frac{b}{\\ell}=\\frac{${bs}}{${L}}=${fmt(bs / L, 2)}`} /> وللعريض <M t={`\\frac{${bb}}{${L}}=${fmt(bb / L, 2)}`} />؛ أي إن الحادّ يحتاج جهداً نسبياً أقل، لكن مسافة دخوله لفتح شق بعرض <M t={`${TARGET}\\,\\mathrm{px}`} /> هي <M t={`${fmt(need(bs), 0)}\\,\\mathrm{px}`} /> مقابل <M t={`${fmt(need(bb), 0)}\\,\\mathrm{px}`} />. (لا نستنتج من الشكل وحده قيمة عددية للفائدة الآلية في الكتاب — هذا تبسيط إضافي.)
          </p>
        </Callout>
      </Card>
    </>
  );
}
