import { useState } from "react";
import { ArrowLeft, ArrowRight, Eye, Play, RotateCcw } from "lucide-react";
import { cn } from "@/utils/cn";
import { useAnimation } from "@/lib/hooks";
import { fmt, r, tex } from "@/lib/physics";
import { Arrow, Cloud, CarSide, Dim, Ground, SvgVar } from "@/components/svgkit";
import { Btn, Callout, LabBox, LabSlider, M, MB, MiniCheck, N, Panel, R, RealLife, SectionTitle, Seg, Sign, SignBadge, TabIntro } from "@/components/ui";

const PX = 28;
const START_R = 120;
const START_L = 680;
const GY = 262;

const sgn = (n: number): Sign => (Math.abs(n) < 1e-9 ? "zero" : n > 0 ? "pos" : "neg");
const signChar = (n: number) => (n > 0 ? "+" : n < 0 ? "-" : "");

function CarScene({ F1, F2, d, dir, p }: { F1: number; F2: number; d: number; dir: 1 | -1; p: number }) {
  const startX = dir === 1 ? START_R : START_L;
  const x = startX + dir * d * PX * p;
  const endX = startX + dir * d * PX;
  const wheel = ((dir * d * PX * p) / 19) * (180 / Math.PI);
  const cy = GY;
  const f1 = 22 + F1 * 0.85;
  const f2 = 22 + F2 * 0.85;
  const com = cy - 40;
  return (
    <svg viewBox="0 0 800 372" className="ltr h-auto w-full rounded-2xl" role="img" aria-label="سيارة على طريق أفقي تؤثر فيها أربع قوى: قوة المحرك F1، قوة المقاومة F2، رد فعل الطريق R، والثقل G">
      <rect width="800" height="372" fill="url(#g-sky2)" />
      <Cloud x={160} y={52} />
      <Cloud x={560} y={40} s={0.9} o={0.85} />
      <path d="M0 214 Q180 150 360 204 T720 190 T800 204 V340 H0Z" fill="#cfe6d8" />
      <Ground y={GY} depth={112} />
      <rect x={0} y={GY + 6} width={800} height={26} fill="#5d6b70" />
      {Array.from({ length: 14 }).map((_, i) => (
        <rect key={i} x={20 + i * 60} y={GY + 17} width={34} height={4} rx={2} fill="#f4ecd4" opacity={0.85} />
      ))}

      {/* مرجع البداية */}
      <line x1={startX} y1={GY - 130} x2={startX} y2={GY + 4} stroke="#98702a" strokeWidth={2} strokeDasharray="5 5" />
      <text x={startX} y={GY - 138} textAnchor="middle" fontSize={13} fill="#8f6a22" fontWeight={600} style={{ fontFamily: "'KaTeXNum','IBM Plex Sans Arabic',sans-serif" }}>
        البداية
      </text>

      <CarSide x={x} y={GY + 4} wheel={wheel} />

      {/* القوى من مركز الثقل */}
      <Arrow x1={x + 98} y1={com} x2={x + 98 + f1} y2={com} color="#2e6c4e" w={5.5} />
      <SvgVar x={x + 98 + f1 / 2} y={com - 14} v="F" sub="1" size={23} fill="#2e6c4e" />
      <Arrow x1={x - 98} y1={com} x2={x - 98 - f2} y2={com} color="#d9604a" w={5.5} />
      <SvgVar x={x - 98 - f2 / 2} y={com - 14} v="F" sub="2" size={23} fill="#d9604a" />
      <Arrow x1={x} y1={com} x2={x} y2={com - 86} color="#3f8aa8" w={5.5} />
      <SvgVar x={x + 18} y={com - 62} v="R" size={23} fill="#31718b" />
      <Arrow x1={x} y1={com} x2={x} y2={com + 62} color="#8f6a22" w={5.5} />
      <SvgVar x={x + 18} y={com + 60} v="G" size={23} fill="#8f6a22" />
      <circle cx={x} cy={com} r={6.5} fill="#fff" stroke="#14302a" strokeWidth={2.4} />

      {/* الانتقال */}
      {d > 0.3 && p > 0.02 && (
        <g>
          <Dim x1={startX} x2={x} y={GY + 60} color="#14302a" size={14}>
            {fmt(d * p, 1)} m
          </Dim>
          <Arrow x1={dir === 1 ? endX - 4 : endX + 4} y1={GY + 96} x2={dir === 1 ? endX + 46 : endX - 46} y2={GY + 96} color="#14302a" w={3} head={11} dashed />
          <SvgVar x={dir === 1 ? endX + 22 : endX - 22} y={GY + 88} v="d" size={18} fill="#14302a" />
        </g>
      )}
    </svg>
  );
}

function ForceCard({ title, name, color, math, sign, note }: { title: React.ReactNode; name: string; color: string; math: string; sign: Sign; note: string }) {
  return (
    <div className={cn("rounded-2xl border bg-white p-3", sign === "pos" && "border-forest-300", sign === "neg" && "border-coral-300", sign === "zero" && "border-mist-300")}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-bold text-forest-950">
          <span className="h-3 w-3 rounded-full" style={{ background: color }} />
          {title}
        </div>
        <SignBadge sign={sign} className="!px-2.5 !py-0.5 text-[12px]" />
      </div>
      <div className="mt-0.5 text-[13px] text-muted">{name}</div>
      <MB small className="mt-1">{math}</MB>
      <div className="text-[13px] leading-6 text-forest-800">{note}</div>
    </div>
  );
}

/* ───────── بطاقات توقّع ثم اكتشف ───────── */
type CaseDef = { emoji: string; title: string; text: string; fAngle: number; dAngle: number; fName: string; explain: string };
const CASES: CaseDef[] = [
  { emoji: "📦", title: "رفع صندوق", text: "تؤثر يدك بقوة إلى أعلى والصندوق يرتفع.", fAngle: 90, dAngle: 90, fName: "قوة الرفع", explain: "القوة والانتقال في الاتجاه نفسه (زاوية $0^\\circ$) ⇐ **عمل موجب**." },
  { emoji: "🛗", title: "مصعد يهبط", text: "كابل المصعد يشدّ إلى أعلى بينما الكابينة تنزل.", fAngle: 90, dAngle: 270, fName: "قوة شدّ الكابل", explain: "القوة إلى أعلى والانتقال إلى أسفل: متعاكسان (زاوية $180^\\circ$) ⇐ **عمل سالب**." },
  { emoji: "🚗", title: "سيارة تفرمل", text: "تتحرك السيارة إلى اليمين وقوة الاحتكاك تعاكس حركتها.", fAngle: 180, dAngle: 0, fName: "قوة الاحتكاك", explain: "القوة تعاكس اتجاه الانتقال ⇐ **عمل سالب** (تتباطأ السيارة وتسخن الفرامل)." },
  { emoji: "🍽️", title: "نادل يحمل صينية", text: "قوة اليد إلى أعلى والنادل يمشي أفقياً.", fAngle: 90, dAngle: 0, fName: "قوة الحمل", explain: "القوة عمودية على الانتقال (زاوية $90^\\circ$) ⇐ **عمل معدوم**، رغم التعب والحركة!" },
  { emoji: "🍎", title: "تفاحة تسقط", text: "ثقل التفاحة إلى أسفل وهي تسقط إلى أسفل.", fAngle: 270, dAngle: 270, fName: "قوة الثقل", explain: "الثقل والانتقال إلى أسفل معاً ⇐ **عمل موجب** (الجاذبية تساعد الحركة)." },
  { emoji: "🛰️", title: "قمر صناعي في مدار دائري", text: "الجاذبية تشدّه نحو الأرض (للأسفل) وحركته مماسّية.", fAngle: 270, dAngle: 0, fName: "قوة الجاذبية", explain: "في كل لحظة الجاذبية عمودية على الحركة ⇐ **عمل معدوم** (لذلك لا يتغير مقدار سرعته)." },
];

function Mini({ c, color }: { c: CaseDef; color: string }) {
  const cx = 100;
  const cy = 58;
  const rad = (a: number) => (a * Math.PI) / 180;
  const fu = { x: Math.cos(rad(c.fAngle)), y: -Math.sin(rad(c.fAngle)) };
  const du = { x: Math.cos(rad(c.dAngle)), y: -Math.sin(rad(c.dAngle)) };
  let px = -du.y;
  let py = du.x;
  if (Math.abs(py) > 0.5) {
    if (py < 0) {
      px = -px;
      py = -py;
    }
  } else if (px > 0) {
    px = -px;
    py = -py;
  }
  const off = 40;
  const ox = cx + px * off;
  const oy = cy + py * off;
  return (
    <svg viewBox="0 0 200 118" className="ltr h-auto w-full" aria-hidden>
      <rect width="200" height="118" rx="16" fill="#f4f9f6" />
      <rect width="200" height="118" rx="16" fill="url(#p-grid)" />
      <Arrow x1={ox - du.x * 28} y1={oy - du.y * 28} x2={ox + du.x * 28} y2={oy + du.y * 28} color="#14302a" w={3.2} head={11} dashed />
      <text x={ox + px * 12 - du.x * 0} y={oy + py * 14 + 4} textAnchor="middle" fontSize={15} className="kx-i" fill="#14302a">
        d
      </text>
      <text x={cx} y={cy + 12} textAnchor="middle" fontSize={34}>
        {c.emoji}
      </text>
      <Arrow x1={cx + fu.x * 22} y1={cy + fu.y * 22} x2={cx + fu.x * 62} y2={cy + fu.y * 62} color={color} w={4.6} head={12} />
      <text x={cx + fu.x * 74 + (Math.abs(fu.x) < 0.3 ? 12 : 0)} y={cy + fu.y * 74 + 5} textAnchor="middle" fontSize={17} className="kx-i" fill={color}>
        F
      </text>
    </svg>
  );
}

function Predict() {
  const [ans, setAns] = useState<Record<number, Sign>>({});
  const truth = (c: CaseDef): Sign => {
    const cos = Math.cos(((c.fAngle - c.dAngle) * Math.PI) / 180);
    return Math.abs(cos) < 1e-9 ? "zero" : cos > 0 ? "pos" : "neg";
  };
  const score = CASES.reduce((s, c, i) => s + (ans[i] === truth(c) ? 1 : 0), 0);
  const total = Object.keys(ans).length;
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <SectionTitle icon={<Eye className="h-5 w-5" />} sub="انظر إلى اتجاه القوة F (ملوّن) واتجاه الانتقال d (مقطّع)، ثم توقّع إشارة عمل القوة." className="mb-0">
          توقّع ثم اكتشف
        </SectionTitle>
        <div className="flex items-center gap-2 rounded-2xl bg-forest-100 px-4 py-2 font-semibold text-forest-900">
          صحيح: <span className="kx text-lg font-bold">{score}/{CASES.length}</span>
          {total > 0 && (
            <button type="button" aria-label="إعادة" onClick={() => setAns({})} className="cursor-pointer rounded-full bg-white p-1.5 text-forest-700 hover:bg-forest-50">
              <RotateCcw className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {CASES.map((c, i) => {
          const a = ans[i];
          const t = truth(c);
          const color = a ? (t === "pos" ? "#2e6c4e" : t === "neg" ? "#d9604a" : "#6b7f86") : "#3f8aa8";
          return (
            <div key={i} className={cn("rounded-2xl border bg-white p-3 transition", !a && "border-forest-100", a && a === t && "border-forest-400", a && a !== t && "border-coral-300")}>
              <Mini c={c} color={color} />
              <div className="mt-2 font-bold text-forest-950">{c.title}</div>
              <p className="text-[14px] leading-7 text-muted">{c.text}</p>
              {!a ? (
                <div className="mt-2 grid grid-cols-3 gap-1.5">
                  {(["pos", "neg", "zero"] as Sign[]).map((s) => (
                    <button key={s} type="button" onClick={() => setAns((o) => ({ ...o, [i]: s }))} className="min-h-10 cursor-pointer rounded-xl border border-forest-200 bg-forest-50 text-[13.5px] font-bold text-forest-800 transition hover:bg-forest-100">
                      {s === "pos" ? "موجب" : s === "neg" ? "سالب" : "معدوم"}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="anim-rise mt-2 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <SignBadge sign={t} />
                    <span className={cn("text-sm font-bold", a === t ? "text-forest-700" : "text-coral-600")}>{a === t ? "توقّعك صحيح ✔" : "توقّعك مختلف — راجع التعليل"}</span>
                  </div>
                  <p className="text-[14px] leading-7 text-forest-900">
                    <b>{c.fName}:</b> <R t={c.explain} />
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function SignTab() {
  const [F1, setF1] = useState(60);
  const [F2, setF2] = useState(25);
  const [d, setD] = useState(10);
  const [dir, setDir] = useState<1 | -1>(1);
  const [p, setP] = useState(1);
  const [playing, setPlaying] = useState(false);

  useAnimation(playing, (dt) => {
    setP((v) => {
      const n = Math.min(1, v + dt / (1.2 + d * 0.12));
      if (n >= 1) setPlaying(false);
      return n;
    });
  });

  const w1 = dir * F1 * d;
  const w2 = -dir * F2 * d;
  const net = w1 + w2;
  const go = () => {
    setP(0);
    setPlaying(true);
  };

  const signedProd = (A: string, v: number, F: number) => `${v > 0 ? "+" : v < 0 ? "-" : ""}${A}\\,d = ${v > 0 ? "+" : v < 0 ? "-" : ""}${tex(F)} \\times ${tex(d, 1)} = ${signChar(v)}${tex(Math.abs(v), 1)}\\un{J}`;

  return (
    <div className="space-y-6">
      <TabIntro
        no={3}
        title="إشارة العمل: موجب، سالب أم معدوم؟"
        lead="لا يكفي أن نعرف مقدار القوة؛ **اتجاه القوة بالنسبة إلى الانتقال** هو الحكم. إن وافقته كان العمل موجباً، وإن عاكسته كان سالباً، وإن تعامد معه كان معدوماً."
        chips={["موافق ⇐ $+$", "معاكس ⇐ $-$", "عمودي ⇐ $0$", "لا انتقال ⇐ $0$"]}
      />

      <LabBox title="مختبر السيارة: أربع قوى… أربعة أعمال" hint="هذا مثال الكتاب (ص 45). غيّر اتجاه الانتقال وراقب كيف تنقلب إشارتا العمل بينما القوتان العموديتان تبقيان معدومتين.">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-bold text-forest-900">اتجاه الانتقال:</span>
            <Seg
              value={dir}
              onChange={(v) => {
                setDir(v);
                setP(1);
              }}
              options={[
                { id: 1 as 1 | -1, label: <>إلى اليمين <ArrowRight className="h-4 w-4" /></> },
                { id: -1 as 1 | -1, label: <><ArrowLeft className="h-4 w-4" /> إلى اليسار</> },
              ]}
            />
            {dir === -1 && <span className="rounded-full bg-sand-100 px-3 py-1 text-[13px] font-semibold text-[#5a4413]">كأن السيارة تتدحرج إلى الخلف على منحدر</span>}
          </div>

          <CarScene F1={F1} F2={F2} d={d} dir={dir} p={p} />

          <div className="grid gap-3 lg:grid-cols-[1fr_1fr_1fr_auto]">
            <LabSlider label={<>قوة المحرك <M>{"F_1"}</M></>} value={F1} min={0} max={100} step={5} onChange={(v) => (setF1(v), setP(1))} tone="forest" readout={<N>{F1} N</N>} />
            <LabSlider label={<>قوة المقاومة <M>{"F_2"}</M></>} value={F2} min={0} max={100} step={5} onChange={(v) => (setF2(v), setP(1))} tone="coral" readout={<N>{F2} N</N>} />
            <LabSlider label={<>الانتقال <M>d</M></>} value={d} min={1} max={20} step={1} onChange={(v) => (setD(v), setP(1))} tone="lake" readout={<N>{d} m</N>} />
            <div className="flex items-stretch gap-2">
              <Btn onClick={go} className="flex-1">
                <Play className="h-4 w-4" /> حرّك
              </Btn>
              <Btn variant="ghost" onClick={() => (setPlaying(false), setP(1))} title="إعادة">
                <RotateCcw className="h-4 w-4" />
              </Btn>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <ForceCard
              title={<>قوة المحرك <M>{"F_1"}</M></>}
              name="تدفع السيارة إلى اليمين"
              color="#2e6c4e"
              sign={sgn(w1)}
              math={F1 === 0 ? "W_1 = 0" : `W_1 = ${signedProd("F_1", w1, F1)}`}
              note={dir === 1 ? "توافق اتجاه الانتقال." : "عاكسَت اتجاه الانتقال."}
            />
            <ForceCard
              title={<>قوة المقاومة <M>{"F_2"}</M></>}
              name="تعاكس الحركة إلى اليمين"
              color="#d9604a"
              sign={sgn(w2)}
              math={F2 === 0 ? "W_2 = 0" : `W_2 = ${signedProd("F_2", w2, F2)}`}
              note={dir === 1 ? "عاكست اتجاه الانتقال." : "وافقت اتجاه الانتقال."}
            />
            <ForceCard title={<>رد فعل الطريق <M>R</M></>} name="عمودية إلى أعلى" color="#3f8aa8" sign="zero" math={r`W_R = 0`} note="عمودية على الانتقال ⇐ معدوم." />
            <ForceCard title={<>الثقل <M>G</M></>} name="عمودية إلى أسفل" color="#8f6a22" sign="zero" math={r`W_G = 0`} note="عمودية على الانتقال ⇐ معدوم." />
          </div>

          <div className="grid items-center gap-3 rounded-2xl border border-forest-200 bg-forest-50/70 p-3 md:grid-cols-[1fr_auto] sm:p-4">
            <div>
              <div className="mb-1 text-center text-sm font-semibold text-forest-800">محصّلة الأعمال</div>
              <MB>{r`W_1 + W_2 = ${tex(w1, 1)} ${w2 < 0 ? "-" : "+"} ${tex(Math.abs(w2), 1)} = ${tex(net, 1)}\un{J}`}</MB>
            </div>
            <div className="text-center">
              <SignBadge sign={sgn(net)} />
              <div className="mt-1 max-w-56 text-[13px] leading-6 text-forest-800">
                {sgn(net) === "pos" && "المحصّلة موجبة: تزداد سرعة السيارة."}
                {sgn(net) === "neg" && "المحصّلة سالبة: تتباطأ السيارة."}
                {sgn(net) === "zero" && "المحصّلة معدومة: لا تتغير سرعتها."}
              </div>
            </div>
          </div>
        </div>
      </LabBox>

      <Panel>
        <Predict />
      </Panel>

      <Callout tone="coral" title="انتبه: «معدوم» لا تعني «لا توجد قوة»">
        العمل المعدوم عند التعامد يعني أن <b>هذه القوة</b> لا تعمل على امتداد مسار الانتقال، لا أنها غير موجودة. أما عند غياب الانتقال فالعمل معدوم لأن المسافة <M>{"d=0"}</M>.
      </Callout>

      <RealLife
        items={[
          { emoji: "🛑", title: "فرامل السيارة", text: "قوة الاحتكاك تعاكس الحركة فتنجز عملاً سالباً؛ لهذا تتباطأ السيارة وتسخن الفرامل." },
          { emoji: "🛗", title: "المصعد في الهبوط", text: "كابل المصعد يشدّ إلى أعلى والكابينة تنزل: عمل الكابل سالب، أما عمل الثقل فموجب." },
          { emoji: "🚴", title: "دراجة على طريق أفقي", text: "ثقل الدراجة ورد فعل الطريق عموديان على الحركة ⇐ عملهما معدوم، وقوة الدواسة هي التي تعمل." },
        ]}
      />

      <MiniCheck
        id="sign"
        question="تتحرك عربة إلى الأمام، وتؤثر فيها قوة إلى الخلف. ما إشارة عمل هذه القوة؟"
        options={["موجب", "سالب", "معدوم دائماً"]}
        correct={1}
        explain="القوة تعاكس اتجاه انتقال العربة، لذلك يكون عملها سالباً."
      />
    </div>
  );
}
