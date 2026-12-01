import { useEffect, useState, type ReactNode } from "react";
import { Check, Droplets, Eye, Lock, Play, RotateCcw, Wind, Palette, Snowflake } from "lucide-react";
import { cn } from "@/utils/cn";
import { useLab } from "@/state";
import { Bubbles, Stage } from "@/components/art";
import { BookQuote, Btn, Callout, Card, Chem, EnrichTag, Feedback, H3, Num, SectionHead, Segmented, Tag } from "@/components/ui";

type SceneId = "lemon" | "javel" | "lime";

/* ---------------------------------------------------------------- رسوم المشاهد */

function LemonStage({ run }: { run: boolean }) {
  const foam = [
    [150, 98, 17], [178, 86, 20], [212, 80, 22], [246, 88, 19], [272, 100, 15],
    [195, 62, 17], [228, 58, 16], [162, 70, 13], [258, 66, 13],
  ];
  return (
    <Stage viewBox="0 0 400 300" label="كأس فيها بيكربونات الصوديوم تُضاف إليها قطرات الليمون فيتشكل فوران ورغوة بيضاء">
      <rect x="0" y="262" width="400" height="38" fill="url(#bench-g)" />
      <rect x="0" y="258" width="400" height="6" fill="#c9b78d" />
      {/* نصف ليمونة */}
      <g transform="translate(338 236)">
        <circle r="28" fill="#f4d23c" stroke="#d6af1c" strokeWidth="3" />
        <circle r="22" fill="#fbeb86" />
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <line key={a} x1="0" y1="0" x2={21 * Math.cos((a * Math.PI) / 180)} y2={21 * Math.sin((a * Math.PI) / 180)} stroke="#f4d23c" strokeWidth="2.4" />
        ))}
        <circle r="3" fill="#f4d23c" />
      </g>
      <defs>
        <clipPath id="lemon-clip">
          <path d="M123 98L130 252Q130 258 138 258H262Q270 258 270 252L277 98Z" />
        </clipPath>
      </defs>
      {/* الكأس */}
      <path d="M120 96L128 252Q128 260 138 260H262Q272 260 272 252L280 96" fill="url(#glass-g)" stroke="#9fcbd6" strokeWidth="3.5" strokeLinejoin="round" />
      <g clipPath="url(#lemon-clip)">
        <rect x="120" y={run ? 196 : 250} width="165" height="70" fill="#f9eba6" opacity="0.75" style={{ transition: "all 2.5s ease" }} />
        <path d="M120 258Q150 224 200 220Q250 224 280 258Z" fill="#ffffff" stroke="#e8e3d5" />
        {[[160, 246], [190, 240], [220, 244], [248, 248], [176, 252], [236, 254]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="1.6" fill="#d9d4c3" />
        ))}
        {run && <Bubbles x={138} y={250} width={122} count={20} maxR={5.5} duration={2.2} />}
      </g>
      <path d="M112 96H288" stroke="#9fcbd6" strokeWidth="4.5" strokeLinecap="round" />
      {/* رغوة */}
      {foam.map(([x, y, r], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={r}
          fill="#ffffff"
          stroke="#e4eef0"
          strokeWidth="1.5"
          className="origin-center-fill"
          style={{ transform: run ? "scale(1)" : "scale(0)", transition: "transform 1.5s cubic-bezier(.2,.8,.3,1)", transitionDelay: `${0.5 + i * 0.16}s` }}
        />
      ))}
      {/* القطّارة */}
      <g transform="translate(200 0)">
        <rect x="-13" y="6" width="26" height="30" rx="12" fill="#2b7a50" />
        <rect x="-8" y="34" width="16" height="12" fill="#2b7a50" />
        <path d="M-8 46H8L4 82H-4Z" fill="url(#glass-g)" stroke="#9fcbd6" strokeWidth="2" />
        <path d="M-6 56H6L3.5 80H-3.5Z" fill="#f4d23c" opacity="0.85" />
        {run &&
          [0, 0.45, 0.9].map((d, i) => (
            <path
              key={i}
              d="M0 88c-4 6-6 9-6 12a6 6 0 0 0 12 0c0-3-2-6-6-12z"
              fill="#f4d23c"
              stroke="#d6af1c"
              strokeWidth="1"
              style={{ animation: `drip 1.35s ease-in ${d}s infinite`, ["--dy" as string]: "60px" }}
            />
          ))}
      </g>
    </Stage>
  );
}

function JavelStage({ run }: { run: boolean }) {
  const spots: [number, number, number][] = [
    [128, 196, 26],
    [200, 224, 21],
    [262, 190, 29],
    [312, 226, 16],
  ];
  return (
    <Stage viewBox="0 0 400 300" label="قطرات ماء جافيل تسقط على قماش ملوّن فتظهر بقع أفتح لوناً">
      <defs>
        <pattern id="weave" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="8" height="8" fill="#3f5a9a" />
          <rect width="4" height="8" fill="#4a68ad" />
        </pattern>
        <clipPath id="cloth-clip">
          <rect x="60" y="150" width="280" height="100" rx="10" />
        </clipPath>
        <radialGradient id="bleach-spot" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#f0e0c4" />
          <stop offset="0.7" stopColor="#d7b79a" />
          <stop offset="1" stopColor="#8f78a0" />
        </radialGradient>
      </defs>
      <rect x="0" y="262" width="400" height="38" fill="url(#bench-g)" />
      <rect x="0" y="258" width="400" height="6" fill="#c9b78d" />
      <ellipse cx="200" cy="254" rx="150" ry="9" fill="#0d2418" opacity="0.12" />
      <rect x="60" y="150" width="280" height="100" rx="10" fill="url(#weave)" />
      <g clipPath="url(#cloth-clip)">
        {spots.map(([x, y, r], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={r}
            fill="url(#bleach-spot)"
            className="origin-center-fill"
            style={{ transform: run ? "scale(1)" : "scale(0)", transition: "transform 2.8s ease-out", transitionDelay: `${0.9 + i * 0.5}s` }}
          />
        ))}
      </g>
      <rect x="60" y="150" width="280" height="100" rx="10" fill="none" stroke="#2f4678" strokeWidth="2" />
      {/* زجاجة ماء جافيل */}
      <g transform="translate(200 20)">
        <rect x="-30" y="-12" width="60" height="62" rx="14" fill="#ffffff" stroke="#bfe0e8" strokeWidth="2" />
        <rect x="-30" y="12" width="60" height="26" fill="#d6ecf1" />
        <text x="0" y="31" textAnchor="middle" fontSize="12" fontWeight="700" fill="#235b6e">ماء جافيل</text>
        <rect x="-11" y="-24" width="22" height="14" rx="3" fill="#277088" />
        <rect x="-5" y="50" width="10" height="9" fill="#bfe0e8" />
      </g>
      {run &&
        spots.map(([x, y], i) => (
          <path
            key={i}
            d="M0 0c-4 6-6 9-6 12a6 6 0 0 0 12 0c0-3-2-6-6-12z"
            fill="#bfe6f0"
            stroke="#7cc2d3"
            transform={`translate(${x} 82)`}
            style={{ animation: `drip 1.5s ease-in ${i * 0.5}s infinite`, ["--dy" as string]: `${y - 70}px` }}
          />
        ))}
    </Stage>
  );
}

function LimeStage({ run }: { run: boolean }) {
  const tube = "M90 146V88H262V222";
  return (
    <Stage viewBox="0 0 400 300" label="غاز ثنائي أكسيد الكربون يمرّ في أنبوب اختبار فيه رائق الكلس فيتعكّر ويظهر راسب أبيض">
      <defs>
        <clipPath id="lime-clip">
          <path d="M235 112V226a27 27 0 0 0 54 0V112Z" />
        </clipPath>
        <clipPath id="gen-clip">
          <path d="M74 152h32v26l32 62q5 14-9 14H51q-14 0-9-14l32-62z" />
        </clipPath>
      </defs>
      <rect x="0" y="262" width="400" height="38" fill="url(#bench-g)" />
      <rect x="0" y="258" width="400" height="6" fill="#c9b78d" />
      {/* دورق توليد الغاز */}
      <path d="M72 150h36v26l34 66q6 16-10 16H48q-16 0-10-16l34-66z" fill="url(#glass-g)" stroke="#9fcbd6" strokeWidth="3.2" strokeLinejoin="round" />
      <g clipPath="url(#gen-clip)">
        <rect x="30" y="206" width="120" height="60" fill="#e9f3d0" opacity="0.8" />
        {run && <Bubbles x={56} y={246} width={68} count={9} maxR={4.5} duration={2} />}
      </g>
      <rect x="66" y="140" width="48" height="12" rx="3" fill="#b9855a" />
      <text x="90" y="236" textAnchor="middle" fontSize="15" fontWeight="700" fill="#235b6e" direction="ltr">
        CO
        <tspan dy="4" fontSize="10">2</tspan>
      </text>
      {/* الأنبوب */}
      <path d={tube} fill="none" stroke="#9fcbd6" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <path d={tube} fill="none" stroke="#f1fafc" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      {run && <path d={tube} fill="none" stroke="#2f9a63" strokeWidth="2.6" strokeDasharray="3 9" strokeLinecap="round" className="animate-dash" />}
      {/* أنبوب الاختبار */}
      <rect x="212" y="92" width="100" height="190" rx="16" fill="#b9d3da" opacity="0.5" />
      <path d="M232 110V226a30 30 0 0 0 60 0V110" fill="url(#glass-g)" stroke="#9fcbd6" strokeWidth="3.5" />
      <g clipPath="url(#lime-clip)">
        <rect x="230" y="150" width="64" height="120" fill="#cdebf3" opacity="0.8" />
        <rect
          x="230"
          y="150"
          width="64"
          height="120"
          fill="#ffffff"
          style={{ opacity: run ? 0.94 : 0, transition: "opacity 4s ease-in-out" }}
        />
        <ellipse cx="262" cy="248" rx="22" ry="8" fill="#ffffff" stroke="#e3ecee" style={{ opacity: run ? 1 : 0, transition: "opacity 2s ease 2.5s" }} />
        {run && <Bubbles x={250} y={216} width={24} count={10} maxR={3.5} duration={1.6} />}
      </g>
      <rect x="224" y="100" width="76" height="14" rx="4" fill="#b9855a" />
      <path d="M232 150H292" stroke="#8fc7d6" strokeWidth="1.5" strokeDasharray="3 3" />
    </Stage>
  );
}

/* ---------------------------------------------------------------- سؤال الملاحظة */

function Observe({
  stem,
  options,
  correct,
  onSolved,
  why,
  locked,
}: {
  stem: string;
  options: string[];
  correct: number[];
  onSolved: () => void;
  why: ReactNode;
  locked: boolean;
}) {
  const [sel, setSel] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const ok = checked && sel.length === correct.length && correct.every((c) => sel.includes(c));
  useEffect(() => {
    if (ok) onSolved();
  }, [ok, onSolved]);
  return (
    <div className="space-y-3">
      <BookQuote p="24">{stem}</BookQuote>
      {locked ? (
        <p className="flex items-center gap-2 rounded-2xl bg-sand-100 p-3 text-sm text-sand-700">
          <Lock size={16} /> شغّل التجربة أولاً ثم دوّن ما لاحظته.
        </p>
      ) : (
        <>
          <p className="text-sm font-semibold text-muted">اختر كل ما تلاحظه (قد يكون أكثر من اختيار):</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {options.map((o, i) => {
              const on = sel.includes(i);
              const right = checked && correct.includes(i);
              const wrong = checked && on && !correct.includes(i);
              return (
                <button
                  key={o}
                  disabled={ok}
                  onClick={() => {
                    setChecked(false);
                    setSel((s) => (s.includes(i) ? s.filter((x) => x !== i) : [...s, i]));
                  }}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl border-2 p-3 text-start text-[15px] font-semibold transition",
                    on ? "border-leaf-500 bg-leaf-50" : "border-slate-200 bg-white hover:border-leaf-300",
                    right && "border-leaf-500 bg-leaf-100",
                    wrong && "animate-shake border-clay-400 bg-clay-50",
                  )}
                >
                  <span className={cn("grid h-6 w-6 shrink-0 place-items-center rounded-md border-2", on ? "border-leaf-600 bg-leaf-600 text-white" : "border-slate-300")}>
                    {on && <Check size={14} strokeWidth={3.5} />}
                  </span>
                  {o}
                </button>
              );
            })}
          </div>
          {!ok && (
            <Btn disabled={sel.length === 0} onClick={() => setChecked(true)}>
              <Check size={16} /> تحقّق من ملاحظاتي
            </Btn>
          )}
          {checked && !ok && <Feedback ok={false}>راجع ما شاهدته في الرسم المتحرك ثم حاول مجدداً — بعض الاختيارات لا تظهر في التجربة.</Feedback>}
          {ok && <Feedback ok>{why}</Feedback>}
        </>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- التبويب */

export default function Scenes() {
  const { setFlag } = useLab();
  const [scene, setScene] = useState<SceneId>("lemon");
  const [run, setRun] = useState<Record<SceneId, boolean>>({ lemon: false, javel: false, lime: false });
  const [solved, setSolved] = useState<Record<SceneId, boolean>>({ lemon: false, javel: false, lime: false });
  const [q4, setQ4] = useState<number | null>(null);
  const all = solved.lemon && solved.javel && solved.lime;

  useEffect(() => {
    if (q4 === 0) setFlag("scenes-done", true);
  }, [q4, setFlag]);

  const meta: Record<SceneId, { n: number; title: string; caption: string; button: string; stage: ReactNode; evidence: ReactNode; icon: ReactNode }> = {
    lemon: {
      n: 1,
      title: "الليمون + بيكربونات الصوديوم",
      caption: "إضافة قطرات ليمون إلى بيكربونات الصوديوم (الكربونة)",
      button: "أضف قطرات الليمون",
      stage: <LemonStage run={run.lemon} />,
      icon: <Droplets size={16} />,
      evidence: (
        <>
          الدليل: <b>انطلاق غاز</b>. الغاز المنطلق هو <Chem f="CO2" /> <EnrichTag>توضيح</EnrichTag>
        </>
      ),
    },
    javel: {
      n: 2,
      title: "ماء جافيل + ثوب ملوّن",
      caption: "قطرات ماء جافيل على ثياب ملوّنة",
      button: "أسقط قطرات ماء جافيل",
      stage: <JavelStage run={run.javel} />,
      icon: <Palette size={16} />,
      evidence: (
        <>
          الدليل: <b>تغيّر اللون</b> — الصباغ تحوّل إلى مادة جديدة، فلن يعود لونه الأصلي.
        </>
      ),
    },
    lime: {
      n: 3,
      title: "ثنائي أكسيد الكربون مع رائق الكلس",
      caption: "إمرار غاز ثنائي أكسيد الكربون في رائق الكلس",
      button: "مرّر الغاز في رائق الكلس",
      stage: <LimeStage run={run.lime} />,
      icon: <Wind size={16} />,
      evidence: (
        <>
          الدليل: <b>تشكّل راسب</b> أبيض (يجعل السائل عكراً).
        </>
      ),
    },
  };

  const m = meta[scene];
  const done = (s: SceneId) => () => setSolved((o) => (o[s] ? o : { ...o, [s]: true }));
  const doneLemon = done("lemon");
  const doneJavel = done("javel");
  const doneLime = done("lime");

  return (
    <>
      <SectionHead
        icon={Eye}
        kicker="ص 24 · ألاحظ وأجيب"
        title="ثلاثة مشاهد… ما الذي يجمعها؟"
        tags={
          <>
            <Tag tone="white">تجارب افتراضية</Tag>
            <Tag tone="white">ثلاث ملاحظات + سؤال استنتاج</Tag>
          </>
        }
      >
        تعرض صفحة الكتاب ثلاث صور. شغّل كل مشهد بنفسك، دوّن ما تلاحظه، ثم اكتشف الخيط المشترك الذي يربطها جميعاً.
      </SectionHead>

      <Card>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Segmented
            value={scene}
            onChange={setScene}
            options={(Object.keys(meta) as SceneId[]).map((k) => ({
              id: k,
              icon: solved[k] ? <Check size={15} className="text-sun-300" /> : meta[k].icon,
              label: (
                <span>
                  المشهد <Num>{meta[k].n}</Num>
                </span>
              ),
            }))}
          />
          <Tag tone="lagoon" icon={Eye}>
            {m.title}
          </Tag>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-2">
          <div className="space-y-3">
            <div key={scene} className="animate-pop">
              {m.stage}
            </div>
            <p className="text-center text-sm font-semibold text-clay-600">{m.caption}</p>
            <div className="flex flex-wrap justify-center gap-2">
              <Btn
                onClick={() => setRun((r) => ({ ...r, [scene]: true }))}
                disabled={run[scene]}
              >
                <Play size={16} /> {m.button}
              </Btn>
              <Btn variant="ghost" onClick={() => setRun((r) => ({ ...r, [scene]: false }))} disabled={!run[scene]}>
                <RotateCcw size={16} /> أعد المشهد
              </Btn>
            </div>
          </div>

          <div key={`q-${scene}`} className="animate-fadeup">
            {scene === "lemon" && (
              <Observe
                stem="عند إضافة بضع قطرات من حامض الليمون على بيكربونات الصوديوم، ماذا ألاحظ؟"
                options={["فوران وتصاعد فقاعات غازية", "تشكّل رغوة بيضاء", "يتحوّل المسحوق إلى سائل أزرق", "يظهر لهب فوق الكأس"]}
                correct={[0, 1]}
                onSolved={doneLemon}
                locked={!run.lemon}
                why={<>أحسنت! فقاعات الغاز والرغوة تدلان على مادة جديدة غازية. {meta.lemon.evidence}</>}
              />
            )}
            {scene === "javel" && (
              <Observe
                stem="عند سقوط قطرات ماء جافيل على ثياب ملونة ماذا ألاحظ؟"
                options={["بقع أفتح لوناً في مواضع القطرات", "التغيّر دائم ولا يعود اللون الأصلي بعد الجفاف", "يتجمّد القماش ويبرد", "يتكوّن راسب أبيض على القماش"]}
                correct={[0, 1]}
                onSolved={doneJavel}
                locked={!run.javel}
                why={<>ممتاز! {meta.javel.evidence}</>}
              />
            )}
            {scene === "lime" && (
              <Observe
                stem="عند مرور غاز ثنائي أكسيد الكربون في رائق الكلس، ماذا ألاحظ؟"
                options={["يتعكّر السائل الصافي", "يظهر راسب أبيض", "يتحوّل السائل إلى الأحمر", "يبقى صافياً دون أي تغيير"]}
                correct={[0, 1]}
                onSolved={doneLime}
                locked={!run.lime}
                why={<>رائع! {meta.lime.evidence}</>}
              />
            )}
          </div>
        </div>
      </Card>

      <Card className={cn(!all && "opacity-90")}>
        <H3 icon={Snowflake}>السؤال الرابع: الخيط المشترك</H3>
        <div className="mt-3">
          <BookQuote p="24">أسمي جميع التحولات في التجارب السابقة.</BookQuote>
        </div>
        {!all ? (
          <p className="mt-4 flex items-center gap-2 rounded-2xl bg-sand-100 p-3 text-sm text-sand-700">
            <Lock size={16} /> أنهِ المشاهد الثلاثة بتدوين الملاحظات الصحيحة لتفتح هذا السؤال. (<Num>{Object.values(solved).filter(Boolean).length}/3</Num>)
          </p>
        ) : (
          <div className="mt-4 space-y-3">
            <div className="overflow-x-auto rounded-2xl border border-leaf-200">
              <table className="w-full min-w-[30rem] text-start text-[15px]">
                <thead className="bg-leaf-100 text-leaf-900">
                  <tr>
                    <th className="p-3 text-start">المشهد</th>
                    <th className="p-3 text-start">ما شاهدته</th>
                    <th className="p-3 text-start">دليل التفاعل</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-leaf-100 bg-white">
                  <tr>
                    <td className="p-3 font-semibold">ليمون + كربونة</td>
                    <td className="p-3">فوران ورغوة</td>
                    <td className="p-3">انطلاق غاز</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold">ماء جافيل + ثوب</td>
                    <td className="p-3">بقع فاتحة دائمة</td>
                    <td className="p-3">تغيّر اللون</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold">
                      <Chem f="CO2" /> مع رائق الكلس
                    </td>
                    <td className="p-3">تعكّر وراسب أبيض</td>
                    <td className="p-3">تشكّل راسب</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="font-semibold text-ink">ما اسم هذه التحولات جميعاً؟</p>
            <div className="grid gap-2 sm:grid-cols-3">
              {["تحولات كيميائية (تفاعلات كيميائية)", "تحولات فيزيائية", "تغيّر في الشكل فقط"].map((o, i) => (
                <button
                  key={o}
                  onClick={() => setQ4(i)}
                  className={cn(
                    "rounded-2xl border-2 p-3 font-semibold transition",
                    q4 === i ? (i === 0 ? "border-leaf-500 bg-leaf-100" : "animate-shake border-clay-400 bg-clay-50") : "border-slate-200 bg-white hover:border-leaf-300",
                  )}
                >
                  {o}
                </button>
              ))}
            </div>
            {q4 !== null && (
              <Feedback ok={q4 === 0}>
                {q4 === 0 ? (
                  <>
                    صحيح. في كل مشهد <b>تكوّنت مواد جديدة</b> (غاز، راسب، صباغ مختلف)؛ والمواد الجديدة لا ترجع إلى أصلها بسهولة. هذا ما نسمّيه
                    <b> التفاعل الكيميائي</b>.
                  </>
                ) : (
                  <>فكّر: هل بقيت المواد هي نفسها في المشاهد الثلاثة؟ لقد ظهر غاز وراسب ولون جديد — أي مواد جديدة.</>
                )}
              </Feedback>
            )}
          </div>
        )}
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Callout tone="safety" title="تنبيه سلامة (إثراء)">
          لا تخلط ماء جافيل بأي حمض أو مادة تنظيف أخرى أبداً؛ فقد يتصاعد غاز سام. هذه المشاهد تُجرى فقط بإشراف المعلم.
        </Callout>
        <Callout tone="tip" title="سؤال تأمّل">
          لو غلى الماء وظهرت فقاعات، هل هذا تفاعل كيميائي؟ انتظر المحطة التالية لتكتشف لماذا «الفقاعات وحدها» لا تكفي.
        </Callout>
      </div>
    </>
  );
}
