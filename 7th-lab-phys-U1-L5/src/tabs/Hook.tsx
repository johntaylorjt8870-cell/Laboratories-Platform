import { useState } from "react";
import { Pause, Play, RotateCcw, Wrench } from "lucide-react";
import { Arrow } from "@/components/Art";
import { M, SvgMath, fmt } from "@/components/Math";
import { Btn, Callout, Card, H3, Legend, P, Predict, SectionHead, Slider, Stage, Stat } from "@/components/ui";
import { ease, usePlayer } from "@/hooks/usePlayer";
import type { TabProps } from "./types";

const PX = 14; // بكسل لكل سنتيمتر
const PIVOT = { x: 250, y: 186 };
const DR = 2; // بعد نقطة تماس المفك مع الغطاء عن الارتكاز (cm)
const MAX_TILT = 16;

type Role = "e" | "r" | "f" | null;

export default function Hook({ no, total }: TabProps) {
  const [de, setDe] = useState(8);
  const [res, setRes] = useState(60);
  const [role, setRole] = useState<Role>(null);
  const pl = usePlayer(1800);
  const e = ease(pl.p);
  const th = MAX_TILT * e;
  const rad = (th * Math.PI) / 180;

  const effort = (res * DR) / de;
  const ma = res / effort;

  const hx = PIVOT.x + de * PX * Math.cos(rad);
  const hy = PIVOT.y + de * PX * Math.sin(rad);
  const tx = PIVOT.x - DR * PX * Math.cos(rad);
  const ty = PIVOT.y - DR * PX * Math.sin(rad);
  const lenE = 22 + effort * 1.05;
  const lenR = 22 + res * 1.05;
  const lidAngle = -((Math.asin((DR * PX * Math.sin(rad)) / 194) * 180) / Math.PI);

  const halo = (cx: number, cy: number, r: number, c: string) => (
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={c} strokeWidth="4" strokeDasharray="7 6" className="origin-center" style={{ transformOrigin: `${cx}px ${cy}px`, animation: "spin-slow 6s linear infinite" }} />
  );

  return (
    <>
      <SectionHead
        no={no}
        total={total}
        icon={Wrench}
        title="غطاء عنيد… وأداة صغيرة"
        lead="تحاول فتح غطاء علبة طلاء بيدك فلا ينجح الأمر، ثم تستعين بمفك يستند إلى حافة العلبة فينفتح بسهولة! لم يصبح الغطاء أخفّ، ولم تختفِ مقاومته — فما الذي تغيّر؟"
        goals={["تحديد قوة الجهد وقوة المقاومة", "اكتشاف دور نقطة الارتكاز", "تذوّق فكرة الآلة البسيطة"]}
      />

      <div className="grid items-start gap-6 lg:grid-cols-[1.55fr_1fr]">
        <Card className="space-y-4">
          <H3 icon={Wrench}>مختبر المفك والغطاء</H3>
          <Stage caption="رسم تخطيطي — مقطع جانبي">
            <svg viewBox="20 56 610 340" role="img" aria-label="مفك يستند إلى حافة علبة طلاء ويرفع غطاءها">
              {/* الطاولة */}
              <rect x="14" y="300" width="612" height="14" rx="5" fill="url(#g-wood)" />
              <rect x="14" y="300" width="612" height="14" rx="5" fill="url(#grain)" />

              {/* العلبة */}
              <rect x="56" y="182" width="194" height="118" rx="6" fill="url(#g-metal)" stroke="#7f938b" strokeWidth="2" />
              <rect x="56" y="206" width="194" height="36" fill="#4f9570" opacity=".95" />
              <rect x="56" y="206" width="194" height="36" fill="none" stroke="#2f5f48" strokeWidth="2" />
              <text x="128" y="231" textAnchor="middle" fontSize="17" fontWeight="700" fill="#f4f9f5">طلاء أخضر</text>
              <path d="M56 194 H250" stroke="#fff" strokeOpacity=".7" strokeWidth="3" />
              {/* شفة العلبة */}
              <rect x="238" y="180" width="16" height="8" rx="3" fill="#8fa39a" stroke="#5d726a" strokeWidth="1.5" />

              {/* الغطاء */}
              <g transform={`rotate(${lidAngle} 56 180)`}>
                <rect x="52" y="168" width="202" height="12" rx="4" fill="url(#g-metal-d)" stroke="#44574f" strokeWidth="2" />
                <rect x="140" y="160" width="26" height="8" rx="3" fill="#8fa39a" stroke="#44574f" strokeWidth="1.5" />
              </g>

              {/* المفك */}
              <g transform={`translate(${PIVOT.x} ${PIVOT.y}) rotate(${th})`}>
                <polygon points={`${-DR * PX - 4},-1 ${-DR * PX + 8},-4.5 ${-DR * PX + 8},4.5 ${-DR * PX - 4},3`} fill="#cfd8d4" stroke="#6d817a" strokeWidth="1.5" />
                <rect x={-DR * PX + 6} y="-3" width={150 + DR * PX} height="6" rx="3" fill="url(#g-metal)" stroke="#6d817a" strokeWidth="1.5" />
                <rect x="150" y="-10" width="160" height="20" rx="10" fill="url(#g-effort)" stroke="#8a5412" strokeWidth="2" />
                {[...Array(9)].map((_, i) => (
                  <line key={i} x1={166 + i * 16} y1="-7" x2={166 + i * 16} y2="7" stroke="#fff" strokeOpacity=".45" strokeWidth="2" strokeLinecap="round" />
                ))}
              </g>
              <circle cx={PIVOT.x} cy={PIVOT.y} r="6" fill="#1f6b66" stroke="#fff" strokeWidth="2.5" />

              {/* أسهم القوى */}
              <Arrow x1={tx} y1={ty - 12 - lenR} x2={tx} y2={ty - 10} color="resist" width={5} />
              <SvgMath x={tx - 6} y={ty - 22 - lenR} tex={`F_R=${fmt(res)}\\,\\mathrm{N}`} w={118} h={26} size={16} color="#9c3a27" anchor="end" bold />
              <Arrow x1={hx} y1={hy - 16 - lenE} x2={hx} y2={hy - 14} color="effort" width={5} />
              <SvgMath x={hx + 4} y={hy - 28 - lenE} tex={`F_E=${fmt(effort, 1)}\\,\\mathrm{N}`} w={118} h={26} size={16} color="#9a5d0e" anchor="start" bold />
              <circle cx={hx} cy={hy} r="9" fill="#e8b98f" stroke="#a8733f" strokeWidth="2" />

              {/* هالات التحديد */}
              {role === "f" && halo(PIVOT.x, PIVOT.y, 20, "#1f6b66")}
              {role === "r" && halo(tx, ty - 4, 24, "#c4553f")}
              {role === "e" && halo(hx, hy, 24, "#d98a2b")}

              {/* وسم الارتكاز */}
              <path d={`M${PIVOT.x - 5} ${PIVOT.y + 8} L214 256`} stroke="#1f6b66" strokeWidth="2" fill="none" strokeDasharray="4 3" />
              <rect x="70" y="256" width="160" height="28" rx="14" fill="#dcf0ee" stroke="#1f6b66" strokeWidth="1.5" />
              <text x="150" y="275" textAnchor="middle" fontSize="14" fontWeight="700" fill="#124440">حافة العلبة = الارتكاز</text>

              {/* خطوط الأبعاد */}
              {[222, PIVOT.x, PIVOT.x + de * PX].map((x, i) => (
                <line key={i} x1={x} y1={314} x2={x} y2={352} stroke="#3b7ea6" strokeWidth="1.5" strokeDasharray="4 4" opacity=".7" />
              ))}
              <line x1={222} y1={340} x2={PIVOT.x} y2={340} stroke="#3b7ea6" strokeWidth="3" markerStart="url(#ah-sky)" markerEnd="url(#ah-sky)" />
              <line x1={PIVOT.x} y1={340} x2={PIVOT.x + de * PX} y2={340} stroke="#3b7ea6" strokeWidth="3" markerStart="url(#ah-sky)" markerEnd="url(#ah-sky)" />
              <SvgMath x={214} y={368} tex={`d_R=${DR}\\,\\mathrm{cm}`} w={110} h={24} size={15} color="#27597a" anchor="end" bold />
              <SvgMath x={PIVOT.x + (de * PX) / 2 + 20} y={368} tex={`d_E=${fmt(de, 1)}\\,\\mathrm{cm}`} w={120} h={24} size={15} color="#27597a" bold />
            </svg>
          </Stage>
          <Legend items={["e", "r", "f", "s"]} />
          <div className="flex flex-wrap items-center gap-2">
            <Btn onClick={pl.toggle} icon={pl.playing ? Pause : Play}>
              {pl.playing ? "إيقاف مؤقت" : pl.p >= 1 ? "أعد الضغط على المقبض" : "اضغط على المقبض"}
            </Btn>
            <Btn variant="ghost" icon={RotateCcw} onClick={pl.reset}>
              إعادة الضبط
            </Btn>
            <span className="text-sm text-moss-700">ثم غيّر موضع اليد وأعد التجربة.</span>
          </div>
        </Card>

        <div className="space-y-6">
          <Card tone="soft">
            <H3>غيّر الموقف</H3>
            <Slider label="[[s:بُعد يدك]] عن حافة العلبة" value={de} min={2} max={20} step={0.5} decimals={1} unit="cm" color="var(--color-sky)" onChange={setDe} />
            <Slider label="[[r:مقاومة الغطاء]] للفتح" value={res} min={20} max={100} step={5} unit="N" color="var(--color-resist)" onChange={setRes} />
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <Stat tone="resist" label="قوة المقاومة" tex={`${fmt(res)}\\,\\mathrm{N}`} />
              <Stat tone="effort" label="قوة الجهد اللازمة" tex={`${fmt(effort, 1)}\\,\\mathrm{N}`} />
            </div>
            <div className="mt-2.5">
              <Stat tone="moss" label="الفائدة الآلية" tex={`\\dfrac{${fmt(res)}}{${fmt(effort, 1)}}=${fmt(ma, 1)}`} sub={ma > 1 ? "المقاومة أكبر من الجهد: صار الفتح أسهل" : "لا فائدة: الجهد يساوي المقاومة"} />
            </div>
          </Card>

          <Card>
            <H3>من يلعب أي دور؟</H3>
            <p className="mb-3 text-[0.95rem] text-moss-700">اضغط على كل دور لترى موضعه في الرسم:</p>
            <div className="grid gap-2">
              {(
                [
                  ["e", "قوة الجهد", "ضغط يدك على مقبض المفك", "bg-effort-soft ring-effort/50"],
                  ["r", "قوة المقاومة", "ما يقاوم به الغطاء فتحه", "bg-resist-soft ring-resist/50"],
                  ["f", "نقطة الارتكاز", "حافة العلبة التي يستند إليها المفك", "bg-fulcrum-soft ring-fulcrum/50"],
                ] as [Role, string, string, string][]
              ).map(([k, t, d, c]) => (
                <button
                  key={k}
                  type="button"
                  onMouseEnter={() => setRole(k)}
                  onFocus={() => setRole(k)}
                  onClick={() => setRole(role === k ? null : k)}
                  className={`rounded-xl px-3.5 py-2.5 text-start ring-1 transition ${c} ${role === k ? "ring-2 shadow-md" : "opacity-90 hover:opacity-100"}`}
                >
                  <div className="font-bold">{t}</div>
                  <div className="text-sm opacity-85">{d}</div>
                </button>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <Card>
        <H3>اقرأ ما رأيته</H3>
        <P>
          عندما كان بُعد يدك عن الحافة أكبر من بُعد طرف المفك، صارت قوة الجهد أصغر من قوة المقاومة. لم نغيّر الغطاء ولا مقاومته؛ غيّرنا **طريقة تأثير قوة اليد** عبر أداة تستند إلى نقطة ثابتة.
        </P>
        <P>
          هذه هي الفكرة الكبرى في الدرس: **الآلة البسيطة** أداة صلبة تُستعمل لأداء أعمال مختلفة وتسهيلها. وسنحدّد في كل آلة: أين الجهد؟ أين المقاومة؟ وماذا كسبنا؟
        </P>
        <Callout kind="tip" title="خيط للتأمل">
          جرّب أن تجعل بُعد اليد <M t="2\,\mathrm{cm}" /> فقط (مساوياً لبُعد طرف المفك). ماذا ستلاحظ في الجهد؟ سنعرف في «قانون الرافعة» لماذا يحدث ذلك بدقة.
        </Callout>
        <Predict
          q="أي وصف أدقّ لفائدة المفك في هذا الموقف؟"
          options={["يُزيل مقاومة الغطاء تماماً", "يغيّر طريقة تأثير قوة اليد ليساعد على الفتح", "يغيّر كتلة الغطاء"]}
          correct={1}
          explain="الأداة تنقل تأثير اليد وتساعد على التغلب على المقاومة؛ لا تُلغي المقاومة ولا تغيّر كتلة الغطاء."
        />
        <Callout kind="safe">
          هذا موقف افتراضي: لا تفتح علب الطلاء أو تستخدم مفكّات أو شفرات أو فؤوساً للتجربة. نفّذ الاستكشاف داخل المحاكاة، أو استخدم مسطرة وقطعة خفيفة بإشراف بالغ.
        </Callout>
      </Card>
    </>
  );
}
