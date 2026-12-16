import { useRef, useState } from "react";
import { Check, Layers, Move } from "lucide-react";
import { M, R, SvgMath, fmt } from "@/components/Math";
import { Callout, Card, H3, Legend, P, Predict, SectionHead, Slider, Stage, Stat } from "@/components/ui";
import { cn } from "@/utils/cn";
import type { TabProps } from "./types";

type K = "F" | "E" | "R";
const X0 = 70;
const STEP = 50;
const BY = 150;
const CM = 5; // سنتيمتر لكل خانة
const xs = (s: number) => X0 + s * STEP;

const TOOLS: { t: string; k: 1 | 2 | 3; why: string }[] = [
  { t: "المقص", k: 1, why: "المسمار الذي يربط الشفرتين هو الارتكاز، وهو بين اليد والقماش." },
  { t: "الميزان ذو الكفتين", k: 1, why: "الارتكاز في المنتصف بين الكفّتين." },
  { t: "كسارة الجوز", k: 2, why: "الجوزة (المقاومة) بين المفصل (الارتكاز) واليد (الجهد)." },
  { t: "عربة الحدائق", k: 2, why: "الحمل (المقاومة) بين العجلة (الارتكاز) واليدين (الجهد)." },
  { t: "فتّاحة الزجاجات", k: 2, why: "الارتكاز عند حافة الغطاء، والمقاومة بينه وبين اليد." },
  { t: "صنارة السمك", k: 3, why: "اليد القريبة من المقبض (الجهد) بين الارتكاز والسمكة (المقاومة)." },
  { t: "الملقط", k: 3, why: "الضغط (الجهد) يقع بين المفصل (الارتكاز) والطرف الذي يمسك الشيء." },
  { t: "الدباسة (بحسب تمثيل الكتاب)", k: 3, why: "في تمثيل الكتاب يقع الجهد بين الارتكاز والمقاومة." },
];

const TYPES = {
  1: { name: "النوع الأول", mid: "نقطة الارتكاز", ex: "المقص — الميزان — الأرجوحة", ma: "تكون الفائدة أكبر من $1$ أو تساويه أو أصغر منه بحسب الذراعين", color: "#1f6b66" },
  2: { name: "النوع الثاني", mid: "قوة المقاومة", ex: "كسارة الجوز — عربة الحدائق", ma: "ذراع الجهد أطول دائماً: الفائدة أكبر من $1$", color: "#c4553f" },
  3: { name: "النوع الثالث", mid: "قوة الجهد", ex: "صنارة السمك — الدباسة", ma: "ذراع الجهد أقصر دائماً: الفائدة أصغر من $1$", color: "#d98a2b" },
} as const;

export default function LeverTypes({ no, total }: TabProps) {
  const [pos, setPos] = useState<Record<K, number>>({ F: 5, R: 2, E: 9 });
  const [drag, setDrag] = useState<K | null>(null);
  const [tilt, setTilt] = useState(0);
  const [done, setDone] = useState<number[]>([]);
  const [tools, setTools] = useState<Record<number, number>>({});
  const svgRef = useRef<SVGSVGElement>(null);

  const order = (["F", "E", "R"] as K[]).sort((a, b) => pos[a] - pos[b]);
  const mid = order[1];
  const kind: 1 | 2 | 3 = mid === "F" ? 1 : mid === "R" ? 2 : 3;
  const T = TYPES[kind];
  const dE = Math.abs(pos.E - pos.F) * CM;
  const dR = Math.abs(pos.R - pos.F) * CM;
  const ma = dE / dR;
  const sameSide = (pos.E - pos.F) * (pos.R - pos.F) > 0;
  const eDown = !sameSide;

  const rad = (tilt * Math.PI) / 180;
  const pt = (s: number) => ({ x: xs(pos.F) + (xs(s) - xs(pos.F)) * Math.cos(rad), y: BY + (xs(s) - xs(pos.F)) * Math.sin(rad) });
  const pE = pt(pos.E);
  const pR = pt(pos.R);
  const pF = { x: xs(pos.F), y: BY };
  const moveE = Math.abs(dE * Math.sin(rad));
  const moveR = Math.abs(dR * Math.sin(rad));

  const toSlot = (e: React.PointerEvent) => {
    const svg = svgRef.current!;
    const pt0 = svg.createSVGPoint();
    pt0.x = e.clientX;
    pt0.y = e.clientY;
    const p = pt0.matrixTransform(svg.getScreenCTM()!.inverse());
    return Math.max(0, Math.min(10, Math.round((p.x - X0) / STEP)));
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag) return;
    const s = toSlot(e);
    if (s === pos[drag]) return;
    if ((["F", "E", "R"] as K[]).some((k) => k !== drag && pos[k] === s)) return;
    const np = { ...pos, [drag]: s };
    setPos(np);
    const o = (["F", "E", "R"] as K[]).sort((a, b) => np[a] - np[b]);
    const kk = o[1] === "F" ? 1 : o[1] === "R" ? 2 : 3;
    setDone((d) => (d.includes(kk) ? d : [...d, kk]));
  };
  const start = (k: K) => (e: React.PointerEvent) => {
    svgRef.current?.setPointerCapture(e.pointerId);
    setDrag(k);
  };
  const preset = (k: 1 | 2 | 3) => {
    setTilt(0);
    setPos(k === 1 ? { F: 5, R: 2, E: 9 } : k === 2 ? { F: 0, R: 3, E: 9 } : { F: 0, E: 3, R: 9 });
  };

  const tok = (k: K) => (drag === k ? "grabbing" : "grab");
  const right = Object.entries(tools).filter(([i, a]) => TOOLS[+i].k === a).length;

  return (
    <>
      <SectionHead
        no={no}
        total={total}
        icon={Layers}
        title="الروافع: أين الارتكاز والجهد والمقاومة؟"
        lead="الرافعة جسم صلب يتحرك حول نقطة الارتكاز. لا يكفي أن نقول إن الأداة طويلة أو قصيرة لتصنيفها؛ العنصر الواقع بين العنصرين الآخرين هو المفتاح. اسحب الرموز الثلاثة بنفسك وشاهد كيف يتغير النوع!"
        goals={["تحديد عناصر الرافعة", "تصنيف الأنواع الثلاثة", "علاقة النوع بحركة المقاومة"]}
      />

      <div className="grid gap-4 md:grid-cols-3">
        {(
          [
            ["f", "نقطة الارتكاز", "النقطة التي تتحرك الرافعة حولها."],
            ["e", "قوة الجهد", "القوة التي نطبّقها على الرافعة."],
            ["r", "قوة المقاومة", "القوة التي تتغلّب عليها الرافعة."],
          ] as const
        ).map(([k, t, d]) => (
          <Card key={k} className="!p-4">
            <div className="mb-1 text-lg font-bold">
              <span className={cn("rounded-lg px-2.5 py-0.5", k === "f" ? "bg-fulcrum-soft text-fulcrum" : k === "e" ? "bg-effort-soft text-[#9a5d0e]" : "bg-resist-soft text-[#9c3a27]")}>{t}</span>
            </div>
            <p className="leading-8 text-moss-800">{d}</p>
          </Card>
        ))}
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[1.9fr_1fr]">
        <Card className="space-y-4">
          <H3 icon={Move}>اسحب لتبني رافعتك</H3>
          <Stage caption="اسحب الرموز على العارضة">
            <svg
              ref={svgRef}
              viewBox="0 0 640 330"
              role="img"
              aria-label="عارضة يمكن سحب نقطة الارتكاز والجهد والمقاومة عليها"
              onPointerMove={onMove}
              onPointerUp={() => setDrag(null)}
              onPointerCancel={() => setDrag(null)}
              style={{ touchAction: "none" }}
            >
              <rect x="0" y="292" width="640" height="38" fill="url(#g-ground)" />
              {/* علامات الخانات */}
              {Array.from({ length: 11 }).map((_, s) => (
                <g key={s}>
                  <line x1={xs(s)} y1={BY - 7} x2={xs(s)} y2={BY + 7} stroke="#78b08c" strokeWidth="2" opacity={tilt === 0 ? 1 : 0} />
                  <circle cx={xs(s)} cy="276" r="3" fill="#a6cdb2" />
                </g>
              ))}
              {/* العارضة */}
              <g transform={`rotate(${tilt} ${pF.x} ${pF.y})`}>
                <rect x={xs(0) - 24} y={BY - 7} width={xs(10) - xs(0) + 48} height="14" rx="7" fill="#f4f9f5" stroke="#2f5f48" strokeWidth="2.500" />
                {Array.from({ length: 11 }).map((_, s) => (
                  <line key={s} x1={xs(s)} y1={BY - 7} x2={xs(s)} y2={BY - 2} stroke="#78b08c" strokeWidth="2" />
                ))}
              </g>
              {/* الارتكاز */}
              <g style={{ cursor: tok("F") }} onPointerDown={start("F")}>
                <polygon points={`${pF.x},${BY + 6} ${pF.x - 26},${BY + 66} ${pF.x + 26},${BY + 66}`} fill="url(#g-moss)" stroke="#1f6b66" strokeWidth="3" strokeLinejoin="round" filter="url(#soft-shadow)" />
                <circle cx={pF.x} cy={BY} r="8" fill="#1f6b66" stroke="#fff" strokeWidth="3" />
                <rect x={pF.x - 30} y={BY + 40} width="60" height="30" fill="transparent" />
                <text x={pF.x} y={BY + 88} textAnchor="middle" fontSize="13" fontWeight="700" fill="#1f6b66">ارتكاز</text>
              </g>
              {/* المقاومة */}
              <g style={{ cursor: tok("R") }} onPointerDown={start("R")}>
                <line x1={pR.x} y1={pR.y} x2={pR.x} y2={pR.y + 30} stroke="#44574f" strokeWidth="3" />
                <rect x={pR.x - 21} y={pR.y + 30} width="42" height="38" rx="7" fill="url(#g-resist)" stroke="#7a2a1b" strokeWidth="2.500" filter="url(#soft-shadow)" />
                <rect x={pR.x - 21} y={pR.y + 30} width="42" height="38" rx="7" fill="transparent" />
                <text x={pR.x} y={pR.y + 86} textAnchor="middle" fontSize="13" fontWeight="700" fill="#9c3a27">مقاومة</text>
              </g>
              {/* الجهد */}
              <g style={{ cursor: tok("E") }} onPointerDown={start("E")}>
                {eDown ? (
                  <>
                    <line x1={pE.x} y1={pE.y - 62} x2={pE.x} y2={pE.y - 9} stroke="#d98a2b" strokeWidth="6" strokeLinecap="round" markerEnd="url(#ah-effort)" />
                    <rect x={pE.x - 18} y={pE.y - 70} width="36" height="64" fill="transparent" />
                    <text x={pE.x} y={pE.y - 76} textAnchor="middle" fontSize="13" fontWeight="700" fill="#9a5d0e">جهد</text>
                  </>
                ) : (
                  <>
                    <line x1={pE.x} y1={pE.y + 66} x2={pE.x} y2={pE.y + 9} stroke="#d98a2b" strokeWidth="6" strokeLinecap="round" markerEnd="url(#ah-effort)" />
                    <rect x={pE.x - 18} y={pE.y + 8} width="36" height="64" fill="transparent" />
                    <text x={pE.x} y={pE.y + 86} textAnchor="middle" fontSize="13" fontWeight="700" fill="#9a5d0e">جهد</text>
                  </>
                )}
              </g>
              {/* الأذرع */}
              <line x1={pF.x} y1={BY + 100} x2={pE.x} y2={BY + 100} stroke="#3b7ea6" strokeWidth="3" markerStart="url(#ah-sky)" markerEnd="url(#ah-sky)" opacity={tilt === 0 ? 1 : 0.35} />
              <line x1={pF.x} y1={BY + 122} x2={pR.x} y2={BY + 122} stroke="#3b7ea6" strokeWidth="3" markerStart="url(#ah-sky)" markerEnd="url(#ah-sky)" opacity={tilt === 0 ? 1 : 0.35} />
              <SvgMath x={(pF.x + pE.x) / 2} y={BY + 100 - 14} tex={`d_E=${fmt(dE, 0)}\\,\\mathrm{cm}`} w={110} h={22} size={13} color="#27597a" bold />
              <SvgMath x={(pF.x + pR.x) / 2} y={BY + 122 + 15} tex={`d_R=${fmt(dR, 0)}\\,\\mathrm{cm}`} w={110} h={22} size={13} color="#27597a" bold />
            </svg>
          </Stage>
          <Legend items={["e", "r", "f", "s"]} />
          <div className="flex flex-wrap gap-2">
            {([1, 2, 3] as const).map((k) => (
              <button key={k} type="button" onClick={() => preset(k)} className="rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-moss-800 ring-1 ring-moss-300 transition hover:bg-moss-100">
                نموذج {TYPES[k].name}
              </button>
            ))}
          </div>
          <Slider label="[[g:أمِل العارضة]] لترى حركة الطرفين" value={tilt} min={-12} max={12} step={1} unit="{}^{\\circ}" color="var(--color-moss-600)" onChange={setTilt} />
        </Card>

        <div className="space-y-6">
          <Card className="transition" tone="soft">
            <div className="mb-1 text-sm font-semibold text-moss-600">النتيجة المباشرة</div>
            <div className="text-2xl font-bold" style={{ color: T.color }}>رافعة {T.name}</div>
            <p className="mt-2 leading-8 text-moss-900">
              العنصر الأوسط هو <strong>{T.mid}</strong>.
            </p>
            <p className="text-[0.95rem] leading-8 text-moss-700">أمثلة: {T.ex}</p>
            <p className="mt-2 rounded-xl bg-white p-3 text-[0.93rem] leading-7 ring-1 ring-moss-200"><R>{T.ma}</R>.</p>
          </Card>
          <div className="grid grid-cols-2 gap-2.5">
            <Stat tone="sky" label="ذراع الجهد" tex={`${fmt(dE, 0)}\\,\\mathrm{cm}`} />
            <Stat tone="sky" label="ذراع المقاومة" tex={`${fmt(dR, 0)}\\,\\mathrm{cm}`} />
            <Stat tone="moss" label="الفائدة (عند الاتزان)" tex={fmt(ma, 2)} sub={ma > 1 ? "تقلّل الجهد" : ma === 1 ? "متساويان" : "لا تقلّل الجهد"} />
            <Stat tone="fulcrum" label="تحرّك الطرفين" tex={`${fmt(moveE, 1)}\\;|\\;${fmt(moveR, 1)}`} sub="جهد | مقاومة (cm)" />
          </div>
          {tilt !== 0 && (
            <Callout kind="tip">
              {moveR > moveE + 0.01 ? "نقطة المقاومة تقطع مسافة أكبر من نقطة الجهد عند الدوران بالزاوية نفسها — وهذه فائدة النوع الثالث." : moveR < moveE - 0.01 ? "نقطة الجهد تقطع مسافة أكبر؛ مقابل ذلك تقلّ قوة الجهد اللازمة." : "الطرفان يقطعان المسافة نفسها."}
            </Callout>
          )}
        </div>
      </div>

      <Card>
        <H3>تحدّي التركيب</H3>
        <p className="mb-3 text-moss-700">ركّب رافعة من كل نوع — تُعلَّم المربّعات تلقائياً عند تحقيقك لها:</p>
        <div className="flex flex-wrap gap-3">
          {([1, 2, 3] as const).map((k) => {
            const ok = done.includes(k);
            return (
              <div key={k} className={cn("flex items-center gap-2.5 rounded-2xl border-2 px-4 py-2.5 font-bold transition", ok ? "border-moss-500 bg-moss-100 text-moss-800" : "border-dashed border-moss-300 bg-white text-moss-500")}>
                <span className={cn("grid h-7 w-7 place-items-center rounded-full", ok ? "bg-moss-600 text-white" : "bg-moss-100")}>
                  {ok ? <Check size={15} /> : <M t={String(k)} />}
                </span>
                {TYPES[k].name}
              </div>
            );
          })}
        </div>
        <Callout kind="warn" title="كيف أحدّد النوع؟">
          حدّد <strong>الارتكاز</strong> أولاً، ثم موضعي <strong>الجهد والمقاومة</strong>، ثم ابحث عن <strong>العنصر الواقع بين العنصرين الآخرين</strong>. اعتمد مواضع العناصر في الرسم، لا ترتيب الكلمات في السطر.
        </Callout>
      </Card>

      <Card>
        <H3>مقارنة الأنواع الثلاثة</H3>
        <div className="overflow-x-auto rounded-2xl border border-moss-200">
          <table className="w-full min-w-[34rem] text-[0.93rem]">
            <thead className="bg-moss-700 text-white">
              <tr>
                <th className="p-3 text-start">وجه المقارنة</th>
                {([1, 2, 3] as const).map((k) => (
                  <th key={k} className="p-3 text-start">{TYPES[k].name}</th>
                ))}
              </tr>
            </thead>
            <tbody className="[&_td]:border-t [&_td]:border-moss-100 [&_td]:p-3">
              <tr className="bg-white">
                <td className="font-bold">العنصر الأوسط</td>
                <td>الارتكاز</td>
                <td>المقاومة</td>
                <td>الجهد</td>
              </tr>
              <tr className="bg-moss-50">
                <td className="font-bold">تقليل قوة الجهد (عند الاتزان)</td>
                <td>بحسب طولي الذراعين</td>
                <td>تقلّلها</td>
                <td>لا تقلّلها</td>
              </tr>
              <tr className="bg-white">
                <td className="font-bold">الفائدة الآلية</td>
                <td><R>أكبر من $1$ أو تساويه أو أصغر منه</R></td>
                <td><R>أكبر من $1$</R></td>
                <td><R>أصغر من $1$</R></td>
              </tr>
              <tr className="bg-moss-50">
                <td className="font-bold">مثال</td>
                <td>المقص</td>
                <td>كسارة الجوز</td>
                <td>صنارة السمك</td>
              </tr>
            </tbody>
          </table>
        </div>
        <Callout kind="mistake" title="سؤال فيه فخ">
          هل تقلّل رافعة النوع الأول دائماً قوة الجهد؟ <strong>لا.</strong> ذلك يتوقف على الذراعين: ذراع جهد أطول → جهد أقل، تساوي الذراعين → تساوي القوتين، ذراع جهد أقصر → جهد أكبر.
        </Callout>
        <Predict
          q="في رافعة النوع الثالث في النموذج المدروس، عند الاتزان:"
          options={["الجهد دائماً أصغر من المقاومة", "الجهد بين الارتكاز والمقاومة وقد نستفيد من مسافة الحركة الأكبر", "لا توجد نقطة ارتكاز"]}
          correct={1}
          explain="تصنيفها من موضع الجهد، وفي التمثيل المدروس ذراع الجهد أقصر فتكون شدته أكبر عند الاتزان، لكن نقطة المقاومة تتحرك مسافة أكبر."
        />
        <Predict
          q="تقع نقطة الارتكاز بين الجهد والمقاومة. ما نوع الرافعة؟"
          options={["النوع الأول", "النوع الثاني", "النوع الثالث", "لا توجد رافعة"]}
          correct={0}
          explain="موضع الارتكاز بين القوتين يحدد النوع الأول."
          tag="سؤال سريع"
        />
      </Card>

      <Card>
        <H3>لعبة: صنّف الأداة</H3>
        <p className="mb-4 text-moss-700">
          النتيجة: <strong className="text-moss-900"><M t={`${right}/${TOOLS.length}`} /></strong> — لكل أداة اختر نوع الرافعة، وانتبه لسبب التصنيف.
        </p>
        <div className="grid gap-3 md:grid-cols-2">
          {TOOLS.map((o, i) => {
            const a = tools[i];
            const ok = a === o.k;
            return (
              <div key={i} className={cn("rounded-2xl border p-3.5 transition", a === undefined ? "border-moss-200 bg-white" : ok ? "border-moss-400 bg-moss-50" : "border-resist/40 bg-resist-soft/50")}>
                <div className="mb-2 font-bold text-moss-900">{o.t}</div>
                <div className="flex gap-2">
                  {([1, 2, 3] as const).map((k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setTools({ ...tools, [i]: k })}
                      className={cn("flex-1 rounded-xl px-2 py-1.5 text-sm font-semibold ring-1 transition", a === k ? (ok ? "bg-moss-600 text-white ring-moss-600" : "bg-resist text-white ring-resist") : "bg-white text-moss-800 ring-moss-300 hover:bg-moss-100")}
                    >
                      {TYPES[k].name}
                    </button>
                  ))}
                </div>
                {a !== undefined && <p className="mt-2 animate-fade-up text-sm leading-7">{ok ? <strong className="text-moss-700">صحيح — </strong> : <strong className="text-resist">النوع الصحيح: {TYPES[o.k].name} — </strong>}{o.why}</p>}
              </div>
            );
          })}
        </div>
        <P className="mt-4 text-sm text-moss-600">ملاحظة: تصنيف الأدوات المركّبة (كالدباسة) يتبع التمثيل المرسوم في الكتاب.</P>
      </Card>
    </>
  );
}
