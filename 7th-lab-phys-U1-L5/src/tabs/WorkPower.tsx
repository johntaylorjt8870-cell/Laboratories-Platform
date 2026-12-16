import { useState } from "react";
import { Pause, Play, RotateCcw, Zap } from "lucide-react";
import { M, MB, SvgMath, fmt } from "@/components/Math";
import { NumAnswer } from "@/components/NumAnswer";
import { Btn, Callout, Card, Example, H3, P, Predict, SectionHead, Slider, Stage, Stat } from "@/components/ui";
import { usePlayer } from "@/hooks/usePlayer";
import type { TabProps } from "./types";

const GY = 336;
const SC = 80;

function Crane({ cx, hCur, hTot, t, name, color, tsim }: { cx: number; hCur: number; hTot: number; t: number; name: string; color: string; tsim: number }) {
  const cy = GY - 34 - hCur * SC;
  const done = tsim >= t - 1e-9;
  return (
    <g>
      {/* الصاري والذراع */}
      <rect x={cx + 70} y="46" width="14" height={GY - 46} rx="3" fill="url(#g-metal-d)" stroke="#44574f" strokeWidth="2" />
      <rect x={cx - 56} y="46" width="140" height="14" rx="4" fill="url(#g-metal-d)" stroke="#44574f" strokeWidth="2" />
      <circle cx={cx} cy="76" r="11" fill="url(#g-metal)" stroke="#44574f" strokeWidth="2" />
      <line x1={cx} y1="60" x2={cx} y2="66" stroke="#44574f" strokeWidth="4" />
      <line x1={cx} y1="87" x2={cx} y2={cy} stroke="#7d5f22" strokeWidth="4" />
      {/* المسطرة */}
      <line x1={cx - 70} y1={GY} x2={cx - 70} y2={GY - hTot * SC} stroke="#6d817a" strokeWidth="2" />
      {Array.from({ length: Math.floor(hTot * 2) + 1 }).map((_, i) => (
        <g key={i}>
          <line x1={cx - 76} y1={GY - i * 0.5 * SC} x2={cx - 64} y2={GY - i * 0.5 * SC} stroke="#6d817a" strokeWidth={i % 2 === 0 ? 2.500 : 1.500} />
          {i % 2 === 0 && <SvgMath x={cx - 92} y={GY - i * 0.5 * SC} tex={String(i / 2)} w={26} h={18} size={12} color="#3b7859" />}
        </g>
      ))}
      <line x1={cx - 70} y1={GY - hTot * SC} x2={cx + 60} y2={GY - hTot * SC} stroke="#3b7ea6" strokeWidth="2" strokeDasharray="6 5" />
      {/* الحمل */}
      <g filter="url(#soft-shadow)">
        <rect x={cx - 28} y={cy} width="56" height="34" rx="7" fill="url(#g-resist)" stroke="#7a2a1b" strokeWidth="2.500" />
        <rect x={cx - 21} y={cy + 6} width="42" height="22" rx="4" fill="none" stroke="#fff" strokeOpacity=".4" strokeDasharray="5 4" />
      </g>
      {/* لافتة */}
      <rect x={cx - 66} y="12" width="132" height="28" rx="14" fill={color} />
      <text x={cx} y="31" textAnchor="middle" fontSize="14" fontWeight="700" fill="#fff">{name}</text>
      <SvgMath x={cx} y={GY + 24} tex={`t=${fmt(Math.min(tsim, t), 1)}\\,\\mathrm{s}\\;/\\;${fmt(t, 0)}\\,\\mathrm{s}`} w={190} h={26} size={15} color={done ? "#2f5f48" : "#17322a"} bold />
      {done && (
        <g>
          <rect x={cx - 40} y={GY - hTot * SC - 34} width="80" height="24" rx="12" fill="#2f5f48" />
          <text x={cx} y={GY - hTot * SC - 17} textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff">وصلت ✓</text>
        </g>
      )}
    </g>
  );
}

export default function WorkPower({ no, total }: TabProps) {
  const [F, setF] = useState(500);
  const [h, setH] = useState(1.5);
  const [tA, setTA] = useState(10);
  const [tB, setTB] = useState(5);
  const Tm = Math.max(tA, tB);
  const pl = usePlayer(Tm * 450);
  const tsim = pl.p * Tm;
  const Wk = F * h;
  const PA = Wk / tA;
  const PB = Wk / tB;

  return (
    <>
      <SectionHead
        no={no}
        total={total}
        icon={Zap}
        title="الرفع بين العمل والاستطاعة"
        lead="الآلة قد تسهّل الرفع، لكن الزمن الذي يستغرقه الرفع يخبرنا شيئاً آخر: **الاستطاعة**. فالعمل نفسه المنجز في نصف الزمن يعني ضعف الاستطاعة — لا ضعف الفائدة الآلية!"
        goals={["حساب العمل $W=Fh$", "حساب الاستطاعة $P=W/t$", "التمييز بينها وبين الفائدة الآلية"]}
      />

      <Card>
        <H3 icon={Zap}>القانونان</H3>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl bg-effort-soft/70 p-4 ring-1 ring-effort/30">
            <div className="font-bold text-[#6b410a]">العمل (رفع شاقولي)</div>
            <MB t={String.raw`W=F\,h`} />
            <p className="text-[0.93rem] leading-7">
              <M t="W" /> العمل بالجول <M t="\mathrm{J}" />، <M t="F" /> شدة قوة الرفع بالنيوتن، <M t="h" /> الارتفاع بالمتر.
            </p>
          </div>
          <div className="rounded-2xl bg-sky-soft/70 p-4 ring-1 ring-sky/30">
            <div className="font-bold text-[#1d4660]">الاستطاعة</div>
            <MB t={String.raw`P=\frac{W}{t}`} />
            <p className="text-[0.93rem] leading-7">
              <M t="P" /> الاستطاعة بالواط <M t="\mathrm{W}" />، <M t="t" /> الزمن بالثانية <M t="\mathrm{s}" />.
            </p>
          </div>
        </div>
        <Callout kind="warn" title="شروط الاستعمال">
          نطبّق <M t="W=Fh" /> حين تكون قوة الرفع ثابتة وموازية للانتقال <strong>وفي جهته نفسها</strong>. وفي المثال نفترض أن قوة الرفع تساوي شدة الثقل.
        </Callout>
        <Callout kind="mistake" title="ثلاثة أشكال لحرف واحد!">
          <M t="w" /> (صغيرة): شدة الثقل في مسألة الميزان، <M t="W" /> (مائلة): العمل، و<M t={String.raw`\mathrm{W}`} /> (قائمة بعد قيمة): وحدة الواط.
        </Callout>
      </Card>

      <div className="grid items-start gap-6 lg:grid-cols-[1.75fr_1fr]">
        <Card className="space-y-4">
          <H3>سباق الرافعتين</H3>
          <Stage caption={`الزمن المحاكى: ${fmt(tsim, 1)} ث`}>
            <svg viewBox="0 -26 640 406" role="img" aria-label="رافعتان ترفعان الحمل نفسه إلى الارتفاع نفسه في زمنين مختلفين">
              <rect x="0" y={GY} width="640" height="44" fill="url(#g-ground)" />
              <line x1="0" y1={GY} x2="640" y2={GY} stroke="#4f9570" strokeWidth="3" />
              <Crane cx={170} hCur={h * Math.min(1, tsim / tA)} hTot={h} t={tA} name={`الرافعة A`} color="#2f5f48" tsim={tsim} />
              <Crane cx={470} hCur={h * Math.min(1, tsim / tB)} hTot={h} t={tB} name={`الرافعة B`} color="#d98a2b" tsim={tsim} />
            </svg>
          </Stage>
          <div className="flex flex-wrap items-center gap-2">
            <Btn onClick={pl.toggle} icon={pl.playing ? Pause : Play}>{pl.playing ? "إيقاف مؤقت" : pl.p >= 1 ? "أعد السباق" : "ابدأ الرفع"}</Btn>
            <Btn variant="ghost" icon={RotateCcw} onClick={pl.reset}>إعادة الضبط</Btn>
            <Btn variant="sand" onClick={() => { setF(500); setH(1.5); setTA(10); setTB(5); pl.reset(); }}>مثال الكتاب</Btn>
          </div>
        </Card>

        <div className="space-y-6">
          <Card tone="soft">
            <H3>المعطيات</H3>
            <Slider label="[[e:قوة الرفع]] (تساوي الثقل)" value={F} min={100} max={1000} step={50} unit="N" color="var(--color-effort)" onChange={setF} />
            <Slider label="[[s:الارتفاع]] h" value={h} min={0.5} max={3} step={0.5} decimals={1} unit="m" color="var(--color-sky)" onChange={(v) => { setH(v); pl.reset(); }} />
            <Slider label="زمن الرافعة A" value={tA} min={2} max={20} step={1} unit="s" color="var(--color-moss-600)" onChange={(v) => { setTA(v); pl.reset(); }} />
            <Slider label="زمن الرافعة B" value={tB} min={2} max={20} step={1} unit="s" color="var(--color-effort)" onChange={(v) => { setTB(v); pl.reset(); }} />
          </Card>
          <div className="grid grid-cols-2 gap-2.5">
            <Stat tone="moss" label="العمل (لكلتيهما)" tex={`${fmt(Wk, 0)}\\,\\mathrm{J}`} />
            <Stat tone="sky" label="نسبة الاستطاعتين" tex={`\\dfrac{P_B}{P_A}=${fmt(PB / PA, 2)}`} />
            <Stat tone="fulcrum" label="استطاعة A" tex={`${fmt(PA, 1)}\\,\\mathrm{W}`} />
            <Stat tone="effort" label="استطاعة B" tex={`${fmt(PB, 1)}\\,\\mathrm{W}`} />
          </div>
        </div>
      </div>

      <Card>
        <H3>مثال الكتاب محلولاً</H3>
        <Example
          title="رافعة ترفع ثقلاً"
          source="ص 62"
          steps={[
            "المقاومة $500\\,\\mathrm{N}$ والارتفاع $1.5\\,\\mathrm{m}$. نفترض قوة رفع ثابتة تساوي الثقل وفي جهة الانتقال.",
            { math: String.raw`W=Fh=500\times1.5=750\,\mathrm{J}` },
            { math: String.raw`t=10\,\mathrm{s}:\;P=\frac{750}{10}=75\,\mathrm{W}\qquad t=5\,\mathrm{s}:\;P=\frac{750}{5}=150\,\mathrm{W}` },
            "العمل نفسه في نصف الزمن يعني **ضعف الاستطاعة**، لا ضعف الفائدة الآلية.",
          ]}
        />
        <Predict
          q="رُفع الحمل نفسه إلى الارتفاع نفسه في نصف الزمن، مع بقاء العمل نفسه. ماذا يحدث للاستطاعة؟"
          options={["تتضاعف", "تنخفض للنصف", "تبقى نفسها", "تساوي الفائدة الآلية"]}
          correct={0}
          explain="$P=W/t$. عند ثبات العمل ونقص الزمن إلى النصف تتضاعف الاستطاعة."
        />
        <NumAnswer q="رُفع حمل شدته $400\,\mathrm{N}$ إلى ارتفاع $2\,\mathrm{m}$ خلال $8\,\mathrm{s}$. احسب الاستطاعة." unit="W" answer={100} explain="$W=400\times2=800\,\mathrm{J}$ ثم $P=800\div8=100\,\mathrm{W}$." hint="احسب العمل أولاً ثم اقسمه على الزمن." tag="احسب خطوتين" />
        <div className="mt-4 overflow-x-auto rounded-2xl border border-moss-200">
          <table className="w-full min-w-[30rem] text-[0.95rem]">
            <thead className="bg-moss-700 text-white">
              <tr><th className="p-3 text-start">وجه المقارنة</th><th className="p-3 text-start">الفائدة الآلية</th><th className="p-3 text-start">الاستطاعة</th></tr>
            </thead>
            <tbody className="[&_td]:border-t [&_td]:border-moss-100 [&_td]:p-3">
              <tr><td className="font-bold">ماذا تقارن؟</td><td>شدتي المقاومة والجهد</td><td>العمل بالزمن</td></tr>
              <tr className="bg-moss-50"><td className="font-bold">الوحدة</td><td>بلا وحدة</td><td>الواط <M t={String.raw`\mathrm{W}`} /></td></tr>
              <tr><td className="font-bold">هل تتغير بتسريع الرفع؟</td><td>لا</td><td>نعم</td></tr>
            </tbody>
          </table>
        </div>
        <P className="mt-3">الفائدة الآلية ليست استطاعة: الأولى نسبة بلا وحدة، والثانية معدّل إنجاز العمل وتُقاس بالواط.</P>
      </Card>
    </>
  );
}
