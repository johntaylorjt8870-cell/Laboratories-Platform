import { useState } from "react";
import { ArrowLeft, Check, Fingerprint, Minus, Plus, RotateCcw, Sparkles, X } from "lucide-react";
import { cn } from "@/utils/cn";
import AtomViz from "@/components/AtomViz";
import { AtomSymbol, CountPill } from "@/components/AtomSymbol";
import { Btn, Callout, Panel, QuickCheckSet, Segmented, SubTitle, TabIntro, type MCQ } from "@/components/ui";
import { R } from "@/lib/rich";
import { ELEMENTS, MAX_Z, PARTICLE_META, elemByZ, type Particle } from "@/data/elements";
import type { TabProps } from "./types";

const THREE = [
  { sym: "H", name: "الهيدروجين", p: 1, n: 0, e: 1 },
  { sym: "Li", name: "الليثيوم", p: 3, n: 4, e: 3 },
  { sym: "C", name: "الكربون", p: 6, n: 6, e: 6 },
];

function Compare() {
  const [mode, setMode] = useState<"kinds" | "numbers">("numbers");
  return (
    <Panel title="الهيدروجين والليثيوم والكربون" icon={Fingerprint}>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <Segmented
          value={mode}
          onChange={setMode}
          options={[
            { value: "kinds", label: "ما الذي يتشابه؟ (الأنواع)" },
            { value: "numbers", label: "ما الذي يختلف؟ (الأعداد)" },
          ]}
        />
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {THREE.map((a) => (
          <div key={a.sym} className="rounded-3xl bg-gradient-to-b from-leaf-50 to-white p-3 ring-1 ring-leaf-200">
            <div className="mx-auto max-w-[210px]">
              <AtomViz protons={a.p} neutrons={a.n} />
            </div>
            <div className="mb-3 mt-1 text-center">
              <span className="kx ml-2 text-2xl font-semibold text-leaf-800">{a.sym}</span>
              <span className="font-semibold text-leaf-900">{a.name}</span>
            </div>
            {mode === "kinds" ? (
              <div className="flex flex-wrap justify-center gap-1.5">
                {(["proton", "neutron", "electron"] as Particle[]).map((k) => {
                  const has = k === "proton" ? a.p > 0 : k === "neutron" ? a.n > 0 : a.e > 0;
                  const m = PARTICLE_META[k];
                  return (
                    <span
                      key={k}
                      className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold", !has && "opacity-45 line-through")}
                      style={{ background: m.soft, color: m.text }}
                    >
                      {has ? <Check size={14} /> : <X size={14} />}
                      {m.plural}
                    </span>
                  );
                })}
                {a.n === 0 && <p className="mt-1 w-full text-center text-xs leading-5 text-leaf-700">لا يظهر في رسم الكتاب نيوترون للهيدروجين.</p>}
              </div>
            ) : (
              <div className="space-y-2">
                {(["proton", "neutron", "electron"] as Particle[]).map((k) => {
                  const m = PARTICLE_META[k];
                  const v = k === "proton" ? a.p : k === "neutron" ? a.n : a.e;
                  return (
                    <div key={k} className="flex items-center gap-2 text-sm">
                      <span className="w-20 shrink-0 font-medium" style={{ color: m.text }}>
                        {m.plural}
                      </span>
                      <div dir="ltr" className="relative h-5 flex-1 overflow-hidden rounded-full bg-white ring-1 ring-black/5">
                        <div className="h-full rounded-full transition-all duration-700" style={{ width: `${(v / 6) * 100}%`, background: m.color }} />
                      </div>
                      <span className="kx w-5 text-center text-lg" style={{ color: m.text }}>
                        {v}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        {[
          "كل ذرّات العناصر الثلاثة مكوّنة من الجسيمات نفسها.",
          "تختلف الذرّات في أعداد هذه الجسيمات، وليس في أنواعها.",
          "عدد البروتونات هو ما يميّز ذرّات عنصر عن ذرّات عنصر آخر.",
        ].map((t, i) => (
          <div key={i} className="flex gap-2.5 rounded-2xl bg-leaf-50 p-3 text-[14.5px] leading-7 text-leaf-900 ring-1 ring-leaf-200">
            <span className="kx grid h-6 w-6 shrink-0 place-items-center rounded-full bg-leaf-600 text-xs text-white">{i + 1}</span>
            {t}
          </div>
        ))}
      </div>
      <p className="mt-2 text-xs text-leaf-700">المصدر: رسم الصفحة 125 من الكتاب.</p>
    </Panel>
  );
}

/* ───────── تجربة الهوية ───────── */

interface Log {
  text: string;
  changed: boolean;
  id: number;
}

function IdentityLab() {
  const [p, setP] = useState(6);
  const [n, setN] = useState(6);
  const [log, setLog] = useState<Log[]>([]);
  const [flash, setFlash] = useState(0);
  const el = elemByZ(p);

  const act = (dp: number, dn: number) => {
    const np = Math.min(MAX_Z, Math.max(1, p + dp));
    const nn = Math.min(40, Math.max(0, n + dn));
    if (np === p && nn === n) return;
    const before = elemByZ(p);
    const after = elemByZ(np);
    const changed = np !== p;
    setP(np);
    setN(nn);
    setFlash((f) => f + 1);
    const what = dp ? (dp > 0 ? "أضفت بروتوناً" : "أزلت بروتوناً") : dn > 0 ? "أضفت نيوتروناً" : "أزلت نيوتروناً";
    setLog((l) =>
      [
        {
          id: Date.now() + Math.random(),
          changed,
          text: changed ? `${what}: تغيّرت الهوية من «${before.name}» إلى «${after.name}».` : `${what}: بقيت الهوية «${after.name}» كما هي.`,
        },
        ...l,
      ].slice(0, 6),
    );
  };
  const reset = () => {
    setP(6);
    setN(6);
    setLog([]);
  };
  const byP = log.filter((l) => l.changed).length;
  const byN = log.filter((l) => !l.changed).length;

  const Act = ({ dp, dn, label, tone }: { dp: number; dn: number; label: string; tone: "proton" | "neutron" }) => (
    <button
      onClick={() => act(dp, dn)}
      className={cn(
        "flex items-center justify-center gap-2 rounded-2xl border-2 px-3 py-3 text-[15px] font-semibold transition active:scale-95",
        tone === "proton"
          ? "border-coral-400/50 bg-coral-50 text-coral-600 hover:bg-coral-100"
          : "border-slate-400/50 bg-slate-50 text-slate-600 hover:bg-slate-100",
      )}
    >
      {dp + dn > 0 ? <Plus size={18} /> : <Minus size={18} />}
      {label}
    </button>
  );

  return (
    <Panel title="تجربة: ما الذي يغيّر هوية العنصر؟" icon={Sparkles} badge={<span className="rounded-full bg-gold-500 px-3 py-0.5 text-xs font-semibold text-white">إثراء</span>}>
      <div className="grid gap-5 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <div className="mx-auto max-w-[360px] rounded-[2rem] bg-gradient-to-br from-leaf-50 via-white to-sky-50/60 p-2 ring-1 ring-leaf-200">
            <AtomViz protons={p} neutrons={n} />
          </div>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            <CountPill kind="proton" label="بروتونات" value={p} />
            <CountPill kind="neutron" label="نيوترونات" value={n} />
            <CountPill kind="electron" label="إلكترونات" value={p} />
          </div>
        </div>

        <div className="space-y-4">
          <div key={flash} className={cn("flex items-center gap-4 rounded-3xl bg-leaf-50 p-4 ring-1 ring-leaf-200", flash > 0 && "flash-ring")}>
            <AtomSymbol a={p + n} z={p} sym={el.sym} size="md" />
            <div>
              <div className="text-sm text-leaf-700">هذا العنصر هو</div>
              <div className="text-2xl font-extrabold text-leaf-900">{el.name}</div>
              <div className="text-xs text-leaf-700">
                <R>{`العدد الذري ${p}`}</R>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <Act dp={1} dn={0} label="بروتون" tone="proton" />
            <Act dp={0} dn={1} label="نيوترون" tone="neutron" />
            <Act dp={-1} dn={0} label="بروتون" tone="proton" />
            <Act dp={0} dn={-1} label="نيوترون" tone="neutron" />
          </div>
          <p className="text-xs leading-6 text-leaf-700">الإلكترونات تتبع البروتونات تلقائياً؛ لأن الذرّة هنا متعادلة دائماً.</p>

          <div className="space-y-1.5">
            {log.length === 0 && <div className="rounded-2xl border border-dashed border-leaf-300 p-3 text-center text-sm text-leaf-700">جرّب الأزرار وراقب: هل تتغيّر الهوية؟</div>}
            {log.map((l, i) => (
              <div
                key={l.id}
                className={cn(
                  "flex items-start gap-2 rounded-xl px-3 py-2 text-[14px] leading-6",
                  i === 0 && "fade-up",
                  l.changed ? "bg-coral-50 text-[#7a2a1f]" : "bg-slate-50 text-slate-700",
                )}
              >
                {l.changed ? <ArrowLeft size={16} className="mt-1 shrink-0" /> : <Check size={16} className="mt-1 shrink-0" />}
                {l.text}
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 text-sm">
            <span className="rounded-full bg-coral-100 px-3 py-1 font-semibold text-coral-600">
              بسبب البروتونات: <span className="kx">{byP}</span>
            </span>
            <span className="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-600">
              بسبب النيوترونات: <span className="kx">{byN}</span>
            </span>
            <Btn variant="ghost" size="sm" className="ms-auto" onClick={reset}>
              <RotateCcw size={14} /> إعادة
            </Btn>
          </div>
        </div>
      </div>

      {byP > 0 && byN > 0 && (
        <Callout kind="tip" title="استنتجنا!" className="pop-in mt-4">
          <b>كل مرة تغيّرت فيها الهوية كان السبب تغيّر عدد البروتونات</b>، أما النيوترونات فتغيّر العدد الكلي فقط ولا تمسّ الهوية. إذن: <mark className="hl">العدد الذري وحده يحدّد هوية العنصر.</mark>
        </Callout>
      )}
    </Panel>
  );
}

/* ───────── شريط العناصر ───────── */

function Ribbon() {
  const [z, setZ] = useState(11);
  const el = elemByZ(z);
  return (
    <Panel title="لكل عنصر عدد ذري خاص به" icon={Fingerprint}>
      <div dir="ltr" className="grid grid-cols-5 gap-1.5 sm:grid-cols-10">
        {ELEMENTS.map((e) => (
          <button
            key={e.z}
            onClick={() => setZ(e.z)}
            title={e.name}
            className={cn(
              "kx relative rounded-xl border px-1 py-1.5 text-center transition hover:-translate-y-0.5",
              e.z === z ? "border-leaf-700 bg-leaf-700 text-white shadow-md" : e.book ? "border-gold-300 bg-gold-50 text-leaf-900 hover:bg-gold-100" : "border-leaf-200 bg-white text-leaf-900 hover:bg-leaf-50",
            )}
          >
            <div className="text-[10px] leading-3 opacity-70">{e.z}</div>
            <div className="text-lg leading-5">{e.sym}</div>
          </button>
        ))}
      </div>
      <div className="mt-2 flex items-center gap-2 text-xs text-leaf-700">
        <span className="inline-block h-3 w-3 rounded bg-gold-100 ring-1 ring-gold-300" /> عناصر ظهرت في أمثلة الكتاب وتمارينه
      </div>
      <div key={z} className="fade-up mt-4 grid items-center gap-4 rounded-3xl bg-leaf-50 p-4 ring-1 ring-leaf-200 sm:grid-cols-[auto_1fr]">
        <AtomSymbol a={el.a} z={el.z} sym={el.sym} size="md" />
        <div className="text-[15.5px] leading-9">
          <b className="text-xl text-leaf-900">{el.name}</b>
          <div>
            <R>{`العدد الذري $Z=${el.z}$، إذن في نواة كل ذرّة منه ${el.z} بروتوناً، وفي الذرّة المتعادلة ${el.z} إلكتروناً.`}</R>
          </div>
          <div className="text-sm text-leaf-700">لا يوجد عنصر آخر له هذا العدد الذري — إنه «بصمة» العنصر.</div>
        </div>
      </div>
    </Panel>
  );
}

/* ───────── لغز الهوية ───────── */

function Mystery() {
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const TOTAL = 5;
  const q = (() => {
    const zs = [3, 8, 11, 6, 17, 13, 19, 7];
    const z = zs[(round * 3 + 1) % zs.length];
    const right = elemByZ(z);
    const pool = ELEMENTS.filter((e) => e.z !== z && e.z <= 20);
    const wrongs: typeof pool = [];
    for (let k = 0; wrongs.length < 3; k++) {
      const c = pool[(z * 3 + k * 5 + round) % pool.length];
      if (!wrongs.includes(c)) wrongs.push(c);
    }
    const opts = [right, ...wrongs.slice(0, 3)];
    opts.sort((a, b) => ((a.z * 31 + round) % 7) - ((b.z * 31 + round) % 7));
    return { z, right, opts };
  })();
  const done = round >= TOTAL;
  const choose = (i: number) => {
    if (pick !== null) return;
    setPick(i);
    if (q.opts[i].z === q.z) setScore((s) => s + 1);
    setTimeout(() => {
      setPick(null);
      setRound((r) => r + 1);
    }, 1200);
  };
  return (
    <Panel title="لغز الهوية: خمّن العنصر من عدد بروتوناته" icon={Sparkles}>
      {done ? (
        <div className="pop-in py-4 text-center">
          <div className="kx text-5xl font-semibold text-leaf-700">
            {score}/{TOTAL}
          </div>
          <p className="mt-2 font-semibold text-leaf-900">{score >= 4 ? "أحسنت! أصبحت تقرأ هوية العناصر من أعدادها." : "راجع شريط العناصر أعلاه وحاول مجدداً."}</p>
          <Btn
            className="mt-3"
            onClick={() => {
              setRound(0);
              setScore(0);
            }}
          >
            <RotateCcw size={15} /> العب مجدداً
          </Btn>
        </div>
      ) : (
        <div key={round} className="fade-up grid items-center gap-5 md:grid-cols-[220px_1fr]">
          <div className="mx-auto w-full max-w-[220px]">
            <AtomViz protons={q.z} neutrons={Math.max(0, q.right.a - q.z)} />
          </div>
          <div>
            <p className="mb-3 text-lg font-semibold text-leaf-900">
              <R>{`في نواة هذه الذرّة ${q.z} بروتوناً. ما العنصر؟`}</R>
              <span className="kx ml-2 text-sm text-leaf-600">
                {round + 1}/{TOTAL}
              </span>
            </p>
            <div className="grid grid-cols-2 gap-2">
              {q.opts.map((o, i) => {
                const right = pick !== null && o.z === q.z;
                const wrong = pick === i && o.z !== q.z;
                return (
                  <button
                    key={o.z}
                    disabled={pick !== null}
                    onClick={() => choose(i)}
                    className={cn(
                      "rounded-2xl border-2 px-3 py-3 font-semibold transition active:scale-95",
                      pick === null && "border-leaf-200 bg-white text-leaf-900 hover:border-leaf-500 hover:bg-leaf-50",
                      right && "border-leaf-600 bg-leaf-100 text-leaf-900",
                      wrong && "shake border-coral-500 bg-coral-50 text-coral-600",
                      pick !== null && !right && !wrong && "border-leaf-100 opacity-50",
                    )}
                  >
                    <span className="kx ml-2 text-lg">{o.sym}</span>
                    {o.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </Panel>
  );
}

const CHECKS: MCQ[] = [
  {
    q: "ذرّة عددها الذري 7. ما عدد بروتوناتها؟ وما عدد إلكتروناتها في الذرّة المتعادلة؟",
    options: ["البروتونات 7، والإلكترونات 7.", "البروتونات 14، والإلكترونات 7.", "البروتونات 7، والإلكترونات 0."],
    correct: 0,
    explain: "العدد الذري هو عدد البروتونات، ويساوي عدد الإلكترونات في الذرّة المتعادلة (ص 126).",
  },
  {
    q: "أيّ الجسيمات يحدّد هوية العنصر؟",
    options: ["النيوترونات", "البروتونات", "الإلكترونات"],
    correct: 1,
    explain: "عدد البروتونات (العدد الذري) هو الذي يحدّد هوية العنصر؛ ولا يوجد عنصران لهما العدد الذري نفسه.",
  },
  {
    q: "في رسم الصفحة 125، كم عدد البروتونات في ذرّة الليثيوم؟",
    options: ["3", "4", "7"],
    correct: 0,
    explain: "الليثيوم: 3 بروتونات و4 نيوترونات و3 إلكترونات.",
  },
];

export default function IdentityTab(_props: TabProps) {
  return (
    <div className="space-y-6">
      <TabIntro
        icon={Fingerprint}
        step="الفكرة 5"
        title="العدد الذري: بصمة العنصر"
        page="125 – 126"
        enrich
        lead="ذرّات كل العناصر مبنيّة من اللَّبِنات نفسها: بروتونات ونيوترونات وإلكترونات. فما الذي يجعل الذهب ذهباً والحديد حديداً؟ ستكتشف أن الجواب عدد واحد فقط."
      />

      <Compare />

      <Callout kind="book" title="تعريف العدد الذري" page="126">
        <R>العدد الذري $Z$ هو عدد البروتونات في نواة الذرّة، وهو يساوي عدد الإلكترونات في الذرّة المتعادلة. إنّ العدد الذري يحدّد هوية العنصر، وتختلف العناصر فيما بينها باختلاف العدد الذري لكلٍّ منها، أي لا يوجد عنصران متساويان في العدد الذري.</R>
      </Callout>

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { tex: "Z=\\text{p}", t: "العدد الذري = عدد البروتونات في النواة", c: "bg-coral-50 text-coral-600" },
          { tex: "Z=\\text{e}", t: "العدد الذري = عدد الإلكترونات في الذرّة المتعادلة", c: "bg-sky-50 text-sky-600" },
          { tex: "Z\\ne\\ Z'", t: "لا يوجد عنصران بالعدد الذري نفسه", c: "bg-leaf-100 text-leaf-800" },
        ].map((x, i) => (
          <div key={i} className={cn("rounded-2xl p-4 text-center", x.c)}>
            <div className="text-2xl">
              <R>{`$${x.tex}$`}</R>
            </div>
            <div className="mt-1 text-sm font-semibold text-leaf-950/85">{x.t}</div>
          </div>
        ))}
      </div>

      <IdentityLab />
      <Ribbon />
      <Mystery />

      <Callout kind="enrich" title="للتأمّل">
        <SubTitle>هل يمكن أن يتحوّل عنصر إلى آخر؟</SubTitle>
        <p>
          بما أن الهوية يحدّدها عدد البروتونات، فلكي يتحوّل ذرّة عنصر إلى عنصر آخر لا بدّ أن يتغيّر عدد البروتونات في <b>نواتها</b>. وهذا لا يحدث في التفاعلات الكيميائية العادية (التي تتعامل مع الإلكترونات)؛ بل يحتاج إلى ظروف نووية خاصة جداً. ولهذا تبقى ذرّة الحديد حديداً مهما سخّنّاها أو أذبناها!
        </p>
      </Callout>

      <QuickCheckSet items={CHECKS} page="125 – 126" />
    </div>
  );
}
