import { useEffect, useMemo, useState } from "react";
import { GitCompareArrows, Hand, Orbit, RotateCw, Tag } from "lucide-react";
import { cn } from "@/utils/cn";
import { F, M } from "@/components/ui/M";
import { Callout, Pill, Segmented, SubTitle, TabHeader } from "@/components/ui/common";
import { MiniCheck } from "@/components/ui/MiniCheck";
import { MoleculeViewer } from "@/components/viz/MoleculeViewer";
import { MODELS } from "@/data/geometry";
import { MATERIALS, MAT, STRUCTURE_LABEL, atomsIn, kindsOf, type Material } from "@/data/materials";
import { EL } from "@/data/elements";
import { useProgress } from "@/context/progress";

const WITH_MODEL = MATERIALS.filter((m) => m.model && MODELS[m.model]);

function CountsTable({ m }: { m: Material }) {
  const entries = Object.entries(m.composition);
  const total = atomsIn(m);
  return (
    <div className="rounded-2xl bg-forest-50/80 p-3 ring-1 ring-forest-100">
      <table className="w-full text-[15px]">
        <tbody>
          {entries.map(([s, n]) => {
            const e = EL.get(s);
            return (
              <tr key={s} className="border-b border-forest-100 last:border-0">
                <td className="py-1.5">
                  <span className="inline-flex items-center gap-2">
                    <span className="inline-block h-4 w-4 rounded-full ring-1 ring-black/15" style={{ background: e?.color }} />
                    <b>{e?.ar ?? s}</b>
                  </span>
                </td>
                <td className="py-1.5 text-center"><M t={`\\mathrm{${s}}`} /></td>
                <td className="py-1.5 text-end"><span className="num text-lg font-bold">{n}</span></td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <div className="mt-2 flex items-center justify-between rounded-xl bg-white px-3 py-2 ring-1 ring-forest-100">
        <span className="text-sm font-bold text-forest-700">مجموع الذرّات</span>
        <M t={entries.length > 1 ? `${entries.map(([, n]) => n).join(" + ")} = ${total}` : `${total}`} size="big" />
      </div>
    </div>
  );
}

function KindBadge({ m }: { m: Material }) {
  const mono = m.structure === "atom";
  return (
    <div className="flex flex-wrap gap-1.5">
      <Pill tone={m.kind === "element" ? "green" : "clay"}>{m.kind === "element" ? "عنصر" : "مركّب"}</Pill>
      <Pill tone="sky">{STRUCTURE_LABEL[m.structure]}</Pill>
      {mono && <Pill tone="sand">ذرّة واحدة</Pill>}
    </div>
  );
}

function Explorer() {
  const { mark } = useProgress();
  const [id, setId] = useState("water");
  const [mode, setMode] = useState<"ball" | "space">("ball");
  const [labels, setLabels] = useState(true);
  const [auto, setAuto] = useState(true);
  const [seen, setSeen] = useState<string[]>(["water"]);
  const m = MAT.get(id)!;

  useEffect(() => { if (seen.length >= 3) mark("molecules"); }, [seen, mark]);
  const choose = (x: string) => { setId(x); setSeen((s) => (s.includes(x) ? s : [...s, x])); };

  const legend = useMemo(() => [...new Set(MODELS[m.model!].atoms.map((a) => a.s))], [m]);

  const group = (kind: "element" | "compound") => (
    <div className="flex flex-wrap gap-1.5">
      {WITH_MODEL.filter((x) => x.kind === kind).map((x) => (
        <button key={x.id} onClick={() => choose(x.id)} className={cn("chip !px-3 !py-1", id === x.id && "chip-on")} title={x.name}>
          <F f={x.formula} />
        </button>
      ))}
    </div>
  );

  return (
    <div className="card">
      <SubTitle icon={<Orbit size={18} />}>مستكشف الجزيئات ثلاثي الأبعاد</SubTitle>
      <p className="prose-ar !mt-0">
        اختر مادّة وأدرْ نموذجها بإصبعك أو بالفأرة. اضغط على أيّ ذرّة لتعرف نوعها. <b>انظر كم ذرّة وكم نوعاً من الذرّات في كل جزيء.</b>
      </p>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <div className="rounded-2xl bg-forest-50/70 p-3 ring-1 ring-forest-100">
          <div className="mb-2 text-sm font-bold text-forest-700"><span className="me-1.5 inline-block h-3 w-3 rounded-full bg-forest-500 align-middle" /> جزيئات العناصر</div>
          {group("element")}
        </div>
        <div className="rounded-2xl bg-[#fbeee6]/70 p-3 ring-1 ring-clay/20">
          <div className="mb-2 text-sm font-bold text-[#a04a28]"><span className="me-1.5 inline-block h-3 w-3 rounded-full bg-clay align-middle" /> جزيئات المركّبات</div>
          {group("compound")}
        </div>
      </div>

      <div className="mt-4 grid gap-5 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <MoleculeViewer key={id} model={MODELS[m.model!]} mode={mode} labels={labels} auto={auto} ariaLabel={`نموذج ${m.name}`} />
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Segmented value={mode} onChange={setMode} options={[{ v: "ball", label: "كرات وعصيّ" }, { v: "space", label: "نموذج ممتلئ" }]} />
            <button className={cn("chip", labels && "chip-on")} onClick={() => setLabels((v) => !v)}><Tag size={15} /> الرموز</button>
            <button className={cn("chip", auto && "chip-on")} onClick={() => setAuto((v) => !v)}><RotateCw size={15} /> تدوير تلقائي</button>
            <span className="ms-auto inline-flex items-center gap-1 text-xs font-semibold text-forest-500"><Hand size={14} /> اسحب للتدوير</span>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3 rounded-2xl bg-white p-3 text-sm ring-1 ring-forest-100">
            <span className="font-bold text-forest-700">المفتاح:</span>
            {legend.map((s) => (
              <span key={s} className="inline-flex items-center gap-1.5">
                <span className="inline-block h-4 w-4 rounded-full ring-1 ring-black/20" style={{ background: EL.get(s)?.color }} />
                {EL.get(s)?.ar ?? s} · <span className="num">{s}</span>
              </span>
            ))}
            <span className="ms-auto text-xs text-forest-500">الألوان والأحجام تمثيلية</span>
          </div>
        </div>

        <div className="space-y-3">
          <div className="rounded-2xl border border-forest-100 bg-white p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-xl font-bold text-forest-900">{m.name}</div>
                <div className="mt-1.5"><KindBadge m={m} /></div>
              </div>
              <F f={m.formula} size="huge" />
            </div>
            <p className="prose-ar mb-0 mt-3">{m.desc}</p>
          </div>
          <CountsTable m={m} />
          <div className="grid grid-cols-2 gap-3 text-center">
            <div className="rounded-2xl bg-forest-100 p-3">
              <div className="text-xs font-bold text-forest-700">أنواع الذرّات</div>
              <div className="num text-3xl font-bold text-forest-800">{kindsOf(m)}</div>
            </div>
            <div className="rounded-2xl bg-sand p-3">
              <div className="text-xs font-bold text-[#7a5f1a]">عدد الذرّات</div>
              <div className="num text-3xl font-bold text-[#6b5214]">{atomsIn(m)}</div>
            </div>
          </div>
          <div className="rounded-2xl bg-gradient-to-l from-forest-700 to-forest-600 px-4 py-3 text-center text-white">
            <span className="font-bold">القاعدة:</span> {kindsOf(m) === 1 ? "نوع واحد من الذرّات ← عنصر" : "نوعان أو أكثر ← مركّب"}
          </div>
        </div>
      </div>
    </div>
  );
}

function Compare() {
  const [a, setA] = useState("oxygen");
  const [b, setB] = useState("ozone");
  const ma = MAT.get(a)!;
  const mb = MAT.get(b)!;
  const sameKinds = Object.keys(ma.composition).sort().join() === Object.keys(mb.composition).sort().join();
  const sameAtoms = atomsIn(ma) === atomsIn(mb);

  let verdict: string;
  if (a === b) verdict = "اخترتَ المادّة نفسها مرّتين. اختر مادّتين مختلفتين للمقارنة.";
  else if (sameKinds && !sameAtoms && ma.kind === mb.kind && ma.kind === "element")
    verdict = "نوع الذرّات واحد، لكنّ عددها مختلف ← مادّتان مختلفتان، وكلتاهما صورة لعنصر واحد.";
  else if (sameKinds && !sameAtoms) verdict = "نوعا الذرّات متطابقان لكنّ أعدادهما مختلفة ← مادّتان مختلفتان.";
  else if (ma.kind === mb.kind) verdict = ma.kind === "element" ? "كلتاهما عنصر، لكن من نوعين مختلفين من الذرّات." : "كلتاهما مركّب، لكن بتركيب مختلف.";
  else verdict = "إحداهما عنصر والأخرى مركّب: انظر إلى عدد أنواع الذرّات في كلّ منهما.";

  const sel = (v: string, set: (s: string) => void, label: string) => (
    <label className="block text-sm font-bold text-forest-700">
      {label}
      <select
        value={v}
        onChange={(e) => set(e.target.value)}
        className="mt-1 block w-full cursor-pointer rounded-xl border border-forest-200 bg-white px-3 py-2.5 text-base font-semibold text-forest-900 outline-none focus:border-forest-500 focus:ring-2 focus:ring-forest-200"
      >
        {WITH_MODEL.map((x) => <option key={x.id} value={x.id}>{x.name} — {x.formula}</option>)}
      </select>
    </label>
  );

  return (
    <div className="card">
      <SubTitle icon={<GitCompareArrows size={18} />}>قارن بين مادّتين</SubTitle>
      <p className="prose-ar !mt-0">جرّب المقارنة المفضّلة للكتاب: الأكسجين والأوزون. ثم جرّب أزواجاً أخرى مثل الماء وثنائي أكسيد الكربون.</p>
      <div className="mt-3 grid gap-4 md:grid-cols-2">
        {[{ m: ma, v: a, set: setA, l: "المادّة الأولى" }, { m: mb, v: b, set: setB, l: "المادّة الثانية" }].map(({ m, v, set, l }) => (
          <div key={l} className="space-y-3 rounded-3xl border border-forest-100 bg-white p-4">
            {sel(v, set, l)}
            <MoleculeViewer key={v} model={MODELS[m.model!]} ariaLabel={`نموذج ${m.name}`} />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <F f={m.formula} size="big" />
              <div className="flex flex-wrap gap-1.5">
                <Pill tone={m.kind === "element" ? "green" : "clay"}>{m.kind === "element" ? "عنصر" : "مركّب"}</Pill>
                <Pill tone="sky">أنواع: <span className="num">{kindsOf(m)}</span></Pill>
                <Pill tone="sand">ذرّات: <span className="num">{atomsIn(m)}</span></Pill>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-2xl border-2 border-dashed border-forest-300 bg-forest-50 p-4 text-center text-[15px] font-bold leading-8 text-forest-800" aria-live="polite">
        {verdict}
      </div>
    </div>
  );
}

export default function MoleculeTab() {
  return (
    <div className="space-y-6">
      <TabHeader icon={<Orbit size={30} />} eyebrow="الذرّة المنفردة والجزيء" title="من الذرّة إلى الجزيء" page="134–135">
        <p>قد يوجد العنصر على هيئة ذرّات منفردة أو على هيئة جزيئات من ذرّات مرتبطة. ولكل جزيء عدد محدّد من الذرّات ونوع أو أنواع منها.</p>
      </TabHeader>

      <div className="card bg-gradient-to-br from-white to-forest-50">
        <div className="grid items-center gap-4 md:grid-cols-[1fr_auto]">
          <div>
            <div className="eyebrow">تعريف</div>
            <h3 className="mt-2 text-2xl font-bold text-forest-800">الجزيء</h3>
            <p className="prose-ar text-lg">
              مجموعة من <b className="text-forest-600">ذرّتين أو أكثر</b> مرتبطتين كيميائياً. قد تكون الذرّات من <b>العنصر نفسه</b> مثل <F f="O2" />، أو من <b>عناصر مختلفة</b> مثل <F f="H2O" />.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-xs font-bold">
            {[["He", "He", "ذرّة منفردة"], ["O2", "O2", "جزيء عنصر"], ["H2O", "H2O", "جزيء مركّب"]].map(([k, f, l]) => (
              <div key={k} className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-forest-100">
                <F f={f} size="big" />
                <div className="mt-1 text-forest-600">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Explorer />
      <Compare />

      <div className="grid gap-4 md:grid-cols-2">
        <Callout kind="book" title="الهيليوم: جزيء أحادي الذرّة">
          يوجد الهيليوم <F f="He" /> على هيئة ذرّات منفردة، ويسمّي الكتاب هذه الحالة «جزيئاً أحادي الذرّة». ولا يُعدّ جزيئاً ثنائيّ الذرّة.
        </Callout>
        <Callout kind="book" title="الأكسجين والأوزون صورتان للعنصر نفسه">
          يتكوّن كلّ منهما من نوع واحد من الذرّات، لكنّ جزيء <F f="O2" /> فيه ذرّتان وجزيء <F f="O3" /> فيه ثلاث. يوجد الأوزون في الستراتوسفير فيحمينا من جزء كبير من الأشعة فوق البنفسجية الضارة.
        </Callout>
        <Callout kind="book" title="الكلور والكبريت">
          يتكوّن جزيء الكلور <F f="Cl2" /> من ذرّتين، ويحتوي نموذج الكبريت <F f="S8" /> على ثماني ذرّات في حلقة متعرّجة تشبه التاج.
        </Callout>
        <Callout kind="enrich" title="لماذا نحتاج ذرّتين؟ (إثراء)">
          معظم ذرّات اللافلزات تكون أكثر استقراراً عندما ترتبط بذرّات أخرى. لذلك نجد الهيدروجين والأكسجين والنتروجين والكلور في الطبيعة على هيئة جزيئات ثنائية الذرّة <F f="H2" /> و<F f="O2" /> و<F f="N2" /> و<F f="Cl2" />.
        </Callout>
      </div>

      <MiniCheck
        q={<>لماذا <F f="O3" /> ليس مركّباً؟</>}
        options={["لأنه يتكوّن من نوع واحد من الذرّات", "لأنه يحتوي ثلاث ذرّات", "لأنه لا يحتوي ذرّات"]}
        correct={0}
        explain="تعدّد الذرّات لا يعني تعدّد أنواعها؛ كلّها ذرّات أكسجين."
      />
    </div>
  );
}
