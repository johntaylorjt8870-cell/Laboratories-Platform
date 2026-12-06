import { useState } from "react";
import { L } from "@/lib/Math";
import {
  BulbGlyph,
  Callout,
  CellRow,
  Deeper,
  FlowDots,
  Gauge,
  Lab,
  MeterCircle,
  Reveal,
  SectionHead,
  Seg,
  SliderRow,
  Step,
} from "@/components/ui";
import { IconAmp, IconCheck, IconPlug, IconX } from "@/components/icons";

const LOOP = "M90 70 H370 V230 H90 Z";

function AmmeterLab() {
  const [mode, setMode] = useState<"series" | "parallel">("series");
  const [cells, setCells] = useState(2);
  const V = cells * 1.5;
  const R = 5;
  const I = V / R;
  const short = mode === "parallel";

  return (
    <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
      <div className="space-y-5">
        <div>
          <p className="mb-2 text-sm font-bold text-forest-800">طريقة ربط الأمبيرمتر — جرّب بنفسك!</p>
          <Seg
            value={mode}
            onChange={setMode}
            options={[
              { id: "series", label: "على التسلسل ✓" },
              { id: "parallel", label: "على التوازي ✗" },
            ]}
          />
        </div>
        <SliderRow label="عدد العناصر (كل عنصر 1.5V)" value={cells} onChange={setCells} min={1} max={4} step={1} unit="خلية" color="volt" />

        {!short ? (
          <Gauge value={I} max={1.5} unit="A" label="قراءة الأمبيرمتر" color="forest" />
        ) : (
          <div className="rounded-2xl border-2 border-danger-500 bg-danger-100 p-4 text-center">
            <p className="anim-blink text-2xl font-black text-danger-700">⚠ دارة قصر!</p>
            <p className="mt-1 text-sm font-bold text-danger-700">انحرف المؤشر بعنف — الجهاز سيتلف!</p>
          </div>
        )}

        <div dir="ltr" className="rounded-xl bg-forest-950 p-3 text-center font-mono text-sm text-forest-100">
          <p>V = {cells} × 1.5 = <span className="text-volt-300">{V.toFixed(1)} V</span></p>
          <p className="mt-1">I = V / R = {V.toFixed(1)} / 5 = <span className="text-volt-300">{short ? "∞ !" : `${I.toFixed(2)} A`}</span></p>
        </div>
      </div>

      <div className="rounded-2xl border border-forest-100 bg-paper bg-papergrid p-2">
        <svg viewBox="0 0 460 300" className="w-full">
          <path d={LOOP} fill="none" stroke="#1c5a3e" strokeWidth="3.5" strokeLinejoin="round" />

          {/* المصباح */}
          <rect x="138" y="50" width="64" height="40" fill="#f2f7f1" />
          <BulbGlyph cx={170} cy={70} r={16} level={short ? 0 : 1} />
          <text x="170" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1c5a3e" fontFamily="IBM Plex Sans Arabic">مصباح</text>

          {/* الأمبيرمتر — تسلسل */}
          {!short && (
            <>
              <rect x="284" y="44" width="52" height="52" fill="#f2f7f1" />
              <path d="M284 70 h5 M331 70 h9" stroke="#1c5a3e" strokeWidth="3.5" />
              <MeterCircle cx={310} cy={70} r={20} letter="A" />
              <text x="310" y="28" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1c5a3e" fontFamily="IBM Plex Sans Arabic">أمبيرمتر (تسلسل)</text>
            </>
          )}

          {/* الأمبيرمتر — توازي (خطأ) */}
          {short && (
            <>
              <rect x="284" y="44" width="52" height="52" fill="#f2f7f1" />
              <path d="M284 70 h56" stroke="#1c5a3e" strokeWidth="3.5" strokeDasharray="4 6" opacity="0.35" />
              <path d="M180 230 V150 H204 M256 150 H280 V230" fill="none" stroke="#c2543f" strokeWidth="4" strokeDasharray="10 6" style={{ animation: "dashflow .5s linear infinite" }} />
              <MeterCircle cx={230} cy={150} r={20} letter="A" color="#c2543f" />
              <text x="230" y="112" textAnchor="middle" fontSize="12" fontWeight="700" fill="#c2543f" fontFamily="IBM Plex Sans Arabic">توازي مع المولد — خطأ فادح!</text>
              {/* شرر */}
              <g style={{ animation: "blinkwarn .5s steps(1) infinite" }}>
                <path d="M205 228 l8 -10 -12 2 10 -12" fill="none" stroke="#e89f22" strokeWidth="3" strokeLinecap="round" />
                <path d="M255 228 l-8 -10 12 2 -10 -12" fill="none" stroke="#e89f22" strokeWidth="3" strokeLinecap="round" />
              </g>
            </>
          )}

          {/* المولد */}
          <rect x={230 - (cells * 26) / 2 - 20} y="220" width={cells * 26 + 40} height="20" fill="#f2f7f1" />
          <CellRow x={230 - (cells * 26) / 2} y={230} n={cells} />
          <text x="230" y="268" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1c5a3e" fontFamily="IBM Plex Sans Arabic">مولد ({V.toFixed(1)} V)</text>

          {/* حركة الشحنات */}
          <FlowDots d={LOOP} n={10} dur={short ? 1.2 : 9 / I} r={4.5} color={short ? "#c2543f" : "#3f97d6"} reverse running />
        </svg>
      </div>
    </div>
  );
}

const TF_ITEMS = [
  { s: "يُربط الأمبيرمتر على التوازي مع المستهلك.", ok: false, why: "خطأ: على التسلسل دائماً، لتعبره الشحنة كاملة." },
  { s: "نصل قطب الأمبيرمتر الموجب بقطب المولد الموجب.", ok: true, why: "صحيح: وإلا انحرف المؤشر بعكس الاتجاه وقد يتضرر الجهاز." },
  { s: "مقاومة الأمبيرمتر الداخلية كبيرة جداً.", ok: false, why: "خطأ: صغيرة جداً حتى لا يُضعف التيار المار في الدارة." },
  { s: "نختار المجال الأكبر أولاً ثم نصغّر تدريجياً.", ok: true, why: "صحيح: نحمي المؤشر من الانحراف العنيف، ثم نختار أدق مجال." },
];

function TrueFalse() {
  const [ans, setAns] = useState<(boolean | null)[]>(TF_ITEMS.map(() => null));
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {TF_ITEMS.map((item, i) => {
        const a = ans[i];
        const good = a !== null && a === item.ok;
        return (
          <div
            key={i}
            className={`rounded-2xl border p-4 transition-all duration-300 ${
              a === null ? "border-forest-200 bg-white" : good ? "border-forest-400 bg-forest-50" : "border-danger-500/50 bg-danger-100"
            }`}
          >
            <p className="mb-3 min-h-10 text-sm font-bold leading-6 text-forest-900">{item.s}</p>
            {a === null ? (
              <div className="flex gap-2">
                <button type="button" onClick={() => setAns((p) => p.map((v, j) => (j === i ? true : v)))}
                  className="flex-1 rounded-full bg-forest-700 py-1.5 text-sm font-bold text-white transition hover:bg-forest-600">صح</button>
                <button type="button" onClick={() => setAns((p) => p.map((v, j) => (j === i ? false : v)))}
                  className="flex-1 rounded-full border border-forest-300 bg-white py-1.5 text-sm font-bold text-forest-700 transition hover:bg-forest-50">خطأ</button>
              </div>
            ) : (
              <div className={`flex items-start gap-2 text-[13px] font-bold leading-6 ${good ? "text-forest-700" : "text-danger-700"}`}>
                {good ? <IconCheck className="mt-0.5 size-5 shrink-0" /> : <IconX className="mt-0.5 size-5 shrink-0" />}
                <span>{item.why}</span>
                <button type="button" onClick={() => setAns((p) => p.map((v, j) => (j === i ? null : v)))}
                  className="ms-auto shrink-0 text-[11px] font-bold text-forest-500 underline">إعادة</button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function StationAmmeter() {
  return (
    <div className="space-y-10">
      <Reveal>
        <Callout tone="def" title="الأمبيرمتر (Ammeter)">
          جهازٌ يقيس <b>شدة التيار</b> المار في دارة، ورمزه في المخططات دائرة بداخلها الحرف{" "}
          <L className="font-bold text-forest-700">A</L>. يُربط <b>على التسلسل</b> مع المستهلك بحيث
          تمرّ فيه الشحنة كاملة — ويُقرأ بالأمبير.
        </Callout>
      </Reveal>

      <Reveal>
        <Callout tone="story" title="أمبير… «نيوتن الكهرباء»">
          الفرنسي <b>أندري ماري أمبير</b> (1775 – 1836) علّم نفسه الرياضيات في طفولته، واكتشف بعد
          أيام من تجربة صديقه أورستد أن «الكهرباء المتحركة تُولّد مغناطيسية». وضع قوانين الكهرطيسية
          الأولى، فسماه معاصروه «نيوتن الكهرباء»، وخلّدت وحدة شدة التيار اسمه إلى الأبد.
        </Callout>
      </Reveal>

      <Reveal>
        <Lab icon={<IconAmp className="size-5" />} title="المختبر 1 · اربط الجهاز بنفسك: تسلسل أم توازي؟">
          <AmmeterLab />
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Callout tone="tip" title="لماذا على التسلسل؟">
              التيار «نهر واحد»؛ لقياس غزارته يجب أن تعترضه بالكامل. ولأن مقاومته شبه معدومة، لا
              يكاد يؤثر في الشدة التي يقيسها.
            </Callout>
            <Callout tone="warn" title="ولماذا يحرقه التوازي؟">
              مقاومته الصغيرة جداً بين قطبي المولد تعني <b>دارة قصر</b>: تيار هائل يسخّن الملف
              ويفتل المؤشر وقد يحرق الجهاز أو يصهر الفيوز.
            </Callout>
          </div>
        </Lab>
      </Reveal>

      <Reveal>
        <div>
          <SectionHead icon={<IconPlug className="size-5" />} title="قواعد الربط الصحيح — احفظها ك checklist" />
          <div className="grid gap-3 rounded-2xl border border-forest-200 bg-white p-5 sm:grid-cols-2">
            <Step n={1}>افصل الدارة أولاً، ثم <b>افتحها عند نقطة القياس</b> وأدخل الأمبيرمتر مكان الفتحة (تسلسل).</Step>
            <Step n={2}>اجعل التيار يدخل من قطب الجهاز <b>الموجب (+)</b> ويخرج من السالب (−).</Step>
            <Step n={3}>اختر <b>أكبر مجال</b> في البداية حمايةً للجهاز، ثم انزل إلى المجال الأنسب لأدقّ قراءة.</Step>
            <Step n={4}>اقرأ القيمة بهدوء: <b>مجال الاختيار × (قراءة المؤشر ÷ نهاية التدريج)</b>.</Step>
          </div>
        </div>
      </Reveal>

      <Reveal>
        <div>
          <SectionHead icon={<IconCheck className="size-5" />} title="صح أم خطأ؟ اختبر حدسك" />
          <TrueFalse />
        </div>
      </Reveal>

      <Reveal>
        <div>
          <SectionHead icon={<IconAmp className="size-5" />} title="الأمبيرمتر في الحياة الواقعية" />
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { t: "الملتيميتر (الأفوميتر)", d: "جيب كل فنّي كهرباء: يقيس الشدة والتوتر والمقاومة في جهاز واحد، بتبديل المقبض أو السلك." },
              { t: "الأمبيرمتر الكلابسي", d: "يقيس تيار سلك دون قطعه! يلتفّ حوله ويحسّ بالمجال المغناطيسي حوله — عبقرية أمبير نفسها." },
              { t: "عداد لوحة السيارة", d: "يؤشر على تيار شحن البطارية من الدينامو؛ انخفاضه إنذار مبكر لعطل قادم." },
            ].map((c) => (
              <div key={c.t} className="card-hover rounded-2xl border border-forest-200 bg-white p-4">
                <p className="mb-1 font-bold text-forest-900">{c.t}</p>
                <p className="text-[13px] leading-6 text-ink/70">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal>
        <Deeper title="ماذا يوجد داخل الأمبيرمتر التناظري؟">
          <p className="leading-8">
            ملفٌ نحاسي دقيق معلّق بين قطبي مغناطيس. حين يمرّ فيه التيار يولّد مجالاً مغناطيسياً
            يتنافر مع مجال المغناطيس فيدور الملف، ويحرك نابضٌ رفيع المؤشرَ ليتوازن عند قيمة الشدة.
            أما الرقمي فيقيس هبوط التوتر على مقاومة داخلية دقيقة جداً (shunt) ويحوّله رقمياً —
            الدقة نفسها، بلا أجزاء متحركة.
          </p>
        </Deeper>
      </Reveal>
    </div>
  );
}
