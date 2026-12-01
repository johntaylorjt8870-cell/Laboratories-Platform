import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Droplets, Flame, FlaskConical, Play, RotateCcw, ShieldAlert, Sparkles, Timer, Wind } from "lucide-react";
import { cn } from "@/utils/cn";
import { useLab } from "@/state";
import { FlameShape, Stage } from "@/components/art";
import { Choice } from "@/components/Choice";
import { BookQuote, Btn, Callout, Card, Chem, EnrichTag, Feedback, H3, Meter, Num, SectionHead, Segmented, Tag, WordEq } from "@/components/ui";

/* ---------------------------------------------------------------- مثلث الاحتراق */

function FireTriangle({ heat, fuel, oxy, toggle }: { heat: boolean; fuel: boolean; oxy: boolean; toggle: (k: "heat" | "fuel" | "oxy") => void }) {
  const all = heat && fuel && oxy;
  const P = { heat: [200, 78], fuel: [58, 298], oxy: [342, 298] } as const;
  const edge = (a: keyof typeof P, b: keyof typeof P, on: boolean) => (
    <line
      x1={P[a][0]}
      y1={P[a][1]}
      x2={P[b][0]}
      y2={P[b][1]}
      stroke={on ? "#3a9363" : "#e2685b"}
      strokeWidth={on ? 7 : 5}
      strokeLinecap="round"
      strokeDasharray={on ? undefined : "2 12"}
      className={on ? "" : "animate-dash"}
    />
  );
  const key = (k: "heat" | "fuel" | "oxy") => (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle(k);
    }
  };
  const node = (k: "heat" | "fuel" | "oxy", on: boolean, color: string, label: string, icon: React.ReactNode) => (
    <g
      role="button"
      tabIndex={0}
      aria-pressed={on}
      aria-label={label}
      onClick={() => toggle(k)}
      onKeyDown={key(k)}
      className="cursor-pointer outline-none"
      style={{ transition: "opacity .3s" }}
    >
      <circle cx={P[k][0]} cy={P[k][1]} r="46" fill={on ? color : "#d4dcd8"} opacity="0.18" />
      <circle cx={P[k][0]} cy={P[k][1]} r="35" fill={on ? color : "#cfd8d3"} stroke="#fff" strokeWidth="5" style={{ transition: "fill .3s" }} />
      <g transform={`translate(${P[k][0]} ${P[k][1]})`} opacity={on ? 1 : 0.55}>
        {icon}
      </g>
      {!on && <line x1={P[k][0] - 24} y1={P[k][1] + 24} x2={P[k][0] + 24} y2={P[k][1] - 24} stroke="#cf4a3a" strokeWidth="5" strokeLinecap="round" />}
      <text x={P[k][0]} y={P[k][1] + (k === "heat" ? -52 : 62)} textAnchor="middle" fontSize="16" fontWeight="700" fill="#17342a">
        {label}
      </text>
    </g>
  );
  return (
    <Stage viewBox="0 0 400 372" label="مثلث الاحتراق: وقود وأكسجين وحرارة">
      <polygon points="200,78 58,298 342,298" fill={all ? "#fff7df" : "#f1f5f3"} style={{ transition: "fill .5s" }} />
      {edge("heat", "fuel", heat && fuel)}
      {edge("fuel", "oxy", fuel && oxy)}
      {edge("oxy", "heat", oxy && heat)}
      <g style={{ transform: `scale(${all ? 1 : 0})`, transformOrigin: "200px 262px", transition: "transform .6s cubic-bezier(.3,1.4,.5,1)" }}>
        <FlameShape x={200} y={262} scale={1.15} fill="url(#flame-orange-g)" />
      </g>
      {!all && (
        <text x="200" y="244" textAnchor="middle" fontSize="15" fontWeight="700" fill="#b03a2d">
          لا احتراق!
        </text>
      )}
      {node(
        "heat",
        heat,
        "#e2685b",
        "حرارة مناسبة",
        <g>
          <rect x="-5" y="-20" width="10" height="28" rx="5" fill="#fff" />
          <circle cy="14" r="9" fill="#fff" />
          <rect x="-2.2" y="-10" width="4.4" height="24" rx="2" fill="#cf4a3a" />
          <circle cy="14" r="5.5" fill="#cf4a3a" />
        </g>,
      )}
      {node(
        "fuel",
        fuel,
        "#8a6a3a",
        "وقود (مادة)",
        <g>
          <rect x="-20" y="-9" width="40" height="22" rx="8" fill="#fff" />
          <ellipse cx="-14" cy="2" rx="5" ry="9" fill="#8a6a3a" />
          <path d="M-6 -2h20M-6 6h20" stroke="#8a6a3a" strokeWidth="2.4" strokeLinecap="round" />
        </g>,
      )}
      {node(
        "oxy",
        oxy,
        "#277088",
        "أكسجين",
        <text textAnchor="middle" y="7" fontSize="22" fontWeight="700" fill="#fff" direction="ltr">
          O<tspan dy="5" fontSize="13">2</tspan>
        </text>,
      )}
    </Stage>
  );
}

function TriangleLab() {
  const { setFlag } = useLab();
  const [s, setS] = useState({ heat: true, fuel: true, oxy: true });
  const [msg, setMsg] = useState<ReactNode>(null);
  const toggle = (k: "heat" | "fuel" | "oxy") => {
    setS((o) => ({ ...o, [k]: !o[k] }));
    setMsg(null);
  };
  const all = s.heat && s.fuel && s.oxy;
  useEffect(() => {
    if (!all) setFlag("triangle-used", true);
  }, [all, setFlag]);
  const act = (text: ReactNode, patch: Partial<typeof s>) => {
    setS({ heat: true, fuel: true, oxy: true, ...patch });
    setMsg(text);
  };
  const missing = [!s.fuel && "الوقود", !s.oxy && "الأكسجين", !s.heat && "الحرارة المناسبة"].filter(Boolean) as string[];

  return (
    <Card>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <H3 icon={Flame}>مثلث الاحتراق: ثلاثة أضلاع لا غنى عنها</H3>
        <EnrichTag />
      </div>
      <p className="mb-4 leading-8 text-muted">
        لتشتعل النار تحتاج ثلاثة أشياء معاً. اضغط على أي ضلع لتعطّله، أو جرّب طرق الإطفاء الحقيقية وراقب أي ضلع تكسره.
      </p>
      <div className="grid items-start gap-6 lg:grid-cols-[1.1fr_1fr]">
        <FireTriangle {...s} toggle={toggle} />
        <div className="space-y-3">
          <div className={cn("rounded-2xl border-2 p-4 transition", all ? "border-sun-300 bg-sun-50" : "border-clay-200 bg-clay-50")}>
            <p className="font-bold text-ink">{all ? "🔥 الاحتراق مستمر" : "💨 انطفأت النار"}</p>
            <p className="mt-1 leading-8 text-muted">
              {all ? "الوقود + الأكسجين + الحرارة المناسبة = تفاعل احتراق." : <>ينقص: <b className="text-clay-700">{missing.join(" و")}</b>. من دون الأضلاع الثلاثة معاً لا يستمر الاحتراق.</>}
            </p>
          </div>
          <p className="text-sm font-bold text-muted">جرّب طرق الإطفاء:</p>
          <div className="grid gap-2">
            <Btn variant="ghost" onClick={() => act(<>غطاء الحريق أو الرمل أو طفّاية <Chem f="CO2" /> تحجب الأكسجين عن الوقود.</>, { oxy: false })}>
              <Wind size={16} /> غطاء حريق / رمل / طفّاية ثنائي أكسيد الكربون
            </Btn>
            <Btn variant="ghost" onClick={() => act("الماء يخفض درجة الحرارة تحت الدرجة اللازمة للاحتراق (لا يصلح مع الزيوت والكهرباء).", { heat: false })}>
              <Droplets size={16} /> رشّ الماء على حريق ورق
            </Btn>
            <Btn variant="ghost" onClick={() => act("إغلاق صمام الغاز يقطع الوقود فتنطفئ النار.", { fuel: false })}>
              <FlaskConical size={16} /> إغلاق صمام أسطوانة الغاز
            </Btn>
            <Btn variant="soft" onClick={() => act("أعدنا إشعال المثلث.", {})}>
              <RotateCcw size={16} /> أشعل من جديد
            </Btn>
          </div>
          {msg && <Feedback ok>{msg}</Feedback>}
        </div>
      </div>
    </Card>
  );
}

/* ---------------------------------------------------------------- الشمعة تحت الوعاء */

const JARS = {
  small: { w: 120, h: 132, dur: 4.5, name: "وعاء صغير" },
  medium: { w: 176, h: 172, dur: 8, name: "وعاء متوسط" },
  large: { w: 236, h: 206, dur: 12.5, name: "وعاء كبير" },
} as const;
type JarId = keyof typeof JARS;

const DOTS = Array.from({ length: 34 }).map((_, i) => ({ fx: ((i * 61 + 13) % 100) / 100, fy: ((i * 37 + 7) % 100) / 100 }));

function CandleLab() {
  const [jar, setJar] = useState<JarId>("medium");
  const [covered, setCovered] = useState(false);
  const [t, setT] = useState(0);
  const raf = useRef(0);

  useEffect(() => {
    if (!covered) return;
    const start = performance.now();
    const dur = JARS[jar].dur * 1000;
    const tick = (now: number) => {
      const v = Math.min(1, (now - start - 600) / dur);
      setT(Math.max(0, v));
      if (v < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [covered, jar]);

  const reset = () => {
    cancelAnimationFrame(raf.current);
    setCovered(false);
    setT(0);
  };
  const pick = (j: JarId) => {
    reset();
    setJar(j);
  };

  const J = JARS[jar];
  const flameScale = covered ? Math.max(0, 0.62 * (1 - Math.pow(t, 1.6))) : 0.62;
  const out = covered && t >= 1;
  const o2 = covered ? Math.max(0, 100 - t * 100) : 100;
  const cx = 150;
  const jarTop = 238 - J.h;
  const shownDots = Math.ceil(DOTS.length * (o2 / 100));

  return (
    <Card>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <H3 icon={Timer}>مختبر الشمعة والوعاء</H3>
        <EnrichTag />
      </div>
      <p className="mb-4 leading-8 text-muted">
        نغطّي شمعة مشتعلة بوعاء زجاجي. الأكسجين الذي في الوعاء <b>محدود</b>، فماذا يحدث؟ وهل يهمّ حجم الوعاء؟
      </p>
      <div className="grid items-center gap-6 lg:grid-cols-[1.1fr_1fr]">
        <Stage viewBox="0 0 300 270" label="شمعة مشتعلة تحت وعاء زجاجي تنطفئ تدريجياً عند استهلاك الأكسجين">
          <rect x="0" y="238" width="300" height="32" fill="url(#bench-g)" />
          <rect x="0" y="235" width="300" height="5" fill="#c9b78d" />
          {/* الشمعة */}
          <rect x={cx - 14} y="152" width="28" height="84" rx="4" fill="#fbf1d2" stroke="#e5d6a6" strokeWidth="1.5" />
          <path d={`M${cx - 14} 160q14 10 28 0`} fill="none" stroke="#efe2b8" strokeWidth="3" />
          <line x1={cx} y1="152" x2={cx} y2="142" stroke="#3d4a45" strokeWidth="2.4" strokeLinecap="round" />
          {flameScale > 0.02 && <FlameShape x={cx} y={142} scale={flameScale} fill="url(#flame-yellow-g)" glow={flameScale > 0.2} />}
          {out && <path d={`M${cx} 140c-8-12 8-20 0-34`} fill="none" stroke="#b9c3be" strokeWidth="3" strokeLinecap="round" className="animate-sway" />}
          {/* الوعاء */}
          <g style={{ transform: covered ? "translateY(0)" : `translateY(${-(J.h + 50)}px)`, transition: "transform .7s cubic-bezier(.3,.9,.4,1)" }}>
            <rect x={cx - J.w / 2} y={jarTop} width={J.w} height={J.h} rx="22" fill="url(#glass-g)" stroke="#8fc7d6" strokeWidth="3.5" />
            <rect x={cx - J.w / 2} y={236 - 4} width={J.w} height="4" fill="#8fc7d6" />
            <path d={`M${cx - J.w / 2 + 12} ${jarTop + 22}v${J.h * 0.4}`} stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
            {covered &&
              DOTS.slice(0, shownDots).map((d, i) => (
                <circle
                  key={i}
                  cx={cx - J.w / 2 + 14 + d.fx * (J.w - 28)}
                  cy={jarTop + 16 + d.fy * (J.h - 40)}
                  r="3.6"
                  fill="#7cc2d3"
                  stroke="#277088"
                  strokeWidth="1"
                  className="animate-glow"
                  style={{ animationDelay: `${(i % 7) * 0.3}s` }}
                />
              ))}
          </g>
        </Stage>
        <div className="space-y-4">
          <div>
            <p className="mb-2 text-sm font-bold text-muted">اختر حجم الوعاء:</p>
            <Segmented value={jar} onChange={pick} options={(Object.keys(JARS) as JarId[]).map((k) => ({ id: k, label: JARS[k].name }))} />
          </div>
          <div className="flex flex-wrap gap-2">
            <Btn onClick={() => setCovered(true)} disabled={covered}>
              <Play size={16} /> غطِّ الشمعة بالوعاء
            </Btn>
            <Btn variant="ghost" onClick={reset}>
              <RotateCcw size={16} /> أعد التجربة
            </Btn>
          </div>
          <Meter
            label={
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-3 w-3 rounded-full bg-lagoon-400" /> الأكسجين المتاح في الوعاء
              </span>
            }
            value={o2}
            from="#7cc2d3"
            to="#277088"
            right={<span className="text-xs text-muted">نموذج نوعي</span>}
          />
          <div className={cn("rounded-2xl border-2 p-4 leading-8 transition", out ? "border-clay-200 bg-clay-50" : "border-leaf-200 bg-leaf-50")}>
            {!covered && "الشمعة مشتعلة بحرّية في الهواء الطلق. غطِّها لترى!"}
            {covered && !out && "اللهب يتضاءل: الأكسجين في الوعاء يُستهلك ويتكوّن ثنائي أكسيد الكربون والماء بدلاً منه."}
            {out && (
              <>
                انطفأت الشمعة! لم يعد في الوعاء أكسجين كافٍ. ولاحظ: <b>الوعاء الأكبر يحوي أكسجيناً أكثر</b> فتدوم الشمعة فيه مدة أطول.
              </>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}

/* ---------------------------------------------------------------- أمثلة */

const EX = {
  mg: { name: "المغنزيوم", r: ["المغنزيوم", "الأكسجين"], p: ["أكسيد المغنزيوم"], note: "احتراق بضوء أبيض ساطع (ص 25)." },
  c: { name: "الكربون", r: ["الكربون", "الأكسجين"], p: ["ثنائي أكسيد الكربون"], note: "احتراق الفحم وانطلاق ثنائي أكسيد الكربون (ص 28)." },
  bu: { name: "البوتان", r: ["البوتان", "الأكسجين"], p: ["ثنائي أكسيد الكربون", "الماء"], note: "الغاز المنزلي: ناتجان معاً عند الاحتراق التام (ص 28)." },
  h: { name: "الهيدروجين", r: ["الهيدروجين", "الأكسجين"], p: ["الماء"], note: "تكوّن الماء (ص 26) — وقود الصواريخ!" },
};
type ExId = keyof typeof EX;

export default function Combustion() {
  const [ex, setEx] = useState<ExId>("mg");
  const e = EX[ex];
  return (
    <>
      <SectionHead
        icon={Flame}
        kicker="ص 26 · الأهداف: أتعرّف تفاعل الاحتراق"
        title="الاحتراق: حين تلتقي المادة بالأكسجين"
        tags={
          <>
            <Tag tone="white">تعريف الكتاب</Tag>
            <Tag tone="white">مثلث الاحتراق</Tag>
            <Tag tone="white">الشمعة والوعاء</Tag>
          </>
        }
      >
        الاحتراق ليس «نيراناً» فقط، بل تفاعل كيميائي له تعريف دقيق وشروط واضحة. اكتشفها بنفسك ثم تعرّف على أمثلة بمعادلاتها.
      </SectionHead>

      <Card>
        <div className="grid gap-3">
          <BookQuote p="26">الاحتراق: هو تفاعل المادة مع الأكسجين عند درجة حرارة مناسبة.</BookQuote>
          <BookQuote p="26">تختلف نواتج الاحتراق حسب كمية الهواء (الأكسجين) المتوفرة.</BookQuote>
        </div>
        <div className="mt-5 rounded-3xl bg-gradient-to-b from-leaf-50 to-white p-4 ring-1 ring-leaf-100">
          <p className="mb-2 text-center text-sm font-bold text-muted">مخطط التعريف</p>
          <WordEq reactants={["مادة (وقود)", "الأكسجين"]} products={["نواتج الاحتراق"]} condition="حرارة مناسبة" roles={false} />
        </div>
      </Card>

      <TriangleLab />
      <CandleLab />

      <Card>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <H3 icon={FlaskConical}>أمثلة على تفاعلات الاحتراق</H3>
          <Segmented value={ex} onChange={setEx} options={(Object.keys(EX) as ExId[]).map((k) => ({ id: k, label: EX[k].name }))} />
        </div>
        <div key={ex} className="animate-pop rounded-3xl bg-gradient-to-b from-leaf-50 to-white p-5 ring-1 ring-leaf-100">
          <WordEq reactants={e.r} products={e.p} condition="حرارة مناسبة" />
          <p className="mt-2 text-center text-sm text-muted">{e.note}</p>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Callout tone="ok" title="القاسم المشترك">
            في كل الأمثلة: المادة تتفاعل مع <b>الأكسجين</b>، والنواتج غالباً <b>أكاسيد</b> (أكسيد المغنزيوم، ثنائي أكسيد الكربون، أكسيد الهيدروجين = الماء).
          </Callout>
          <Callout tone="safety" title="احتياط">
            حتى مع «حرارة مناسبة» لا تجرّب الاحتراق وحدك: النار تحتاج إشراف شخص بالغ ومكاناً جيد التهوية.
          </Callout>
        </div>
      </Card>

      <Card>
        <H3 icon={ShieldAlert}>اختبر فهمك</H3>
        <div className="mt-4 space-y-4">
          <BookQuote p="28">غاز يساعد على احتراق الوقود المنزلي:</BookQuote>
          <Choice
            options={["الهدروجين", "الأكسجين", "ثنائي أكسيد الكربون", "النتروجين"]}
            answer={1}
            cols={4}
            bare
            why={
              <>
                الأكسجين <Chem f="O2" /> — بحسب تعريف الكتاب: الاحتراق هو تفاعل المادة مع الأكسجين عند درجة حرارة مناسبة.
              </>
            }
          />
          <Choice
            prompt="في تجربة الشمعة تحت الوعاء، ما سبب انطفاء الشمعة؟"
            options={["لأن الوعاء بارد", "لأن الأكسجين في الوعاء استُهلك", "لأن الشمعة نفدت", "لأن الوعاء شفاف"]}
            answer={1}
            cols={2}
            why="بالضبط: الاحتراق يحتاج أكسجيناً، وحين يُستهلك ما في الوعاء ينكسر ضلع «الأكسجين» من المثلث."
          />
        </div>
        <p className="mt-4 flex items-center gap-2 text-sm text-muted">
          <Sparkles size={14} /> ما يحدث عند <b>نقص</b> الأكسجين له قصة خاصة: انتقل إلى محطة «موقد بنزن» (<Num>8</Num>).
        </p>
      </Card>
    </>
  );
}
