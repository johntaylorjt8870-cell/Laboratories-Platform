import { useEffect, useState } from 'react'
import { Plus, Minus, Zap, Sparkles, RotateCcw, Check } from 'lucide-react'
import { AtomDiagram, Legend } from '@/components/AtomDiagram'
import { Callout, Card, ElementPicker, H2, Lab, MathBox, Pill, Question, Reveal, type Q } from '@/components/ui'
import { P, Tex, r } from '@/lib/rich'
import { byZ, chargeTex, distString, distribute, ionTex, valence } from '@/lib/chem'
import { cn } from '@/utils/cn'

const svgCharge = (c: number) => (c === 0 ? '0' : chargeTex(c).replace('-', '−'))

/** electrons that give a full last shell (8, or 2 for first shell only) */
function stableState(shells: number[]) {
  if (shells.length === 0) return 'empty'
  const last = shells[shells.length - 1]
  if (last === 8 || (shells.length === 1 && last === 2)) return 'stable'
  return 'open'
}

/* ------------------------------------------------------------ */
function NobleRow() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {[2, 10, 18].map((z) => {
        const el = byZ(z)!
        const d = distribute(z)
        return (
          <div key={z} className="rounded-2xl border border-leaf-200 bg-white p-2 text-center">
            <AtomDiagram shells={d} protons={z} showParticles={false} size={170} className="mx-auto" showShellNames={false} highlightLast />
            <div className="font-semibold text-leaf-900">{el.ar} <span className="mathfont">({el.sym})</span></div>
            <div className="text-sm text-leaf-700">التوزع <Tex c={r`\text{${distString(d)}}`} /> — السوية الأخيرة ممتلئة</div>
          </div>
        )
      })}
    </div>
  )
}

/* ------------------------------------------------------------ */
function IonLab() {
  const [z, setZ] = useState(11)
  const [e, setE] = useState(11)
  useEffect(() => setE(z), [z])
  const el = byZ(z)!
  const shells = distribute(e)
  const charge = z - e
  const st = stableState(shells)
  const v = valence(z)

  const minE = Math.max(0, z - 3)
  const maxE = z <= 2 ? 2 : Math.min(z + 3, 20)

  const target = () => {
    if (el.cat === 'noble') return z
    if (z === 1) return 2
    if (v <= 3) return z - v
    if (v >= 5) return z + (8 - v)
    return z
  }
  const goStable = () => setE(Math.max(minE, Math.min(target(), maxE)))

  const lastShell = shells.length ? shells[shells.length - 1] : 0
  const msg =
    st === 'stable'
      ? charge === 0
        ? 'السوية الأخيرة ممتلئة أصلاً: عنصر خامل لا يميل لفقد أو اكتساب الإلكترونات.'
        : 'وصل الأيون إلى قاعدة الثمانية (أو الإلكترونين لـ K): بنية مستقرة.'
      : st === 'empty'
        ? 'لا إلكترونات: هذا نواة عارية.'
        : `السوية الأخيرة فيها ${lastShell} إلكترونات؛ ما زالت بعيدة عن الثمانية.`

  return (
    <Lab title="مختبر الأيونات: أزل أو أضف إلكتروناً" hint="الشحنة = عدد البروتونات − عدد الإلكترونات">
      <ElementPicker value={z} onChange={setZ} />
      <div className="mt-4 grid gap-5 lg:grid-cols-2">
        <div>
          <div className={cn('rounded-3xl border bg-gradient-to-b from-white to-leaf-50 p-2 transition', st === 'stable' ? 'border-leaf-500 shadow-[0_0_0_4px_rgba(111,171,130,0.25)]' : 'border-leaf-200')}>
            <AtomDiagram shells={shells} protons={z} showParticles={false} size={330} className="mx-auto h-auto w-full max-w-[330px]" chargeLabel={svgCharge(charge)} highlightLast emptyShells={distribute(z).length} />
          </div>
          <div className="mt-2 flex items-center justify-center gap-2">
            <button className="btn" disabled={e <= minE} onClick={() => setE(e - 1)}><Minus size={15} /> أزل إلكتروناً (يفقد)</button>
            <button className="btn" disabled={e >= maxE} onClick={() => setE(e + 1)}><Plus size={15} /> أضف إلكتروناً (يكتسب)</button>
          </div>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
            <button className="btn btn-primary" onClick={goStable}><Sparkles size={15} /> الطريق إلى الثمانية</button>
            <button className="btn" onClick={() => setE(z)}><RotateCcw size={15} /> ذرة متعادلة</button>
          </div>
          <div className="mt-2"><Legend items={['e']} /></div>
        </div>
        <div className="space-y-3">
          <div className="rounded-2xl border border-leaf-200 bg-white p-4 text-center">
            <div key={`${z}-${e}`} className="anim-pop">
              <Tex block c={ionTex(el.sym, charge)} className="!text-[3rem]" />
            </div>
            <div className="mb-1 font-bold text-leaf-900">{charge === 0 ? `ذرة ${el.ar}` : charge > 0 ? `أيون ${el.ar} الموجب` : `أيون ${el.ar} السالب`}</div>
            <div className="flex flex-wrap items-center justify-center gap-2 text-sm">
              <Pill tone={charge === 0 ? 'leaf' : charge > 0 ? 'clay' : 'sky'}>
                {charge === 0 ? 'متعادلة' : charge > 0 ? 'موجب: فقد إلكترونات' : 'سالب: اكتسب إلكترونات'}
              </Pill>
              <Pill tone="sand">التوزع <Tex c={r`\text{${distString(shells)}}`} /></Pill>
            </div>
          </div>
          <MathBox title="المجموع الجبري للشحنات (من اليسار إلى اليمين)">
            <Tex block c={r`(+${z})+(-${e})=${charge > 0 ? '+' : ''}${charge}`} />
          </MathBox>
          <div className="grid grid-cols-3 gap-2 text-center text-sm">
            <div className="rounded-xl bg-proton/10 p-2"><div className="text-xs text-leaf-700">بروتونات</div><div className="mathfont text-xl font-bold">{z}</div></div>
            <div className="rounded-xl bg-electron/10 p-2"><div className="text-xs text-leaf-700">إلكترونات</div><div className="mathfont text-xl font-bold">{e}</div></div>
            <div className="rounded-xl bg-leaf-100 p-2"><div className="text-xs text-leaf-700">الشحنة</div><div className="mathfont text-xl font-bold">{charge === 0 ? '0' : (charge > 0 ? '+' : '−') + Math.abs(charge)}</div></div>
          </div>
          <div className={cn('rounded-2xl border p-3 text-sm font-semibold leading-[1.9]', st === 'stable' ? 'border-leaf-400 bg-leaf-100 text-leaf-900' : 'border-sand-200 bg-sand-50 text-sand-700')}>
            {msg}
          </div>
          {st !== 'stable' && el.cat !== 'noble' && v === 4 && (
            <Callout tone="enrich"><p>العناصر ذات 4 إلكترونات سطحية مثل الكربون نادراً ما تكوّن أيونات بسيطة؛ بل <strong>تتشارك</strong> الإلكترونات مع غيرها (موضوع الدرس القادم).</p></Callout>
          )}
        </div>
      </div>
    </Lab>
  )
}

/* ------------------------------------------------------------ */
function TransferLab() {
  const [step, setStep] = useState<0 | 1 | 2>(0)
  const [fly, setFly] = useState(false)

  const run = () => {
    if (step !== 0) return
    setStep(1)
    window.setTimeout(() => setFly(true), 60)
    window.setTimeout(() => setStep(2), 1500)
  }
  const reset = () => {
    setStep(0)
    setFly(false)
  }
  const naShells = step === 0 ? [2, 8, 1] : [2, 8]
  const clShells = step === 2 ? [2, 8, 8] : [2, 8, 7]
  const naQ = step === 2 ? 1 : 0
  const clQ = step === 2 ? -1 : 0
  return (
    <Lab title="لمحة على الدرس القادم: انتقال إلكترون من Na إلى Cl" hint="إثراء — كيف تتكوّن الأيونات في الواقع؟">
      <div className="relative mx-auto w-full max-w-[560px]" style={{ aspectRatio: '100 / 44' }}>
        <div className="absolute start-0 top-0 w-[44%]" style={{ left: 0, right: 'auto' }}>
          <AtomDiagram shells={naShells} protons={11} showParticles={false} size={300} animate={false} showShellNames={false} className="h-auto w-full" chargeLabel={svgCharge(naQ)} />
        </div>
        <div className="absolute top-0 w-[44%]" style={{ left: '56%' }}>
          <AtomDiagram shells={clShells} protons={17} showParticles={false} size={300} animate={false} showShellNames={false} className="h-auto w-full" chargeLabel={svgCharge(clQ)} />
        </div>
        {step === 1 && (
          <span
            className="absolute z-10 h-4 w-4 rounded-full bg-gradient-to-br from-[#d6ecfb] to-[#2b6a9b] shadow-[0_0_14px_4px_rgba(79,155,208,0.7)] ring-1 ring-[#25577f]"
            style={{
              left: fly ? '80.1%' : '35.3%',
              top: fly ? '11.7%' : '26%',
              transform: 'translate(-50%,-50%)',
              transition: 'left 1.3s cubic-bezier(.5,0,.3,1), top 1.3s cubic-bezier(.5,-0.6,.3,1)',
            }}
          />
        )}
        <div dir="ltr" className="absolute inset-x-0 bottom-0 flex justify-between px-[6%] text-center text-sm font-bold text-leaf-800">
          <div className="w-[38%]">
            <span className="mathfont">Na</span> · <Tex c={r`\text{${distString(naShells)}}`} />
          </div>
          <div className="w-[38%]">
            <span className="mathfont">Cl</span> · <Tex c={r`\text{${distString(clShells)}}`} />
          </div>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        <button className="btn btn-primary" onClick={run} disabled={step !== 0}><Zap size={15} /> انقل الإلكترون</button>
        <button className="btn" onClick={reset}><RotateCcw size={15} /> من جديد</button>
      </div>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <MathBox title="الصوديوم يفقد إلكتروناً">
          <Tex block c={r`\ce{Na -> Na+ + e-}`} />
        </MathBox>
        <MathBox title="الكلور يكتسب إلكتروناً">
          <Tex block c={r`\ce{Cl + e- -> Cl-}`} />
        </MathBox>
      </div>
      {step === 2 && (
        <Callout tone="explain" title="ماذا حدث؟">
          <p>
            صار توزع الصوديوم <Tex c={r`2\text{-}8`} /> (ثمانية في السوية الأخيرة) وتوزع الكلور <Tex c={r`2\text{-}8\text{-}8`} />: كلاهما وصل إلى الثمانية. وبما أنّ <Tex c="Na^{+}" /> موجب و <Tex c="Cl^{-}" /> سالب فإنهما يتجاذبان، وهذا أصل الرابطة الأيونية في ملح الطعام.
          </p>
        </Callout>
      )}
    </Lab>
  )
}

/* ------------------------------------------------------------ */
const SORT_ITEMS = [3, 8, 9, 11, 12, 16, 17, 19, 20].map((z) => byZ(z)!)
const CHOICES: { k: number; label: string }[] = [
  { k: 2, label: 'يكتسب 2' },
  { k: 1, label: 'يكتسب 1' },
  { k: -1, label: 'يفقد 1' },
  { k: -2, label: 'يفقد 2' },
]
// correct change in electrons for each element (positive = gains)
const correctDelta = (z: number) => {
  const v = valence(z)
  if (z === 3) return -1
  return v <= 3 ? -v : 8 - v
}

function IonSorter() {
  const [ans, setAns] = useState<Record<number, number>>({})
  const done = Object.keys(ans).length
  const right = Object.entries(ans).filter(([z, k]) => correctDelta(+z) === k).length
  return (
    <Lab title="لعبة الأيونات: ماذا تفعل كل ذرة لتصل إلى الثمانية؟" hint="اختر ما تفعله الذرة وانظر الأيون الناتج">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm text-leaf-700">أجبت عن {done} من {SORT_ITEMS.length}</span>
        <Pill tone="sand">صحيح: <span className="mathfont">{right}/{done}</span></Pill>
      </div>
      <div className="grid gap-2.5 md:grid-cols-2">
        {SORT_ITEMS.map((el) => {
          const d = distribute(el.z)
          const picked = ans[el.z]
          const ok = picked !== undefined && picked === correctDelta(el.z)
          const resCharge = picked === undefined ? 0 : -picked
          return (
            <div key={el.z} className={cn('rounded-2xl border bg-white p-3 transition', picked === undefined ? 'border-leaf-200' : ok ? 'border-leaf-500 bg-leaf-50' : 'border-clay/60 bg-clay/5')}>
              <div className="mb-2 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="mathfont grid h-9 w-9 place-items-center rounded-xl bg-leaf-700 text-base font-bold text-white">{el.sym}</span>
                  <div className="text-sm leading-tight">
                    <div className="font-semibold">{el.ar}</div>
                    <div className="text-xs text-leaf-700"><Tex c={r`\text{${distString(d)}}`} /></div>
                  </div>
                </div>
                {picked !== undefined && (
                  <div className="text-center">
                    <Tex c={ionTex(el.sym, resCharge)} className="!text-2xl" />
                    <div className={cn('text-xs font-semibold', ok ? 'text-leaf-700' : 'text-[#9a4a2a]')}>{ok ? 'صحيح ✓' : 'غير صحيح'}</div>
                  </div>
                )}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {CHOICES.map((c) => (
                  <button key={c.k} disabled={picked !== undefined} onClick={() => setAns({ ...ans, [el.z]: c.k })} className={cn('btn !px-2.5 !py-1 !text-xs', picked === c.k && (ok ? 'btn-active' : '!border-clay !bg-clay/15'))}>
                    {c.label}
                  </button>
                ))}
              </div>
              {picked !== undefined && !ok && (
                <p className="mt-2 text-xs leading-[1.8] text-[#7a3a20]">
                  السوية الأخيرة فيها {valence(el.z)} إلكترونات: {correctDelta(el.z) < 0 ? `الأسهل أن تفقدها (${valence(el.z)}) فتنكشف سوية ثمانية` : `الأسهل أن تكتسب ${8 - valence(el.z)} لتكمل الثمانية`}.
                </p>
              )}
            </div>
          )
        })}
      </div>
      <div className="mt-3">
        <button className="btn" onClick={() => setAns({})}><RotateCcw size={15} /> أعد اللعبة</button>
      </div>
    </Lab>
  )
}

/* ------------------------------------------------------------ */
const QS: Q[] = [
  {
    q: 'ماذا يحدث لذرة الصوديوم عندما تتحول إلى أيون الصوديوم؟',
    options: ['تكتسب إلكتروناً', 'تفقد إلكتروناً', 'تفقد بروتوناً', 'تكتسب نيوتروناً'],
    answer: 1,
    why: r`$\ce{Na}$ (11 إلكتروناً) تفقد إلكتروناً من سويتها الأخيرة فتصبح $\ce{Na+}$ (10 إلكترونات، 11 بروتوناً، الشحنة $+1$).`,
  },
  {
    q: r`كم إلكتروناً في أيون الكلور $\ce{Cl-}$؟ (العدد الذري للكلور $17$)`,
    options: [r`$16$`, r`$17$`, r`$18$`, r`$35$`],
    answer: 2,
    why: r`اكتسب إلكتروناً واحداً: $17+1=18$. الشحنة: $(+17)+(-18)=-1$.`,
  },
  {
    q: r`ما رمز أيون الكالسيوم ($Z=20$، التوزع $2\text{-}8\text{-}8\text{-}2$)؟`,
    options: [r`$\ce{Ca+}$`, r`$\ce{Ca^{2+}}$`, r`$\ce{Ca^{2-}}$`, r`$\ce{Ca^{8+}}$`],
    answer: 1,
    why: r`يفقد إلكترونين فيصبح توزعه $2\text{-}8\text{-}8$، فيرمز له $\ce{Ca^{2+}}$.`,
  },
  {
    q: r`ذرة الأكسجين $2\text{-}6$ تصل إلى الثمانية بأن:`,
    options: ['تفقد 6 إلكترونات', 'تكتسب إلكترونين', 'تفقد إلكترونين', 'تكتسب 6 إلكترونات'],
    answer: 1,
    why: r`ينقصها $8-6=2$ فتكتسب إلكترونين فتصبح $\ce{O^{2-}}$ بتوزع $2\text{-}8$.`,
  },
  {
    q: 'متى تتحول الذرة إلى أيون موجب؟',
    options: ['عند فقدها إلكتروناً أو أكثر', 'عند اكتسابها إلكتروناً', 'عند فقدها بروتوناً', 'عند اكتسابها نيوتروناً'],
    answer: 0,
    why: 'فقد الإلكترونات (السالبة) يجعل عدد البروتونات الموجبة أكبر، فالمجموع الجبري موجب.',
  },
]

export default function IonsTab() {
  return (
    <div className="space-y-6">
      <Card>
        <H2 icon={<Zap size={20} />} sub="الصفحة 7 من الكتاب">قاعدة الثمانية والنشاط الكيميائي</H2>
        <div className="space-y-4">
          <Callout tone="book" title="قاعدة الثمانية الإلكترونية">
            <p>تسعى ذرّات العناصر الكيميائية إلى الاستقرار بأن يصبح في طبقتها السطحية ثمانية إلكترونات، عدا الهيدروجين الذي يحتوي على إلكترونين فقط. تسعى الذرّة للحصول على ثمانية إلكترونات في طبقتها السطحية، فتكتسب أو تفقد الإلكترونات وهذا ما يسمى النشاط الكيميائي.</p>
          </Callout>
          <P>لماذا تسعى الذرة إلى الثمانية؟ لأن الغازات النبيلة (هيليوم، نيون، أرغون) سوياتها الأخيرة ممتلئة، فهي مستقرة وخاملة: لا تتفاعل تقريباً. وبقية الذرات «تقلّدها» بالفقد أو الاكتساب.</P>
          <NobleRow />
        </div>
      </Card>

      <IonLab />

      <Card>
        <H2 icon={<Zap size={20} />} sub="الصفحة 8 من الكتاب">الأيون: ذرّة فقدت أو اكتسبت إلكتروناً</H2>
        <div className="space-y-4">
          <Callout tone="book" title="تعريف الأيون">
            <p>الأيون هو ذرة فقدت أو اكتسبت إلكترونًا أو أكثر. إذا فقدت الذرة إلكترونًا (أو أكثر) تتحوّل إلى أيون موجب، ويرمز له برمز ذرته مع عدد من الإشارات الموجبة يساوي عدد الإلكترونات التي فقدتها الذرة. إذا اكتسبت الذرة إلكترونًا (أو أكثر) تتحوّل إلى أيون سالب، ويرمز له برمز ذرته مع عدد من الإشارات السالبة يساوي عدد الإلكترونات التي اكتسبتها الذرة.</p>
          </Callout>
          <div className="overflow-x-auto scroll-thin">
            <table className="w-full min-w-[560px] border-separate border-spacing-0 overflow-hidden rounded-2xl border border-leaf-200 text-center text-sm">
              <caption className="mb-2 text-start font-semibold text-leaf-800">جدول الكتاب: ذرة الصوديوم وأيونه، وذرة الكلور وأيونه</caption>
              <thead>
                <tr className="bg-leaf-700 text-white">
                  <th className="p-2.5 text-start">الشكل</th><th className="p-2.5">الرمز</th><th className="p-2.5">عدد الإلكترونات</th><th className="p-2.5">عدد البروتونات</th><th className="p-2.5">المجموع الجبري للشحنات</th>
                </tr>
              </thead>
              <tbody className="[&_td]:border-t [&_td]:border-leaf-200 [&_td]:p-2.5 [&_tr:nth-child(even)]:bg-leaf-50">
                {[
                  ['ذرة الصوديوم', r`\ce{^{23}_{11}Na}`, '11', '11', '0'],
                  ['أيون الصوديوم', r`\ce{^{23}_{11}Na+}`, '10', '11', '+1'],
                  ['ذرة الكلور', r`\ce{^{35}_{17}Cl}`, '17', '17', '0'],
                  ['أيون الكلور', r`\ce{^{35}_{17}Cl-}`, '18', '17', '-1'],
                ].map(([a, sym, e, p, s]) => (
                  <tr key={a}>
                    <td className="text-start font-semibold">{a}</td>
                    <td><Tex c={sym} /></td>
                    <td><Tex c={e} /></td>
                    <td><Tex c={p} /></td>
                    <td><Tex c={s} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Callout tone="warn" title="ترتيب إشارة الشحنة">
            <p>في الكتاب تُكتب الشحنة بالعدد أولاً ثم الإشارة: <Tex c="2+" /> و <Tex c="2-" />، لا <Tex c="+2" /> و <Tex c="-2" />. وفي الرمز نفسه يكون عدد الإشارات أو الرقم بعدها: <Tex c={r`\ce{Ca^{2+}}`} />.</p>
          </Callout>
          <div>
            <H3q>أسئلة الكتاب (ص8) — فكّر ثم اكشف الجواب</H3q>
            <div className="grid gap-3 md:grid-cols-2">
              {[
                ['أقارن بين المجموع الجبري للشحنات في الجدول. ماذا ألاحظ؟', 'المجموع يساوي 0 في الذرتين المتعادلتين (عدد البروتونات = عدد الإلكترونات)، ويساوي +1 في أيون الصوديوم، و −1 في أيون الكلور.'],
                ['ما الاختلاف بين عدد الإلكترونات في ذرة الصوديوم وفي أيون الصوديوم؟', 'ذرة الصوديوم فيها 11 إلكتروناً، وأيون الصوديوم فيه 10؛ أي أن الأيون فقد إلكتروناً واحداً.'],
                ['أفسّر ما حدث لذرة الصوديوم عندما تحولت لأيون الصوديوم.', 'فقدت ذرة الصوديوم إلكتروناً من سويتها الأخيرة فصار عدد البروتونات (11) أكبر من الإلكترونات (10)، فتكوّن الأيون الموجب Na⁺.'],
                ['أكرّر ما سبق من أجل ذرة الكلور وأيون الكلور.', 'ذرة الكلور 17 إلكتروناً و17 بروتوناً (المجموع 0). أيون الكلور اكتسب إلكتروناً فصار 18 إلكتروناً و17 بروتوناً، والشحنة −1، فتكوّن Cl⁻.'],
              ].map(([q, a], i) => (
                <div key={i} className="rounded-2xl border border-leaf-200 bg-white p-3">
                  <div className="mb-2 flex gap-2 text-[0.95rem] font-medium"><span className="mathfont grid h-6 w-6 shrink-0 place-items-center rounded-md bg-leaf-700 text-xs text-white">{i + 1}</span>{q}</div>
                  <Reveal label="اكشف الجواب"><div className="rounded-xl bg-leaf-50 p-3 text-sm leading-[1.9]">{a}</div></Reveal>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      <TransferLab />

      <Card>
        <H2 icon={<Zap size={20} />} sub="الصفحة 9 من الكتاب">أمثلة على الأيونات</H2>
        <div className="space-y-4">
          <div className="overflow-x-auto scroll-thin">
            <table className="w-full min-w-[560px] border-separate border-spacing-0 overflow-hidden rounded-2xl border border-leaf-200 text-center text-sm">
              <thead>
                <tr className="bg-leaf-700 text-white">
                  <th className="p-2.5 text-start">اسم العنصر</th><th className="p-2.5">عدده الذري</th><th className="p-2.5">توزعه الإلكتروني</th><th className="p-2.5">طريقة حصوله على قاعدة الثمانية</th><th className="p-2.5">شحنة الأيون ورمزه</th>
                </tr>
              </thead>
              <tbody className="[&_td]:border-t [&_td]:border-leaf-200 [&_td]:p-2.5 [&_tr:nth-child(even)]:bg-leaf-50">
                {[
                  [19, 'فقدان إلكترون واحد', 1],
                  [9, 'اكتساب إلكترون واحد', -1],
                  [20, 'فقدان إلكترونين', 2],
                  [8, 'اكتساب إلكترونين', -2],
                ].map(([z, way, ch]) => {
                  const el = byZ(z as number)!
                  return (
                    <tr key={el.z}>
                      <td className="text-start font-semibold">{el.ar}</td>
                      <td><Tex c={`${el.z}`} /></td>
                      <td><Tex c={r`\text{${distString(distribute(el.z))}}`} /></td>
                      <td>{way}</td>
                      <td><Tex c={r`${Math.abs(ch as number)}{${(ch as number) > 0 ? '+' : '-'}}\;\;${ionTex(el.sym, ch as number)}`} /></td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-leaf-700">ملاحظة الكتاب: توزيع أيون الكالسيوم هو <Tex c={r`2\text{-}8\text{-}8`} />.</p>
          <Callout tone="book" title="نشاط الفضة والبروم (من الكتاب)">
            <ul className="list-disc space-y-1 ps-5">
              <li>تفقد ذرّة الفضة <Tex c="Ag" /> إلكترونًا واحدًا فتتحوّل إلى أيون موجب، نرمز له بالرمز <Tex c={r`\ce{Ag+}`} />.</li>
              <li>تتحوّل ذرّة البروم إلى أيون البروم <Tex c={r`\ce{Br-}`} /> عندما تكتسب إلكترونًا واحدًا.</li>
            </ul>
          </Callout>
        </div>
      </Card>

      <IonSorter />

      <Callout tone="enrich" title="إثراء: الأيونات حولك وفي جسمك">
        <ul className="list-disc space-y-1 ps-5">
          <li>الأيون الموجب يُسمّى علمياً <strong>كاتيون</strong> (Cation) والسالب <strong>أنيون</strong> (Anion).</li>
          <li>الأعصاب تنقل الإشارات بتدفق أيونات <Tex c={r`\ce{Na+}`} /> و <Tex c={r`\ce{K+}`} /> عبر أغشية الخلايا.</li>
          <li>مشروبات الرياضيين تحوي «أملاحاً معدنية» أي أيونات تعوّض ما فقده الجسم بالعرق.</li>
          <li>ملح الطعام <Tex c={r`\ce{NaCl}`} /> يتكوّن من أيونات <Tex c={r`\ce{Na+}`} /> و <Tex c={r`\ce{Cl-}`} /> متجاذبة، ولذلك تختلف خواصه عن الصوديوم المعدني النشط والكلور الغازي السام.</li>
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

function H3q({ children }: { children: string }) {
  return <h3 className="mb-2 flex items-center gap-2 text-lg font-bold text-leaf-800"><Check size={18} />{children}</h3>
}

