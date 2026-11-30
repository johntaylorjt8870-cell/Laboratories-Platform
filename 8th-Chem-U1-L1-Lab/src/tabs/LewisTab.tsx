import { useEffect, useState } from 'react'
import { CircleDot, Eraser, Check, Eye, ArrowLeft } from 'lucide-react'
import { Callout, Card, ElementPicker, H2, Lab, MathBox, Pill, Question, Reveal, type Q } from '@/components/ui'
import { LewisAtom, SIDE_NAMES, referenceSides, validSides, type Sides } from '@/components/Lewis'
import { P, Tex, r } from '@/lib/rich'
import { byZ, distString, distribute, valence } from '@/lib/chem'
import { cn } from '@/utils/cn'

const sum = (s: Sides) => s[0] + s[1] + s[2] + s[3]

function LewisBuilder() {
  const [z, setZ] = useState(7)
  const [sides, setSides] = useState<Sides>([0, 0, 0, 0])
  const [verdict, setVerdict] = useState<null | { ok: boolean; text: string }>(null)
  useEffect(() => {
    setSides([0, 0, 0, 0])
    setVerdict(null)
  }, [z])
  const el = byZ(z)!
  const d = distribute(z)
  const v = valence(z)

  const click = (side: number) => {
    setVerdict(null)
    setSides((s) => {
      const n = [...s] as Sides
      n[side] = (n[side] + 1) % 3
      return n
    })
  }
  const check = () => {
    const t = sum(sides)
    if (t < v) return setVerdict({ ok: false, text: `ما زال ينقصك ${v - t} نقطة: عدد النقاط يجب أن يساوي عدد الإلكترونات السطحية (${v}).` })
    if (t > v) return setVerdict({ ok: false, text: `زدت ${t - v} نقطة عن اللازم. عدد النقاط = عدد الإلكترونات السطحية (${v}).` })
    if (!validSides(sides, v))
      return setVerdict({
        ok: false,
        text: v <= 4 ? 'العدد صحيح لكن الترتيب خاطئ: ضع نقطة واحدة في كل جهة، ولا تُزاوج قبل أن تأخذ الجهات الأربع نقطة.' : 'العدد صحيح لكن الترتيب خاطئ: لكل جهة نقطة واحدة على الأقل أولاً، ثم أكمل الأزواج.',
      })
    setVerdict({ ok: true, text: 'تمثيل لويس صحيح ✓ عدد النقاط مطابق وترتيبها يتبع القاعدة.' })
  }
  const hl = sides.map((x) => x < 2)
  return (
    <Lab title="مختبر لويس: ضع النقاط بنفسك" hint="اضغط على أي جهة لإضافة نقطة (الضغطة الثالثة تفرغها)">
      <ElementPicker value={z} onChange={setZ} />
      <div className="mt-4 grid items-center gap-5 md:grid-cols-[auto_1fr]">
        <div className="mx-auto rounded-3xl border border-leaf-200 bg-gradient-to-b from-white to-leaf-50 p-3">
          <LewisAtom symbol={el.sym} sides={sides} size={230} clickable onSlotClick={click} highlight={hl} />
        </div>
        <div className="space-y-3">
          <div className="rounded-2xl border border-leaf-200 bg-white p-3">
            <div className="mb-1 text-sm font-semibold text-leaf-700">خطوات التفكير (من اليسار إلى اليمين)</div>
            <MathBox>
              <Tex block c={r`Z=${z}\;\rightarrow\;\text{${distString(d)}}\;\rightarrow\;\text{surface electrons}=${v}`} />
            </MathBox>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
              <Pill>المطلوب: <span className="mathfont">{v}</span> نقاط</Pill>
              <Pill tone={sum(sides) === v ? 'leaf' : 'sand'}>وضعتَ: <span className="mathfont">{sum(sides)}</span></Pill>
              <span className="text-xs text-leaf-700">({SIDE_NAMES.map((n, i) => `${n}: ${sides[i]}`).join(' ، ')})</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="btn btn-primary" onClick={check}><Check size={15} /> تحقق</button>
            <button className="btn" onClick={() => { setSides(referenceSides(v)); setVerdict(null) }}><Eye size={15} /> أظهر الترتيب المرجعي</button>
            <button className="btn" onClick={() => { setSides([0, 0, 0, 0]); setVerdict(null) }}><Eraser size={15} /> امسح</button>
          </div>
          {verdict && (
            <div className={cn('anim-fade-up rounded-2xl p-3 text-sm font-semibold leading-[1.9]', verdict.ok ? 'bg-leaf-100 text-leaf-900' : 'bg-clay/10 text-[#7a3a20]')}>{verdict.text}</div>
          )}
          {v === 2 && <p className="text-xs leading-[1.8] text-leaf-700">للعناصر ذات إلكترونين سطحيين يُقبل رسمهما نقطتين متجاورتين أو زوجاً في جهة واحدة (كما يظهر في تمثيل الكتاب للكالسيوم).</p>}
        </div>
      </div>
    </Lab>
  )
}

/* ------------------------------------------------------------ */
const BOOK_ROW = [3, 5, 6, 7, 9].map((z) => byZ(z)!)

function BookTable() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {BOOK_ROW.map((el) => {
        const d = distribute(el.z)
        const v = valence(el.z)
        return (
          <div key={el.z} className="rounded-2xl border border-leaf-200 bg-white p-2 text-center">
            <LewisAtom symbol={el.sym} sides={referenceSides(v)} size={110} />
            <div className="font-semibold text-leaf-900">{el.ar}</div>
            <div className="text-xs text-leaf-700">العدد الذري <Tex c={`${el.z}`} /></div>
            <div className="text-xs text-leaf-700">التوزع <Tex c={r`\text{${distString(d)}}`} /></div>
            <div className="mt-1 text-xs font-semibold text-leaf-800">{v} {v === 1 ? 'نقطة' : 'نقاط'}</div>
          </div>
        )
      })}
    </div>
  )
}

/* ------------------------------------------------------------ */
const ION_ROWS: { z: number; ch: number; label: string }[] = [
  { z: 11, ch: 1, label: 'Na → Na⁺' },
  { z: 12, ch: 2, label: 'Mg → Mg²⁺' },
  { z: 17, ch: -1, label: 'Cl → Cl⁻' },
  { z: 8, ch: -2, label: 'O → O²⁻' },
]

function IonLewis() {
  const [i, setI] = useState(0)
  const row = ION_ROWS[i]
  const el = byZ(row.z)!
  const v = valence(row.z)
  const afterDots: Sides = row.ch > 0 ? [0, 0, 0, 0] : [2, 2, 2, 2]
  const mag = Math.abs(row.ch)
  const chText = (mag > 1 ? String(mag) : '') + (row.ch > 0 ? '+' : '−')
  return (
    <Lab title="تمثيل لويس للأيونات (إثراء)" hint="بعد الفقد أو الاكتساب تصبح السوية الأخيرة ممتلئة">
      <div className="mb-3 flex flex-wrap justify-center gap-2" role="radiogroup" aria-label="اختيار الأيون">
        {ION_ROWS.map((x, k) => (
          <button key={x.label} role="radio" aria-checked={k === i} className={cn('btn mathfont', k === i && 'btn-active')} onClick={() => setI(k)}>
            {x.label}
          </button>
        ))}
      </div>
      <div dir="ltr" className="flex flex-wrap items-center justify-center gap-4">
        <div className="text-center">
          <LewisAtom symbol={el.sym} sides={referenceSides(v)} size={170} />
          <Tex c={r`\text{${distString(distribute(row.z))}}`} />
        </div>
        <div className="flex flex-col items-center text-leaf-600">
          <ArrowLeft size={34} className="rotate-180" />
          <span className="text-xs" dir="rtl">{row.ch > 0 ? `يفقد ${mag}` : `يكتسب ${mag}`}</span>
        </div>
        <div className="text-center">
          <LewisAtom symbol={el.sym} sides={afterDots} size={170} bracketCharge={chText} />
          <Tex c={r`\text{${distString(distribute(row.z - row.ch))}}`} />
        </div>
      </div>
      <Callout tone="explain" title="لاحظ">
        <p>
          {row.ch > 0
            ? 'عندما تفقد الذرة إلكترونات سطحها «تختفي» سويتها الأخيرة، فتصبح السوية السابقة (الممتلئة بثمانية أو إلكترونين) هي السطح؛ لذلك يُرسم الأيون الموجب بين قوسين بلا نقاط.'
            : 'عندما تكتسب الذرة إلكترونات يكتمل سطحها بثمانية، فيُرسم الأيون السالب بين قوسين وحوله ثماني نقاط، مع كتابة الشحنة خارج القوسين.'}
        </p>
      </Callout>
    </Lab>
  )
}

/* ------------------------------------------------------------ */
function BondPreview() {
  const rows = [
    { z: 6, mol: r`\ce{CH4}`, n: 4 },
    { z: 7, mol: r`\ce{NH3}`, n: 3 },
    { z: 8, mol: r`\ce{H2O}`, n: 2 },
    { z: 9, mol: r`\ce{HF}`, n: 1 },
  ]
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {rows.map((x) => {
        const el = byZ(x.z)!
        return (
          <div key={x.z} className="rounded-2xl border border-sand-200 bg-white p-2 text-center">
            <LewisAtom symbol={el.sym} sides={referenceSides(valence(x.z))} size={100} />
            <div className="text-xs text-leaf-800">النقاط المفردة: <span className="mathfont font-bold">{x.n}</span></div>
            <div className="mt-1"><Tex c={x.mol} /></div>
          </div>
        )
      })}
    </div>
  )
}

const QS: Q[] = [
  {
    q: 'ماذا نكتب في تمثيل لويس حول رمز الذرة؟',
    options: ['كل إلكترونات الذرة', 'الإلكترونات السطحية فقط', 'البروتونات', 'النيوترونات'],
    answer: 1,
    why: 'الكتاب: «نكتبُ رمز الذرّة محاطة بالإلكترونات السّطحية فقط».',
  },
  {
    q: 'كم نقطة في تمثيل لويس لذرة الكربون (2-4)؟ وكيف تُوزّع؟',
    options: ['نقطتان مزدوجتان في جهتين', 'أربع نقاط مفردة في الجهات الأربع', 'ست نقاط', 'نقطة واحدة'],
    answer: 1,
    why: 'للكربون أربعة إلكترونات سطحية؛ نضع نقطة في كل جهة قبل أن نزاوج.',
  },
  {
    q: 'تمثيل لويس للنيتروجين (2-5) هو:',
    options: ['زوج واحد وثلاث نقاط مفردة', 'خمسة أزواج', 'ثلاثة أزواج ونقطتان', 'خمس نقاط مفردة في ثلاث جهات'],
    answer: 0,
    why: 'خمسة إلكترونات سطحية: أولاً أربع نقاط مفردة (واحدة في كل جهة)، والخامسة تُزاوج مع إحداها: زوج + ثلاث مفردات.',
  },
  {
    q: 'كم نقطة في تمثيل لويس للأرغون ($Z=18$)؟',
    options: ['2', '6', '8', '18'],
    answer: 2,
    why: r`التوزع $2\text{-}8\text{-}8$ والسوية الأخيرة فيها 8، فنرسم ثماني نقاط: زوج في كل جهة.`,
  },
]

export default function LewisTab() {
  return (
    <div className="space-y-6">
      <Card>
        <H2 icon={<CircleDot size={20} />} sub="الصفحة 9 من الكتاب">تمثيل لويس للذرّات</H2>
        <div className="space-y-4">
          <Callout tone="book" title="تمثيل لويس">
            <p>اقترح لويس تمثيلًا مبسّطًا للذرات بحيث نكتبُ رمز الذرّة محاطة بالإلكترونات السّطحية فقط ويشار لها بنقاط أو حرف X صغير. مثال: ذرة الكالسيوم Ca نكتبها وفق لويس بالشكل <Tex c={r`\overset{\cdot\cdot}{\mathrm{Ca}}`} /> لأنها تحوي إلكترونين سطحيين.</p>
          </Callout>
          <P>**لماذا الإلكترونات السطحية وحدها؟** لأن الإلكترونات القريبة من النواة محتجزة بقوة، ولا تُفقد ولا تُشارك في التفاعلات العادية. أما إلكترونات السوية الأخيرة فهي الأبعد والأقل ارتباطاً، وهي التي تُكسب أو تُفقد أو تُشارك. لذلك يكفي رسمها لوصف سلوك الذرة الكيميائي.</P>
          <Callout tone="method" title="قاعدة الترتيب">
            <ol className="list-decimal space-y-1 ps-5">
              <li>وزّع إلكترونات الذرة على السويات واعدّ إلكترونات السوية الأخيرة.</li>
              <li>ضع نقطة واحدة في كل جهة من الجهات الأربع (أعلى، يمين، أسفل، يسار).</li>
              <li>إذا بقيت إلكترونات فزاوِجها مع النقاط المفردة، نقطة إضافية لكل جهة، حتى 8 كحد أقصى.</li>
            </ol>
          </Callout>
        </div>
      </Card>

      <Card>
        <H2 sub="جدول الكتاب: الليثيوم والبورون والكربون والنيتروجين والفلور">جدول لويس</H2>
        <BookTable />
        <p className="mt-3 text-sm leading-[1.9] text-leaf-700">
          الكتاب يطلب من الطالب إكمال العمودين الفارغين (النيتروجين والفلور): النيتروجين 2-5 فله خمس نقاط (زوج وثلاث مفردات)، والفلور 2-7 فله سبع نقاط (ثلاثة أزواج ومفردة).
        </p>
      </Card>

      <LewisBuilder />

      <Card>
        <H2 sub="الصفحة 10 من الكتاب">نشاط: الألمنيوم والمغنزيوم والأكسجين</H2>
        <Callout tone="book">
          <p>لدينا الذرّات: <Tex c={r`{}_{13}\mathrm{Al}`} />، <Tex c={r`{}_{12}\mathrm{Mg}`} />، <Tex c={r`{}_{8}\mathrm{O}`} />. ما عدد الإلكترونات السطحية في كلّ منها؟ أكتب تمثيل لويس للذرات السابقة.</p>
        </Callout>
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          {[13, 12, 8].map((z) => {
            const el = byZ(z)!
            const d = distribute(z)
            return (
              <div key={z} className="rounded-2xl border border-leaf-200 bg-white p-3 text-center">
                <div className="mb-2 font-semibold">{el.ar} <span className="mathfont">({el.sym}, Z={z})</span></div>
                <Reveal label="أظهر الحل">
                  <div className="space-y-1">
                    <LewisAtom symbol={el.sym} sides={referenceSides(valence(z))} size={120} />
                    <div className="text-sm">التوزع <Tex c={r`\text{${distString(d)}}`} /> ← <strong>{valence(z)}</strong> إلكترونات سطحية</div>
                  </div>
                </Reveal>
              </div>
            )
          })}
        </div>
      </Card>

      <IonLewis />

      <Card>
        <H2 icon={<CircleDot size={20} />} sub="إثراء: كيف يتنبأ لويس بالروابط؟">النقاط المفردة = عدد الروابط المحتملة</H2>
        <P>النقاط **المفردة** في تمثيل لويس هي الإلكترونات «الجاهزة» للمشاركة مع ذرات أخرى. كلما زادت المفردات زادت الروابط التي تستطيع الذرة تكوينها. هذه فكرة ستفتح لك الدرس القادم (الروابط الكيميائية).</P>
        <div className="mt-3"><BondPreview /></div>
      </Card>

      <Card>
        <H2 sub="الصفحة 12، السؤال الثالث">اكتب التوزع الإلكتروني ثم تمثيل لويس لكل من: C ، He ، Ar ، O</H2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {[6, 2, 18, 8].map((z) => {
            const el = byZ(z)!
            return (
              <div key={z} className="rounded-2xl border border-leaf-200 bg-white p-3 text-center">
                <div className="mathfont mb-2 text-lg font-bold">{el.sym} <span className="text-sm font-normal text-leaf-600">Z={z}</span></div>
                <Reveal label="الجواب">
                  <div>
                    <LewisAtom symbol={el.sym} sides={referenceSides(valence(z))} size={110} />
                    <Tex c={r`\text{${distString(distribute(z))}}`} />
                  </div>
                </Reveal>
              </div>
            )
          })}
        </div>
        <p className="mt-3 text-xs text-leaf-700">ملاحظة: الهيليوم له إلكترونان فقط (السوية K ممتلئة)، فيُرسم بنقطتين.</p>
      </Card>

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
