import { useMemo, useState } from "react";
import { Calculator, Plus, X, Trash2, Dices, CheckCircle2, XCircle } from "lucide-react";
import { Card, SectionTitle, Callout, Btn, EqSteps, Slider } from "../components/ui";
import { M } from "../components/Math";
import { SvgDefs, SvgMath, SvgTag, C } from "../components/svgKit";
import type { TabProps } from "./IntroTab";

type Dir = "R" | "L";
type Fo = { id: number; dir: Dir; mag: number };

const BOOK: Fo[] = [
  { id: 1, dir: "R", mag: 230 },
  { id: 2, dir: "R", mag: 350 },
  { id: 3, dir: "R", mag: 220 },
  { id: 4, dir: "L", mag: 360 },
  { id: 5, dir: "L", mag: 340 },
];

let uid = 100;

function NumberLine({ forces, pos }: { forces: Fo[]; pos: Dir }) {
  const sign = (f: Fo) => (f.dir === pos ? 1 : -1);
  const partial: number[] = [0];
  forces.forEach((f) => partial.push(partial[partial.length - 1] + sign(f) * f.mag));
  const maxAbs = Math.max(20, ...partial.map(Math.abs));
  const s = Math.min(6, 330 / maxAbs);
  const unit = [10, 20, 50, 100, 200].find((u) => u * s >= 46) ?? 200;
  // المحور: الجهة الموجبة نحو اليمين دائماً على الشاشة إذا pos=R وإلا نعكس العرض ليبقى القراءة من اليسار لليمين
  const X = (p: number) => 400 + p * s;
  const y0 = 215;
  const kmax = Math.floor(380 / s / unit);
  const ticks: number[] = [];
  for (let k = -kmax; k <= kmax; k++) ticks.push(k * unit);
  const net = partial[partial.length - 1];
  return (
    <svg viewBox="0 0 800 310" className="w-full rounded-2xl border border-leaf-200 bg-white" style={{ direction: "ltr" }}>
      <SvgDefs />
      <defs>
        <pattern id="grid4" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="#edf3ea" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="800" height="310" fill="url(#grid4)" />
      <line x1="16" y1={y0} x2="784" y2={y0} stroke="#2f5837" strokeWidth="3" />
      <polygon points={`784,${y0} 772,${y0 - 7} 772,${y0 + 7}`} fill="#2f5837" />
      {ticks.map((t) => (
        <g key={t}>
          <line x1={X(t)} y1={y0 - 7} x2={X(t)} y2={y0 + 7} stroke="#2f5837" strokeWidth="2" />
          <SvgMath x={X(t)} y={y0 + 24} tex={String(t)} size={13} w={60} color="#2f5837" />
        </g>
      ))}
      {forces.map((f, i) => {
        const x1 = X(partial[i]);
        const x2 = X(partial[i + 1]);
        const h = 36 + (i % 3) * 14 + Math.min(40, f.mag * s * 0.12);
        const cy = y0 - h * 2;
        const col = f.dir === "R" ? C.f2 : C.f1;
        const ang = Math.atan2(y0 - cy, x2 - (x1 + x2) / 2);
        const hx = x2;
        const hy = y0;
        const a1 = ang + 2.5;
        const a2 = ang - 2.5;
        return (
          <g key={f.id} className="fade-up">
            <path d={`M${x1},${y0} Q${(x1 + x2) / 2},${cy} ${x2},${y0}`} fill="none" stroke={col} strokeWidth="5" strokeLinecap="round" />
            <polygon
              points={`${hx},${hy} ${hx + 14 * Math.cos(a1)},${hy + 14 * Math.sin(a1)} ${hx + 14 * Math.cos(a2)},${hy + 14 * Math.sin(a2)}`}
              fill={col}
            />
            <circle cx={x1} cy={y0} r="5" fill="#fff" stroke={col} strokeWidth="3" />
            <SvgMath
              x={(x1 + x2) / 2}
              y={y0 - h - 14}
              tex={`${sign(f) > 0 ? "+" : "-"}${f.mag}`}
              size={14}
              w={70}
              color={col}
              bg="#fff"
            />
          </g>
        );
      })}
      <circle cx={X(0)} cy={y0} r="8" fill="#2f5837" />
      <SvgTag x={X(0)} y={y0 + 58} text="البداية" color="#2f5837" size={12} w={64} />
      {forces.length > 0 && (
        <g>
          <line x1={X(net)} y1={y0} x2={X(net)} y2={y0 + 50} stroke={C.res} strokeWidth="3" />
          <circle cx={X(net)} cy={y0} r="9" fill={C.res} stroke="#fff" strokeWidth="3" />
          <SvgMath x={X(net)} y={y0 + 72} tex={`F=${net > 0 ? "+" : ""}${net}\\,\\mathrm{N}`} color="#fff" bg={C.res} size={15} w={130} />
        </g>
      )}
      <g>
        <SvgTag x={110} y={28} text={`الجهة الموجبة: ${pos === "R" ? "نحو اليمين" : "نحو اليسار"}`} color={C.res} w={200} />
      </g>
    </svg>
  );
}

function PosArrowNote({ pos }: { pos: Dir }) {
  return (
    <div className="text-xs text-leaf-600">
      {pos === "R"
        ? "قوة نحو اليمين = إشارة موجبة (+)، قوة نحو اليسار = إشارة سالبة (−)."
        : "اخترت اليسار موجباً، فالقوى نحو اليسار (+) والقوى نحو اليمين (−). المحور المرسوم يعرض القيم الجبرية ويزداد دائماً نحو اليمين، لذلك تنعكس إشارات الأسهم."}
    </div>
  );
}

function Practice() {
  const gen = () => {
    const r = (a: number, b: number) => 5 * (a + Math.floor(Math.random() * (b - a + 1)));
    return { right: [r(3, 12), r(2, 10)], left: [r(4, 22)] };
  };
  const [p, setP] = useState(gen);
  const [ans, setAns] = useState("");
  const [dir, setDir] = useState<"R" | "L" | "Z" | "">("");
  const [shown, setShown] = useState(false);
  const sumR = p.right.reduce((a, b) => a + b, 0);
  const sumL = p.left.reduce((a, b) => a + b, 0);
  const net = sumR - sumL;
  const correctDir = net > 0 ? "R" : net < 0 ? "L" : "Z";
  const ok = Number(ans) === Math.abs(net) && dir === correctDir;
  const expr = `F = ${p.right.join(" + ")} - ${p.left.join(" - ")}`;
  return (
    <Card className="p-5 md:p-7">
      <SectionTitle icon={<Dices />} title="تدرّب: احسب المحصّلة الجبرية" sub="مسألة جديدة في كل مرة" />
      <div className="rounded-2xl bg-white border border-leaf-200 p-4 leading-loose">
        على حامل واحد تؤثر قوى نحو <b className="text-f2">اليمين</b> شدّاتها{" "}
        <M tex={p.right.map((v) => `${v}\\,\\mathrm{N}`).join(",\\;")} /> وقوة نحو <b className="text-f1">اليسار</b> شدّتها{" "}
        <M tex={`${p.left[0]}\\,\\mathrm{N}`} />. ما شدّة المحصّلة وجهتها؟
      </div>
      <div className="grid gap-3 md:grid-cols-[1fr_1fr_auto] mt-3 items-end">
        <label className="block">
          <div className="text-sm font-semibold text-leaf-700 mb-1">الشدّة (بالنيوتن)</div>
          <input
            dir="ltr"
            inputMode="numeric"
            value={ans}
            onChange={(e) => setAns(e.target.value.replace(/[^0-9]/g, ""))}
            className="w-full rounded-xl border-2 border-leaf-200 focus:border-leaf-500 outline-none px-4 py-2 text-lg bg-white"
            placeholder="0"
          />
        </label>
        <div>
          <div className="text-sm font-semibold text-leaf-700 mb-1">الجهة</div>
          <div className="flex gap-2">
            {(
              [
                ["L", "يسار"],
                ["Z", "لا جهة"],
                ["R", "يمين"],
              ] as const
            ).map(([v, t]) => (
              <button
                key={v}
                onClick={() => setDir(v)}
                className={`flex-1 rounded-xl border-2 px-3 py-2 font-semibold cursor-pointer transition ${dir === v ? "bg-leaf-700 border-leaf-700 text-white" : "border-leaf-200 bg-white hover:bg-leaf-50"}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <div className="flex gap-2">
          <Btn onClick={() => setShown(true)} disabled={!ans || !dir}>تحقق</Btn>
          <Btn variant="ghost" onClick={() => { setP(gen()); setAns(""); setDir(""); setShown(false); }}>مسألة أخرى</Btn>
        </div>
      </div>
      {shown && (
        <div className={`mt-4 rounded-2xl p-4 pop-in ${ok ? "bg-leaf-100 text-leaf-900" : "bg-amber-50 text-amber-900"}`}>
          <div className="flex items-center gap-2 font-bold mb-2">
            {ok ? <CheckCircle2 /> : <XCircle />} {ok ? "إجابة صحيحة!" : "راجع الحل:"}
          </div>
          <div className="space-y-1">
            <div><M tex={`${expr}`} /></div>
            <div><M tex={`F = ${sumR} - ${sumL} = ${net}\\,\\mathrm{N}`} /></div>
            <div className="text-sm">{net > 0 ? "الإشارة موجبة: المحصّلة نحو اليمين." : net < 0 ? "الإشارة سالبة: المحصّلة نحو اليسار، وشدّتها القيمة المطلقة." : "المحصّلة صفر."}</div>
          </div>
        </div>
      )}
    </Card>
  );
}

export default function AlgebraTab({ go }: TabProps) {
  const [forces, setForces] = useState<Fo[]>([
    { id: 1, dir: "R", mag: 30 },
    { id: 2, dir: "L", mag: 20 },
    { id: 3, dir: "R", mag: 15 },
  ]);
  const [mag, setMag] = useState(20);
  const [pos, setPos] = useState<Dir>("R");

  const add = (dir: Dir) => forces.length < 8 && setForces((f) => [...f, { id: uid++, dir, mag }]);
  const signed = (f: Fo) => (f.dir === pos ? f.mag : -f.mag);

  const { exprTex, stepLines, net, sumPlus, sumMinus } = useMemo(() => {
    const vals = forces.map(signed);
    const render = (v: number, i: number) => (i === 0 ? (v < 0 ? `-${-v}` : `${v}`) : v < 0 ? ` - ${-v}` : ` + ${v}`);
    const exprTex = vals.length ? `F = ${vals.map(render).join("")}` : "F = 0";
    const stepLines: { label: string; tex: string }[] = [];
    let acc = vals[0] ?? 0;
    for (let i = 1; i < vals.length; i++) {
      const next = acc + vals[i];
      stepLines.push({ label: `الخطوة ${i}`, tex: `${acc < 0 ? `(${acc})` : acc} ${vals[i] < 0 ? "-" : "+"} ${Math.abs(vals[i])} = ${next}` });
      acc = next;
    }
    return {
      exprTex,
      stepLines,
      net: acc,
      sumPlus: vals.filter((v) => v > 0).reduce((a, b) => a + b, 0),
      sumMinus: vals.filter((v) => v < 0).reduce((a, b) => a + b, 0),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [forces, pos]);

  const physDir = net === 0 ? "لا اتجاه" : (net > 0) === (pos === "R") ? "نحو اليمين" : "نحو اليسار";

  return (
    <div className="space-y-6">
      <Card className="p-5 md:p-7">
        <SectionTitle number="6" title="المحصّلة الجبرية: عدد أي قوى على حامل واحد" sub="درس إثرائي يتجاوز الكتاب — تعميم القانونين في قاعدة واحدة" />
        <p className="leading-loose">
          تعلّمنا حالتين: الجمع عندما تكون القوتان في جهة واحدة، والطرح عندما تتعاكسان. هل نحفظ قانونين؟ لا! نستطيع جمعهما في قانون واحد
          إذا اخترنا <b>جهةً موجبة</b> على الحامل: القوى في الجهة الموجبة تأخذ إشارة <M tex="+" /> والقوى في الجهة المعاكسة تأخذ إشارة <M tex="-" />، ثم <b>نجمع جبرياً من اليسار إلى اليمين</b>:
        </p>
        <div className="mt-3 rounded-2xl bg-leaf-800 text-white p-4 text-2xl">
          <M tex="F = F_1 + F_2 + F_3 + \cdots + F_n" />
        </div>
        <div className="mt-3 grid sm:grid-cols-3 gap-2 text-sm">
          <div className="rounded-xl bg-leaf-50 border border-leaf-200 p-3">إذا كانت <M tex="F > 0" /> ← المحصّلة في الجهة الموجبة.</div>
          <div className="rounded-xl bg-leaf-50 border border-leaf-200 p-3">إذا كانت <M tex="F < 0" /> ← المحصّلة في الجهة المعاكسة.</div>
          <div className="rounded-xl bg-leaf-50 border border-leaf-200 p-3">إذا كانت <M tex="F = 0" /> ← القوى متوازنة.</div>
        </div>
      </Card>

      <Card className="p-5 md:p-7">
        <SectionTitle icon={<Calculator />} title="بنّاء المحصّلة على محور القوى" sub="كل قوة قفزة على المحور: إلى اليمين أو اليسار. أين تنتهي القفزات؟ هناك المحصّلة!" />
        <NumberLine forces={forces} pos={pos} />

        <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr] mt-4 items-start">
          <div className="space-y-3">
            <Slider label="شدّة القوة المضافة" tex="F" value={mag} min={5} max={100} step={5} onChange={setMag} color="#4e8a50" />
            <div className="grid grid-cols-2 gap-2" dir="ltr">
              <button onClick={() => add("L")} className="rounded-xl py-2.5 font-bold text-white flex justify-center items-center gap-2 cursor-pointer active:scale-95 transition" style={{ background: C.f1 }}>
                <Plus size={16} /> نحو اليسار
              </button>
              <button onClick={() => add("R")} className="rounded-xl py-2.5 font-bold text-white flex justify-center items-center gap-2 cursor-pointer active:scale-95 transition" style={{ background: C.f2 }}>
                نحو اليمين <Plus size={16} />
              </button>
            </div>
            <div className="rounded-2xl bg-white border border-leaf-200 p-3">
              <div className="text-sm font-semibold text-leaf-700 mb-2">اختر الجهة الموجبة</div>
              <div className="flex gap-2" dir="ltr">
                <Btn variant="soft" active={pos === "L"} onClick={() => setPos("L")}>اليسار موجب</Btn>
                <Btn variant="soft" active={pos === "R"} onClick={() => setPos("R")}>اليمين موجب</Btn>
              </div>
              <div className="mt-2"><PosArrowNote pos={pos} /></div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Btn variant="ghost" onClick={() => setForces(BOOK.map((b) => ({ ...b, id: uid++ })))}>مسألة شدّ الحبل (الكتاب)</Btn>
              <Btn variant="ghost" onClick={() => setForces([])}><Trash2 size={14} /> مسح</Btn>
            </div>
          </div>

          <div className="space-y-3">
            <div className="rounded-2xl bg-white border border-leaf-200 p-3 min-h-16 flex flex-wrap gap-2" dir="ltr">
              {forces.length === 0 && <span className="text-leaf-500 text-sm px-2 py-1" dir="rtl">أضف قوى لتبدأ…</span>}
              {forces.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setForces((s) => s.filter((x) => x.id !== f.id))}
                  className="group flex items-center gap-1.5 rounded-full ps-3 pe-2 py-1 text-white font-bold text-sm cursor-pointer"
                  style={{ background: f.dir === "R" ? C.f2 : C.f1 }}
                  title="اضغط للحذف"
                >
                  <M tex={`${f.dir === "R" ? "\\rightarrow" : "\\leftarrow"}\\;${f.mag}`} />
                  <X size={14} className="opacity-70 group-hover:opacity-100" />
                </button>
              ))}
            </div>
            <EqSteps
              steps={[
                { label: "نكتب الإشارات", tex: exprTex },
                ...stepLines,
              ]}
              result={`F = ${net > 0 ? "+" : ""}${net}\\,\\mathrm{N}`}
            />
            <div className="rounded-2xl bg-leaf-50 border border-leaf-200 p-3 text-[0.95rem]">
              <b>الاتجاه الفيزيائي للمحصّلة:</b> {physDir}، وشدّتها <M tex={`${Math.abs(net)}\\,\\mathrm{N}`} />.
              <div className="text-xs text-leaf-600 mt-1">
                مجموع الموجبات <M tex={String(sumPlus)} /> ومجموع السالبات <M tex={String(sumMinus)} /> ← الجمع الجبري <M tex={`${sumPlus}${sumMinus < 0 ? ` - ${-sumMinus}` : ""} = ${net}`} />.
              </div>
            </div>
          </div>
        </div>
      </Card>

      <Callout tone="tip" title="جرّب هذا الاكتشاف">
        بدّل «الجهة الموجبة» وانظر: تتغير إشارة <M tex="F" /> لكن <b>الاتجاه الفيزيائي</b> وشدّة المحصّلة لا يتغيران أبداً. الإشارة مجرد اتفاق لنا نحن، أمّا الطبيعة فلا تهتمّ باتفاقنا!
      </Callout>

      <Practice />

      <Callout tone="fact" title="إثراء: لماذا من اليسار إلى اليمين؟">
        في الرياضيات نقرأ العمليات ونحسبها من اليسار إلى اليمين، وكذلك المحور العددي يتزايد نحو اليمين. لذلك نرسم القوى كقفزات على محور ممتدّ نحو اليمين، فيتطابق ما نراه مع ما نحسبه.
        <div className="mt-3"><Btn onClick={() => go("tug")}>التالي: تحدّي شدّ الحبل</Btn></div>
      </Callout>
    </div>
  );
}
