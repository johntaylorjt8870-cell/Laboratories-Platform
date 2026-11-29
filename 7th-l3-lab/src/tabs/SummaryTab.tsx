import { useState } from "react";
import { BookOpen, CheckSquare, Square, Lightbulb, Layers3 } from "lucide-react";
import { Card, SectionTitle, Law, Callout } from "../components/ui";
import { M, MB } from "../components/Math";

const FLIP = [
  { front: "الحامل", back: "المستقيم الذي تؤثر وفقه القوة." },
  { front: "قوى على حامل واحد", back: "قوى تؤثر وفق مستقيم واحد." },
  { front: "محصّلة قوتين بجهة واحدة", back: "قوة شدّتها مجموع الشدّتين، وجهتها جهتهما." },
  { front: "محصّلة قوتين متعاكستين", back: "قوة شدّتها الفرق بين الشدّتين، وجهتها جهة الأكبر." },
  { front: "القوتان المتعاكستان مباشرة", back: "منطبقتان حاملاً، متعاكستان جهةً، متساويتان شدّةً: محصّلتهما صفر." },
  { front: "الفعل وردّ الفعل", back: "قوتان متساويتان ومتعاكستان على حامل واحد، لكنهما تؤثران في جسمين مختلفين." },
];

const CHECK = [
  "كتبتُ تعريف القوى على حامل واحد",
  "كتبتُ قانون المحصّلة في الجهة نفسها",
  "كتبتُ قانون المحصّلة في جهتين متعاكستين",
  "رسمتُ الحالتين مع تسمية الأسهم والجهة",
  "كتبتُ تعريف القوتين المتعاكستين مباشرة",
  "كتبتُ مبدأ الفعل وردّ الفعل مع مثال",
];

function FlipCard({ front, back }: { front: string; back: string }) {
  const [f, setF] = useState(false);
  return (
    <button onClick={() => setF((x) => !x)} className="relative h-36 cursor-pointer [perspective:900px] text-start" aria-label={front}>
      <div className="absolute inset-0 transition-transform duration-500 [transform-style:preserve-3d]" style={{ transform: f ? "rotateY(180deg)" : "none" }}>
        <div className="absolute inset-0 [backface-visibility:hidden] rounded-2xl bg-gradient-to-br from-leaf-600 to-leaf-800 text-white p-4 flex flex-col justify-between shadow-lg">
          <span className="text-xs text-leaf-200">المصطلح — اضغط للقلب</span>
          <span className="text-xl font-bold leading-snug">{front}</span>
        </div>
        <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-2xl bg-sand-50 border-2 border-sand-400 text-leaf-900 p-4 flex flex-col justify-between shadow-lg">
          <span className="text-xs text-sand-400 font-bold">التعريف</span>
          <span className="font-medium leading-relaxed">{back}</span>
        </div>
      </div>
    </button>
  );
}

export default function SummaryTab() {
  const [done, setDone] = useState<boolean[]>(() => {
    try {
      const raw = localStorage.getItem("nb-forces-3");
      if (raw) return JSON.parse(raw) as boolean[];
    } catch {
      /* ignore */
    }
    return CHECK.map(() => false);
  });
  const toggle = (i: number) =>
    setDone((d) => {
      const n = d.map((v, k) => (k === i ? !v : v));
      try {
        localStorage.setItem("nb-forces-3", JSON.stringify(n));
      } catch {
        /* ignore */
      }
      return n;
    });
  const count = done.filter(Boolean).length;

  return (
    <div className="space-y-6">
      <Card className="p-5 md:p-7">
        <SectionTitle icon={<BookOpen />} title="تعلّمت" sub="خلاصة الدرس في قوانين وبطاقات" />
        <div className="grid gap-4 lg:grid-cols-2">
          <Law name="المحصّلة في الجهة نفسها" tex="F = F_1 + F_2" />
          <Law name="المحصّلة في جهتين متعاكستين" tex="F = F_2 - F_1 \quad (F_2 > F_1)" />
          <Law name="القوتان المتعاكستان مباشرة" tex="F_1 = F_2 \;\Rightarrow\; F = 0" />
          <Law name="الفعل وردّ الفعل" tex="\vec{F}_{BA} = -\,\vec{F}_{AB}" />
        </div>
        <div className="mt-4 rounded-2xl bg-white border border-leaf-200 p-4">
          <div className="font-bold text-leaf-800 mb-1">القاعدة العامة (إثراء)</div>
          <MB tex="F = F_1 + F_2 + \cdots + F_n" />
          <div className="text-sm text-leaf-600 text-center">نعطي القوى في الجهة الموجبة إشارة <M tex="+" /> والقوى في الجهة المعاكسة إشارة <M tex="-" /></div>
        </div>
      </Card>

      <Card className="p-5 md:p-7">
        <SectionTitle icon={<Layers3 />} title="بطاقات المصطلحات" sub="اقلب كل بطاقة وراجع تعريفها من ذاكرتك أولاً" />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {FLIP.map((f) => (
            <FlipCard key={f.front} {...f} />
          ))}
        </div>
      </Card>

      <Card className="p-5 md:p-7">
        <SectionTitle icon={<CheckSquare />} title="قائمة دفتر الطالب" sub="علّم ما أنجزته في دفترك" />
        <div className="mb-4 h-3 rounded-full bg-leaf-100 overflow-hidden" dir="ltr">
          <div className="h-full bg-gradient-to-r from-leaf-400 to-leaf-600 transition-all duration-500" style={{ width: `${(count / CHECK.length) * 100}%` }} />
        </div>
        <div className="grid gap-2 md:grid-cols-2">
          {CHECK.map((c, i) => (
            <button
              key={c}
              onClick={() => toggle(i)}
              className={`flex items-center gap-3 rounded-xl border-2 p-3 text-start transition cursor-pointer ${done[i] ? "bg-leaf-100 border-leaf-400" : "bg-white border-leaf-200 hover:bg-leaf-50"}`}
            >
              {done[i] ? <CheckSquare className="text-leaf-600 shrink-0" /> : <Square className="text-leaf-400 shrink-0" />}
              <span className={done[i] ? "line-through text-leaf-600" : ""}>{c}</span>
            </button>
          ))}
        </div>
        {count === CHECK.length && <div className="mt-4 text-center font-bold text-leaf-700 pop-in">أحسنت! أنجزت دفتر الدرس كاملاً ✨</div>}
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Callout tone="fact" title="هل تعلم؟ وحدة النيوتن">
          سُمّيت وحدة القوة نيوتن <M tex="\mathrm{N}" /> نسبةً لإسحاق نيوتن. القوة <M tex="1\,\mathrm{N}" /> تقريباً هي وزن تفاحة صغيرة كتلتها <M tex="100\,\mathrm{g}" /> على سطح الأرض.
        </Callout>
        <Callout tone="tip" title="خطوات حلّ أي مسألة قوى على حامل واحد">
          <ol className="list-decimal ps-5 space-y-0.5">
            <li>ارسم الحامل وحدّد الجهات.</li>
            <li>هل القوى في جهة واحدة؟ اجمع. هل متعاكسة؟ اطرح الأصغر من الأكبر.</li>
            <li>اكتب القانون ثم عوّض الأعداد من اليسار إلى اليمين.</li>
            <li>اكتب الشدّة مع الوحدة <M tex="\mathrm{N}" /> وحدّد الجهة.</li>
          </ol>
        </Callout>
      </div>
      <div className="flex items-center gap-2 text-sm text-leaf-600 justify-center">
        <Lightbulb size={16} /> تذكّر: كلُّ ما تعلّمته هنا هو أساس دروس العمل والآلات البسيطة القادمة.
      </div>
    </div>
  );
}
