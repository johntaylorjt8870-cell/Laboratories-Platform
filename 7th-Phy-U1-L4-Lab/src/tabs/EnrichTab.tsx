import { useState } from "react";
import { Play, RotateCcw, Rocket } from "lucide-react";
import { cn } from "@/utils/cn";
import { useAnimation } from "@/lib/hooks";
import { fmt, r, tex } from "@/lib/physics";
import { Arrow, Crate, Ground, SvgText, SvgVar } from "@/components/svgkit";
import { Btn, Callout, LabBox, LabSlider, M, MB, MiniCheck, N, Panel, RealLife, SectionTitle, Seg, SignBadge, Stat, TabIntro, type Sign } from "@/components/ui";

const EnrichBadge = () => <span className="rounded-full bg-sand-100 px-2.5 py-0.5 text-[12px] font-bold text-[#5a4413] ring-1 ring-sand-200">إثراء — خارج المنهاج</span>;

/* ─────────────────────────────────────────────
   1) القوة المائلة
   ───────────────────────────────────────────── */
function AngleLab() {
  const [F, setF] = useState(50);
  const [d, setD] = useState(6);
  const [th, setTh] = useState(40);
  const [p, setP] = useState(1);
  const [run, setRun] = useState(false);
  useAnimation(run, (dt) =>
    setP((v) => {
      const n = Math.min(1, v + dt / 2.2);
      if (n >= 1) setRun(false);
      return n;
    }),
  );
  const rad = (th * Math.PI) / 180;
  const c = Math.abs(Math.cos(rad)) < 1e-9 ? 0 : Math.cos(rad);
  const W = F * d * c;
  const sign: Sign = Math.abs(W) < 1e-9 ? "zero" : W > 0 ? "pos" : "neg";
  const col = sign === "pos" ? "#2e6c4e" : sign === "neg" ? "#d9604a" : "#6b7f86";

  const GY = 244;
  const bx = 190 + p * d * 38;
  const bw = 96;
  const bh = 58;
  const P: [number, number] = [bx + bw / 2, GY - bh / 2];
  const Lf = 46 + F * 1.1;
  const E: [number, number] = [P[0] + Lf * Math.cos(rad), P[1] - Lf * Math.sin(rad)];
  const arcR = 64;
  const arc = `M${P[0] + arcR} ${P[1]} A${arcR} ${arcR} 0 0 0 ${P[0] + arcR * Math.cos(rad)} ${P[1] - arcR * Math.sin(rad)}`;

  const presets = [
    { t: "🛷 مزلجة 15°", v: 15 },
    { t: "🧳 حقيبة سفر 30°", v: 30 },
    { t: "⬆️ حمل أفقي 90°", v: 90 },
    { t: "↩️ سحب للخلف 150°", v: 150 },
    { t: "🛑 فرملة 180°", v: 180 },
  ];

  return (
    <LabBox
      title="القوة المائلة: ماذا لو لم تكن القوة موازية للانتقال؟"
      actions={<EnrichBadge />}
      hint={
        <>
          الكتاب يتناول ثلاث حالات (موافق/معاكس/عمودي). هنا نرى الصورة الكاملة: يعمل فقط <b>المركّب الموازي للانتقال</b> <M>{r`F\cos\theta`}</M>.
        </>
      }
    >
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {presets.map((x) => (
            <Btn key={x.v} variant={th === x.v ? "primary" : "soft"} className="!min-h-9 !px-3 text-[13px]" onClick={() => (setTh(x.v), setP(1))}>
              {x.t}
            </Btn>
          ))}
        </div>
        <div className="overflow-hidden rounded-2xl border border-forest-100">
          <svg viewBox="0 0 800 300" className="ltr h-auto w-full" role="img" aria-label="قوة تؤثر بزاوية θ على صندوق ينتقل أفقياً؛ المركّبة الموازية تنجز العمل">
            <rect width="800" height="300" fill="url(#g-sky2)" />
            <Ground y={GY} depth={50} />
            {/* الصندوق الشبحي (البداية) */}
            <rect x={190} y={GY - bh} width={bw} height={bh} rx={7} fill="none" stroke="#2e6c4e" strokeWidth={2} strokeDasharray="6 6" opacity={0.5} />
            <Crate x={bx + bw / 2} y={GY} w={bw} h={bh} />
            {/* مرجع الانتقال */}
            <line x1={P[0]} y1={P[1]} x2={P[0] + 230} y2={P[1]} stroke="#14302a" strokeWidth={1.8} strokeDasharray="6 6" opacity={0.65} />
            <Arrow x1={190 + bw / 2} y1={GY + 26} x2={bx + bw / 2} y2={GY + 26} color="#14302a" w={3} head={11} />
            <SvgVar x={(190 + bx) / 2 + bw / 2} y={GY + 46} v="d" size={18} fill="#14302a" />
            {/* مركّبتا القوة */}
            {Math.abs(Lf * Math.sin(rad)) > 4 && <line x1={E[0]} y1={E[1]} x2={E[0]} y2={P[1]} stroke="#6b7f86" strokeWidth={2.2} strokeDasharray="5 5" />}
            {Math.abs(Lf * c) > 4 && <Arrow x1={P[0]} y1={P[1] + 10} x2={E[0]} y2={P[1] + 10} color={col} w={4} head={11} />}
            {/* القوة */}
            <Arrow x1={P[0]} y1={P[1]} x2={E[0]} y2={E[1]} color="#d9604a" w={5.5} />
            <circle cx={P[0]} cy={P[1]} r={5.5} fill="#fff" stroke="#14302a" strokeWidth={2.4} />
            <SvgVar x={E[0] + (c >= 0 ? 16 : -16)} y={E[1] - 8} v="F" size={23} fill="#d9604a" />
            <path d={arc} fill="none" stroke="#14302a" strokeWidth={2.4} />
            <SvgText x={P[0] + 80 * Math.cos(rad / 2) + 6} y={P[1] - 80 * Math.sin(rad / 2) + 6} size={17} fill="#14302a" math>
              θ
            </SvgText>
            <rect x={600} y={20} width={176} height={58} rx={16} fill="#fff" stroke={col} strokeWidth={2.4} />
            <text x={688} y={42} textAnchor="middle" fontSize={13} className="kx" fill="#4d6a60">
              F cos θ
            </text>
            <text x={688} y={67} textAnchor="middle" fontSize={22} className="kx" fill={col} fontWeight={700}>
              {fmt(F * c, 1)} N
            </text>
          </svg>
        </div>

        <div className="grid gap-3 lg:grid-cols-[1fr_1fr_1fr_auto]">
          <LabSlider label={<>القوة <M>F</M></>} value={F} min={10} max={100} step={5} onChange={(v) => (setF(v), setP(1))} tone="coral" readout={<N>{F} N</N>} />
          <LabSlider label={<>الانتقال <M>d</M></>} value={d} min={1} max={10} step={1} onChange={(v) => (setD(v), setP(1))} tone="lake" readout={<N>{d} m</N>} />
          <LabSlider label={<>الزاوية <M>\theta</M></>} value={th} min={0} max={180} step={5} onChange={(v) => (setTh(v), setP(1))} tone="sand" readout={<N>{th}°</N>} />
          <div className="flex items-stretch gap-2">
            <Btn onClick={() => (setP(0), setRun(true))}>
              <Play className="h-4 w-4" /> حرّك
            </Btn>
            <Btn variant="ghost" onClick={() => (setRun(false), setP(1))}>
              <RotateCcw className="h-4 w-4" />
            </Btn>
          </div>
        </div>

        <div className="grid items-center gap-3 rounded-2xl border border-forest-200 bg-forest-50/70 p-3 md:grid-cols-[1fr_auto] sm:p-4">
          <div>
            <MB>{r`W = F\,d\cos\theta = ${tex(F)} \times ${tex(d)} \times \cos ${th}^\circ = ${tex(F)} \times ${tex(d)} \times ${tex(c, 3)} = ${tex(W, 1)}\un{J}`}</MB>
            <div className="text-center text-[13.5px] text-muted">
              عند <M>{r`\theta = 0^\circ`}</M> نعود إلى <M>{r`W = F\,d`}</M>، وعند <M>{r`\theta = 90^\circ`}</M> يكون <M>{r`\cos\theta = 0`}</M> فالعمل معدوم.
            </div>
          </div>
          <div className="text-center">
            <SignBadge sign={sign} />
            <div className="mt-1.5 text-sm text-forest-800">
              <span className="kx">cos θ = {fmt(c, 3)}</span>
            </div>
          </div>
        </div>
      </div>
    </LabBox>
  );
}

/* ─────────────────────────────────────────────
   2) الكيلوواط ساعة
   ───────────────────────────────────────────── */
const APPLIANCES = [
  { id: "led", emoji: "💡", name: "مصباح LED", w: 9 },
  { id: "tv", emoji: "📺", name: "تلفاز", w: 100 },
  { id: "fridge", emoji: "🧊", name: "ثلاجة", w: 150 },
  { id: "wash", emoji: "🧺", name: "غسالة", w: 500 },
  { id: "kettle", emoji: "☕", name: "غلاية", w: 2000 },
  { id: "heater", emoji: "🔥", name: "مدفأة كهربائية", w: 2500 },
];

function KwhLab() {
  const [id, setId] = useState("kettle");
  const [h, setH] = useState(3);
  const a = APPLIANCES.find((x) => x.id === id)!;
  const Wh = a.w * h;
  const kwh = Wh / 1000;
  const J = a.w * h * 3600;
  const bags = J / 100;
  return (
    <LabBox title="الطاقة = الاستطاعة × الزمن: لماذا نقيس فاتورة الكهرباء بالكيلوواط ساعة؟" actions={<EnrichBadge />} hint="الاستطاعة معدّل العمل في الثانية؛ وإذا ضربناها في الزمن عدنا إلى العمل (الطاقة) المنجز.">
      <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr]">
        <div className="space-y-3">
          <Seg size="sm" value={id} onChange={setId} options={APPLIANCES.map((x) => ({ id: x.id, label: <><span className="text-lg leading-none">{x.emoji}</span> {x.name}</> }))} />
          <LabSlider label="مدة التشغيل t" value={h} min={0.5} max={24} step={0.5} onChange={setH} tone="sand" readout={<N>{fmt(h, 1)} h</N>} />
          <div className="grid grid-cols-3 gap-2">
            <Stat label="الاستطاعة" tone="coral">
              {a.w}<small className="text-sm"> W</small>
            </Stat>
            <Stat label="الطاقة" tone="forest">
              {fmt(kwh, 2)}<small className="text-sm"> kWh</small>
            </Stat>
            <Stat label="بالجول" tone="lake">
              {fmt(J / 1e6, 2)}<small className="text-sm"> MJ</small>
            </Stat>
          </div>
        </div>
        <div className="space-y-3">
          <div className="rounded-2xl border border-forest-200 bg-white p-2">
            <MB small>{r`E = P \times t = ${tex(a.w)}\un{W} \times ${tex(h, 1)}\un{h} = ${tex(Wh, 1)}\un{Wh} = ${tex(kwh, 3)}\un{kWh}`}</MB>
            <MB small>{r`1\un{kWh} = 1000\un{W} \times 3600\un{s} = 3\,600\,000\un{J}`}</MB>
            <MB small>{r`E = ${tex(kwh, 3)} \times 3\,600\,000 = ${tex(J, 0)}\un{J}`}</MB>
          </div>
          <Callout tone="sand" title="هل تعلم؟">
            هذه الطاقة تعادل رفع حقيبة <N>10 kg</N> مسافة متر واحد نحو <N>{fmt(bags, 0)}</N> مرة! لذلك نستعمل <b>الكيلوواط ساعة</b> بدل الجول في فاتورة الكهرباء.
          </Callout>
        </div>
      </div>
    </LabBox>
  );
}

/* ─────────────────────────────────────────────
   3) المستوى المائل: لا يوفّر العمل
   ───────────────────────────────────────────── */
function RampLab() {
  const WEIGHT = 100;
  const H = 1;
  const [Lr, setL] = useState(4);
  const [p, setP] = useState(0);
  const [run, setRun] = useState(false);
  useAnimation(run, (dt) =>
    setP((v) => {
      const n = Math.min(1, v + dt / 2.4);
      if (n >= 1) setRun(false);
      return n;
    }),
  );
  const b = Math.sqrt(Math.max(0, Lr * Lr - H * H));
  const alpha = Math.asin(H / Lr);
  const F = (WEIGHT * H) / Lr;
  const Wk = F * Lr;

  const GY = 262;
  const x0 = 70;
  const k = Math.min(112, 640 / Math.max(b, 0.5)); // بكسل لكل متر (نفس المقياس للارتفاع والقاعدة والوتر)
  const hpx = H * k;
  const bpx = b * k;
  const top = [x0 + bpx, GY - hpx];
  const adeg = (alpha * 180) / Math.PI;
  const cxp = x0 + bpx * p;
  const cyp = GY - hpx * p;

  const bars = [
    { k: "القوة F", v: F / 100, t: `${fmt(F, 1)} N`, c: "from-coral-300 to-coral-500" },
    { k: "طول المسار L", v: Lr / 8, t: `${fmt(Lr, 1)} m`, c: "from-lake-300 to-lake-600" },
    { k: "العمل W", v: Wk / 100, t: `${fmt(Wk, 0)} J`, c: "from-forest-300 to-forest-700" },
  ];
  return (
    <LabBox title="المستوى المائل: نقصان القوة بزيادة المسافة" actions={<EnrichBadge />} hint="نرفع حمولة وزنها 100 N إلى ارتفاع 1 m. كلما طال المستوى المائل قلّت القوة اللازمة (بإهمال الاحتكاك) لكنّ العمل لا يتغيّر! تمهيد للآلات البسيطة.">
      <div className="space-y-4">
        <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <div className="overflow-hidden rounded-2xl border border-forest-100">
            <svg viewBox="0 0 800 300" className="ltr h-auto w-full" role="img" aria-label="مستوى مائل بارتفاع ثابت وطول متغيّر يرفع حمولة">
              <rect width="800" height="300" fill="url(#g-sky2)" />
              <Ground y={GY} depth={40} />
              <polygon points={`${x0},${GY} ${x0 + bpx},${GY} ${top[0]},${top[1]}`} fill="#d6c49c" stroke="#98702a" strokeWidth={3} strokeLinejoin="round" />
              <polygon points={`${x0},${GY} ${x0 + bpx},${GY} ${top[0]},${top[1]}`} fill="url(#p-hatch)" />
              {/* مسار الرفع المباشر */}
              <line x1={x0 + bpx + 60} y1={GY} x2={x0 + bpx + 60} y2={GY - hpx} stroke="#2e6c4e" strokeWidth={2.4} strokeDasharray="5 5" />
              <rect x={x0 + bpx + 70} y={GY - hpx / 2 - 12} width={80} height={24} rx={12} fill="#fff" stroke="#2e6c4e" />
              <text x={x0 + bpx + 110} y={GY - hpx / 2 + 5} textAnchor="middle" fontSize={13} className="kx" fill="#2e6c4e" fontWeight={600}>
                h = 1 m
              </text>
              {/* مسمّى الطول بمحاذاة الوتر */}
              <g transform={`rotate(${-adeg} ${x0} ${GY})`}>
                <text x={(Lr * k) / 2} y={30} textAnchor="middle" fontSize={14} className="kx" fill="#8f6a22" fontWeight={700}>
                  L = {fmt(Lr, 1)} m
                </text>
              </g>
              {/* الصندوق والقوة الموازية للمنحدر */}
              <g transform={`translate(${cxp} ${cyp}) rotate(${-adeg})`}>
                <Crate x={0} y={0} w={54} h={42} label={<>100</>} labelSize={13} />
                <Arrow x1={-6} y1={-62} x2={30 + F * 0.6} y2={-62} color="#d9604a" w={5} />
                <SvgVar x={12 + F * 0.3} y={-72} v="F" size={21} fill="#d9604a" />
              </g>
              <text x={x0 + bpx / 2} y={GY + 28} textAnchor="middle" fontSize={13} className="kx" fill="#4d6a60">
                {fmt(b, 1)} m
              </text>
            </svg>
          </div>
          <div className="space-y-3">
            <LabSlider label={<>طول المستوى <M>L</M></>} value={Lr} min={1.5} max={8} step={0.5} onChange={(v) => (setL(v), setP(0), setRun(false))} tone="lake" readout={<N>{fmt(Lr, 1)} m</N>} />
            <div className="flex gap-2">
              <Btn onClick={() => (setP(0), setRun(true))}>
                <Play className="h-4 w-4" /> ارفع الحمولة
              </Btn>
              <Btn variant="ghost" onClick={() => (setRun(false), setP(0))}>
                <RotateCcw className="h-4 w-4" />
              </Btn>
            </div>
            <div className="space-y-2 rounded-2xl border border-forest-200 bg-white p-3">
              {bars.map((x) => (
                <div key={x.k}>
                  <div className="flex justify-between text-[13.5px] font-semibold text-forest-900">
                    <span>{x.k}</span>
                    <N>{x.t}</N>
                  </div>
                  <div dir="ltr" className="h-3.5 overflow-hidden rounded-full bg-forest-100">
                    <div className={cn("h-full rounded-full bg-gradient-to-r transition-all duration-300", x.c)} style={{ width: `${Math.max(3, x.v * 100)}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-forest-200 bg-forest-50/70 p-2">
          <MB small>{r`F = \dfrac{W}{L} = \dfrac{100}{${tex(Lr, 1)}} = ${tex(F, 1)}\un{N}\qquad W = F\,L = ${tex(F, 1)} \times ${tex(Lr, 1)} = ${tex(Wk, 0)}\un{J}`}</MB>
        </div>
        <Callout tone="forest" icon="idea" title="القاعدة الذهبية للآلات">
          الآلة البسيطة تغيّر <b>القوة</b> و<b>المسافة</b> لكنها لا تُنقص <b>العمل</b>؛ ما نوفّره من القوة ندفعه من المسافة. (ولو وجد احتكاك لازداد العمل قليلاً.)
        </Callout>
      </div>
    </LabBox>
  );
}

export default function EnrichTab() {
  return (
    <div className="space-y-6">
      <TabIntro
        no={7}
        title="إثراء: ما وراء الدرس"
        lead="ثلاثة اكتشافات تتجاوز كتاب الصف السابع لكنها تنبثق منه مباشرة: **القوة المائلة**، و**الكيلوواط ساعة** في فاتورة الكهرباء، و**المستوى المائل** الذي لا يوفّر العمل."
        chips={["$W=F\\,d\\cos\\theta$", "$E=P\\,t$", "$F\\,L = W$"]}
      />
      <Panel className="!p-3 sm:!p-4">
        <SectionTitle icon={<Rocket className="h-5 w-5" />} className="mb-0" sub="لا تُطلب هذه المعلومات في الامتحان، لكنها تعمّق فهمك.">
          للفضوليين والمتفوقين
        </SectionTitle>
      </Panel>
      <AngleLab />
      <KwhLab />
      <RampLab />

      <RealLife
        title="تطبيقات الإثراء"
        items={[
          { emoji: "🧳", title: "حقيبة السفر ذات المقبض", text: "تسحبها بزاوية فتعمل مركّبة القوة الأفقية فقط؛ كلما أمسكت المقبض أكثر أفقية زاد العمل المفيد.", math: r`W = F\,d\cos\theta` },
          { emoji: "♿", title: "منحدر الكراسي المتحركة", text: "المنحدر الطويل يجعل الصعود أسهل (قوة أقل) لكنه أطول مسافةً؛ العمل نفسه تقريباً." },
          { emoji: "🔌", title: "فاتورة الكهرباء", text: "تقيس الشركة الطاقة بالكيلوواط ساعة: $1\\,\\text{kWh}=3.6\\times10^{6}\\,\\text{J}$." },
        ]}
      />

      <MiniCheck
        id="enrich"
        question="ترفع حمولة بمستوى مائل أملس (بلا احتكاك) بدلاً من رفعها رأسياً. ماذا يحدث للعمل المنجز؟"
        options={["يزداد كثيراً", "ينقص كثيراً", "يبقى ثابتاً تقريباً؛ تقلّ القوة وتزداد المسافة"]}
        correct={2}
        explain="$W=F\,L$: إذا طال المسار $L$ قلّت القوة $F$ بالنسبة نفسها فيبقى حاصل الضرب (العمل) ثابتاً."
      />
    </div>
  );
}

