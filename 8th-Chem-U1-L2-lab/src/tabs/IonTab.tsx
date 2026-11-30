import { useEffect, useState } from "react";
import { Check, Minus, Plus, RotateCcw, Target } from "lucide-react";
import { AtomSvg } from "../components/AtomSvg";
import { Callout, Eq, MCQ, P, PeriodicPicker, Section, Stat } from "../components/ui";
import { R, Tex } from "../components/Tex";
import { bySym, cfgTex, chargeTex, ionTex, nobleFor, shellsFor } from "../lib/chem";
import { useProgress } from "../lib/progress";

function Balance({ np, ne }: { np: number; ne: number }) {
  const ang = Math.max(-20, Math.min(20, (ne - np) * 6));
  const tr = "transform .7s cubic-bezier(.3,1.4,.5,1)";
  const pan = (n: number, sign: 1 | -1) => (
    <g>
      <line x1="-38" y1="0" x2="-44" y2="46" stroke="#6f8a7b" strokeWidth="1.4" />
      <line x1="38" y1="0" x2="44" y2="46" stroke="#6f8a7b" strokeWidth="1.4" />
      <path d="M-52 46 h104 q-6 14 -26 14 h-52 q-20 0 -26 -14z" fill="#e6f1e9" stroke="#6f8a7b" strokeWidth="1.6" />
      {Array.from({ length: n }).map((_, i) => (
        <g key={i}>
          <circle cx={-39 + (i % 7) * 13} cy={39 - Math.floor(i / 7) * 12.5} r="5.6" fill={sign > 0 ? "#d4812c" : "#357e9e"} stroke="#fff" strokeWidth="1" />
          <text x={-39 + (i % 7) * 13} y={41.6 - Math.floor(i / 7) * 12.5} textAnchor="middle" fontSize="8.5" className="kx" fontWeight="700" fill="#fff">{sign > 0 ? "+" : "\u2212"}</text>
        </g>
      ))}
    </g>
  );
  return (
    <svg viewBox="0 0 340 190" className="w-full h-auto" role="img" aria-label="ميزان الشحنة">
      <rect width="340" height="190" rx="14" fill="#f7fbf8" />
      <path d="M170 56 v100 M130 158 h80" stroke="#6f8a7b" strokeWidth="5" strokeLinecap="round" />
      <g style={{ transform: `translate(170px,56px) rotate(${ang}deg)`, transition: tr }}>
        <line x1="-98" y1="0" x2="98" y2="0" stroke="#2e5f43" strokeWidth="5" strokeLinecap="round" />
        <g style={{ transform: `translate(-98px,0px) rotate(${-ang}deg)`, transition: tr }}>{pan(np, 1)}</g>
        <g style={{ transform: `translate(98px,0px) rotate(${-ang}deg)`, transition: tr }}>{pan(ne, -1)}</g>
      </g>
      <circle cx="170" cy="56" r="8" fill="#f0b429" stroke="#a98625" />
      <text x="56" y="20" textAnchor="middle" fontSize="12" fontWeight="700" fill="#b86a1b">بروتونات (موجبة)</text>
      <text x="284" y="20" textAnchor="middle" fontSize="12" fontWeight="700" fill="#2a6a88">إلكترونات (سالبة)</text>
    </svg>
  );
}

const MISSIONS = [
  { sym: "Na", e: 10, q: 1 },
  { sym: "Mg", e: 10, q: 2 },
  { sym: "Al", e: 10, q: 3 },
  { sym: "Ca", e: 18, q: 2 },
  { sym: "Cl", e: 18, q: -1 },
  { sym: "O", e: 10, q: -2 },
  { sym: "F", e: 10, q: -1 },
];

function IonForge() {
  const [sym, setSym] = useState("Na");
  const el = bySym(sym);
  const [e, setE] = useState(el.z);
  const { award, has } = useProgress();
  const [flash, setFlash] = useState(0);

  useEffect(() => setE(el.z), [sym]); // eslint-disable-line react-hooks/exhaustive-deps

  const q = el.z - e;
  const lo = Math.max(1, el.z - 4);
  const hi = el.z + 4;
  const shells = shellsFor(e);
  const noble = nobleFor(e);
  const kind = q > 0 ? "cat" : q < 0 ? "an" : "n";

  useEffect(() => {
    const m = MISSIONS.find((x) => x.sym === sym && x.e === e);
    if (m) award("ion-m-" + sym, 6);
  }, [sym, e, award]);

  const change = (d: number) => {
    setE((v) => Math.min(hi, Math.max(lo, v + d)));
    setFlash((f) => f + 1);
  };

  return (
    <div className="space-y-4">
      <div className="grid lg:grid-cols-[1fr_1fr] gap-5">
        <div className="rounded-2xl border border-g-200 bg-gradient-to-b from-white to-g-50 p-3">
          <div className="flex justify-center relative">
            <AtomSvg z={el.z} e={e} size={290} />
            <div key={flash} className={`absolute top-1 end-1 rounded-2xl px-3 py-1.5 text-3xl font-bold anim-pop border-2 ${kind === "cat" ? "bg-[#fbefe0] border-[#efc99b] text-cat" : kind === "an" ? "bg-[#e6f1f6] border-[#a9cfdb] text-an" : "bg-white border-g-200 text-g-900"}`}>
              <Tex c={ionTex(sym, q)} />
            </div>
          </div>
          <div className="flex flex-wrap gap-2 justify-center mt-1">
            <button className="btn btn-primary" disabled={e <= lo} onClick={() => change(-1)}><Minus size={16} /> فقد إلكترون</button>
            <button className="btn btn-primary" disabled={e >= hi} onClick={() => change(1)}><Plus size={16} /> اكتساب إلكترون</button>
            <button className="btn btn-ghost" onClick={() => { setE(el.z); setFlash(flash + 1); }}><RotateCcw size={15} /> ذرّة متعادلة</button>
          </div>
          <div className="mt-3"><PeriodicPicker value={sym} onChange={setSym} /></div>
        </div>

        <div className="space-y-3">
          <Balance np={el.z} ne={e} />
          <Eq c={`q = N_p - N_e = ${el.z} - ${e} = ${chargeTex(q)}`} />
          <div className="grid grid-cols-3 gap-2">
            <Stat label="البروتونات" value={<Tex c={`N_p=${el.z}`} />} tone="cat" />
            <Stat label="الإلكترونات" value={<Tex c={`N_e=${e}`} />} tone="an" />
            <Stat label="الشحنة" value={<Tex c={`q=${chargeTex(q)}`} />} tone="sand" />
          </div>
          <div className="rounded-xl border border-g-200 bg-white p-3 text-[14.5px] leading-[1.95]">
            <div className="font-bold text-g-800 mb-1">
              {q === 0 ? "ذرّة متعادلة كهربائياً" : q > 0 ? "أيون موجب (كاتيون)" : "أيون سالب (أنيون)"}
            </div>
            <R>
              {q === 0
                ? `عدد البروتونات $${el.z}$ يساوي عدد الإلكترونات $${e}$، فتلغي كل شحنة موجبة شحنة سالبة.`
                : q > 0
                  ? `فقدت الذرّة $${q}$ من الإلكترونات السالبة فغلبت البروتونات الموجبة: الشحنة $${chargeTex(q)}$.`
                  : `اكتسبت الذرّة $${-q}$ من الإلكترونات السالبة فزادت على البروتونات: الشحنة $${chargeTex(q)}$.`}
            </R>
            <div className="mt-1.5 flex items-center gap-2 flex-wrap">
              <span className="text-g-700">التوزيع الجديد:</span> <Tex c={cfgTex(shells)} />
              {noble && (
                <span className="chip bg-sand-100 text-sand-600 border border-sand-200">يشبه توزيع {noble.ar} <Tex c={`\\ce{${noble.sym}}`} /> المستقر</span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-g-200 bg-white/80 p-4">
        <div className="font-bold text-g-800 flex items-center gap-2 mb-3"><Target size={18} /> مهمّات: كوّن هذه الأيونات بنفسك</div>
        <div className="flex flex-wrap gap-2">
          {MISSIONS.map((m) => {
            const done = has("ion-m-" + m.sym);
            return (
              <button key={m.sym} onClick={() => setSym(m.sym)} className={`btn border-2 !px-3 ${done ? "!bg-[#e1f3e8] !border-ok" : "btn-soft"}`}>
                {done ? <Check size={15} className="text-ok" /> : null}
                <Tex c={ionTex(m.sym, m.q)} />
              </button>
            );
          })}
        </div>
        <p className="text-[13px] text-g-700 mt-2">اضغط الأيون لاختيار عنصره، ثم اضبط عدد الإلكترونات حتى تصل إلى الشحنة المطلوبة وتُسجَّل المهمّة.</p>
      </div>
    </div>
  );
}

const ROWS = [
  { sym: "Na", q: 1 },
  { sym: "Mg", q: 2 },
  { sym: "Al", q: 3 },
  { sym: "Ca", q: 2 },
  { sym: "O", q: -2 },
  { sym: "F", q: -1 },
  { sym: "Cl", q: -1 },
];

export function IonTab() {
  return (
    <div className="space-y-6">
      <Section kicker="تأسيس 2" title="الذرّة المتعادلة والأيون: لعبة الميزان">
        <P>في الذرّة المنفردة يتساوى عدد **البروتونات** الموجبة مع عدد **الإلكترونات** السالبة، فتكون شحنتها صفراً. أمّا أثناء التفاعل فقد **تفقد** الذرّة إلكتروناً أو **تكتسبه**، بينما يبقى عدد البروتونات في النواة ثابتاً. عندئذ يختلّ التوازن وتتحوّل الذرّة إلى جسيم مشحون يسمّى **الأيون**.</P>
        <Eq c="q = N_{p} - N_{e}" />
        <div className="grid sm:grid-cols-3 gap-3 text-[14.5px]">
          <div className="rounded-xl bg-g-50 border border-g-200 p-3"><div className="font-bold mb-1"><Tex c="N_p = N_e" /></div>ذرّة متعادلة <Tex c="q=0" /></div>
          <div className="rounded-xl bg-[#fbefe0] border border-[#efc99b] p-3"><div className="font-bold mb-1"><Tex c="N_p > N_e" /></div>أيون <strong>موجب</strong> (فقد إلكترونات)</div>
          <div className="rounded-xl bg-[#e6f1f6] border border-[#a9cfdb] p-3"><div className="font-bold mb-1"><Tex c="N_e > N_p" /></div>أيون <strong>سالب</strong> (اكتسب إلكترونات)</div>
        </div>
        <Callout kind="warn" title="الفخّ اللفظي الأشهر">
          كلمة «فَقَدَ» توحي بالنقص فيكتب بعض الطلاب إشارة **سالبة** خطأً! تذكّر: الشيء المفقود هو إلكترون **سالب الشحنة**، ومن يتخلّص من شحنة سالبة تغلب عنده البروتونات الموجبة فيصبح أيوناً **موجباً**.
        </Callout>
      </Section>

      <Section kicker="مختبر 2" title="مصنع الأيونات: اخلع وأضِف الإلكترونات وراقب الميزان">
        <IonForge />
      </Section>

      <Section kicker="ملاحظة ذهبية" title="لماذا هذه الأيونات بالذات؟ نادي التوزيع المستقر">
        <P>انظر إلى الجدول: ذرّات مختلفة جداً تصل بعد فقد أو اكتساب إلى **التوزيع الإلكتروني نفسه** لغاز نبيل. هذا هو سبب فقد الصوديوم لإلكترون واحد فقط وفقد المغنزيوم لإلكترونين، وسبب اكتساب الكلور لإلكترون واحد والأكسجين لاثنين.</P>
        <div className="overflow-x-auto rounded-xl border border-g-200">
          <table className="w-full text-[14.5px] text-center">
            <thead className="bg-g-100 text-g-800">
              <tr>
                <th className="p-2.5">الأيون</th><th className="p-2.5">البروتونات</th><th className="p-2.5">الإلكترونات</th><th className="p-2.5">الشحنة</th><th className="p-2.5">التوزيع</th><th className="p-2.5">يشبه</th>
              </tr>
            </thead>
            <tbody className="[&>tr:nth-child(even)]:bg-g-50/60">
              {ROWS.map((r) => {
                const el = bySym(r.sym);
                const e = el.z - r.q;
                const n = nobleFor(e);
                return (
                  <tr key={r.sym + r.q}>
                    <td className={`p-2.5 font-bold ${r.q > 0 ? "text-cat" : "text-an"}`}><Tex c={ionTex(r.sym, r.q)} /></td>
                    <td className="p-2.5"><Tex c={String(el.z)} /></td>
                    <td className="p-2.5"><Tex c={String(e)} /></td>
                    <td className="p-2.5"><Tex c={chargeTex(r.q)} /></td>
                    <td className="p-2.5"><Tex c={cfgTex(shellsFor(e))} /></td>
                    <td className="p-2.5">{n ? <Tex c={`\\ce{${n.sym}}`} /> : "-"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <Callout kind="enrich">الأيونات <Tex c="\ce{Na+}" />، <Tex c="\ce{Mg^2+}" />، <Tex c="\ce{Al^3+}" />، <Tex c="\ce{O^2-}" />، <Tex c="\ce{F-}" /> تملك كلها <strong>10 إلكترونات</strong> مثل النيون <Tex c="\ce{Ne}" />. تسمّى هذه الجسيمات «متساوية الإلكترونات»، لكن خواصها مختلفة لأن أعداد بروتوناتها مختلفة!</Callout>
        <MCQ id="ion-q1" q="ذرّة المغنزيوم $\ce{Mg}$ (العدد الذري $12$) فقدت إلكترونين. ما شحنة الأيون وكم إلكتروناً فيه؟" options={["$+2$ و$10$ إلكترونات", "$-2$ و$14$ إلكتروناً", "$+2$ و$14$ إلكتروناً", "$+1$ و$11$ إلكتروناً"]} correct={0} explain="$q=12-10=+2$. الإلكترونات: $12-2=10$، وتوزيعها $2\text{-}8$ مثل النيون." />
        <MCQ id="ion-q2" q="ذرّة كلور $17$ بروتوناً اكتسبت إلكتروناً واحداً. ما رمز الأيون وتوزيعه؟" options={["$\\ce{Cl+}$ وتوزيعه $2\\text{-}8\\text{-}6$", "$\\ce{Cl-}$ وتوزيعه $2\\text{-}8\\text{-}8$", "$\\ce{Cl-}$ وتوزيعه $2\\text{-}8\\text{-}7$", "$\\ce{Cl^2-}$ وتوزيعه $2\\text{-}8\\text{-}9$"]} correct={1} explain="الإلكترونات $17+1=18$ فالشحنة $17-18=-1$، والتوزيع $2\text{-}8\text{-}8$ مثل الأرغون." />
      </Section>
    </div>
  );
}
