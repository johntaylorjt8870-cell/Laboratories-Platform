import { useState } from "react";
import { BookmarkPlus, CheckCircle2, FlaskConical, Lock, RotateCcw, Target, Trash2, Wand2 } from "lucide-react";
import { cn } from "@/utils/cn";
import AtomViz from "@/components/AtomViz";
import { AtomSymbol, CountPill, Eq } from "@/components/AtomSymbol";
import { Btn, Callout, Panel, Stepper, TabIntro, Toggle } from "@/components/ui";
import { R, Tex } from "@/lib/rich";
import { BOOK_PRESETS, MAX_Z, elemByZ } from "@/data/elements";
import type { TabProps } from "./types";

interface Saved {
  id: number;
  p: number;
  n: number;
}

interface Challenge {
  text: string;
  p: number;
  n: number;
  hint: string;
  reveal: string;
}

const CHALLENGES: Challenge[] = [
  { text: "ابنِ ذرّة الكربون التي رمزها $ {}^{12}_{6}\\mathrm{C}$.", p: 6, n: 6, hint: "$Z=6$ هو عدد البروتونات، و$N=A-Z=12-6$.", reveal: "6 بروتونات و6 نيوترونات و6 إلكترونات." },
  { text: "ابنِ ذرّة فيها 3 بروتونات و4 نيوترونات. فما هويتها؟", p: 3, n: 4, hint: "الهوية يحدّدها عدد البروتونات وحده.", reveal: "إنها الليثيوم: $Z=3$ و$A=7$." },
  { text: "ابنِ ذرّة عددها الذري 11 وعددها الكلي 23.", p: 11, n: 12, hint: "$N=A-Z=23-11$.", reveal: "الصوديوم: 11 بروتوناً و12 نيوتروناً و11 إلكتروناً." },
  { text: "ابنِ ذرّة متعادلة فيها 17 إلكتروناً وعددها الكلي 37.", p: 17, n: 20, hint: "الذرّة متعادلة: عدد البروتونات = عدد الإلكترونات.", reveal: "الكلور: $Z=17$ و$N=37-17=20$." },
  { text: "ابنِ ذرّة نيوتروناتها 30 وعددها الذري 26.", p: 26, n: 30, hint: "$A=Z+N=26+30$.", reveal: "الحديد ${}^{56}_{26}\\mathrm{Fe}$: العدد الكلي 56." },
  { text: "ابنِ ذرّة الهيدروجين كما في رسم الكتاب (ص 125).", p: 1, n: 0, hint: "نواته بروتون واحد، ولا يظهر في الرسم نيوترون.", reveal: "1 بروتون، 0 نيوترون، 1 إلكترون." },
];

export default function BuilderTab(_props: TabProps) {
  const [p, setP] = useState(6);
  const [n, setN] = useState(6);
  const [labels, setLabels] = useState(true);
  const [animate, setAnimate] = useState(true);
  const [showVoid, setShowVoid] = useState(false);
  const [saved, setSaved] = useState<Saved[]>([]);
  const [ci, setCi] = useState<number | null>(null);
  const [solved, setSolved] = useState<number[]>([]);
  const [tried, setTried] = useState<null | boolean>(null);

  const el = elemByZ(p);
  const typical = el.a - el.z;
  const usual = n === typical;
  const a = p + n;
  const ch = ci !== null ? CHALLENGES[ci] : null;

  const save = () => {
    if (saved.some((s) => s.p === p && s.n === n)) return;
    setSaved((l) => [...l, { id: Date.now(), p, n }].slice(-8));
  };
  const checkChallenge = () => {
    if (!ch || ci === null) return;
    const ok = ch.p === p && ch.n === n;
    setTried(ok);
    if (ok) setSolved((s) => (s.includes(ci) ? s : [...s, ci]));
  };
  const openChallenge = (k: number) => {
    setCi(k);
    setTried(null);
  };

  return (
    <div className="space-y-6">
      <TabIntro
        icon={FlaskConical}
        step="الفكرة 8"
        title="مختبر بناء الذرّات"
        page="128"
        lead="صمّم نماذج الذرّات بنفسك كما في نشاط الصفحة 128: غيّر عدد البروتونات والنيوترونات وراقب كيف يتغيّر العنصر والعدد الذري والعدد الكلي والرمز. عدد الإلكترونات يُحسب تلقائياً لأن الذرّة متعادلة."
      />

      <div className="grid gap-5 lg:grid-cols-[1.05fr_1fr]">
        <Panel title="مجهر الذرّة" icon={FlaskConical}>
          <div className="relative mx-auto max-w-[500px] rounded-[2rem] bg-gradient-to-br from-leaf-50 via-white to-sky-50/60 p-2 ring-1 ring-leaf-200">
            <AtomViz protons={p} neutrons={n} labels={labels} animate={animate} showVoid={showVoid} />
            <div className="absolute start-3 top-3 rounded-2xl bg-white/90 px-3 py-1.5 text-sm font-bold text-leaf-900 shadow ring-1 ring-leaf-200">
              {el.name}
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
            <Toggle checked={labels} onChange={setLabels}>التسميات</Toggle>
            <Toggle checked={animate} onChange={setAnimate}>الحركة</Toggle>
            <Toggle checked={showVoid} onChange={setShowVoid}>الفراغ</Toggle>
          </div>
          <p className="mt-2 text-xs leading-6 text-leaf-700/80">رسم المدارات مبسّط (لتوضيح العدد فقط)، وتوزيع الإلكترونات عليها يُدرس لاحقاً.</p>
        </Panel>

        <div className="space-y-4">
          <Panel title="لوحة التحكّم">
            <div className="grid gap-3">
              <Stepper label="البروتونات (العدد الذري $Z$)" tone="proton" value={p} min={1} max={MAX_Z} onChange={setP} />
              <Stepper label="النيوترونات ($N$)" tone="neutron" value={n} min={0} max={40} onChange={setN} />
              <div className="flex items-center gap-3 rounded-2xl border border-sky-400/40 bg-sky-50 p-3">
                <Lock size={16} className="text-sky-600" />
                <div className="flex-1 text-sm font-semibold text-sky-600">الإلكترونات (تلقائية)</div>
                <span key={p} className="kx pop-in text-3xl text-sky-600">{p}</span>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {BOOK_PRESETS.map((e) => (
                <button
                  key={e.sym}
                  onClick={() => {
                    setP(e.z);
                    setN(e.a - e.z);
                  }}
                  title={e.name}
                  className={cn(
                    "kx rounded-xl border px-3 py-1 text-base transition",
                    e.z === p && e.a - e.z === n ? "border-leaf-700 bg-leaf-700 text-white" : "border-leaf-200 bg-white text-leaf-900 hover:bg-leaf-50",
                  )}
                >
                  {e.sym}
                </button>
              ))}
            </div>
          </Panel>

          <div className="flex items-center gap-4 rounded-3xl bg-white p-4 ring-1 ring-leaf-200">
            <AtomSymbol a={a} z={p} sym={el.sym} size="md" />
            <div className="min-w-0 flex-1 space-y-1.5 text-sm">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-leaf-100 px-3 py-0.5 font-semibold text-leaf-800">
                <CheckCircle2 size={14} /> ذرّة متعادلة كهربائياً
              </div>
              {usual ? (
                <div className="block text-leaf-700">التركيب المعتاد لهذا العنصر ✔</div>
              ) : (
                <div className="block rounded-xl bg-gold-50 px-2.5 py-1.5 text-[13px] leading-6 text-[#5a4410]">
                  تركيب تجريبي: عدد النيوترونات المعتاد هنا <span className="kx">{typical}</span>.
                  <button onClick={() => setN(typical)} className="ms-1.5 inline-flex items-center gap-1 font-bold underline underline-offset-4">
                    <Wand2 size={12} /> اضبط
                  </button>
                </div>
              )}
              <div className="text-leaf-800">
                الهوية: <b>{el.name}</b> — لأن <Tex>{`Z=${p}`}</Tex>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Panel title="القراءة الحيّة للأعداد" icon={Target}>
        <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-4 rounded-3xl bg-leaf-50/70 p-4 ring-1 ring-leaf-200">
            <Eq
              parts={[
                { tex: `${a}`, label: "العدد الكلي $A$", tone: "gold" },
                { op: "=" },
                { tex: `${p}`, label: "البروتونات $Z$", tone: "proton" },
                { op: "+" },
                { tex: `${n}`, label: "النيوترونات $N$", tone: "neutron" },
              ]}
            />
            <div className="h-px bg-leaf-200" />
            <Eq
              parts={[
                { tex: `${n}`, label: "النيوترونات", tone: "neutron" },
                { op: "=" },
                { tex: `${a}`, label: "$A$", tone: "gold" },
                { op: "-" },
                { tex: `${p}`, label: "$Z$", tone: "proton" },
              ]}
            />
          </div>
          <div className="grid content-start gap-2">
            <CountPill kind="proton" label="بروتونات" value={p} />
            <CountPill kind="neutron" label="نيوترونات" value={n} />
            <CountPill kind="electron" label="إلكترونات" value={p} />
          </div>
        </div>
      </Panel>

      <Panel
        title="دفتر نماذجي (نشاط الصفحة 128)"
        icon={BookmarkPlus}
        badge={
          <Btn size="sm" onClick={save} disabled={saved.some((s) => s.p === p && s.n === n) || saved.length >= 8}>
            <BookmarkPlus size={16} /> احفظ النموذج الحالي
          </Btn>
        }
      >
        {saved.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-leaf-300 p-6 text-center text-leaf-700">
            صمّم نماذج لعدد من الذرّات، واحفظ كل نموذج هنا مع أعداد بروتوناته ونيتروناته وإلكتروناته. (حتى 8 نماذج)
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {saved.map((s) => {
              const e = elemByZ(s.p);
              return (
                <div key={s.id} className="pop-in relative rounded-3xl bg-white p-3 ring-1 ring-leaf-200">
                  <button
                    onClick={() => setSaved((l) => l.filter((x) => x.id !== s.id))}
                    className="absolute end-2 top-2 grid h-7 w-7 place-items-center rounded-full bg-leaf-50 text-leaf-600 hover:bg-coral-50 hover:text-coral-600"
                    aria-label="حذف"
                  >
                    <Trash2 size={14} />
                  </button>
                  <div className="mx-auto w-28">
                    <AtomViz protons={s.p} neutrons={s.n} animate={false} />
                  </div>
                  <div className="mt-1 flex items-center justify-center gap-2">
                    <span className="font-bold text-leaf-900">{e.name}</span>
                    <span dir="ltr" className="text-lg text-leaf-800"><Tex>{`{}^{${s.p + s.n}}_{${s.p}}\\mathrm{${e.sym}}`}</Tex></span>
                  </div>
                  <div className="kx mt-1 flex justify-center gap-2 text-xs">
                    <span className="rounded-full bg-coral-100 px-2 py-0.5 text-coral-600">p {s.p}</span>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-slate-600">n {s.n}</span>
                    <span className="rounded-full bg-sky-100 px-2 py-0.5 text-sky-600">e {s.p}</span>
                  </div>
                  <button
                    onClick={() => {
                      setP(s.p);
                      setN(s.n);
                    }}
                    className="mt-2 w-full rounded-xl bg-leaf-50 py-1 text-xs font-semibold text-leaf-700 hover:bg-leaf-100"
                  >
                    افتحه في المجهر
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </Panel>

      <Panel
        title="تحدّيات التصميم"
        icon={Target}
        badge={<span className="kx rounded-full bg-leaf-100 px-3 py-0.5 text-sm text-leaf-800">{solved.length}/{CHALLENGES.length}</span>}
      >
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {CHALLENGES.map((c, k) => (
            <button
              key={k}
              onClick={() => openChallenge(k)}
              className={cn(
                "flex items-start gap-2.5 rounded-2xl border-2 p-3 text-start text-[14.5px] leading-7 transition",
                ci === k ? "border-leaf-600 bg-leaf-50" : "border-leaf-100 bg-white hover:border-leaf-300",
              )}
            >
              <span className={cn("kx mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-sm", solved.includes(k) ? "bg-leaf-600 text-white" : "bg-leaf-100 text-leaf-700")}>
                {solved.includes(k) ? <CheckCircle2 size={16} /> : k + 1}
              </span>
              <span className="line-clamp-2"><R>{c.text}</R></span>
            </button>
          ))}
        </div>

        {ch && ci !== null && (
          <div key={ci} className="fade-up mt-4 rounded-3xl bg-gradient-to-br from-gold-50 to-white p-4 ring-1 ring-gold-300/70">
            <p className="text-[16px] font-semibold leading-9 text-[#5a4410]">
              <span className="kx ml-2 rounded-full bg-gold-500 px-2.5 py-0.5 text-sm text-white">{ci + 1}</span>
              <R>{ch.text}</R>
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Btn variant="gold" onClick={checkChallenge}>
                <CheckCircle2 size={17} /> تحقّق من نموذجي
              </Btn>
              <Btn variant="ghost" size="sm" onClick={() => setTried(null)}>
                <RotateCcw size={14} /> إخفاء النتيجة
              </Btn>
            </div>
            {tried === null ? (
              <p className="mt-3 text-sm text-[#5a4410]/85">
                💡 تلميح: <R>{ch.hint}</R>
              </p>
            ) : tried ? (
              <div className="pop-in mt-3 rounded-2xl bg-leaf-100 p-3 text-leaf-900">
                <b>ممتاز! نموذج صحيح ✔ </b>
                <R>{ch.reveal}</R>
              </div>
            ) : (
              <div className="shake mt-3 rounded-2xl bg-coral-50 p-3 text-[#7a2a1f]">
                ليس بعد… نموذجك الحالي: <span className="kx">{p}</span> بروتوناً و<span className="kx">{n}</span> نيوتروناً. 💡 <R>{ch.hint}</R>
              </div>
            )}
          </div>
        )}
      </Panel>

      <Callout kind="enrich" title="ملاحظة على الأرقام">
        كل نموذج هنا لذرّة <b>متعادلة</b>، لذلك لا نختار عدد الإلكترونات وحدها؛ فهي دائماً تساوي عدد البروتونات. والعدد الذري وحده هو ما يغيّر اسم العنصر في اللوحة، أما تغيير النيوترونات فيغيّر العدد الكلي فقط.
      </Callout>
    </div>
  );
}
