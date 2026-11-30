import { useMemo, useState } from 'react'
import { Trophy, RotateCcw, ArrowLeft, Award } from 'lucide-react'
import { Card, H2, Question, type Q } from '@/components/ui'
import { r } from '@/lib/rich'
import { shuffle } from '@/lib/chem'
import { cn } from '@/utils/cn'

const TF = ['صحيحة', 'خاطئة']

const BANK: Q[] = [
  { topic: 'طومسون', q: 'العبارة: «الإلكترون جسيم سالب الشحنة وليس له كتلة».', options: TF, answer: 1, why: 'للإلكترون كتلة صغيرة جداً تساوي تقريباً 1/1860 من كتلة نواة الهيدروجين؛ الصغر لا يعني العدم.' },
  { topic: 'طومسون', q: 'وفق نموذج طومسون، الذرة:', options: ['نواة صغيرة وإلكترونات تدور حولها', 'كرة موجبة متجانسة تتوزع داخلها إلكترونات سالبة', 'إلكترونات في سويات طاقة', 'جسيم متعادل لا يحوي شحنات'], answer: 1, why: 'هذا نص الكتاب لنموذج طومسون: كرة موجبة متجانسة والإلكترونات السالبة موزعة داخلها بحيث تكون الذرة متعادلة.' },
  { topic: 'رذرفورد', q: 'ما الذي دلّ عليه نفاذ معظم جسيمات ألفا من صفيحة الذهب دون انحراف؟', options: ['أن الذرة صلبة', 'أن معظم حجم الذرة فراغ', 'أن النواة سالبة', 'أن الإلكترونات ثقيلة'], answer: 1, why: 'لو كانت الذرة ممتلئة لانحرفت الجسيمات؛ نفاذها دلّ على أن معظم حجم الذرة فراغ.' },
  { topic: 'رذرفورد', q: 'سمّى رذرفورد الجزء الموجب الذي يمثل معظم كتلة الذرة:', options: ['الإلكترون', 'النواة', 'السوية', 'الأيون'], answer: 1, why: 'استنتج من الارتداد والانحراف وجود جزء موجب يمثل معظم كتلة الذرة وسمّاه النواة.' },
  { topic: 'بور', q: 'وفق بور، تصدر الذرة ضوءاً عندما:', options: ['يقفز الإلكترون من سوية أدنى إلى أعلى', 'يقفز الإلكترون من سوية أعلى إلى أدنى', 'تفقد الذرة بروتوناً', 'تتحرك الذرة بسرعة'], answer: 1, why: 'عند الهبوط من سوية طاقة أعلى إلى أدنى تصدر الذرة طاقة محددة على شكل ضوء.' },
  { topic: 'السويات', q: r`ما العدد الأعظمي للإلكترونات في السوية الرابعة $N$؟`, options: [r`$8$`, r`$16$`, r`$32$`, r`$64$`], answer: 2, why: r`$y=2\times(4)^{2}=2\times 16=32$.` },
  { topic: 'التوزيع', q: r`التوزع الإلكتروني لذرة الألمنيوم ($Z=13$):`, options: [r`$2\text{-}8\text{-}3$`, r`$2\text{-}11$`, r`$2\text{-}8\text{-}2\text{-}1$`, r`$13$`], answer: 0, why: r`$13-2=11\rightarrow 11-8=3$ فتوضع 3 في السوية M.` },
  { topic: 'التوزيع', q: r`التوزع الإلكتروني لذرة الكالسيوم ($Z=20$):`, options: [r`$2\text{-}8\text{-}10$`, r`$2\text{-}8\text{-}8\text{-}2$`, r`$2\text{-}18$`, r`$2\text{-}8\text{-}2\text{-}8$`], answer: 1, why: r`السوية الأخيرة لا تحوي أكثر من 8، فبعد $2\text{-}8\text{-}8$ يبقى إلكترونان يذهبان إلى N.` },
  { topic: 'العدد الذري', q: r`كم نيوتروناً في ذرة الفوسفور $\ce{^{31}_{15}P}$؟`, options: [r`$15$`, r`$16$`, r`$31$`, r`$46$`], answer: 1, why: r`$N=A-Z=31-15=16$.` },
  { topic: 'العنصر', q: 'ما الذي يحدد أن الذرة تنتمي إلى عنصر معين؟', options: ['عدد النيوترونات', 'عدد الإلكترونات في السوية الأخيرة', 'عدد البروتونات (العدد الذري)', 'العدد الكتلي'], answer: 2, why: 'العدد الذري (عدد البروتونات) هو هوية العنصر.' },
  { topic: 'الأيونات', q: r`كم إلكتروناً في أيون المغنزيوم $\ce{Mg^{2+}}$؟ ($Z=12$)`, options: [r`$12$`, r`$14$`, r`$10$`, r`$2$`], answer: 2, why: r`فقد إلكترونين: $12-2=10$. الشحنة $(+12)+(-10)=+2$.` },
  { topic: 'الأيونات', q: r`التوزع الإلكتروني لأيون الكلور $\ce{Cl-}$ ($Z=17$):`, options: [r`$2\text{-}8\text{-}7$`, r`$2\text{-}8\text{-}8$`, r`$2\text{-}8$`, r`$2\text{-}8\text{-}6$`], answer: 1, why: r`اكتسب إلكتروناً فصار 18 إلكتروناً بتوزع $2\text{-}8\text{-}8$ (قاعدة الثمانية).` },
  { topic: 'الثمانية', q: r`لماذا تفقد ذرة الصوديوم ($2\text{-}8\text{-}1$) إلكتروناً ولا تكتسب سبعة؟`, options: ['لأن الفقد يعطيها 2-8 أي ثمانية في السوية الأخيرة بأقل تغيير', 'لأن الصوديوم لا يحب الإلكترونات', 'لأن الإلكترون الأخير ثقيل', 'لأن الصوديوم غاز نبيل'], answer: 0, why: 'فقد إلكترون واحد أسهل من اكتساب سبعة، وبعده يصبح التوزع 2-8 بثمانية في السوية الأخيرة.' },
  { topic: 'لويس', q: r`كم نقطة في تمثيل لويس لذرة الكبريت ($Z=16$)؟`, options: [r`$2$`, r`$4$`, r`$6$`, r`$8$`], answer: 2, why: r`التوزع $2\text{-}8\text{-}6$ والسوية الأخيرة فيها 6 إلكترونات.` },
  { topic: 'لويس', q: 'أي ترتيب صحيح لنقاط لويس لذرة النيتروجين (5 إلكترونات سطحية)؟', options: ['خمس نقاط في جهة واحدة', 'زوج واحد وثلاث نقاط مفردة', 'نقطتان مزدوجتان ونقطة', 'خمسة أزواج'], answer: 1, why: 'نضع نقطة في كل جهة (4 نقاط)، والخامسة تزاوج إحداها: زوج + ثلاث مفردات.' },
  { topic: 'النظائر', q: r`كم نيوتروناً في $\ce{^{17}_{8}O}$؟`, options: [r`$8$`, r`$9$`, r`$17$`, r`$25$`], answer: 1, why: r`$N=17-8=9$.` },
  { topic: 'النظائر', q: 'العبارة: «تختلف النظائر في خواصها الكيميائية لأن عدد إلكتروناتها مختلف».', options: TF, answer: 1, why: 'النظائر تتماثل في العدد الذري، فعدد إلكتروناتها واحد، لذلك تتماثل كيميائياً؛ وتختلف فيزيائياً بسبب اختلاف العدد الكتلي.' },
  { topic: 'النظائر والأيونات', q: r`ما العلاقة بين $\ce{K}$ و $\ce{K+}$؟`, options: ['نظيران', 'ذرة وأيونها (يختلفان بعدد الإلكترونات)', 'عنصران مختلفان', 'مركبان'], answer: 1, why: 'البوتاسيوم فقد إلكتروناً فصار K⁺. عدد البروتونات والنيوترونات ثابت، فهما ليسا نظيرين.' },
  { topic: 'الأيونات', q: r`ما شحنة أيون الأكسجين الذي توزعه $2\text{-}8$؟ (الأكسجين $Z=8$)`, options: [r`$1+$`, r`$2+$`, r`$1-$`, r`$2-$`], answer: 3, why: r`عدد الإلكترونات 10 وعدد البروتونات 8: $(+8)+(-10)=-2$ فالشحنة $2-$.` },
]

function Gauge({ pct }: { pct: number }) {
  const R = 54
  const C = 2 * Math.PI * R
  return (
    <svg viewBox="0 0 140 140" width="150" height="150" role="img" aria-label={`النتيجة ${Math.round(pct)}%`}>
      <circle cx="70" cy="70" r={R} fill="none" stroke="#e3f0e6" strokeWidth="12" />
      <circle cx="70" cy="70" r={R} fill="none" stroke={pct >= 80 ? '#3a7350' : pct >= 50 ? '#b99a4f' : '#d9825b'} strokeWidth="12" strokeLinecap="round" strokeDasharray={`${(C * pct) / 100} ${C}`} transform="rotate(-90 70 70)" style={{ transition: 'stroke-dasharray 1s ease' }} />
      <text x="70" y="78" textAnchor="middle" fontSize="28" fontWeight="700" fill="#1f3b2c" style={{ fontFamily: 'KaTeX_Main, serif' }}>{Math.round(pct)}%</text>
    </svg>
  )
}

export default function QuizTab() {
  const [round, setRound] = useState(0)
  const items = useMemo(() => shuffle(BANK), [round])
  const [idx, setIdx] = useState(0)
  const [answered, setAnswered] = useState(false)
  const [results, setResults] = useState<boolean[]>([])
  const [started, setStarted] = useState(false)
  const [finished, setFinished] = useState(false)

  const score = results.filter(Boolean).length
  const pct = (score / items.length) * 100

  const restart = () => {
    setRound((x) => x + 1)
    setIdx(0)
    setAnswered(false)
    setResults([])
    setFinished(false)
    setStarted(true)
  }

  const weak = useMemo(() => {
    const m: Record<string, number> = {}
    results.forEach((ok, i) => {
      if (!ok) m[items[i].topic ?? ''] = (m[items[i].topic ?? ''] ?? 0) + 1
    })
    return Object.keys(m)
  }, [results, items])

  const level = pct >= 90 ? 'كيميائي بارع' : pct >= 75 ? 'مستكشف متمكّن' : pct >= 50 ? 'متدرّب واعد' : 'في بداية الطريق'

  if (!started) {
    return (
      <div className="space-y-6">
        <Card className="text-center">
          <div className="mx-auto mb-3 grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-leaf-400 to-leaf-700 text-white shadow-lg"><Trophy size={30} /></div>
          <H2 sub={`${BANK.length} سؤالاً تغطي الأهداف الثمانية للدرس — تتبدّل بالترتيب في كل مرة`}>الاختبار الشامل للدرس</H2>
          <p className="mx-auto mb-4 max-w-xl text-leaf-800">تظهر الإجابة والشرح بعد كل سؤال مباشرة. في النهاية ستعرف مستواك والمحاور التي تحتاج مراجعتها.</p>
          <button className="btn btn-primary !px-6 !py-2.5 !text-base" onClick={() => setStarted(true)}>ابدأ الاختبار <ArrowLeft size={18} /></button>
        </Card>
      </div>
    )
  }

  if (finished) {
    return (
      <Card className="text-center">
        <div className="anim-pop mx-auto flex max-w-md flex-col items-center gap-3">
          <Gauge pct={pct} />
          <div className="inline-flex items-center gap-2 rounded-full bg-leaf-700 px-4 py-1.5 font-bold text-white"><Award size={18} />{level}</div>
          <div className="text-lg text-leaf-900">أجبت بشكل صحيح عن <span className="mathfont font-bold">{score}</span> من <span className="mathfont font-bold">{items.length}</span></div>
          {weak.length > 0 ? (
            <div className="rounded-2xl bg-sand-50 p-3 text-sm leading-[1.9] text-leaf-800 ring-1 ring-sand-200">
              محاور تحتاج مراجعة: <strong>{weak.join(' ، ')}</strong>. عُد إلى التبويب المناسب وجرّب المختبر قبل إعادة الاختبار.
            </div>
          ) : (
            <div className="rounded-2xl bg-leaf-100 p-3 text-sm text-leaf-900">إجابات كاملة! أنت جاهز للدرس التالي: الروابط الكيميائية.</div>
          )}
          <button className="btn btn-primary" onClick={restart}><RotateCcw size={15} /> أعد الاختبار بترتيب جديد</button>
        </div>
      </Card>
    )
  }

  const cur = items[idx]
  return (
    <div className="space-y-4">
      <Card>
        <div className="mb-3 flex items-center justify-between gap-3">
          <div className="text-sm font-semibold text-leaf-800">السؤال <span className="mathfont">{idx + 1}</span> من <span className="mathfont">{items.length}</span> · <span className="rounded-full bg-leaf-100 px-2 py-0.5 text-xs">{cur.topic}</span></div>
          <div className="text-sm text-leaf-700">الصحيح حتى الآن: <span className="mathfont font-bold">{score}</span></div>
        </div>
        <div className="mb-4 flex gap-1" dir="ltr" aria-hidden>
          {items.map((_, i) => (
            <i key={i} className={cn('h-2 flex-1 rounded-full', i < results.length ? (results[i] ? 'bg-leaf-500' : 'bg-clay') : i === idx ? 'bg-leaf-300' : 'bg-leaf-100')} />
          ))}
        </div>
        <Question
          key={`${round}-${idx}`}
          item={cur}
          noRetry
          onResult={(ok) => {
            setAnswered(true)
            setResults((rs) => (rs.length === idx ? [...rs, ok] : rs))
          }}
        />
        <div className="mt-4 flex justify-end">
          <button
            className="btn btn-primary"
            disabled={!answered}
            onClick={() => {
              setAnswered(false)
              if (idx + 1 < items.length) setIdx(idx + 1)
              else setFinished(true)
            }}
          >
            {idx + 1 < items.length ? 'السؤال التالي' : 'عرض النتيجة'} <ArrowLeft size={16} />
          </button>
        </div>
      </Card>
    </div>
  )
}
