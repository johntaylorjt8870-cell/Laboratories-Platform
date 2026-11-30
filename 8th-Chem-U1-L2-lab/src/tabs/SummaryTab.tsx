import { useState } from "react";
import { ChevronLeft, ChevronRight, RotateCw } from "lucide-react";
import { Callout, Eq, P, Section } from "../components/ui";
import { R, Tex } from "../components/Tex";
import { useProgress } from "../lib/progress";

function ConceptMap() {
  const Node = ({ x, y, w, t, fill, stroke, color = "#1d3b2b", s = 13 }: { x: number; y: number; w: number; t: string; fill: string; stroke: string; color?: string; s?: number }) => (
    <g>
      <rect x={x - w / 2} y={y - 18} width={w} height="36" rx="12" fill={fill} stroke={stroke} strokeWidth="1.6" />
      <text x={x} y={y + 5} textAnchor="middle" fontSize={s} fontWeight="600" fill={color}>{t}</text>
    </g>
  );
  const link = (x1: number, y1: number, x2: number, y2: number, c = "#9cc5aa") => <path d={`M${x1},${y1} C${x1},${(y1 + y2) / 2} ${x2},${(y1 + y2) / 2} ${x2},${y2}`} fill="none" stroke={c} strokeWidth="2" />;
  return (
    <svg viewBox="0 0 700 420" className="w-full h-auto rounded-2xl border border-g-200 bg-white" role="img" aria-label="خريطة مفاهيم الدرس">
      <rect width="700" height="420" fill="#f7fbf8" />
      {link(350, 70, 175, 140, "#d4812c")}
      {link(350, 70, 525, 140, "#4d9468")}
      {link(175, 158, 80, 220, "#e0b484")}
      {link(175, 158, 270, 220, "#e0b484")}
      {link(525, 158, 440, 220, "#8dc49f")}
      {link(525, 158, 610, 220, "#8dc49f")}
      {link(80, 238, 80, 300, "#e0b484")}
      {link(270, 238, 270, 300, "#e0b484")}
      {link(440, 238, 440, 300, "#8dc49f")}
      {link(610, 238, 610, 300, "#8dc49f")}
      <Node x={350} y={52} w={230} t="الرابطة الكيميائية: قوى تجذب الذرّات" fill="#2e6f4a" stroke="#1d3b2b" color="#fff" s={14} />
      <Node x={175} y={140} w={170} t="الرابطة الأيونية" fill="#fbefe0" stroke="#d4812c" color="#9a5a14" s={15} />
      <Node x={525} y={140} w={170} t="الرابطة المشتركة" fill="#e1f3e8" stroke="#4d9468" color="#1f6a40" s={15} />
      <Node x={80} y={220} w={136} t="فلزّ + لافلزّ" fill="#fff" stroke="#e0b484" />
      <Node x={270} y={220} w={150} t="انتقال إلكترونات" fill="#fff" stroke="#e0b484" />
      <Node x={440} y={220} w={140} t="لافلزّ + لافلزّ" fill="#fff" stroke="#8dc49f" />
      <Node x={610} y={220} w={150} t="مشاركة بأزواج" fill="#fff" stroke="#8dc49f" />
      <Node x={80} y={300} w={136} t="أيونات + و −" fill="#fff" stroke="#e0b484" />
      <Node x={270} y={300} w={150} t="شبكة بلّورية" fill="#fff" stroke="#e0b484" />
      <Node x={440} y={300} w={140} t="جزيئات متعادلة" fill="#fff" stroke="#8dc49f" />
      <Node x={610} y={300} w={150} t="أزواج مشتركة وحرّة" fill="#fff" stroke="#8dc49f" />
      <Node x={175} y={376} w={290} t="صلبة · انصهار عالٍ · تنقل التيار منحلّة أو مصهورة" fill="#fbefe0" stroke="#d4812c" color="#7a4510" s={12.5} />
      <Node x={525} y={376} w={290} t="معظمها غازات · لا تنقل التيار · غليان منخفض" fill="#e1f3e8" stroke="#4d9468" color="#1f5a3a" s={12.5} />
      {link(80, 318, 150, 358, "#e0b484")}
      {link(270, 318, 200, 358, "#e0b484")}
      {link(440, 318, 500, 358, "#8dc49f")}
      {link(610, 318, 550, 358, "#8dc49f")}
    </svg>
  );
}

const CARDS: { q: string; a: string }[] = [
  { q: "ما الرابطة الكيميائية؟", a: "القوى التي تجذب الذرّات أو الأيونات أو الجزيئات إلى بعضها البعض." },
  { q: "ما إلكترونات السطح؟ وكيف أعرف عددها؟", a: "إلكترونات السوية الخارجية الأخيرة، وعددها هو **آخر رقم** في التوزيع الإلكتروني." },
  { q: "متى تصير الذرّة أيوناً موجباً؟ ومتى سالباً؟", a: "موجباً عند **فقد** إلكترونات ($N_p>N_e$)، وسالباً عند **اكتسابها** ($N_e>N_p$)." },
  { q: "متى تتكوّن رابطة أيونية؟", a: "عند اتحاد **فلزّ** (يفقد) مع **لافلزّ** (يكتسب): تنتقل الإلكترونات فتتكوّن أيونات متعاكسة." },
  { q: "عرّف الرابطة الأيونية.", a: "قوى تجاذب كهربائية ساكنة بين أيون موجب وأيون سالب." },
  { q: "متى تتكوّن رابطة مشتركة؟ وما هي؟", a: "عند اتحاد **لافلزّين**؛ هي اشتراك ذرّتين بزوج من الإلكترونات أو أكثر." },
  { q: "كم زوجاً مشتركاً في [[H2]] و[[O2]] و[[N2]]؟", a: "$1$ و$2$ و$3$ على الترتيب: رابطة وحيدة ومضاعفة وثلاثية." },
  { q: "لماذا لا تنقل البلّورة الأيونية الصلبة التيار؟", a: "لأن أيوناتها **مقيّدة** في مواضعها؛ تنقله إذا ذابت أو انصهرت فتتحرّر الأيونات." },
  { q: "لماذا معظم المركّبات المشتركة غازات؟", a: "لأنها جزيئات **متعادلة مستقلّة** والتجاذب بينها ضعيف، فدرجات غليانها منخفضة." },
  { q: "لماذا يكتفي الهيدروجين بإلكترونين؟", a: "لأن سويّته الأولى (والوحيدة) تتّسع لإلكترونين فقط: قاعدة الثنائي." },
];

function Flash() {
  const { award } = useProgress();
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState(false);
  const [seen, setSeen] = useState<Set<number>>(new Set());
  const c = CARDS[i];
  const go = (d: number) => {
    setFlip(false);
    setI((i + d + CARDS.length) % CARDS.length);
  };
  const reveal = () => {
    setFlip(!flip);
    if (!flip) {
      const n = new Set(seen);
      n.add(i);
      setSeen(n);
      if (n.size === CARDS.length) award("flash-all", 8);
    }
  };
  return (
    <div>
      <div className="flex items-center justify-between mb-2 text-sm text-g-700">
        <span>البطاقة <Tex c={`${i + 1}/${CARDS.length}`} /></span>
        <span>راجعتَ <Tex c={`${seen.size}`} /> بطاقات</span>
      </div>
      <button onClick={reveal} className="relative block w-full h-52 [perspective:1000px] cursor-pointer" aria-label="اقلب البطاقة">
        <div className="absolute inset-0 transition-transform duration-700 [transform-style:preserve-3d]" style={{ transform: flip ? "rotateY(180deg)" : "none" }}>
          <div className="absolute inset-0 rounded-3xl border-2 border-g-300 bg-gradient-to-br from-white to-g-100 grid place-items-center p-6 text-center [backface-visibility:hidden]">
            <div>
              <div className="text-xs font-bold text-g-500 mb-2">سؤال</div>
              <div className="text-xl font-bold text-g-900 leading-[1.8]"><R>{c.q}</R></div>
              <div className="mt-4 text-xs text-g-500 flex items-center gap-1 justify-center"><RotateCw size={12} /> اضغط لعرض الجواب</div>
            </div>
          </div>
          <div className="absolute inset-0 rounded-3xl border-2 border-sand-400 bg-gradient-to-br from-sand-50 to-sand-100 grid place-items-center p-6 text-center [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <div>
              <div className="text-xs font-bold text-sand-600 mb-2">الجواب</div>
              <div className="text-lg font-semibold text-g-900 leading-[1.95]"><R>{c.a}</R></div>
            </div>
          </div>
        </div>
      </button>
      <div className="flex justify-between mt-3">
        <button className="btn btn-ghost" onClick={() => go(-1)}><ChevronRight size={16} /> السابقة</button>
        <button className="btn btn-primary" onClick={() => go(1)}>التالية <ChevronLeft size={16} /></button>
      </div>
    </div>
  );
}

export function SummaryTab() {
  return (
    <div className="space-y-6">
      <Section kicker="الكتاب ص16" title="تعلّمُ: خلاصة الدرس في ثلاثة أسطر">
        <Callout kind="book" page="16" title="تعلّمُ">
          <ul className="space-y-2 list-disc ps-5">
            <li><strong>الرابطة الكيميائيّة:</strong> هي القوّة التي تجذب الذرّات أو الأيونات أو الجزيئات إلى بعضها البعض.</li>
            <li><strong>الرابطة الأيونية:</strong> هي قوة تجاذب كهربائيّة ساكنة بين أيون موجب وأيون سالب.</li>
            <li><strong>الرابطة المشتركة:</strong> هي اشتراك ذرّتين بزوج من الإلكترونات أو أكثر.</li>
          </ul>
        </Callout>
      </Section>

      <Section kicker="الصورة الكبيرة" title="خريطة مفاهيم الدرس">
        <ConceptMap />
        <P>اتبع الفرعين من الأعلى إلى الأسفل: **من يلتقي بمن؟** ← **ماذا يحدث للإلكترونات؟** ← **ما الجسيمات الناتجة؟** ← **ما الخواص؟**</P>
      </Section>

      <Section kicker="العلاقات التي تحتاجها" title="مفاتيح الحساب">
        <div className="grid md:grid-cols-3 gap-3">
          <div className="rounded-xl border border-g-200 bg-white p-3"><div className="text-sm font-bold text-g-700 mb-1">شحنة الجسيم</div><Eq c="q=N_p-N_e" /></div>
          <div className="rounded-xl border border-g-200 bg-white p-3"><div className="text-sm font-bold text-g-700 mb-1">سعة السوية</div><Eq c="y=2n^{2}" /></div>
          <div className="rounded-xl border border-g-200 bg-white p-3"><div className="text-sm font-bold text-g-700 mb-1">الأزواج المشتركة (متماثل)</div><Eq c="n_{\text{pairs}}=8-n_{\text{valence}}" /></div>
        </div>
        <Callout kind="tip">عدد النيوترونات: $A-Z$. وتعادل المركّب الأيوني: مجموع الشحنات $=0$. وفي الأيون: عدد الإلكترونات $=Z-q$.</Callout>
      </Section>

      <Section kicker="راجع بنفسك" title="بطاقات المراجعة السريعة">
        <Flash />
      </Section>
    </div>
  );
}
