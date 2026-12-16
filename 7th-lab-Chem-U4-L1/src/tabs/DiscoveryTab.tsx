import { useState } from "react";
import { History, Microscope, Telescope } from "lucide-react";
import { cn } from "@/utils/cn";
import AtomViz from "@/components/AtomViz";
import { Callout, Panel, QuickCheckSet, TabIntro, type MCQ } from "@/components/ui";
import { R } from "@/lib/rich";
import RutherfordSim from "./RutherfordSim";
import type { TabProps } from "./types";

type Key = "democritus" | "dalton" | "thomson" | "rutherford" | "bohr" | "chadwick";

interface Era {
  k: Key;
  who: string;
  year: string;
  title: string;
  body: string;
  novel: string;
  link: string;
}

const ERAS: Era[] = [
  {
    k: "democritus",
    who: "ديموقريطوس",
    year: "$\\approx 400$ ق.م",
    title: "«أتوموس»: ما لا ينقسم",
    body: "فيلسوف يوناني تخيّل أنك لو قطّعت المادة مراراً فستصل إلى حبيبات صغيرة جداً لا يمكن قسمتها، وسمّاها «أتوموس» أي «غير القابل للقسمة»؛ ومنها جاءت كلمة «ذرّة».",
    novel: "فكرة فلسفية لا تجربة.",
    link: "تشبه تماماً سؤال تقطيع التفاحة في بداية درسنا (ص 123)!",
  },
  {
    k: "dalton",
    who: "دالتون",
    year: "1808",
    title: "الذرّة كرة صلبة",
    body: "عالم إنكليزي وضع نظرية علمية للذرّة: كل عنصر مؤلّف من ذرّات متماثلة، وتختلف ذرّات عنصر عن ذرّات عنصر آخر. تصوّرها كرات صغيرة صلبة لا تتجزّأ.",
    novel: "أول نظرية علمية مبنية على القياس والتجربة.",
    link: "الذرّة وحدة تركيب العنصر، والذرّات تتّحد معاً مكوّنة المركبات (ص 124). وظلّ تصوّر «بلا مكوّنات» سائداً إلى بداية القرن العشرين.",
  },
  {
    k: "thomson",
    who: "تومسون",
    year: "1897",
    title: "اكتشاف الإلكترون",
    body: "اكتشف جسيماً صغيراً جداً سالب الشحنة يخرج من الذرّات؛ فتبيّن أن الذرّة ليست أصغر شيء! تخيّل الذرّة كتلة موجبة تتوزّع فيها الإلكترونات كحبّات الزبيب في الكعكة.",
    novel: "الذرّة تحتوي مكوّنات أصغر منها.",
    link: "الإلكترونات جسيمات سالبة الشحنة وكتلتها صغيرة جداً (ص 124).",
  },
  {
    k: "rutherford",
    who: "رذرفورد",
    year: "1911",
    title: "اكتشاف النواة",
    body: "قصف رقاقة ذهب بجسيمات موجبة سريعة: عبر معظمها دون أن ينحرف، وانحرفت قلّة، وارتدّت قلّة نادرة إلى الخلف! استنتج أن في مركز الذرّة نواة صغيرة جداً وكثيفة وموجبة، وأن معظم الذرّة فراغ.",
    novel: "نموذج النواة: مركز موجب صغير وفراغ واسع.",
    link: "النواة مركز الذرّة وشحنتها موجبة، ومعظم حجم الذرّة فراغ (ص 124).",
  },
  {
    k: "bohr",
    who: "بور",
    year: "1913",
    title: "إلكترونات في مدارات",
    body: "اقترح أن الإلكترونات تدور حول النواة في مدارات محدّدة، تماماً كما نرسمها في دروسنا بصورة مبسّطة.",
    novel: "ترتيب الإلكترونات حول النواة في مستويات.",
    link: "الإلكترونات تسبح في الفراغ حول النواة (ص 124).",
  },
  {
    k: "chadwick",
    who: "تشادويك",
    year: "1932",
    title: "اكتشاف النيوترون",
    body: "اكتشف جسيماً داخل النواة لا يحمل شحنة وكتلته قريبة من كتلة البروتون. وبذلك اكتمل مشهد النواة: بروتونات ونيوترونات.",
    novel: "النواة = بروتونات + نيوترونات.",
    link: "النيوترونات معتدلة الشحنة وكتلتها مساوية تقريباً لكتلة البروتون؛ ومنها العدد الكلي (ص 127).",
  },
];

function Grain({ x, y, r = 3 }: { x: number; y: number; r?: number }) {
  return <circle cx={x} cy={y} r={r} fill="#7f8f88" />;
}

function ModelFig({ k, className }: { k: Key; className?: string }) {
  if (k === "chadwick") {
    return (
      <div className={className}>
        <AtomViz protons={6} neutrons={6} mode="nucleus" />
      </div>
    );
  }
  const electrons = [
    [60, 70],
    [140, 60],
    [100, 120],
    [55, 125],
    [145, 125],
    [100, 60],
    [75, 100],
  ];
  return (
    <svg viewBox="0 0 200 200" className={cn("h-auto w-full", className)} role="img" aria-label="نموذج الذرّة">
      <defs>
        <radialGradient id={`mf-${k}`} cx=".35" cy=".3" r=".85">
          <stop offset="0" stopColor="#e3ece8" />
          <stop offset=".6" stopColor="#8fa097" />
          <stop offset="1" stopColor="#4c5d55" />
        </radialGradient>
        <radialGradient id="mf-e" cx=".35" cy=".3" r=".85">
          <stop offset="0" stopColor="#cfe8ff" />
          <stop offset=".6" stopColor="#3a84c6" />
          <stop offset="1" stopColor="#1d5286" />
        </radialGradient>
        <radialGradient id="mf-p" cx=".35" cy=".3" r=".85">
          <stop offset="0" stopColor="#ffc2b6" />
          <stop offset=".5" stopColor="#e0604e" />
          <stop offset="1" stopColor="#a9382a" />
        </radialGradient>
      </defs>
      {k === "democritus" && (
        <g>
          <path d="M40 70 Q 50 25 105 30 Q 165 30 165 90 Q 168 160 100 170 Q 35 170 40 70 Z" fill="#f1e3c7" stroke="#b99a62" strokeWidth="3" />
          {Array.from({ length: 22 }).map((_, i) => (
            <Grain key={i} x={62 + ((i * 37) % 85)} y={55 + ((i * 53) % 95)} r={3.2} />
          ))}
          <text x="100" y="196" textAnchor="middle" fontSize="11" fill="#2d5b42">حبيبات لا تنقسم</text>
        </g>
      )}
      {k === "dalton" && (
        <g>
          <circle cx="100" cy="100" r="74" fill="url(#mf-dalton)" stroke="#3a4a43" strokeWidth="2" />
          <ellipse cx="78" cy="72" rx="20" ry="11" fill="#fff" opacity=".35" transform="rotate(-30 78 72)" />
        </g>
      )}
      {k === "thomson" && (
        <g>
          <circle cx="100" cy="100" r="78" fill="#fdeeea" stroke="#e0604e" strokeWidth="3" />
          {[
            [70, 55],
            [130, 55],
            [40, 100],
            [160, 100],
            [70, 150],
            [130, 150],
            [100, 100],
          ].map(([x, y], i) => (
            <text key={i} x={x} y={y + 5} textAnchor="middle" fontSize="16" fill="#e0604e" opacity=".5">+</text>
          ))}
          {electrons.map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="8" fill="url(#mf-e)" stroke="#1d5286" />
              <rect x={x - 3.5} y={y - 0.8} width="7" height="1.6" fill="#fff" />
            </g>
          ))}
        </g>
      )}
      {k === "rutherford" && (
        <g>
          <circle cx="100" cy="100" r="86" fill="#5b9bd5" fillOpacity=".08" stroke="#5b9bd5" strokeDasharray="5 6" />
          <circle cx="100" cy="100" r="7" fill="url(#mf-p)" stroke="#8e2c20" />
          {[
            [28, 70],
            [170, 120],
            [90, 176],
            [118, 24],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="7" fill="url(#mf-e)" stroke="#1d5286" />
              <rect x={x - 3} y={y - 0.8} width="6" height="1.6" fill="#fff" />
            </g>
          ))}
        </g>
      )}
      {k === "bohr" && (
        <g>
          <circle cx="100" cy="100" r="12" fill="url(#mf-p)" stroke="#8e2c20" />
          {[
            { r: 32, n: 2 },
            { r: 56, n: 3 },
            { r: 82, n: 3 },
          ].map((o, i) => (
            <g key={i}>
              <circle cx="100" cy="100" r={o.r} fill="none" stroke="#9cc7a8" strokeDasharray="3 5" strokeWidth="1.5" />
              {Array.from({ length: o.n }).map((_, j) => {
                const a = (2 * Math.PI * j) / o.n + i;
                return <circle key={j} cx={100 + o.r * Math.cos(a)} cy={100 + o.r * Math.sin(a)} r="6.5" fill="url(#mf-e)" stroke="#1d5286" />;
              })}
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}

const CHECKS: MCQ[] = [
  {
    q: "من الذي اكتشف الإلكترون؟",
    options: ["دالتون", "تومسون", "رذرفورد"],
    correct: 1,
    explain: "اكتشف تومسون الإلكترون عام 1897، فعرف العلماء أن الذرّة تحتوي جسيمات أصغر منها.",
  },
  {
    q: "لماذا عبرت معظم جسيمات ألفا الرقاقة دون انحراف؟",
    options: ["لأن معظم حجم الذرّة فراغ.", "لأن الذرّة كتلة صلبة موجبة.", "لأن النواة كبيرة جداً."],
    correct: 0,
    explain: "النواة صغيرة جداً ومعظم حجم الذرّة فراغ، فتعبر معظم الجسيمات دون أن تقترب من النواة.",
  },
  {
    q: "ماذا استنتج رذرفورد من ارتداد بعض الجسيمات إلى الخلف؟",
    options: ["أن الذرّة بلا مكوّنات.", "أن في مركز الذرّة نواة صغيرة موجبة وكثيفة.", "أن الإلكترونات داخل النواة."],
    correct: 1,
    explain: "الارتداد النادر يعني اصطداماً بشيء صغير كثيف موجب: النواة، وهي في مركز الذرّة.",
  },
];

export default function DiscoveryTab(_props: TabProps) {
  const [i, setI] = useState(3);
  const e = ERAS[i];
  return (
    <div className="space-y-6">
      <TabIntro
        icon={Telescope}
        step="الفكرة 10"
        title="رحلة اكتشاف الذرّة"
        enrich
        lead="الذرّة التي تدرسها اليوم لم تُكتشف بين ليلة وضحاها؛ بل رسمها علماء عبر قرون، كلٌّ منهم أضاف قطعة جديدة من الصورة. اركب آلة الزمن ثم أعد بنفسك تجربة رقاقة الذهب الشهيرة."
      />

      <Panel title="آلة الزمن: كيف تغيّرت صورة الذرّة؟" icon={History}>
        <div className="thin-scroll -mx-1 flex gap-2 overflow-x-auto px-1 pb-2">
          {ERAS.map((x, k) => (
            <button
              key={x.k}
              onClick={() => setI(k)}
              className={cn(
                "group relative flex min-w-[118px] flex-1 flex-col items-center gap-1 rounded-2xl border-2 p-2.5 transition",
                k === i ? "border-leaf-600 bg-leaf-50 shadow-md" : "border-leaf-100 bg-white hover:border-leaf-300",
              )}
            >
              <div className="w-16">
                <ModelFig k={x.k} />
              </div>
              <div className="text-sm font-bold text-leaf-900">{x.who}</div>
              <div className={cn("rounded-full px-2.5 py-0.5 text-xs font-semibold", k === i ? "bg-leaf-600 text-white" : "bg-leaf-100 text-leaf-700")}>
                <R>{x.year}</R>
              </div>
            </button>
          ))}
        </div>
        <div dir="rtl" className="mb-4 mt-1 h-1.5 overflow-hidden rounded-full bg-leaf-100">
          <div className="h-full rounded-full bg-gradient-to-l from-leaf-500 to-leaf-300 transition-all duration-500" style={{ width: `${((i + 1) / ERAS.length) * 100}%` }} />
        </div>

        <div key={i} className="fade-up grid items-center gap-6 md:grid-cols-[240px_1fr]">
          <div className="mx-auto w-full max-w-[240px] rounded-[2rem] bg-gradient-to-br from-leaf-50 to-white p-3 ring-1 ring-leaf-200">
            <ModelFig k={e.k} />
          </div>
          <div>
            <div className="mb-1 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-leaf-700 px-3.5 py-1 text-sm font-bold text-white">
                {e.who} — <R>{e.year}</R>
              </span>
            </div>
            <h3 className="text-2xl font-extrabold text-leaf-900">{e.title}</h3>
            <p className="mt-2 text-[15.5px] leading-9 text-leaf-950">
              <R>{e.body}</R>
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <div className="rounded-2xl bg-gold-50 p-3 text-sm leading-7 text-[#5a4410] ring-1 ring-gold-300/60">
                <b>ما الجديد؟ </b>
                {e.novel}
              </div>
              <div className="rounded-2xl bg-leaf-50 p-3 text-sm leading-7 text-leaf-900 ring-1 ring-leaf-200">
                <b>علاقته بدرسنا: </b>
                <R>{e.link}</R>
              </div>
            </div>
          </div>
        </div>
      </Panel>

      <Panel title="أعد تجربة رقاقة الذهب بنفسك" icon={Microscope} badge={<span className="rounded-full bg-gold-500 px-3 py-0.5 text-xs font-semibold text-white">محاكاة</span>}>
        <p className="mb-4 text-[15.5px] leading-9">
          تُطلق جسيمات موجبة سريعة نحو رقاقة ذهب رقيقة جداً، ونرصد أين تذهب. بدّل بين <b>نموذج تومسون</b> (الذرّة كتلة موجبة موزّعة) و<b>الذرّة ذات النواة</b>، وقارن النتائج. ما الذي كان سيتوقّعه رذرفورد؟ وما الذي رآه فعلاً؟
        </p>
        <RutherfordSim />
      </Panel>

      <Callout kind="enrich" title="لماذا نهتمّ بهذه القصة؟">
        <R>كل ما تعلّمته في هذا الدرس — النواة الموجبة، والبروتونات، والنيوترونات، والإلكترونات، وأن معظم حجم الذرّة فراغ — جاء من هذه الاكتشافات خطوة بعد خطوة. وهذا هو العلم: نموذج يُقترح، ثم تجربة تؤيّده أو تغيّره.</R>
      </Callout>

      <QuickCheckSet title="اختبر فهمك للقصة" items={CHECKS} />
    </div>
  );
}
