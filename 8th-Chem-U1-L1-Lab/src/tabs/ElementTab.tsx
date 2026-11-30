import { useState } from 'react'
import { Fingerprint, Check, Shuffle } from 'lucide-react'
import { AtomDiagram, Legend } from '@/components/AtomDiagram'
import { Callout, Card, ElementPicker, H2, Lab, MathBox, Pill, Question, Stepper, type Q } from '@/components/ui'
import { P, Tex, r } from '@/lib/rich'
import { ELEMENTS, byZ, chargeTex, distString, distribute, nuclearTex, pick } from '@/lib/chem'
import { cn } from '@/utils/cn'

const svgCharge = (c: number) => (c === 0 ? '' : chargeTex(c).replace('-', '−'))

/* ------------------------------------------------------------ */
function SymbolAnatomy() {
  return (
    <div className="grid items-center gap-4 md:grid-cols-[auto_1fr]">
      <div className="relative mx-auto grid place-items-center rounded-3xl bg-gradient-to-br from-leaf-50 to-white px-10 py-6 ring-1 ring-leaf-200">
        <Tex block c={r`{}^{\,\color{#d9644a}{23}}_{\,\color{#3b82b8}{11}}\mathrm{Na}`} className="!text-[3.6rem]" />
      </div>
      <ul className="space-y-2 text-[0.96rem]">
        <li className="flex items-start gap-2"><i className="mt-2 inline-block h-3 w-3 shrink-0 rounded-full bg-proton" /><span><strong>العدد الكتلي <Tex c="A" /></strong> (في الأعلى) = عدد البروتونات + عدد النيوترونات.</span></li>
        <li className="flex items-start gap-2"><i className="mt-2 inline-block h-3 w-3 shrink-0 rounded-full bg-electron" /><span><strong>العدد الذري <Tex c="Z" /></strong> (في الأسفل) = عدد البروتونات = عدد الإلكترونات في الذرة المتعادلة.</span></li>
        <li className="flex items-start gap-2"><i className="mt-2 inline-block h-3 w-3 shrink-0 rounded-full bg-leaf-600" /><span><strong>الرمز</strong> حرف أو حرفان يمثلان اسم العنصر (الأول كبير والثاني صغير).</span></li>
      </ul>
    </div>
  )
}

/* ------------------------------------------------------------ */
function ParticleBuilder() {
  const [base, setBase] = useState(11)
  const [p, setP] = useState(11)
  const [n, setN] = useState(12)
  const [e, setE] = useState(11)

  const el = byZ(p)
  const bel = byZ(base)!
  const baseN = bel.a - bel.z
  const a = p + n
  const charge = p - e
  const shells = distribute(e)

  const pick_ = (z: number) => {
    const x = byZ(z)!
    setBase(z)
    setP(z)
    setN(x.a - x.z)
    setE(z)
  }

  const changed = p !== base ? 'element' : n !== baseN ? 'isotope' : e !== base ? 'ion' : 'same'
  const msg = {
    element: { t: 'تغيّرت الهوية! عدد البروتونات تغيّر فصار العنصر عنصراً آخر.', tone: 'clay' as const },
    isotope: { t: 'العنصر نفسه! تغيّر عدد النيوترونات فقط، فهذا نظير للعنصر.', tone: 'sky' as const },
    ion: { t: 'العنصر نفسه! تغيّر عدد الإلكترونات فقط، فصارت الذرة أيوناً.', tone: 'sand' as const },
    same: { t: 'هذه هي الذرة المتعادلة الأصلية. غيّر أحد العدّادات وراقب ما يحدث.', tone: 'leaf' as const },
  }[changed]

  return (
    <Lab title="مصنع الذرّات: ابنِ ذرّة وراقب هويتها" hint="بروتونات تحدد الهوية، نيوترونات تحدد النظير، إلكترونات تحدد الشحنة">
      <div className="mb-2 text-sm font-semibold text-leaf-700">ابدأ من ذرة جاهزة (أو ابنِ من الصفر):</div>
      <ElementPicker value={base} onChange={pick_} />
      <div className="mt-4 grid gap-5 lg:grid-cols-[1fr_1fr]">
        <div>
          <div className="rounded-3xl border border-leaf-200 bg-gradient-to-b from-white to-leaf-50 p-2">
            <AtomDiagram shells={shells} protons={p} neutrons={n} size={340} className="mx-auto h-auto w-full max-w-[340px]" chargeLabel={svgCharge(charge) || '0'} />
          </div>
          <div className="mt-1"><Legend /></div>
        </div>
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2">
            <Stepper label="بروتونات" value={p} min={1} max={20} color="bg-proton" onChange={(v) => { setP(v); setE((x) => Math.max(0, Math.min(x + (v - p), 20))) }} />
            <Stepper label="نيوترونات" value={n} min={0} max={22} color="bg-neutron" onChange={setN} />
            <Stepper label="إلكترونات" value={e} min={Math.max(0, p - 3)} max={Math.min(p + 3, 20)} color="bg-electron" onChange={setE} />
          </div>
          <div className="rounded-2xl border border-leaf-200 bg-white p-3 text-center">
            <div key={p + '-' + n + '-' + e} className="anim-pop">
              <Tex block c={nuclearTex(el!.sym, a, p, charge)} className="!text-[2.8rem]" />
            </div>
            <div className="text-lg font-bold text-leaf-900">{el!.ar}</div>
            <div className="mt-1 flex flex-wrap items-center justify-center gap-2 text-sm">
              <Pill tone={charge === 0 ? 'leaf' : charge > 0 ? 'clay' : 'sky'}>
                {charge === 0 ? 'ذرة متعادلة' : charge > 0 ? 'أيون موجب' : 'أيون سالب'}
              </Pill>
              <Pill tone="sand">التوزع <Tex c={r`\text{${distString(shells)}}`} /></Pill>
            </div>
          </div>
          <MathBox title="العلاقات (من اليسار إلى اليمين)">
            <Tex block c={r`A=Z+N=${p}+${n}=${a}`} />
            <Tex block c={r`q=p-e=${p}-${e}=${charge > 0 ? '+' : ''}${charge}`} />
          </MathBox>
          <div className={cn('rounded-2xl border p-3 text-sm font-semibold leading-[1.9]', changed === 'element' ? 'border-clay/50 bg-clay/10' : 'border-leaf-300 bg-leaf-50')}>
            {msg.t}
          </div>
        </div>
      </div>
    </Lab>
  )
}

/* ------------------------------------------------------------ */
function DecodeChallenge() {
  const pool = ELEMENTS.filter((x) => x.z >= 3)
  const make = () => {
    const x = pick(pool)
    const ch = pick([0, 0, 0, 1, -1])
    const ok = (x.z + -ch) <= 20 && x.z - ch >= 0
    return { x, ch: ok ? ch : 0 }
  }
  const [q, setQ] = useState(make)
  const [v, setV] = useState({ p: 0, n: 0, e: 0 })
  const [res, setRes] = useState<null | boolean>(null)
  const [score, setScore] = useState({ ok: 0, total: 0 })
  const right = { p: q.x.z, n: q.x.a - q.x.z, e: q.x.z - q.ch }
  const check = () => {
    const good = v.p === right.p && v.n === right.n && v.e === right.e
    setRes(good)
    setScore((s) => ({ ok: s.ok + (good ? 1 : 0), total: s.total + 1 }))
  }
  const next = () => {
    setQ(make())
    setV({ p: 0, n: 0, e: 0 })
    setRes(null)
  }
  return (
    <Lab title="تحدّي فكّ الرمز: كم بروتوناً ونيوتروناً وإلكتروناً؟" hint="اقرأ رمز النواة كمحقق كيميائي">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="rounded-2xl bg-white px-6 py-2 ring-1 ring-leaf-200">
          <Tex c={nuclearTex(q.x.sym, q.x.a, q.x.z, q.ch)} className="!text-[2.6rem]" />
        </div>
        <Pill tone="sand">النتيجة: <span className="mathfont">{score.ok}/{score.total}</span></Pill>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        <Stepper label="بروتونات" value={v.p} max={40} color="bg-proton" onChange={(x) => { setRes(null); setV({ ...v, p: x }) }} />
        <Stepper label="نيوترونات" value={v.n} max={40} color="bg-neutron" onChange={(x) => { setRes(null); setV({ ...v, n: x }) }} />
        <Stepper label="إلكترونات" value={v.e} max={40} color="bg-electron" onChange={(x) => { setRes(null); setV({ ...v, e: x }) }} />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button className="btn btn-primary" onClick={check}><Check size={15} /> تحقق</button>
        <button className="btn" onClick={next}><Shuffle size={15} /> رمز آخر</button>
      </div>
      {res !== null && (
        <div className={cn('anim-fade-up mt-3 rounded-2xl p-3 text-sm leading-[1.9]', res ? 'bg-leaf-100' : 'bg-clay/10 text-[#7a3a20]')}>
          <div className="mb-1 font-semibold">{res ? 'إجابة صحيحة!' : 'راجع الخطوات:'}</div>
          <MathBox>
            <Tex block c={r`p=Z=${right.p}\qquad N=A-Z=${q.x.a}-${q.x.z}=${right.n}\qquad e=${q.x.z}${q.ch === 0 ? '' : q.ch > 0 ? `-${q.ch}` : `+${-q.ch}`}=${right.e}`} />
          </MathBox>
        </div>
      )}
    </Lab>
  )
}

const QS: Q[] = [
  {
    q: r`رمز ذرة النيون هو $\ce{^{20}_{10}Ne}$. ما عدد الإلكترونات في ذرتها المتعادلة؟`,
    options: [r`$20$`, r`$10$`, r`$30$`, r`$2$`],
    answer: 1,
    why: r`العدد الذري $Z=10$ هو عدد البروتونات، وفي الذرة المتعادلة عدد الإلكترونات يساوي عدد البروتونات: $10$.`,
  },
  {
    q: r`ما عدد النيوترونات في $\ce{^{23}_{11}Na}$؟`,
    options: [r`$11$`, r`$12$`, r`$23$`, r`$34$`],
    answer: 1,
    why: r`$N=A-Z=23-11=12$.`,
  },
  {
    q: 'ذرتان لهما العدد الذري نفسه والعدد الكتلي مختلف. ماذا نقول عنهما؟',
    options: ['عنصران مختلفان', 'نظيران لعنصر واحد', 'أيونان', 'مركبان'],
    answer: 1,
    why: 'العدد الذري هو الذي يحدد هوية العنصر؛ ثباته مع اختلاف العدد الكتلي (النيوترونات) يعني نظائر لعنصر واحد.',
  },
  {
    q: 'ما الذي يحدد هوية العنصر الكيميائي؟',
    options: ['عدد النيوترونات', 'عدد الإلكترونات فقط', 'عدد البروتونات (العدد الذري)', 'العدد الكتلي'],
    answer: 2,
    why: 'كل ذرات العنصر الواحد لها العدد الذري نفسه. إذا تغيّر عدد البروتونات تغيّر العنصر.',
  },
]

export default function ElementTab() {
  return (
    <div className="space-y-6">
      <Card>
        <H2 icon={<Fingerprint size={20} />} sub="الأهداف: يحدّد البنية الإلكترونية من العدد الذري · يحدّد مفهوم العنصر الكيميائي">العدد الذري والعدد الكتلي ومفهوم العنصر</H2>
        <div className="space-y-4">
          <Callout tone="book" title="قراءة رمز النواة (أمثلة الكتاب)">
            <p>في رمز النواة يُكتب العدد الكتلي A في الأعلى والعدد الذري Z في الأسفل. مثال الكتاب: النيون <Tex c={r`\ce{^{20}_{10}Ne}`} />.</p>
          </Callout>
          <SymbolAnatomy />
          <MathBox title="مثال النيون كما في الكتاب: العدد الكتلي، العدد الذري (= البروتونات)، الإلكترونات، التوزع">
            <Tex block c={r`A=20,\quad Z=10,\quad e=10,\quad 2\text{-}8`} />
          </MathBox>
          <Callout tone="explain" title="ما هو العنصر الكيميائي؟">
            <p>
              <strong>العنصر</strong> هو نوع من الذرات يشترك أفرادها في <strong>العدد الذري نفسه</strong> (عدد البروتونات). ذرات الأكسجين كلها فيها 8 بروتونات بلا استثناء؛ ولو كان فيها 7 لكانت نيتروجين. حتى لو اختلف عدد النيوترونات (نظائر) أو الإلكترونات (أيونات) يبقى العنصر نفسه.
            </p>
            <p className="text-sm text-leaf-700">ملاحظة: الكتاب يذكر هدف «يحدّد مفهوم العنصر الكيميائي» دون جملة تعريف مطبوعة، وهذه صياغة من المختبر مبنية على ثبات العدد الذري.</p>
          </Callout>
          <P>فكّر في العدد الذري كأنه «رقم الهوية الوطنية» للعنصر: لا يوجد عنصران بالرقم نفسه، ولا يتغير الرقم مهما تغيّر مظهر الذرة.</P>
        </div>
      </Card>

      <ParticleBuilder />

      <Card>
        <H2 sub="تدريب على الاستنتاج">من الرمز إلى الجسيمات</H2>
        <Callout tone="method">
          <ol className="list-decimal space-y-1 ps-5">
            <li>العدد الأسفل Z = البروتونات.</li>
            <li>النيوترونات <Tex c={r`N=A-Z`} />.</li>
            <li>الإلكترونات = البروتونات − الشحنة (للذرة المتعادلة: الشحنة صفر).</li>
          </ol>
        </Callout>
      </Card>
      <DecodeChallenge />

      <Callout tone="enrich" title="إثراء: عالمٌ من 118 عنصراً">
        <ul className="list-disc space-y-1 ps-5">
          <li>
            الجدول الدوري الحالي يضم <Tex c="118" /> عنصراً، رُتّبت بحسب العدد الذري المتزايد. نحو <Tex c="90" /> منها موجود في الطبيعة والباقي صُنع في المختبرات.
          </li>
          <li>أكثر من 99% من الكتلة المرئية في الكون هيدروجين وهيليوم؛ أما جسمك فمعظمه أكسجين وكربون وهيدروجين ونيتروجين.</li>
          <li>رمز العنصر مأخوذ غالباً من اسمه اللاتيني: Na من Natrium (صوديوم)، K من Kalium (بوتاسيوم).</li>
        </ul>
      </Callout>

      <Card>
        <H2 sub="أسئلة فهم">اختبر نفسك</H2>
        <div className="grid gap-3">
          {QS.map((q, i) => (
            <Question key={i} item={q} index={i + 1} />
          ))}
        </div>
      </Card>
    </div>
  )
}
