import { useEffect, useRef, useState } from "react";
import { Atom, Flame, Palette, Pause, Play, RotateCcw, Shuffle, Sparkles, Wind, Layers } from "lucide-react";
import { cn } from "@/utils/cn";
import { useLab } from "@/state";
import { AtomBall, Bond, Bubbles, Stage } from "@/components/art";
import { BinaryDeck, type DeckCard } from "@/components/Deck";
import { BookQuote, Btn, Callout, Card, Chem, EnrichTag, H3, Num, SectionHead, Tag, Tex, WordEq } from "@/components/ui";

/* ---------------------------------------------------------------- إعادة ترتيب الذرّات */

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

function Regroup() {
  const [p, setP] = useState(0);
  const [playing, setPlaying] = useState(false);
  const pRef = useRef(0);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    if (pRef.current >= 1) pRef.current = 0;
    const tick = (t: number) => {
      const dt = (t - last) / 1000;
      last = t;
      pRef.current = Math.min(1, pRef.current + dt / 4.5);
      setP(pRef.current);
      if (pRef.current >= 1) {
        setPlaying(false);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const e = p * p * (3 - 2 * p);
  const mg1 = { x: lerp(90, 392, e), y: lerp(70, 70, e) };
  const mg2 = { x: lerp(90, 392, e), y: lerp(190, 190, e) };
  const oa = { x: lerp(238, 440, e), y: lerp(112, 70, e) };
  const ob = { x: lerp(280, 440, e), y: lerp(148, 190, e) };
  const bondOO = clamp(1 - p / 0.45);
  const bondMgO = clamp((p - 0.55) / 0.4);
  const spark = Math.max(0, 1 - Math.abs(p - 0.5) / 0.18);
  const phase = p < 0.2 ? 0 : p < 0.8 ? 1 : 2;

  return (
    <Card>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <H3 icon={Shuffle}>ماذا يحدث داخل التفاعل؟ الذرّات تُعيد ترتيب نفسها</H3>
        <EnrichTag />
      </div>
      <p className="mb-4 leading-8 text-muted">
        نُكبّر على احتراق المغنزيوم. حرّك المؤشّر وراقب: الذرّات نفسها (لا تختفي ولا تظهر ذرّات جديدة) لكنها <b>ترتبط بشركاء جدد</b>، فتنتج مادة
        بخصائص جديدة.
      </p>
      <div className="grid items-center gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <Stage viewBox="0 0 540 260" label="رسم يوضح ذرّات المغنزيوم وجزيء الأكسجين وهي تتحوّل إلى أكسيد المغنزيوم">
            <rect x="10" y="10" width="520" height="240" rx="22" fill="#f6fbf8" />
            <text x="40" y="34" fontSize="13" fontWeight="700" fill="#2b7a50">قبل</text>
            <text x="470" y="34" fontSize="13" fontWeight="700" fill="#a15a0a">بعد</text>
            <path d="M200 232H340" stroke="#8ecba4" strokeWidth="2" strokeDasharray="4 6" />
            {/* طاقة */}
            <circle cx="268" cy="130" r={14 + spark * 70} fill="url(#glow-white)" opacity={spark} />
            <Bond x1={oa.x} y1={oa.y} x2={ob.x} y2={ob.y} order={2} opacity={bondOO} />
            <Bond x1={mg1.x} y1={mg1.y} x2={oa.x} y2={oa.y} order={1} opacity={bondMgO} />
            <Bond x1={mg2.x} y1={mg2.y} x2={ob.x} y2={ob.y} order={1} opacity={bondMgO} />
            <AtomBall x={mg1.x} y={mg1.y} el="Mg" />
            <AtomBall x={mg2.x} y={mg2.y} el="Mg" />
            <AtomBall x={oa.x} y={oa.y} el="O" />
            <AtomBall x={ob.x} y={ob.y} el="O" />
          </Stage>
          <div className="mt-4 flex items-center gap-3">
            <Btn variant="soft" size="sm" onClick={() => setPlaying((v) => !v)}>
              {playing ? <Pause size={15} /> : <Play size={15} />} {playing ? "إيقاف" : "تشغيل"}
            </Btn>
            <input
              aria-label="تقدّم التفاعل"
              type="range"
              min={0}
              max={1}
              step={0.005}
              value={p}
              onChange={(ev) => {
                pRef.current = Number(ev.target.value);
                setP(pRef.current);
                setPlaying(false);
              }}
              className="lab-range flex-1"
              style={{ ["--track-a" as string]: "#8ecba4", ["--track-b" as string]: "#f6b21f", ["--thumb" as string]: "#2b7a50" }}
            />
            <Btn
              variant="ghost"
              size="sm"
              onClick={() => {
                pRef.current = 0;
                setP(0);
                setPlaying(false);
              }}
              aria-label="إعادة"
            >
              <RotateCcw size={15} />
            </Btn>
          </div>
          <div dir="ltr" className="mt-1 flex justify-between text-xs font-semibold text-muted" style={{ paddingLeft: 54, paddingRight: 100 }}>
            <span>التفاعل لم يبدأ</span>
            <span>انتهى التفاعل</span>
          </div>
        </div>

        <div className="space-y-3">
          <div
            className={cn(
              "rounded-2xl border-2 p-4 transition",
              phase === 0 && "border-leaf-300 bg-leaf-50",
              phase === 1 && "border-sun-300 bg-sun-50",
              phase === 2 && "border-sun-400 bg-sun-100",
            )}
          >
            <p className="mb-1 text-sm font-bold text-muted">الحالة الآن</p>
            {phase === 0 && (
              <p className="leading-8">
                <b>مواد متفاعلة:</b> فلز المغنزيوم (رمادي لامع) وغاز الأكسجين.
              </p>
            )}
            {phase === 1 && (
              <p className="leading-8">
                <b>إعادة ترتيب:</b> تنكسر ارتباطات قديمة وتتكوّن ارتباطات جديدة، وتنتشر طاقة (ضوء وحرارة).
              </p>
            )}
            {phase === 2 && (
              <p className="leading-8">
                <b>مادة ناتجة:</b> أكسيد المغنزيوم — مسحوق أبيض هشّ، صفاته غير صفات أيٍّ من المتفاعلين.
              </p>
            )}
          </div>
          <div className="rounded-2xl bg-white p-4 ring-1 ring-leaf-100">
            <p className="mb-2 text-sm font-bold text-muted">عدّاد الذرّات (لا شيء يضيع!)</p>
            <div className="space-y-1.5 text-center">
              <div><Tex m={"\\mathrm{Mg}:\\; 2 \\;\\rightarrow\\; 2"} /></div>
              <div><Tex m={"\\mathrm{O}:\\; 2 \\;\\rightarrow\\; 2"} /></div>
            </div>
            <p className="mt-2 text-xs leading-6 text-muted">
              هذه الفكرة هي مفتاح <b>الدرس الخامس</b> (قانون حفظ الكتلة).
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}

/* ---------------------------------------------------------------- دلائل التفاعل */

function EvidenceIcon({ kind }: { kind: "color" | "ppt" | "gas" | "heat" | "more" }) {
  return (
    <svg viewBox="0 0 90 90" className="h-24 w-24">
      <defs>
        <clipPath id={`ev-${kind}`}>
          <path d="M26 24V66a8 8 0 0 0 8 8H56a8 8 0 0 0 8-8V24Z" />
        </clipPath>
      </defs>
      {kind !== "heat" && kind !== "more" && (
        <>
          <path d="M26 24V66a8 8 0 0 0 8 8H56a8 8 0 0 0 8-8V24" fill="url(#glass-g)" stroke="#9fcbd6" strokeWidth="2.5" />
          <path d="M22 24H68" stroke="#9fcbd6" strokeWidth="3" strokeLinecap="round" />
        </>
      )}
      {kind === "color" && (
        <g clipPath="url(#ev-color)">
          <rect x="24" y="40" width="42" height="40" fill="#3a9363" />
          <rect x="24" y="40" width="42" height="40" fill="#e56b5d" className="animate-glow" />
        </g>
      )}
      {kind === "ppt" && (
        <g clipPath="url(#ev-ppt)">
          <rect x="24" y="38" width="42" height="40" fill="#cdebf3" opacity="0.85" />
          {[34, 44, 52, 58].map((x, i) => (
            <circle key={x} cx={x} cy={46} r="3" fill="#fff" stroke="#d8e7ea" style={{ animation: `drip 2.2s ease-in ${i * 0.5}s infinite`, ["--dy" as string]: "24px" }} />
          ))}
          <ellipse cx="45" cy="72" rx="16" ry="4.5" fill="#fff" stroke="#d8e7ea" />
        </g>
      )}
      {kind === "gas" && (
        <g clipPath="url(#ev-gas)">
          <rect x="24" y="38" width="42" height="40" fill="#cfeedd" opacity="0.85" />
          <Bubbles x={30} y={70} width={28} count={8} maxR={3.5} duration={1.8} />
        </g>
      )}
      {kind === "heat" && (
        <g>
          <rect x="38" y="12" width="14" height="52" rx="7" fill="#fff" stroke="#c9d6cf" strokeWidth="2.5" />
          <circle cx="45" cy="68" r="11" fill="#fff" stroke="#c9d6cf" strokeWidth="2.5" />
          <circle cx="45" cy="68" r="7" fill="#e2685b" />
          <rect x="43" y="22" width="4" height="46" rx="2" fill="#e2685b" className="origin-bottom-center animate-glow" />
          {[24, 66].map((x, i) => (
            <path key={x} d={`M${x} 60q-5-6 0-12t0-12`} fill="none" stroke="#f0a090" strokeWidth="2.4" strokeLinecap="round" className="animate-sway" style={{ animationDelay: `${i * 0.6}s` }} />
          ))}
        </g>
      )}
      {kind === "more" && (
        <g fill="#8ecba4">
          {[24, 45, 66].map((x, i) => (
            <circle key={x} cx={x} cy={46} r="6" className="animate-glow" style={{ animationDelay: `${i * 0.4}s` }} />
          ))}
        </g>
      )}
    </svg>
  );
}

const EVIDENCE = [
  { k: "color" as const, t: "تغيّر في اللون", ex: "ثوب ملوّن + ماء جافيل", icon: Palette },
  { k: "ppt" as const, t: "تشكّل راسب", ex: "رائق الكلس + CO₂", icon: Layers },
  { k: "gas" as const, t: "انطلاق غاز", ex: "ليمون + كربونة", icon: Wind },
  { k: "heat" as const, t: "نشر حرارة", ex: "احتراق المغنزيوم", icon: Flame },
  { k: "more" as const, t: "…… وغير ذلك", ex: "ضوء، رائحة، صوت", icon: Sparkles },
];

/* ---------------------------------------------------------------- بطاقات الفرز */

const CARDS: DeckCard[] = [
  { id: "sugar", text: "ذوبان السكر في الماء", answer: 0, why: "يمكن استرجاع السكر بتبخير الماء؛ لم تتكوّن مادة جديدة، فهو تغيّر فيزيائي." },
  { id: "paper", text: "احتراق ورقة", answer: 1, why: "يتكوّن رماد وغازات ودخان — مواد جديدة لا تعود ورقة أبداً." },
  { id: "ice", text: "انصهار مكعب جليد", answer: 0, why: "الماء هو الماء في الحالتين، تغيّرت الحالة فقط." },
  { id: "rust", text: "صدأ مسمار حديد", answer: 1, why: "يتكوّن مركّب جديد بنّي اللون (الصدأ) بخصائص مختلفة عن الحديد." },
  {
    id: "boil",
    text: (
      <>
        غليان الماء وظهور الفقاعات <span className="text-muted">(بخار <Chem f="H2O" />)</span>
      </>
    ),
    answer: 0,
    why: "الفقاعات هنا بخار الماء نفسه، وليست غازاً جديداً. لذلك «الفقاعات وحدها» لا تكفي للحكم على التفاعل!",
  },
  { id: "tear", text: "تمزيق ورقة إلى قطع", answer: 0, why: "تغيّر الشكل فقط؛ ما زالت القطع ورقاً." },
  { id: "fizz", text: "فوران الكربونة مع قطرات الليمون", answer: 1, why: "ينطلق غاز جديد (ثنائي أكسيد الكربون) — مادة جديدة." },
  { id: "egg", text: "سلق بيضة", answer: 1, why: "تتغيّر مكوّنات البيضة كيميائياً فتتماسك، ولا تعود نيئة بالتبريد." },
  { id: "glass", text: "كسر كأس زجاجية", answer: 0, why: "قطع زجاج صغيرة من المادة نفسها — تغيّر فيزيائي." },
  { id: "mg", text: "اشتعال شريط المغنزيوم", answer: 1, why: "يتحوّل الفلز الرمادي إلى مسحوق أبيض جديد مع ضوء وحرارة." },
  { id: "alcohol", text: "تبخّر قطرات الكحول", answer: 0, why: "ينتقل الكحول من الحالة السائلة إلى الغازية، وهو الكحول ذاته." },
  { id: "bulb", text: "توهّج سلك مصباح كهربائي (ضوء وحرارة)", answer: 0, why: "ضوء وحرارة بلا مادة جديدة! لهذا يقول الكتاب: «غالباً» ما يرافق التفاعلات، لا «دائماً»." },
  { id: "milk", text: "فساد الحليب وتحمّضه", answer: 1, why: "تتكوّن مواد جديدة (أحماض) بطعم ورائحة مختلفين." },
];

export default function Definition() {
  const { setFlag } = useLab();
  return (
    <>
      <SectionHead
        icon={Atom}
        kicker="ص 25 · أستنتج"
        title="ما التفاعل الكيميائي؟ وكيف أعرف أنه حدث؟"
        tags={
          <>
            <Tag tone="white">تعريف الكتاب</Tag>
            <Tag tone="white">رسم حركي</Tag>
            <Tag tone="white">لعبة تصنيف</Tag>
          </>
        }
      >
        من المشاهد الثلاثة نصل إلى التعريف. ثم نفتح «الصندوق الأسود» لنرى ما يجري داخل التفاعل، ونختبر أنفسنا: متى نقول إن مادة جديدة تكوّنت فعلاً؟
      </SectionHead>

      <Card>
        <BookQuote p="25">التفاعل الكيميائي: تحوّل يطرأ على مواد كيميائية (مواد متفاعلة) وتتكون مواد جديدة (مواد ناتجة).</BookQuote>
        <div className="mt-6 rounded-3xl bg-gradient-to-b from-leaf-50 to-white p-4 ring-1 ring-leaf-100">
          <p className="mb-2 text-center text-sm font-bold text-muted">مخطط الفكرة (يُقرأ من اليسار إلى اليمين)</p>
          <WordEq reactants={["مواد متفاعلة"]} products={["مواد ناتجة"]} condition="تفاعل" roles={false} />
          <p className="mt-2 text-center text-sm text-muted">مواد البداية ← تحوّل ← مواد جديدة بخصائص مختلفة</p>
        </div>
      </Card>

      <Regroup />

      <Card>
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <H3 icon={Sparkles}>دلائل حدوث التفاعل</H3>
        </div>
        <BookQuote p="25">غالباً ما يرافق التفاعلات الكيميائية: تغيّر في اللون أو تشكّل راسب أو انطلاق غاز أو نشر حرارة ........</BookQuote>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {EVIDENCE.map((e) => (
            <div
              key={e.k}
              className="group flex flex-col items-center rounded-3xl border border-leaf-200 bg-gradient-to-b from-white to-leaf-50 p-4 text-center transition hover:-translate-y-1 hover:shadow-lg"
            >
              <EvidenceIcon kind={e.k} />
              <p className="mt-1 flex items-center gap-1.5 font-bold text-leaf-900">
                <e.icon size={16} className="text-leaf-600" />
                {e.t}
              </p>
              <p className="text-sm text-muted">{e.ex}</p>
            </div>
          ))}
        </div>
        <Callout tone="warn" title="كلمة «غالباً» مهمة جداً" className="mt-5">
          الدلائل <b>إشارات تساعدنا</b> وليست برهاناً قاطعاً. غليان الماء يُظهر فقاعات، والمصباح يعطي ضوءاً وحرارة، ولا يوجد تفاعل! الحكم النهائي:{" "}
          <b>هل تكوّنت مادة جديدة؟</b>
        </Callout>
      </Card>

      <Card>
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <H3 icon={Shuffle}>لعبة المحقق: تغيّر فيزيائي أم تفاعل كيميائي؟</H3>
          <EnrichTag />
        </div>
        <p className="mb-5 leading-8 text-muted">
          <Num>{CARDS.length}</Num> بطاقات. اقرأ كل بطاقة واحكم، ثم اقرأ التعليل — بعضها مخادع!
        </p>
        <BinaryDeck
          cards={CARDS}
          labels={["تغيّر فيزيائي", "تفاعل كيميائي"]}
          tones={["lagoon", "leaf"]}
          onDone={(s, t) => s / t >= 0.7 && setFlag("definition-deck", true)}
          endMessage={(s, t) =>
            s / t >= 0.8
              ? "محقق ماهر! القاعدة الذهبية معك: ابحث عن مادة جديدة وليس عن مظهر مثير."
              : "تذكّر القاعدة الذهبية: إن لم تتكوّن مادة جديدة فالتغيّر فيزيائي مهما بدا مثيراً."
          }
        />
      </Card>
    </>
  );
}
