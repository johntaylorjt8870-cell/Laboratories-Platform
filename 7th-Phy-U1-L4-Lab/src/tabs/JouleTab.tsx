import { useState } from "react";
import { Droplets, History, Play, RotateCcw, Sparkles } from "lucide-react";
import { cn } from "@/utils/cn";
import { useAnimation } from "@/lib/hooks";
import { fmt, G, r, tex } from "@/lib/physics";
import { Arrow, Ground, SvgText, SvgVar, Worker } from "@/components/svgkit";
import { Btn, Callout, LabBox, LabSlider, M, MB, MiniCheck, N, Panel, R, RealLife, SectionTitle, Seg, Stat, TabIntro } from "@/components/ui";

/* ───────── المختبر: ما الذي يساوي جولاً؟ ───────── */
const OBJECTS = [
  { id: "pen", emoji: "🖊️", name: "قلم", m: 0.02 },
  { id: "apple", emoji: "🍎", name: "تفاحة", m: 0.1 },
  { id: "book", emoji: "📘", name: "كتاب", m: 0.5 },
  { id: "bottle", emoji: "🧴", name: "زجاجة ماء", m: 1.5 },
  { id: "bag", emoji: "🎒", name: "حقيبة", m: 5 },
  { id: "melon", emoji: "🍉", name: "بطيخة", m: 8 },
];

function LiftOne({ emoji, m, h }: { emoji: string; m: number; h: number }) {
  const GY = 262;
  const handRel = -56 - h * 24;
  const F = m * G;
  const objY = GY + handRel - 10;
  const fs = 30 + Math.min(m, 8) * 2.2;
  const zeroY = GY - 56;
  return (
    <svg viewBox="0 0 520 300" className="ltr h-auto w-full rounded-2xl" role="img" aria-label="شخص يرفع جسماً إلى ارتفاع h بقوة تساوي وزنه">
      <rect width="520" height="300" fill="url(#g-sky2)" />
      <Ground y={GY} depth={40} />
      {/* مسطرة */}
      <g>
        <line x1={370} y1={zeroY} x2={370} y2={zeroY - 3 * 24} stroke="#4d6a60" strokeWidth={1.8} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <line x1={370} y1={zeroY - i * 24} x2={382} y2={zeroY - i * 24} stroke="#4d6a60" strokeWidth={1.6} />
            <text x={392} y={zeroY - i * 24 + 4} fontSize={12} className="kx" fill="#4d6a60">
              {i} m
            </text>
          </g>
        ))}
      </g>
      <line x1={226} y1={zeroY} x2={366} y2={zeroY} stroke="#98702a" strokeWidth={1.8} strokeDasharray="5 5" />
      <line x1={226} y1={GY + handRel} x2={366} y2={GY + handRel} stroke="#2e6c4e" strokeWidth={2} strokeDasharray="5 5" />
      {h > 0.04 && (
        <g>
          <Arrow x1={346} y1={zeroY} x2={346} y2={GY + handRel} color="#2e6c4e" w={3.4} head={10} />
          <rect x={288} y={(zeroY + GY + handRel) / 2 - 11} width={50} height={22} rx={11} fill="#fff" stroke="#2e6c4e" strokeWidth={1.4} />
          <text x={313} y={(zeroY + GY + handRel) / 2 + 5} textAnchor="middle" fontSize={13} className="kx" fill="#2e6c4e" fontWeight={600}>
            {fmt(h, 1)} m
          </text>
        </g>
      )}
      <Worker x={170} y={GY} lean={0.35} hand={[44, handRel]} s={1.02} />
      <text x={226} y={objY + fs * 0.35} textAnchor="middle" fontSize={fs}>
        {emoji}
      </text>
      <Arrow x1={226} y1={objY - fs * 0.6} x2={226} y2={objY - fs * 0.6 - (24 + Math.min(F, 80) * 0.7)} color="#d9604a" w={5} />
      <SvgVar x={246} y={objY - fs * 0.6 - 18} v="F" size={21} fill="#d9604a" anchor="start" />
    </svg>
  );
}

function OneJoule() {
  const [id, setId] = useState("apple");
  const [h, setH] = useState(1);
  const o = OBJECTS.find((x) => x.id === id)!;
  const F = o.m * G;
  const W = F * h;
  const exact = Math.abs(W - 1) < 0.051;
  const ndNeeded = F > 0 ? 1 / F : 0;
  return (
    <LabBox
      title="ما الذي يساوي جولاً واحداً؟"
      hint={
        <>
          اختر جسماً وارفعه ارتفاعاً معيناً. التحدّي: اضبط الارتفاع ليصبح العمل <M>{"1\\,\\text{J}"}</M> تماماً!
        </>
      }
    >
      <div className="space-y-4">
        <Seg
          size="sm"
          value={id}
          onChange={(v) => setId(v)}
          options={OBJECTS.map((x) => ({ id: x.id, label: <><span className="text-lg leading-none">{x.emoji}</span> {x.name}</> }))}
        />
        <div className="grid gap-4 lg:grid-cols-[1.25fr_1fr]">
          <div className="overflow-hidden rounded-2xl border border-forest-100">
            <LiftOne emoji={o.emoji} m={o.m} h={h} />
          </div>
          <div className="space-y-3">
            <LabSlider label="ارتفاع الرفع d" value={h} min={0} max={3} step={0.1} onChange={setH} tone="lake" readout={<N>{fmt(h, 1)} m</N>} />
            <div className="grid grid-cols-2 gap-3">
              <Stat label={`وزن ${o.name} (القوة F)`} tone="coral">
                {fmt(F, 2)} <small className="text-base">N</small>
              </Stat>
              <Stat label="العمل المنجز W" tone={exact ? "forest" : "sand"}>
                {fmt(W, 2)} <small className="text-base">J</small>
              </Stat>
            </div>
            <div className="rounded-2xl border border-forest-200 bg-white p-2">
              <MB small>{r`W = F\,d = m\,g\,d = ${tex(o.m, 2)} \times ${G} \times ${tex(h, 1)} = ${tex(W, 2)}\un{J}`}</MB>
            </div>
            {exact ? (
              <Callout tone="forest" title="✨ جول واحد!" icon="none" className="anim-pop">
                رفعتَ {o.name} بوزن <N>{fmt(F, 2)}</N> نيوتن مسافة <N>{fmt(h, 1)}</N> متر: هذا بالضبط <b>جول واحد</b>.
              </Callout>
            ) : (
              <Callout tone="lake" icon="info" title="للوصول إلى جول واحد">
                {F > 0 ? (
                  <>
                    تحتاج ارتفاعاً قدره <M>{r`d = \dfrac{1}{${tex(F, 2)}} = ${tex(ndNeeded, 2)}\un{m}`}</M>
                    {ndNeeded > 3 && " (أعلى من حدّ المنزلق، جرّب جسماً أثقل)."}
                  </>
                ) : null}
              </Callout>
            )}
          </div>
        </div>
      </div>
    </LabBox>
  );
}

/* ───────── سُلّم الجول ───────── */
const LADDER = [
  { emoji: "🖊️", text: "رفع قلم (20 g) نصف متر", m: 0.02, h: 0.5 },
  { emoji: "🍎", text: "رفع تفاحة (100 g) متراً واحداً", m: 0.1, h: 1 },
  { emoji: "🧴", text: "رفع زجاجة ماء (1 kg) متراً واحداً", m: 1, h: 1 },
  { emoji: "🎒", text: "رفع حقيبة (10 kg) متراً واحداً", m: 10, h: 1 },
  { emoji: "🧱", text: "رفع كيس إسمنت (50 kg) مترين", m: 50, h: 2 },
  { emoji: "🪜", text: "صعود شخص (70 kg) خمسة طوابق (15 m)", m: 70, h: 15 },
  { emoji: "🏗️", text: "رافعة تحمل سيارة (1000 kg) 100 m", m: 1000, h: 100 },
];

function Ladder() {
  const [sel, setSel] = useState(1);
  const rows = LADDER.map((l) => ({ ...l, W: l.m * G * l.h }));
  const pct = (W: number) => ((Math.log10(W) + 2.2) / (6.2 + 2.2)) * 100;
  const cur = rows[sel];
  return (
    <Panel>
      <SectionTitle icon={<Sparkles className="h-5 w-5" />} sub="الجول وحدة صغيرة؛ انظر كيف تكبر الأعمال في حياتنا (المقياس لوغاريتمي: كل درجة تعني ×10 تقريباً).">
        سُلّم الجول
      </SectionTitle>
      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <ul className="space-y-2">
          {rows.map((l, i) => (
            <li key={i}>
              <button
                type="button"
                onClick={() => setSel(i)}
                aria-pressed={sel === i}
                className={cn("w-full cursor-pointer rounded-2xl border p-2.5 text-start transition", sel === i ? "border-forest-500 bg-forest-50 shadow-sm" : "border-forest-100 bg-white hover:bg-forest-50/60")}
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-xl ring-1 ring-forest-100">{l.emoji}</span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[14.5px] font-semibold leading-6 text-forest-950"><R t={l.text} /></div>
                    <div dir="ltr" className="mt-1 h-2.5 overflow-hidden rounded-full bg-forest-100">
                      <div className="h-full rounded-full bg-gradient-to-r from-forest-300 to-forest-600" style={{ width: `${Math.max(3, pct(l.W))}%` }} />
                    </div>
                  </div>
                  <span className="kx w-24 shrink-0 text-end text-[15px] font-bold text-forest-800">{fmt(l.W, 1)} J</span>
                </div>
              </button>
            </li>
          ))}
        </ul>
        <div className="rounded-2xl border border-sand-200 bg-sand-50 p-4">
          <div className="flex items-center gap-3">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-3xl ring-1 ring-sand-200">{cur.emoji}</span>
            <div className="font-bold leading-7 text-[#5a4413]"><R t={cur.text} /></div>
          </div>
          <div className="mt-3 space-y-1 text-[15px] text-[#5a4413]">
            <MB small>{r`F = m\,g = ${tex(cur.m, 2)} \times ${G} = ${tex(cur.m * G, 1)}\un{N}`}</MB>
            <MB small>{r`W = F\,d = ${tex(cur.m * G, 1)} \times ${tex(cur.h, 1)} = ${tex(cur.W, 1)}\un{J}`}</MB>
          </div>
          <p className="mt-2 text-[14px] leading-7 text-[#5a4413]">
            هذا يعادل <N>{fmt(cur.W / 1, 0)}</N> مرة «رفع تفاحة متراً»! وبالكيلوجول: <N>{fmt(cur.W / 1000, 3)} kJ</N>.
          </p>
        </div>
      </div>
    </Panel>
  );
}

/* ───────── تجربة جول ───────── */
const WEIGHT_N = 20;
const FALL_M = 2;
const WATER_KG = 0.5;
const C_WATER = 4180;
const EACH_J = WEIGHT_N * FALL_M;

function Paddle() {
  const [s, setS] = useState({ fall: -1, drops: 0, angle: 0 });
  useAnimation(s.fall >= 0 || s.angle % 360 !== 0, (dt) => {
    setS((o) => {
      if (o.fall < 0) return o;
      let f = o.fall + dt / 0.85;
      let drops = o.drops;
      if (f >= 1) {
        drops += 1;
        f = -1;
      }
      return { fall: f, drops, angle: o.angle + dt * 460 };
    });
  });
  const total = s.drops * EACH_J;
  const dT = total / (WATER_KG * C_WATER);
  const wy = 100 + (s.fall < 0 ? 0 : s.fall) * 130;
  const a = (s.angle * Math.PI) / 180;
  const hg = Math.min(dT / 2, 1) * 150;
  const tick = [20, 20.5, 21, 21.5, 22];
  const busy = s.fall >= 0;
  return (
    <LabBox title="تجربة جول: العمل الميكانيكي يسخّن الماء" hint="أسقط الثقل مرة أو عدة مرات: كل سقطة تنجز عملاً يدير المروحة داخل الماء فتحوّله إلى حرارة. (نموذج مثالي بلا ضياع.)">
      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <div className="overflow-hidden rounded-2xl border border-forest-100">
          <svg viewBox="0 0 520 300" className="ltr h-auto w-full" role="img" aria-label="جهاز جول: ثقل يسقط فيدير مروحة داخل ماء فترتفع درجة حرارته">
            <rect width="520" height="300" fill="url(#g-sky2)" />
            <Ground y={270} depth={30} />
            {/* بكرة */}
            <rect x={96} y={56} width={8} height={30} fill="#98a8a1" />
            <circle cx={104} cy={76} r={17} fill="url(#g-metal)" stroke="#6b7f86" strokeWidth={2.4} />
            <circle cx={104} cy={76} r={4} fill="#6b7f86" />
            <line x1={87} y1={76} x2={87} y2={wy} stroke="#34505c" strokeWidth={2.6} />
            <line x1={104} y1={59} x2={300} y2={59} stroke="#34505c" strokeWidth={2.6} />
            <path d="M104 59 A17 17 0 0 0 87 76" fill="none" stroke="#34505c" strokeWidth={2.6} />
            {/* الثقل */}
            <g transform={`translate(87 ${wy})`}>
              <rect x={-20} y={0} width={40} height={44} rx={7} fill="url(#g-crate-heavy)" stroke="#3d4a50" strokeWidth={2.2} filter="url(#f-soft)" />
              <text x={0} y={29} textAnchor="middle" fontSize={15} className="kx" fill="#fff" fontWeight={700}>
                {WEIGHT_N} N
              </text>
            </g>
            {/* المحور والأسطوانة */}
            <rect x={284} y={52} width={32} height={14} rx={4} fill="#6b7f86" />
            <rect x={296} y={66} width={8} height={170} fill="url(#g-metal)" stroke="#6b7f86" strokeWidth={1.6} />
            {/* وعاء الماء */}
            <rect x={206} y={150} width={188} height={120} rx={14} fill="url(#g-water)" opacity={0.92} />
            <rect x={206} y={150} width={188} height={120} rx={14} fill="none" stroke="#7aa9bb" strokeWidth={3.4} />
            <path d="M210 158 Q250 148 300 158 T390 156" stroke="#fff" strokeWidth={2.4} fill="none" opacity={0.55} />
            {/* الريش (تدور بالتبديل عرضياً) */}
            {[198, 236].map((y, i) => {
              const wdt = 64 * Math.abs(Math.cos(a + i * 1.2)) + 6;
              return <rect key={y} x={300 - wdt / 2} y={y} width={wdt} height={9} rx={3} fill="#e8b94a" stroke="#98702a" strokeWidth={1.6} />;
            })}
            {/* ميزان حرارة */}
            <g transform="translate(450 0)">
              <rect x={-9} y={64} width={18} height={178} rx={9} fill="#fff" stroke="#6b7f86" strokeWidth={2.4} />
              <circle cx={0} cy={252} r={16} fill="#fff" stroke="#6b7f86" strokeWidth={2.4} />
              <rect x={-4.5} y={238 - hg} width={9} height={hg + 6} rx={4.5} fill="#d9604a" />
              <circle cx={0} cy={252} r={11} fill="#d9604a" />
              {tick.map((t, i) => (
                <g key={t}>
                  <line x1={11} y1={238 - i * 37.5} x2={20} y2={238 - i * 37.5} stroke="#4d6a60" strokeWidth={1.6} />
                  <text x={25} y={238 - i * 37.5 + 4} fontSize={12} className="kx" fill="#4d6a60">
                    {t}
                  </text>
                </g>
              ))}
              <text x={0} y={50} textAnchor="middle" fontSize={13} className="kx" fill="#14302a" fontWeight={600}>
                °C
              </text>
            </g>
            <SvgText x={300} y={290} size={13} fill="#4d6a60">
              الماء + مروحة
            </SvgText>
          </svg>
        </div>

        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <Stat label="عدد السقطات" tone="lake">
              {s.drops}
            </Stat>
            <Stat label="العمل الكلي W" tone="forest">
              {fmt(total, 0)} <small className="text-base">J</small>
            </Stat>
            <Stat label="ارتفاع الحرارة ΔT" tone="coral">
              {fmt(dT, 3)} <small className="text-base">°C</small>
            </Stat>
            <Stat label="درجة الماء" tone="sand">
              {fmt(20 + dT, 2)} <small className="text-base">°C</small>
            </Stat>
          </div>
          <div className="flex flex-wrap gap-2">
            <Btn onClick={() => !busy && setS((o) => ({ ...o, fall: 0 }))} disabled={busy}>
              <Play className="h-4 w-4" /> أسقط الثقل
            </Btn>
            <Btn variant="soft" onClick={() => setS((o) => ({ ...o, drops: o.drops + 10, angle: o.angle + 720 }))}>
              +10 سقطات
            </Btn>
            <Btn variant="soft" onClick={() => setS((o) => ({ ...o, drops: o.drops + 100, angle: o.angle + 1440 }))}>
              +100
            </Btn>
            <Btn variant="ghost" onClick={() => setS({ fall: -1, drops: 0, angle: 0 })}>
              <RotateCcw className="h-4 w-4" />
            </Btn>
          </div>
          <div className="rounded-2xl border border-forest-200 bg-white p-2">
            <div className="px-2 pt-1 text-center text-[13px] font-semibold text-forest-800">عمل السقطة الواحدة</div>
            <MB small>{r`W = F\,d = ${WEIGHT_N} \times ${FALL_M} = ${EACH_J}\un{J}`}</MB>
            <MB small>{r`\Delta T = \dfrac{W}{m\,c} = \dfrac{${tex(total, 0)}}{${WATER_KG} \times ${C_WATER}} = ${tex(dT, 3)}\,{}^{\circ}\text{C}`}</MB>
          </div>
          <p className="text-[13.5px] leading-7 text-muted">
            كتلة الماء <N>0.5 kg</N>، والحرارة النوعية للماء <N>4180 J/(kg·°C)</N>. لاحظ كم نحتاج من الجولات لنرفع حرارة الماء درجة واحدة: هكذا برهن جول أن العمل والحرارة وجهان لطاقة واحدة.
          </p>
        </div>
      </div>
    </LabBox>
  );
}

export default function JouleTab() {
  return (
    <div className="space-y-6">
      <TabIntro
        no={4}
        title="الجول: وحدة العمل"
        lead="الجول هو عمل قوة مقدارها **نيوتن واحد** عندما تنتقل نقطة تأثيرها **متراً واحداً** في اتجاه القوة. وزن تفاحة صغيرة تقريباً نيوتن واحد، فرفعها متراً يعادل جولاً."
        formula={"1\\,\\text{J} = 1\\,\\text{N} \\times 1\\,\\text{m}"}
        chips={["الرمز: $\\text{J}$", "تكريماً لجيمس جول", "تُقاس به الطاقة أيضاً"]}
      />

      <OneJoule />
      <Ladder />
      <Paddle />

      <Panel className="bg-gradient-to-br from-sand-50 to-white">
        <SectionTitle icon={<History className="h-5 w-5" />} sub="إثراء من الكتاب (ص 44)">
          جيمس بريسكوت جول (1818 – 1889)
        </SectionTitle>
        <div className="grid items-center gap-5 md:grid-cols-[1fr_1.2fr]">
          <div className="relative px-2 py-6">
            <div className="absolute inset-x-2 top-1/2 h-1 -translate-y-1/2 rounded-full bg-gradient-to-l from-forest-300 via-sand-300 to-forest-600" />
            <div className="relative flex justify-between">
              {[
                { y: "1818", t: "الولادة في إنجلترا" },
                { y: "1840s", t: "تجارب الحرارة والعمل" },
                { y: "1889", t: "الوفاة" },
              ].map((e) => (
                <div key={e.y} className="flex w-24 flex-col items-center text-center">
                  <span className="kx mb-1 rounded-full bg-white px-3 py-0.5 text-sm font-bold text-forest-800 ring-2 ring-forest-300">{e.y}</span>
                  <span className="h-3 w-3 rounded-full border-2 border-white bg-forest-600 shadow" />
                  <span className="mt-2 text-[12.5px] leading-5 text-muted">{e.t}</span>
                </div>
              ))}
            </div>
          </div>
          <ul className="space-y-2 text-[15px] leading-8 text-forest-900">
            <li className="flex gap-2"><Droplets className="mt-2 h-4 w-4 shrink-0 text-lake-500" /><span> فيزيائي إنجليزي اشتهر بتجاربه في الحرارة، وبيّن أن الطاقة الميكانيكية والكهربائية والحرارية تتحوّل بعضها إلى بعض.</span></li>
            <li className="flex gap-2"><Droplets className="mt-2 h-4 w-4 shrink-0 text-lake-500" /><span> لذلك نُسبت إليه وحدة العمل والطاقة: <b>الجول</b>.</span></li>
            <li className="flex gap-2"><Droplets className="mt-2 h-4 w-4 shrink-0 text-lake-500" /><span> لم يتلقَّ تدريباً أكاديمياً ولم يشغل وظيفة أكاديمية، وعمل مع علماء كبار منهم جون دالتون ولورد كلفن.</span></li>
          </ul>
        </div>
      </Panel>

      <RealLife
        items={[
          { emoji: "🍎", title: "تفاحة ومتر واحد", text: "وزنها تقريباً $1\\,\\text{N}$؛ رفعها $1\\,\\text{m}$ يعني $1\\,\\text{J}$." },
          { emoji: "💡", title: "مصباح 10 واط", text: "يحوّل $10\\,\\text{J}$ من الطاقة الكهربائية كل ثانية إلى ضوء وحرارة — وهذا تمهيد للاستطاعة." },
          { emoji: "🍬", title: "السعر الحراري", text: "الطاقة تُقاس أيضاً بالسعر: $1\\,\\text{cal} \\approx 4.18\\,\\text{J}$، فكل ما نأكله يُقاس في النهاية بالجول.", math: "1\\,\\text{cal} \\approx 4.18\\,\\text{J}" },
        ]}
      />

      <MiniCheck
        id="joule"
        question="أي العلاقات الآتية تعرّف الجول؟"
        options={["$1\\,\\text{J}=1\\,\\text{N}\\times 1\\,\\text{m}$", "$1\\,\\text{J}=1\\,\\text{N}\\times 1\\,\\text{s}$", "$1\\,\\text{J}=1\\,\\text{kg}\\times 1\\,\\text{m}$", "$1\\,\\text{J}=1\\,\\text{N}\\div 1\\,\\text{m}$"]}
        correct={0}
        explain="الجول = نيوتن × متر، أي عمل قوة $1\,\text{N}$ تنقل نقطة تأثيرها $1\,\text{m}$ في اتجاهها."
      />
    </div>
  );
}
