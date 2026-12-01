import { useMemo, useState } from "react";
import { ArrowLeft, CheckCircle2, Target, KeyRound, Droplets } from "lucide-react";
import { Callout, Counter, EqChip, EqRow, Lab, SectionTitle, Tag } from "@/components/ui";
import { Ball, BallDefs, Bond } from "@/components/art";
import { M, P, Rich } from "@/lib/tex";
import { cn } from "@/utils/cn";
import { TABS, type TabId } from "./meta";

const OBJECTIVES = [
  "يتعرّفُ التكافؤ الكيميائيَّ.",
  "يتعرّفُ بعض الجذور الكيميائية.",
  "يكتبُ الصيغة الأيونية لمركّب كيميائي.",
  "يميّز بين الرمز والصيغة.",
  "يسمّي بعض المركّبات الكيميائية.",
];

const KEYWORDS = ["صيغة كيميائية", "التكافؤ الكيميائي", "مركّب كيميائي", "جذر كيميائي"];

/* ---------------- مختبر السؤال التمهيدي: جزيء الماء ---------------- */

const polar = (x: number, y: number, deg: number, len: number) => ({
  x: x + len * Math.cos((deg * Math.PI) / 180),
  y: y + len * Math.sin((deg * Math.PI) / 180),
});

const H_ANGLES = [142, 38, -142, -38, 90, -90];

function describe(h: number, o: number): { tone: "ok" | "info" | "warn"; text: string } {
  if (h === 0 && o === 0) return { tone: "info", text: "أضف ذرّات من الهيدروجين والأكسجين لتبدأ التجربة." };
  if (h === 2 && o === 1)
    return { tone: "ok", text: "هذه هي إجابة سؤال الكتاب: **ذرّتا هيدروجين مع ذرّة أكسجين** تُكوّنان جزيء الماء، وصيغته $ce:H2O$. لاحظ أن كل الأيدي ممتلئة: الأكسجين يستخدم يديه الاثنتين والهيدروجين يده الواحدة." };
  if (h === 2 && o === 2)
    return { tone: "info", text: "نسبة $2:2$ تعني $H_2O_2$: مادة مختلفة تمامًا هي **ماء الأكسجين** (بيروكسيد الهيدروجين)! تغيير عدد الذرّات يغيّر المادة، ولذلك لا تُهمَل الأرقام في الصيغة." };
  if (h > 0 && o > 0 && h === 2 * o)
    return { tone: "info", text: `تكوّنت **${o}** جزيئات ماء منفصلة، لا جزيء واحد كبير. الصيغة تصف جزيئًا واحدًا، أما العدد الكلّي للجزيئات فيُكتب **معاملًا** قبل الصيغة: $${o}H_2O$.` };
  if (h === 1 && o === 1)
    return { tone: "warn", text: "الأكسجين تكافؤه $2$ لكنه ارتبط بهيدروجين واحد، فبقيت **يد فارغة**. هذا الجسيم لا يوجد مستقرًّا منفردًا (سنعرفه لاحقًا جذرًا $ce:OH^-$)." };
  if (o === 0 && h > 0)
    return { tone: "warn", text: "هيدروجين دون شريك: كل ذرّة لها يد فارغة تبحث عن ارتباط. أضف أكسجين." };
  if (h === 0 && o > 0)
    return { tone: "warn", text: "أكسجين دون شريك: لكل ذرّة يدان فارغتان. أضف هيدروجين." };
  if (h > 2 * o)
    return { tone: "warn", text: "زاد الهيدروجين عن طاقة الأكسجين: كل ذرّة أكسجين لا تربط أكثر من ذرّتي هيدروجين (تكافؤها $2$)، فظهرت الروابط الحمراء المتجاوزة." };
  return { tone: "warn", text: "بقيت أيدٍ فارغة، ما يعني أن هذه النسبة لا تُنتج مركّبًا مستقرًّا بسيطًا. الطبيعة تفضّل ملء كل الأيدي." };
}

function WaterLab() {
  const [h, setH] = useState(2);
  const [o, setO] = useState(1);

  const model = useMemo(() => {
    const oxX = o === 0 ? [] : o === 1 ? [210] : o === 2 ? [140, 280] : [70, 210, 350];
    const attach: number[] = oxX.map(() => 0);
    const hAssign: number[] = [];
    for (let i = 0; i < h; i++) {
      if (o > 0) {
        const j = i % o;
        hAssign.push(j);
        attach[j]++;
      } else hAssign.push(-1);
    }
    // رابطة أكسجين–أكسجين عند توفر يدين فارغتين متجاورتين
    const links: Array<[number, number]> = [];
    const free = attach.map((a) => 2 - a);
    for (let j = 0; j + 1 < oxX.length; j++) {
      if (free[j] > 0 && free[j + 1] > 0) {
        links.push([j, j + 1]);
        free[j]--;
        free[j + 1]--;
      }
    }
    const counters = oxX.map(() => 0);
    const hs = hAssign.map((j, i) => {
      if (j === -1) {
        const x = h === 1 ? 210 : 60 + (i * 300) / Math.max(1, h - 1);
        return { x, y: 100, j, over: false };
      }
      const k = counters[j]++;
      const ang = H_ANGLES[Math.min(k, H_ANGLES.length - 1)];
      const p = polar(oxX[j], 100, ang, 62);
      return { ...p, j, over: k >= 2 };
    });
    return { oxX, hs, links, free };
  }, [h, o]);

  const d = describe(h, o);
  const tex =
    (h > 0 ? `\\mathrm{H}${h > 1 ? `_{${h}}` : ""}` : "") + (o > 0 ? `\\mathrm{O}${o > 1 ? `_{${o}}` : ""}` : "");
  const isTarget = h === 2 && o === 1;

  return (
    <Lab title="مختبر السؤال التمهيدي: ما صيغة جزيء الماء؟" hint="غيّر عدد الذرّات وراقب الصيغة والأيدي الفارغة">
      <div className="mb-4 rounded-2xl bg-sand-50 p-4 ring-1 ring-sand-200">
        <div className="mb-1"><Tag kind="book">السؤال التمهيدي · ص18</Tag></div>
        <P className="font-medium">تتّحد ذرّتا هيدروجين مع ذرّة أكسجين فيتكوّن جزيء الماء، فما الصيغة الكيميائية لجزيء الماء؟</P>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
        <div className="overflow-hidden rounded-2xl bg-gradient-to-b from-pos-50 to-white ring-1 ring-pos-100">
          <svg viewBox="0 0 420 200" className="diagram w-full" role="img" aria-label="نموذج الذرّات في المختبر">
            <BallDefs />
            <defs>
              <pattern id="water-wave" width="40" height="12" patternUnits="userSpaceOnUse">
                <path d="M0 6 Q10 0 20 6 T40 6" fill="none" stroke="#aad6e4" strokeOpacity="0.45" strokeWidth="1.5" />
              </pattern>
            </defs>
            <rect width="420" height="200" fill="url(#water-wave)" opacity="0.6" />

            {model.links.map(([a, b], i) => (
              <Bond key={`l${i}`} x1={model.oxX[a]} y1={100} x2={model.oxX[b]} y2={100} w={8} />
            ))}
            {model.oxX.map((x, j) => {
              const attached = model.hs.filter((hh) => hh.j === j).length;
              const stubs = Math.max(0, model.free[j]);
              return (
                <g key={`stub${j}`}>
                  {Array.from({ length: stubs }).map((_, s) => {
                    const p = polar(x, 100, H_ANGLES[Math.min(attached + s, H_ANGLES.length - 1)], 56);
                    return (
                      <g key={s}>
                        <line x1={x} y1={100} x2={p.x} y2={p.y} stroke="#e0836f" strokeWidth={4} strokeDasharray="4 5" strokeLinecap="round" className="dash-flow" />
                        <circle cx={p.x} cy={p.y} r={7} fill="#fdf1ee" stroke="#e0836f" strokeWidth={1.8} />
                      </g>
                    );
                  })}
                </g>
              );
            })}
            {model.hs.map((hh, i) =>
              hh.j >= 0 ? (
                <Bond key={`b${i}`} x1={model.oxX[hh.j]} y1={100} x2={hh.x} y2={hh.y} w={7} color={hh.over ? "#cf6450" : "#9fb0a5"} className={hh.over ? "dash-flow" : undefined} />
              ) : (
                <g key={`b${i}`}>
                  <line x1={hh.x} y1={100} x2={hh.x} y2={58} stroke="#e0836f" strokeWidth={4} strokeDasharray="4 5" strokeLinecap="round" className="dash-flow" />
                  <circle cx={hh.x} cy={56} r={6} fill="#fdf1ee" stroke="#e0836f" strokeWidth={1.8} />
                </g>
              )
            )}
            {model.oxX.map((x, j) => (
              <Ball key={`o${j}`} x={x} y={100} r={28} el="O" fs={26} className="pop-in" />
            ))}
            {model.hs.map((hh, i) => (
              <Ball key={`h${i}`} x={hh.x} y={hh.y} r={16} el="H" fs={16} className="pop-in" />
            ))}
            {h === 0 && o === 0 && (
              <text x="210" y="106" textAnchor="middle" className="ar" fontSize="15" fill="#5c7164">
                المختبر فارغ
              </text>
            )}
          </svg>
        </div>

        <div className="flex flex-col gap-4">
          <div className="grid gap-3 rounded-2xl bg-white p-4 ring-1 ring-leaf-100">
            <Counter label={<span className="inline-flex items-center gap-2">ذرّات الهيدروجين <M t="\ce{H}" /></span>} value={h} min={0} max={6} onChange={setH} />
            <Counter label={<span className="inline-flex items-center gap-2">ذرّات الأكسجين <M t="\ce{O}" /></span>} value={o} min={0} max={3} onChange={setO} tone="neg" />
          </div>
          <div className={cn("grid place-items-center rounded-2xl p-4 ring-1 transition", isTarget ? "bg-leaf-100 ring-leaf-300" : "bg-white ring-leaf-100")}>
            <div className="mb-1 text-[0.82rem] font-semibold text-muted">الصيغة الناتجة</div>
            <div className="tex-lg text-leaf-950">{tex ? <M t={tex} /> : <span className="text-muted">؟</span>}</div>
          </div>
        </div>
      </div>

      <div
        className={cn(
          "fade-up mt-4 rounded-2xl p-4 text-[1rem] leading-[1.95] ring-1",
          d.tone === "ok" && "bg-leaf-50 text-leaf-900 ring-leaf-300",
          d.tone === "info" && "bg-pos-50 text-pos-700 ring-pos-200",
          d.tone === "warn" && "bg-neg-50 text-neg-700 ring-neg-200"
        )}
        key={`${h}-${o}`}
        aria-live="polite"
      >
        <Rich>{d.text}</Rich>
      </div>
      <p className="mt-3 text-[0.9rem] text-muted">
        <Rich>تلميح: الرقم $1$ لا يُكتب في الصيغة، فنكتب $ce:O$ لا $ce:O1$.</Rich>
      </p>
    </Lab>
  );
}

/* ---------------- الصفحة ---------------- */

export default function Intro({ go }: { go: (id: TabId) => void }) {
  const route = TABS.filter((t) => t.id !== "intro");
  return (
    <div className="space-y-8">
      <SectionTitle
        kicker="ص18 · مدخل الدرس"
        title="ماذا سنتعلّم في هذا الدرس؟"
        sub="هذا المختبر مقسّم إلى تبويبات، لكل فكرة من أفكار الدرس تبويب مستقل بشرحه وتجاربه وتدريباته. ابدأ من هنا أو تنقّل بحرّية."
        icon={<Target size={22} />}
      />

      <div className="grid gap-5 md:grid-cols-[1.4fr_1fr]">
        <div className="card p-5 sm:p-6">
          <div className="mb-3 flex items-center gap-2">
            <Tag kind="book">الأهداف · ص18</Tag>
          </div>
          <ul className="space-y-2.5">
            {OBJECTIVES.map((o, i) => (
              <li key={i} className="fade-up flex items-start gap-3" style={{ animationDelay: `${i * 70}ms` }}>
                <CheckCircle2 className="mt-1 shrink-0 text-leaf-500" size={21} />
                <span className="text-[1.03rem] font-medium text-leaf-950">{o}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="card p-5 sm:p-6">
          <div className="mb-3 flex items-center gap-2">
            <Tag kind="book">الكلمات المفتاحية · ص18</Tag>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {KEYWORDS.map((k) => (
              <span key={k} className="inline-flex items-center gap-2 rounded-2xl bg-leaf-100 px-3.5 py-2 text-[1rem] font-semibold text-leaf-800 ring-1 ring-leaf-200">
                <KeyRound size={16} className="text-leaf-500" />
                {k}
              </span>
            ))}
          </div>
          <Callout tone="tip" title="كيف تتعلّم بأفضل شكل؟" className="mt-4">
            <p><Rich>جرّب كل مختبر بنفسك قبل قراءة التفسير: غيّر القيم، لاحظ، ثم استنتج القاعدة كما يطلب الكتاب في «ألاحظ وأستنتج».</Rich></p>
          </Callout>
        </div>
      </div>

      <WaterLab />

      <Callout tone="key" title="الفكرة التي تحرّك الدرس كلّه">
        <p>
          <Rich>
            الصيغة الكيميائية ليست رموزًا تُحفظ، بل **نتيجة حساب بسيط**: كل ذرّة (أو أيون) لها «قدرة ارتباط» اسمها **التكافؤ**، والمركّب لا يتكوّن إلا إذا امتلأت كل «الأيدي» أو تعادلت الشحنات.
          </Rich>
        </p>
        <EqRow>
          <EqChip tone="pos">مجموع الشحنات الموجبة</EqChip>
          <M t="+" />
          <EqChip tone="neg">مجموع الشحنات السالبة</EqChip>
          <M t="=" />
          <M t="0" />
        </EqRow>
      </Callout>

      <div>
        <div className="mb-4 flex items-center gap-2 text-[1.15rem] font-bold text-leaf-800">
          <Droplets size={20} className="text-leaf-500" /> خريطة الرحلة
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {route.map((t, i) => (
            <button
              key={t.id}
              type="button"
              onClick={() => go(t.id)}
              className="group card fade-up flex flex-col items-start gap-2 p-4 text-start transition hover:-translate-y-1 hover:border-leaf-300 hover:shadow-lift"
              style={{ animationDelay: `${i * 45}ms` }}
            >
              <div className="flex w-full items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-leaf-100 text-leaf-700 transition group-hover:bg-leaf-600 group-hover:text-white">
                  {t.icon}
                </span>
                <span className="num rounded-full bg-sand-100 px-2 py-0.5 text-[0.8rem] font-bold text-sand-700">{i + 1}</span>
                <ArrowLeft size={18} className="ms-auto text-leaf-400 transition group-hover:-translate-x-1" />
              </div>
              <div className="text-[1.05rem] font-bold text-leaf-900">{t.label}</div>
              <div className="text-[0.92rem] leading-[1.8] text-muted"><Rich>{t.desc}</Rich></div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
