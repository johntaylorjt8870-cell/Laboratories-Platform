import { useEffect, useState } from "react";
import { Check, Play, RotateCcw, Square, X } from "lucide-react";
import { cn } from "@/utils/cn";
import { useAnimation } from "@/lib/hooks";
import { fmt } from "@/lib/physics";
import { Arrow, Cloud, Crate, Dim, Ground, Ruler, SvgText, SvgVar, Worker } from "@/components/svgkit";
import { Btn, Callout, LabBox, LabSlider, MiniCheck, N, Panel, R, RealLife, Seg, SectionTitle, Stat, TabIntro } from "@/components/ui";

type Obstacle = "light" | "heavy" | "wall";
const THR: Record<Obstacle, number> = { light: 30, heavy: 80, wall: Infinity };
const MAXD = 8;
const PX = 60;
const X0 = 260;

function Scene({ obstacle, d, force, running, moves, time }: { obstacle: Obstacle; d: number; force: number; running: boolean; moves: boolean; time: number }) {
  const heavy = obstacle === "heavy";
  const cw = heavy ? 88 : 70;
  const ch = heavy ? 72 : 56;
  const cx = X0 + d * PX;
  const contactX = obstacle === "wall" ? X0 - 20 : cx - cw / 2;
  const jitter = running && !moves ? Math.sin(time * 55) * 1.6 : 0;
  const workerX = contactX - 56 + jitter;
  const arrowLen = 26 + force * 0.62;
  return (
    <svg viewBox="0 0 800 340" className="ltr h-auto w-full rounded-2xl" role="img" aria-label="مشهد دفع جسم: عامل يدفع صندوقاً أو جداراً">
      <rect width="800" height="340" fill="url(#g-sky2)" />
      <Cloud x={120} y={50} />
      <Cloud x={600} y={74} s={0.8} o={0.8} />
      <path d="M0 232 Q160 176 330 224 T660 214 T800 226 V340 H0Z" fill="#cfe6d8" />
      <Ground y={270} depth={70} />
      <Ruler x0={X0} y={286} px={PX} max={MAXD} />
      <SvgText x={X0 + MAXD * PX + 22} y={304} size={13} fill="#4d6a60" anchor="middle">
        <tspan className="kx-i">d</tspan>
      </SvgText>
      {/* خط البداية */}
      <line x1={X0} y1={236} x2={X0} y2={270} stroke="#98702a" strokeWidth={2.4} strokeDasharray="4 4" />

      {obstacle === "wall" ? (
        <g>
          <rect x={X0 - 20} y={118} width={78} height={152} rx={4} fill="#c98b6a" stroke="#8d5a42" strokeWidth={2.4} />
          {Array.from({ length: 7 }).map((_, i) => (
            <g key={i} stroke="#8d5a42" strokeWidth={1.6} opacity={0.65}>
              <line x1={X0 - 20} y1={118 + (i + 1) * 21.7} x2={X0 + 58} y2={118 + (i + 1) * 21.7} />
              {Array.from({ length: 2 }).map((__, j) => (
                <line key={j} x1={X0 + (i % 2 ? 6 : 26) + j * 36 - 20} y1={118 + i * 21.7} x2={X0 + (i % 2 ? 6 : 26) + j * 36 - 20} y2={118 + (i + 1) * 21.7} />
              ))}
            </g>
          ))}
        </g>
      ) : (
        <Crate x={cx} y={270} w={cw} h={ch} heavy={heavy} label={heavy ? "ثقيل" : undefined} labelSize={14} />
      )}

      <Worker x={workerX} y={270} lean={1} hand={[56, obstacle === "wall" ? -70 : -Math.min(ch * 0.85, 64)]} phase={moves && running ? time * 8 : undefined} s={1.04} />

      {/* سهم القوة */}
      <g>
        <Arrow x1={contactX + 2} y1={176} x2={contactX + 2 + arrowLen} y2={176} color="#d9604a" w={5} />
        <SvgVar x={contactX + 2 + arrowLen / 2} y={162} v="F" size={22} fill="#d9604a" />
      </g>

      {/* الانتقال */}
      {d > 0.05 && obstacle !== "wall" && (
        <Dim x1={X0} x2={cx} y={326} color="#2e6c4e">
          {fmt(d, 1)} m
        </Dim>
      )}
      {d === 0 && (
        <g>
          <rect x={X0 - 52} y={308} width={104} height={24} rx={12} fill="#f4ecd4" stroke="#dcc17a" />
          <text x={X0} y={325} textAnchor="middle" fontSize={14} className="kx" fill="#5a4413" fontWeight={600}>
            d = 0
          </text>
        </g>
      )}
    </svg>
  );
}

type Case = { emoji: string; title: string; work: boolean; why: string; force: boolean; move: boolean };
const CASES: Case[] = [
  { emoji: "🧱", title: "طالب يدفع جداراً بكل قوته والجدار ثابت", work: false, force: true, move: false, why: "توجد قوة، لكن الجدار لم ينتقل: مسافة الانتقال $d=0$ فيكون $W=F\\times 0=0$." },
  { emoji: "🏗️", title: "عامل يرفع كيس إسمنت من الأرض إلى ظهر الشاحنة", work: true, force: true, move: true, why: "قوة الرفع إلى أعلى والكيس ينتقل إلى أعلى أيضاً: القوة والانتقال في الاتجاه نفسه ⇐ عمل منجز." },
  { emoji: "🏋️", title: "رباع يثبّت الأثقال فوق رأسه ثلاث ثوانٍ دون حركة", work: false, force: true, move: false, why: "يبذل جهداً عضلياً كبيراً لكن الأثقال ثابتة ($d=0$)، فلا يُنجز عمل فيزيائي أثناء التثبيت." },
  { emoji: "🛒", title: "طفل يدفع عربة تسوّق على أرض مستوية", work: true, force: true, move: true, why: "القوة أفقية والعربة تنتقل أفقياً في اتجاه القوة ⇐ عمل موجب $W=Fd$." },
  { emoji: "🚗", title: "ثلاثة أشخاص يدفعون سيارة معطّلة بقوة كبيرة دون أن تتحرك", work: false, force: true, move: false, why: "القوة موجودة والتعب حاصل، لكن السيارة لم تنتقل ⇐ العمل معدوم." },
  { emoji: "🪣", title: "فلاح يسحب دلواً من البئر إلى أعلى بحبل", work: true, force: true, move: true, why: "قوة الشدّ إلى أعلى والدلو ينتقل إلى أعلى ⇐ عمل موجب." },
  { emoji: "🎒", title: "طالبة تحمل حقيبتها وتمشي بها على طريق أفقي", work: false, force: true, move: true, why: "قوة الحمل إلى أعلى بينما الانتقال أفقي: القوة عمودية على الانتقال ⇐ عمل قوة الحمل معدوم (رغم وجود حركة)!" },
];

function Classify() {
  const [ans, setAns] = useState<Record<number, boolean>>({});
  const answered = Object.keys(ans).length;
  const score = CASES.reduce((s, c, i) => s + (ans[i] === c.work ? 1 : 0), 0);
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <SectionTitle icon={<Check className="h-5 w-5" />} sub="اقرأ كل موقف ثم قرّر: هل أُنجز عمل فيزيائي؟ (قوة + انتقال لنقطة تأثيرها في اتجاه القوة)" className="mb-0">
          لعبة التصنيف: عمل أم مجرد جهد؟
        </SectionTitle>
        <div className="flex items-center gap-3 rounded-2xl bg-forest-100 px-4 py-2 text-forest-900">
          <span className="text-sm font-semibold">النتيجة</span>
          <span className="kx text-xl font-bold">
            {score} / {CASES.length}
          </span>
          {answered > 0 && (
            <button type="button" onClick={() => setAns({})} className="cursor-pointer rounded-full bg-white p-1.5 text-forest-700 hover:bg-forest-50" aria-label="إعادة اللعبة">
              <RotateCcw className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {CASES.map((c, i) => {
          const a = ans[i];
          const has = a !== undefined;
          const right = has && a === c.work;
          return (
            <div key={i} className={cn("rounded-2xl border p-4 transition", !has && "border-forest-100 bg-white", has && right && "border-forest-400 bg-forest-50", has && !right && "border-coral-300 bg-coral-50/70")}>
              <div className="flex items-start gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-2xl shadow-sm ring-1 ring-forest-100">{c.emoji}</span>
                <p className="pt-1 font-semibold leading-7 text-forest-950">{c.title}</p>
              </div>
              <div className="mt-3 flex gap-2">
                <button type="button" disabled={has} onClick={() => setAns((s) => ({ ...s, [i]: true }))} className={cn("min-h-10 flex-1 cursor-pointer rounded-xl border text-sm font-bold transition disabled:cursor-default", has && a === true ? "border-forest-600 bg-forest-600 text-white" : "border-forest-200 bg-white text-forest-800 hover:bg-forest-100 disabled:opacity-50")}>
                  ✔ أُنجز عمل
                </button>
                <button type="button" disabled={has} onClick={() => setAns((s) => ({ ...s, [i]: false }))} className={cn("min-h-10 flex-1 cursor-pointer rounded-xl border text-sm font-bold transition disabled:cursor-default", has && a === false ? "border-mist-700 bg-mist-700 text-white" : "border-forest-200 bg-white text-forest-800 hover:bg-forest-100 disabled:opacity-50")}>
                  ✘ لا عمل
                </button>
              </div>
              {has && (
                <div className="anim-rise mt-3 space-y-2 text-[14.5px] leading-7">
                  <div className="flex flex-wrap gap-2 text-xs font-bold">
                    <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 ring-1 ring-forest-200">
                      {c.force ? <Check className="h-3.5 w-3.5 text-forest-600" /> : <X className="h-3.5 w-3.5 text-coral-500" />} توجد قوة
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 ring-1 ring-forest-200">
                      {c.work ? <Check className="h-3.5 w-3.5 text-forest-600" /> : <X className="h-3.5 w-3.5 text-coral-500" />} انتقال في اتجاه القوة
                    </span>
                  </div>
                  <p className={right ? "text-forest-900" : "text-coral-700"}>
                    <b>{right ? "إجابة صحيحة. " : "ليس تماماً. "}</b>
                    <R t={c.why} />
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
      {answered === CASES.length && (
        <Callout tone={score >= 6 ? "forest" : "sand"} className="anim-rise mt-4" title={score === CASES.length ? "ممتاز! أصبحت تميّز العمل عن الجهد" : "أحسنت المحاولة"}>
          تذكّر القاعدة الذهبية: <b>لا عمل بلا انتقال لنقطة تأثير القوة في اتجاه القوة</b>. التعب شعور جسدي، أما العمل فكمية فيزيائية تُقاس بالجول.
        </Callout>
      )}
    </div>
  );
}

export default function EffortTab() {
  const [obstacle, setObstacle] = useState<Obstacle>("light");
  const [force, setForce] = useState(50);
  const [running, setRunning] = useState(false);
  const [sim, setSim] = useState({ d: 0, W: 0, effort: 0, time: 0 });
  const thr = THR[obstacle];
  const moves = force > thr;

  useAnimation(running, (dt) => {
    setSim((s) => {
      let { d, W } = s;
      if (moves) {
        const v = 0.35 + (force - thr) * 0.02;
        const nd = Math.min(MAXD, d + v * dt);
        W += force * (nd - d);
        d = nd;
      }
      return { d, W, effort: Math.min(100, s.effort + force * dt * 0.05), time: s.time + dt };
    });
  });

  useEffect(() => {
    if (running && sim.d >= MAXD) setRunning(false);
  }, [running, sim.d]);

  const reset = (o: Obstacle = obstacle) => {
    setRunning(false);
    setSim({ d: 0, W: 0, effort: 0, time: 0 });
    setObstacle(o);
  };

  const started = sim.time > 0;
  let verdict: { tone: "forest" | "coral" | "lake"; title: string; text: React.ReactNode };
  if (!started) {
    verdict = { tone: "lake", title: "جاهز للتجربة", text: "اختر الجسم وقوة الدفع ثم اضغط «ادفع». سنراقب شيئين معاً: شعور التعب (الجهد) والعمل الفيزيائي بالجول." };
  } else if (!moves) {
    verdict = {
      tone: "coral",
      title: "جهد كبير… وعمل معدوم!",
      text: (
        <>
          الدافع يبذل قوة <N>{force}</N> نيوتن ويتعب، لكن الجسم لم ينتقل: <span className="kx-i">d</span> <N>= 0</N> فيكون <span className="kx-i">W</span> <N>= F × 0 = 0 J</N>.
        </>
      ),
    };
  } else {
    verdict = {
      tone: "forest",
      title: "انتقلت نقطة تأثير القوة ⇐ أُنجز عمل",
      text: (
        <>
          القوة والانتقال في الاتجاه نفسه، لذلك <span className="kx-i">W</span> <N>= F × d = {force} × {fmt(sim.d, 1)} = {fmt(sim.W, 0)} J</N>.
        </>
      ),
    };
  }

  return (
    <div className="space-y-6">
      <TabIntro
        no={1}
        title="الجهد ليس عملاً!"
        lead="في حياتنا نقول «عملتُ كثيراً» حين نتعب. أما في الفيزياء فلا تُنجز القوة عملاً إلا إذا **انتقلت نقطة تأثيرها** مسافةً في اتجاهها. دعنا نختبر ذلك بأنفسنا."
        formula={"W = F \\, d"}
        chips={["قوة + انتقال = عمل", "لا انتقال ⇐ $W=0$", "التعب ≠ العمل"]}
      />

      <LabBox title="كاشف العمل: ادفع جسماً وراقب مقياسي «الجهد» و«العمل»" hint="جرّب الصندوق الخفيف ثم الثقيل ثم الجدار، وغيّر قوة الدفع: متى يبدأ الجسم بالحركة؟ ومتى يبدأ العدّاد بالارتفاع؟">
        <div className="space-y-4">
          <Seg
            value={obstacle}
            onChange={(o) => reset(o)}
            options={[
              { id: "light", label: "📦 صندوق خفيف" },
              { id: "heavy", label: "🪨 صندوق ثقيل" },
              { id: "wall", label: "🧱 جدار" },
            ]}
          />
          <Scene obstacle={obstacle} d={sim.d} force={force} running={running} moves={moves} time={sim.time} />

          <div className="grid gap-3 lg:grid-cols-[1.2fr_1fr]">
            <div className="space-y-3">
              <LabSlider label="قوة الدفع F" value={force} min={0} max={120} step={5} onChange={setForce} tone="coral" readout={<N>{force} N</N>} />
              <div className="flex flex-wrap gap-2">
                <Btn onClick={() => (running ? setRunning(false) : sim.d >= MAXD ? (reset(), setRunning(true)) : setRunning(true))} className="min-w-36">
                  {running ? (
                    <>
                      <Square className="h-4 w-4" /> توقّف
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4" /> ادفع
                    </>
                  )}
                </Btn>
                <Btn variant="ghost" onClick={() => reset()}>
                  <RotateCcw className="h-4 w-4" /> إعادة
                </Btn>
              </div>
              <Callout tone={verdict.tone} title={verdict.title} icon="none">
                {verdict.text}
              </Callout>
            </div>

            <div className="space-y-3">
              <div className="rounded-2xl border border-coral-100 bg-coral-50/60 p-3">
                <div className="mb-1 flex justify-between text-sm font-semibold text-coral-700">
                  <span>😓 مقياس الجهد (التعب)</span>
                  <N>{fmt(sim.effort, 0)}%</N>
                </div>
                <div className="h-4 overflow-hidden rounded-full bg-white ring-1 ring-coral-100">
                  <div className="h-full rounded-full bg-gradient-to-l from-coral-500 to-sand-400 transition-[width] duration-100" style={{ width: `${sim.effort}%` }} />
                </div>
              </div>
              <div className="rounded-2xl border border-forest-200 bg-forest-50 p-3">
                <div className="mb-1 flex justify-between text-sm font-semibold text-forest-800">
                  <span>⚙️ العمل الفيزيائي W</span>
                  <N>{fmt(sim.W, 0)} J</N>
                </div>
                <div className="h-4 overflow-hidden rounded-full bg-white ring-1 ring-forest-200">
                  <div className="h-full rounded-full bg-gradient-to-l from-forest-500 to-forest-300 transition-[width] duration-100" style={{ width: `${Math.min(100, (sim.W / 900) * 100)}%` }} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Stat label="الانتقال d" tone="lake">
                  {fmt(sim.d, 2)} <small className="text-base">m</small>
                </Stat>
                <Stat label="هل تحرّك الجسم؟" tone={moves ? "forest" : "mist"}>
                  <span className="font-sans text-xl">{moves ? "نعم ✔" : "لا ✘"}</span>
                </Stat>
              </div>
            </div>
          </div>
        </div>
      </LabBox>

      <Panel>
        <Classify />
      </Panel>

      <RealLife
        items={[
          { emoji: "🧠", title: "المذاكرة والتفكير", text: "تُتعب الدماغ لكنها لا تُحرّك جسماً بقوة، فلا عمل ميكانيكي يُقاس بالجول.", tone: "lake" },
          { emoji: "🪜", title: "صعود الدرج", text: "قدماك تدفعان جسمك إلى أعلى وجسمك ينتقل إلى أعلى: قوة وانتقال متوافقان ⇐ عمل.", math: "W = F\\,d" },
          { emoji: "🚜", title: "الجرّار يسحب المحراث", text: "قوة الشدّ أفقية وانتقال المحراث أفقي في الاتجاه نفسه ⇐ عمل موجب." },
        ]}
      />

      <MiniCheck
        id="effort"
        question="يدفع طالب جداراً بكل قوته، لكن الجدار لا يتحرك. ما العمل الذي تنجزه قوة دفعه على الجدار؟"
        options={["عمل موجب لأن الطالب متعب", "عمل معدوم لأن الجدار لم ينتقل", "عمل سالب لأن الجدار ثابت"]}
        correct={1}
        explain="لا ينتقل الجدار، أي لا تنتقل نقطة تأثير القوة؛ لذلك $d=0$ ويكون العمل معدوماً."
      />
    </div>
  );
}
