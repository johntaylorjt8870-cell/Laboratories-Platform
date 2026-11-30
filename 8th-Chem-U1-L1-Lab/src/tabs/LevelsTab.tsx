import { useEffect, useMemo, useRef, useState } from 'react'
import { Layers, Play, Plus, RotateCcw, Shuffle, Check } from 'lucide-react'
import { AtomDiagram, Legend } from '@/components/AtomDiagram'
import { Callout, Card, ElementPicker, H2, Lab, MathBox, Pill, Question, Stepper, type Q } from '@/components/ui'
import { P, Tex, r } from '@/lib/rich'
import { ELEMENTS, SHELL_NAMES, byZ, capacity, distString, distribute, pick } from '@/lib/chem'
import { cn } from '@/utils/cn'

/* ------------------------------------------------------------ */
function CapacityLab() {
  const [n, setN] = useState(3)
  const y = capacity(n)
  const wrong = (2 * n) * (2 * n)
  const max = capacity(7)
  return (
    <Lab title="قانون السعة: كم إلكتروناً تتسع له كل سوية؟" hint="y = 2 × (n)²">
      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-3">
          <label className="block text-sm font-semibold text-leaf-800">
            رقم السوية الرئيسية n = <span className="mathfont text-base">{n}</span> (السوية <span className="mathfont">{SHELL_NAMES[n - 1]}</span>)
            <input type="range" min={1} max={7} value={n} onChange={(e) => setN(+e.target.value)} aria-label="رقم السوية" />
          </label>
          <MathBox title="الحساب الصحيح: نربّع n أولاً ثم نضرب في 2">
            <Tex block c={r`y=2\times(n)^{2}=2\times(${n})^{2}=2\times ${n * n}=${y}`} />
          </MathBox>
          <MathBox title="الفخ الشائع: (2n)² ← خطأ">
            <Tex block c={r`(2\times${n})^{2}=${2 * n}^{2}=${wrong}\;\neq\;${y}`} />
          </MathBox>
          <Pill tone={wrong === y ? 'sand' : 'clay'}>
            {wrong === y ? 'هنا تصادف تساوي القيمتين فقط' : `الطريقة الخاطئة تعطي ${wrong} بدل ${y}`}
          </Pill>
        </div>
        <div>
          <div className="mb-1 text-sm font-semibold text-leaf-700">السعة العظمى لكل سوية (طول الشريط ∝ y)</div>
          <div className="space-y-1.5" dir="ltr">
            {Array.from({ length: 7 }, (_, i) => i + 1).map((k) => (
              <button
                key={k}
                onClick={() => setN(k)}
                className={cn('flex w-full items-center gap-2 rounded-lg p-1 text-start transition', k === n ? 'bg-leaf-100 ring-1 ring-leaf-400' : 'hover:bg-leaf-50')}
                aria-label={`السوية ${SHELL_NAMES[k - 1]}`}
              >
                <span className="mathfont w-14 shrink-0 text-xs font-semibold text-leaf-800">
                  {SHELL_NAMES[k - 1]} · n={k}
                </span>
                <span className="relative h-5 flex-1 overflow-hidden rounded-full bg-leaf-100">
                  <span
                    className={cn('absolute inset-y-0 left-0 rounded-full transition-all duration-500', k === n ? 'bg-gradient-to-r from-leaf-500 to-leaf-700' : 'bg-leaf-300')}
                    style={{ width: `${(capacity(k) / max) * 100}%` }}
                  />
                </span>
                <span className="mathfont w-8 text-end text-sm font-bold text-leaf-900">{capacity(k)}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <Callout tone="book" title="قيد السوية الأخيرة (من الكتاب)">
        <p>«مع العلم أن السوية الأخيرة لا تحوي أكثر من ثمانية إلكترونات.» فالسعة النظرية للسوية M هي 18، لكنها إذا كانت السوية الأخيرة فلن تحوي أكثر من 8.</p>
      </Callout>
    </Lab>
  )
}

/* ------------------------------------------------------------ */
function CompleteTable() {
  const [vals, setVals] = useState<Record<string, string>>({ M: '', N: '', O: '' })
  const [checked, setChecked] = useState(false)
  const ans: Record<string, number> = { M: 18, N: 32, O: 50 }
  return (
    <Lab title="نشاط الكتاب: أكمل جدول السعات" hint="الصفحتان 5 و6">
      <div className="overflow-x-auto scroll-thin" dir="ltr">
        <table className="w-full min-w-[480px] border-separate border-spacing-0 overflow-hidden rounded-2xl border border-leaf-200 text-center">
          <thead>
            <tr className="bg-leaf-700 text-white">
              <th className="p-2">السوية</th>
              {['K', 'L', 'M', 'N', 'O'].map((s) => (
                <th key={s} className="mathfont p-2">{s}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="bg-leaf-50">
              <td className="p-2 text-sm font-semibold" dir="rtl">رقم السوية n</td>
              {[1, 2, 3, 4, 5].map((k) => (
                <td key={k} className="mathfont p-2">{k}</td>
              ))}
            </tr>
            <tr>
              <td className="p-2 text-sm font-semibold" dir="rtl">y = 2 × n²</td>
              <td className="mathfont p-2 font-bold">2</td>
              <td className="mathfont p-2 font-bold">8</td>
              {(['M', 'N', 'O'] as const).map((s) => {
                const ok = checked && Number(vals[s]) === ans[s]
                const bad = checked && !ok
                return (
                  <td key={s} className="p-1.5">
                    <input
                      inputMode="numeric"
                      aria-label={`السعة العظمى للسوية ${s}`}
                      className={cn('mathfont w-16 rounded-lg border px-1 py-1.5 text-center text-lg outline-none focus:ring-2 focus:ring-leaf-300', ok && 'border-leaf-500 bg-leaf-100', bad && 'border-clay bg-clay/10', !checked && 'border-leaf-300')}
                      value={vals[s]}
                      onChange={(e) => {
                        setChecked(false)
                        setVals({ ...vals, [s]: e.target.value.replace(/[^0-9]/g, '') })
                      }}
                    />
                  </td>
                )
              })}
            </tr>
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button className="btn btn-primary" onClick={() => setChecked(true)}><Check size={15} /> تحقق</button>
        <button className="btn" onClick={() => { setVals({ M: '18', N: '32', O: '50' }); setChecked(true) }}>أظهر الحل</button>
        {checked && (
          <span className="text-sm font-semibold text-leaf-800">
            {['M', 'N', 'O'].every((s) => Number(vals[s]) === ans[s]) ? 'أحسنت! جميع القيم صحيحة.' : 'راجع الخانات الحمراء: اضرب 2 في مربع n.'}
          </span>
        )}
      </div>
      {checked && (
        <MathBox title="طريقة الحل">
          <Tex block c={r`2\times(3)^{2}=2\times 9=18\qquad 2\times(4)^{2}=2\times 16=32\qquad 2\times(5)^{2}=2\times 25=50`} />
        </MathBox>
      )}
    </Lab>
  )
}

/* ------------------------------------------------------------ */
function ShellBuilder() {
  const [z, setZ] = useState(11)
  const [placed, setPlaced] = useState(11)
  const [playing, setPlaying] = useState(false)
  const timer = useRef<number | null>(null)

  const el = byZ(z)!
  const full = distribute(z)
  const cur = distribute(placed)

  useEffect(() => {
    setPlaced(z)
    setPlaying(false)
  }, [z])

  useEffect(() => {
    if (!playing) return
    timer.current = window.setInterval(() => {
      setPlaced((p) => {
        if (p >= z) {
          setPlaying(false)
          return p
        }
        return p + 1
      })
    }, 380)
    return () => {
      if (timer.current) window.clearInterval(timer.current)
    }
  }, [playing, z])

  const steps = useMemo(() => {
    let rest = z
    return full.map((take, i) => {
      const before = rest
      rest -= take
      const cap = capacity(i + 1)
      let note = ''
      if (take === cap && rest > 0) note = 'السوية تمتلئ بسعتها العظمى'
      else if (rest === 0) note = 'السوية الأخيرة: نضع فيها كل ما تبقّى'
      else note = 'قيد السوية الأخيرة: لا أكثر من 8 إلكترونات، فنضع 8 ونبقي الباقي للسوية التالية'
      return { shell: SHELL_NAMES[i], cap, take, before, after: rest, note }
    })
  }, [z, full])

  const last = full[full.length - 1] ?? 0
  const complete = placed === z

  return (
    <Lab title="باني التوزع الإلكتروني: من العدد الذري إلى الشكل" hint="اختر عنصراً وراقب الإلكترونات تتوزع على السويات">
      <ElementPicker value={z} onChange={setZ} />
      <div className="mt-4 grid gap-5 md:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-2">
          <div className="rounded-3xl border border-leaf-200 bg-gradient-to-b from-white to-leaf-50 p-2">
            <AtomDiagram shells={cur} protons={z} showParticles={false} size={320} className="mx-auto h-auto w-full max-w-[330px]" highlightLast={complete} emptyShells={full.length} chargeLabel={complete ? undefined : `${placed}/${z}`} />
          </div>
          <Legend items={['e']} />
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button className="btn" disabled={placed >= z} onClick={() => setPlaced(placed + 1)}><Plus size={15} /> أضف إلكتروناً</button>
            <button className="btn btn-primary" onClick={() => { setPlaced(0); setPlaying(true) }}><Play size={15} /> شغّل البناء</button>
            <button className="btn" onClick={() => { setPlaced(z); setPlaying(false) }}><RotateCcw size={15} /> اكتمال</button>
          </div>
        </div>
        <div className="space-y-3">
          <div className="rounded-2xl border border-leaf-200 bg-white p-4 text-center">
            <div className="text-sm text-leaf-700">{el.ar} · العدد الذري <Tex c={`${z}`} /> ← عدد الإلكترونات <Tex c={`${z}`} /></div>
            <div className="my-1 flex items-center justify-center gap-3">
              <span className="mathfont rounded-2xl bg-leaf-700 px-4 py-1 text-3xl font-bold text-white">{el.sym}</span>
              <Tex c={r`\text{${distString(full)}}`} className="!text-3xl font-bold" />
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 text-sm">
              <Pill>السوية الأخيرة: <span className="mathfont">{SHELL_NAMES[full.length - 1]}</span></Pill>
              <Pill tone="sky">إلكترونات السطح: <span className="mathfont">{last}</span></Pill>
            </div>
          </div>
          <div className="overflow-x-auto scroll-thin rounded-2xl border border-leaf-200 bg-white">
            <table className="w-full min-w-[420px] text-sm">
              <thead>
                <tr className="bg-leaf-100 text-leaf-800">
                  <th className="p-2 text-start">السوية</th>
                  <th className="p-2">السعة</th>
                  <th className="p-2">نضع فيها</th>
                  <th className="p-2">المتبقي (من اليسار إلى اليمين)</th>
                </tr>
              </thead>
              <tbody>
                {steps.map((s) => (
                  <tr key={s.shell} className="border-t border-leaf-100">
                    <td className="mathfont p-2 font-bold">{s.shell}</td>
                    <td className="mathfont p-2 text-center">{s.cap}</td>
                    <td className="mathfont p-2 text-center font-bold text-electron">{s.take}</td>
                    <td className="p-2 text-center"><Tex c={`${s.before}-${s.take}=${s.after}`} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="border-t border-leaf-100 p-2 text-center text-sm">
              التحقق: <Tex c={`${full.join('+')}=${full.reduce((a, b) => a + b, 0)}`} />
            </div>
          </div>
          {steps.some((s) => s.note.startsWith('قيد')) && (
            <Callout tone="explain"><p>{steps.find((s) => s.note.startsWith('قيد'))!.note}.</p></Callout>
          )}
        </div>
      </div>
    </Lab>
  )
}

/* ------------------------------------------------------------ */
function Challenge() {
  const pool = ELEMENTS.filter((e) => e.z >= 3)
  const [el, setEl] = useState(() => pick(pool))
  const [vals, setVals] = useState([0, 0, 0, 0])
  const [state, setState] = useState<'idle' | 'ok' | 'bad'>('idle')
  const [score, setScore] = useState({ ok: 0, total: 0 })
  const right = distribute(el.z)

  const check = () => {
    const mine = vals.filter((v, i) => i < right.length || v > 0)
    const good = right.length === mine.length && right.every((v, i) => v === vals[i]) && vals.slice(right.length).every((v) => v === 0)
    setState(good ? 'ok' : 'bad')
    setScore((s) => ({ ok: s.ok + (good ? 1 : 0), total: s.total + 1 }))
  }
  const next = () => {
    let e = pick(pool)
    while (e.z === el.z) e = pick(pool)
    setEl(e)
    setVals([0, 0, 0, 0])
    setState('idle')
  }
  return (
    <Lab title="تحدّي التوزيع: وزّع إلكترونات العنصر بنفسك" hint="اضبط عدد الإلكترونات في كل سوية">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="text-leaf-900">
          وزّع إلكترونات ذرّة <strong>{el.ar}</strong> (<span className="mathfont">{el.sym}</span>) التي عددها الذرّي <Tex c={`${el.z}`} />:
        </div>
        <Pill tone="sand">النتيجة: <span className="mathfont">{score.ok}/{score.total}</span></Pill>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <Stepper key={i} label={<span>السوية <span className="mathfont">{SHELL_NAMES[i]}</span></span>} value={vals[i]} min={0} max={Math.min(capacity(i + 1), 20)} color="bg-electron" onChange={(v) => { setState('idle'); setVals(vals.map((x, j) => (j === i ? v : x))) }} />
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-sm">المجموع الحالي: <Tex c={`${vals.join('+')}=${vals.reduce((a, b) => a + b, 0)}`} /></span>
        <button className="btn btn-primary" onClick={check}><Check size={15} /> تحقق</button>
        <button className="btn" onClick={next}><Shuffle size={15} /> عنصر آخر</button>
      </div>
      {state !== 'idle' && (
        <div className={cn('anim-fade-up mt-3 rounded-2xl p-3 text-sm leading-[1.9]', state === 'ok' ? 'bg-leaf-100 text-leaf-900' : 'bg-clay/10 text-[#7a3a20]')}>
          {state === 'ok' ? (
            <span>ممتاز! التوزع الصحيح <Tex c={r`\text{${distString(right)}}`} /> ✓</span>
          ) : (
            <span>
              ليس بعد. تذكّر: املأ السويات الأدنى أولاً، ولا تضع في السوية الأخيرة أكثر من 8. التوزع الصحيح هو <Tex c={r`\text{${distString(right)}}`} />.
            </span>
          )}
        </div>
      )}
    </Lab>
  )
}

const QS: Q[] = [
  {
    q: r`ما العدد الأعظمي للإلكترونات في السوية الثالثة $M$؟`,
    options: [r`$6$`, r`$8$`, r`$18$`, r`$36$`],
    answer: 2,
    why: r`$y=2\times(3)^{2}=2\times 9=18$. العدد 36 ناتج عن الخطأ الشائع $(2\times 3)^{2}$.`,
  },
  {
    q: 'التوزع الإلكتروني لذرة المغنزيوم ($Z=12$) هو:',
    options: [r`$2\text{-}8\text{-}2$`, r`$2\text{-}10$`, r`$2\text{-}8\text{-}1$`, r`$12$`],
    answer: 0,
    why: r`نملأ K بـ 2 (المتبقي $12-2=10$)، ثم L بـ 8 (المتبقي $10-8=2$)، ثم نضع 2 في M.`,
  },
  {
    q: 'كم إلكتروناً سطحياً في ذرة الكلور ($Z=17$)؟',
    options: [r`$1$`, r`$5$`, r`$7$`, r`$17$`],
    answer: 2,
    why: r`التوزع $2\text{-}8\text{-}7$ والسوية الأخيرة M فيها 7 إلكترونات.`,
  },
  {
    q: 'لماذا توزيع البوتاسيوم ($Z=19$) هو 2-8-8-1 وليس 2-8-9؟',
    options: ['لأن M لا تتسع لأكثر من 8', 'لأن السوية الأخيرة لا تحوي أكثر من 8 إلكترونات', 'لأن N تمتلئ قبل M', 'لأن البوتاسيوم لافلز'],
    answer: 1,
    why: 'قاعدة الكتاب: السوية الأخيرة لا تحوي أكثر من ثمانية إلكترونات؛ فيذهب الإلكترون التاسع عشر إلى سوية جديدة N.',
  },
]

export default function LevelsTab() {
  return (
    <div className="space-y-6">
      <Card>
        <H2 icon={<Layers size={20} />} sub="الصفحات 5 – 7 من الكتاب">السويات الرئيسية وقانون السعة</H2>
        <div className="space-y-4">
          <Callout tone="book">
            <p>
              يوجد في الذرة سبع سويات طاقة أساسية لها الأرقام <Tex c={r`(1,\,2,\,3,\,4,\,5,\,6,\,7)`} /> <Tex c={r`(K,L,M,N,O,P,Q)`} />، وتحوي كل منها عدداً أعظمياً من الإلكترونات يساوي <Tex c={r`2n^{2}`} />.
            </p>
            <Tex block c={r`y=2(n)^{2}`} />
            <p>حيث يعبّر n عن رقم السوية الرئيسية، مع العلم أن السوية الأخيرة لا تحوي أكثر من ثمانية إلكترونات.</p>
          </Callout>
          <P>تخيّل عمارة سكنية: الطابق الأول (K) فيه غرفتان فقط، وكلما صعدنا زادت الغرف. لكن سكان العمارة (الإلكترونات) يفضّلون الطوابق القريبة من الأرض (النواة): يملؤون الأدنى أولاً.</P>
          <Callout tone="warn" title="اجتهد أن لا تقع في الفخ">
            <p>القانون يعني «اضرب 2 في مربع n»، أي نربّع n أولاً ثم نضرب في 2، وليس (2n)². ولو كان القانون (2n)² لكانت سعة K تساوي 4 لا 2.</p>
          </Callout>
        </div>
      </Card>

      <CapacityLab />
      <CompleteTable />

      <Card>
        <H2 icon={<Layers size={20} />} sub="الصفحتان 6 – 7 من الكتاب">قواعد التوزيع الإلكتروني</H2>
        <Callout tone="book">
          <ol className="list-decimal space-y-1.5 ps-5">
            <li>توزّع إلكترونات الذرّة على سبع سويّات طاقة رئيسية.</li>
            <li>تحوي كل سوية رئيسية عدداً أعظمياً من الإلكترونات y يحدده القانون <Tex c="y=2(n)^{2}" />.</li>
            <li>الإلكترونات تشغل السويّات الأدنى أولاً إلا أن السوية الرئيسية الأخيرة لا تحوي أكثر من ثمانية إلكترونات.</li>
          </ol>
        </Callout>
        <div className="mt-4 space-y-3">
          <Callout tone="method" title="مثال الكتاب: الصوديوم (11 إلكتروناً)">
            <MathBox>
              <Tex block c={r`11-2=9\;\rightarrow\;9-8=1\;\rightarrow\;\text{Na: }K(2),\ L(8),\ M(1)\;\Rightarrow\;2\text{-}8\text{-}1`} />
            </MathBox>
            <p>التحقق: <Tex c={r`2+8+1=11`} /> وهو عدد الإلكترونات (= عدد البروتونات = العدد الذري).</p>
          </Callout>
          <P>**لاحظ الفرق بين عمودين في الجدول:** «السعة العظمى» للسوية M هي 18 (قدرتها النظرية)، بينما «العدد الموجود فعلاً» في ذرة الصوديوم هو 1 فقط. السعة حدّ أعلى، لا عدداً مفروضاً.</P>
        </div>
      </Card>

      <ShellBuilder />
      <Challenge />

      <Callout tone="enrich" title="إثراء: لماذا 2n²؟">
        <p>
          السوية n تحوي <Tex c={r`n^{2}`} /> «مستوىً مدارياً»، ويتسع كل مستوى لإلكترونين فقط (يختلفان في خاصية تسمى «اللف المغزلي»)؛ فالسعة <Tex c={r`2\times n^{2}`} />. وسبب قيد الثمانية في السوية الأخيرة يُشرح في المراحل الأعلى، أما الآن فنعتمد القاعدة كما وردت في الكتاب.
        </p>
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
