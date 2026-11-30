import { useState, type ReactNode } from 'react'
import { Map as MapIcon, ArrowDown, Check, Sigma, BookMarked } from 'lucide-react'
import { Callout, Card, H2 } from '@/components/ui'
import { P, Tex, r } from '@/lib/rich'
import { cn } from '@/utils/cn'

/* ---- tiny model icons ---- */
const ModelIcon = ({ kind }: { kind: 'dalton' | 'thomson' | 'rutherford' | 'bohr' | 'cloud' }) => (
  <svg viewBox="0 0 80 80" width="76" height="76" aria-hidden>
    {kind === 'dalton' && (
      <>
        <defs><radialGradient id="dal" cx="35%" cy="30%"><stop offset="0" stopColor="#f5f5f5" /><stop offset="1" stopColor="#8794a1" /></radialGradient></defs>
        <circle cx="40" cy="40" r="26" fill="url(#dal)" stroke="#566370" />
      </>
    )}
    {kind === 'thomson' && (
      <>
        <circle cx="40" cy="40" r="28" fill="#ffe8e0" stroke="#e9967f" strokeWidth="2" />
        {[[28, 30], [46, 26], [52, 44], [34, 50], [24, 44], [42, 38], [38, 58]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.4" fill="#3b82b8" />)}
      </>
    )}
    {kind === 'rutherford' && (
      <>
        <circle cx="40" cy="40" r="5" fill="#d9644a" />
        <circle cx="40" cy="40" r="28" fill="none" stroke="#9dc8a8" strokeDasharray="3 4" />
        <circle cx="62" cy="30" r="3.4" fill="#3b82b8" /><circle cx="22" cy="52" r="3.4" fill="#3b82b8" /><circle cx="48" cy="67" r="3.4" fill="#3b82b8" />
      </>
    )}
    {kind === 'bohr' && (
      <>
        <circle cx="40" cy="40" r="5" fill="#d9644a" />
        {[13, 22, 31].map((rr) => <circle key={rr} cx="40" cy="40" r={rr} fill="none" stroke="#6fab82" strokeWidth="1.4" />)}
        <circle cx="53" cy="40" r="3" fill="#3b82b8" /><circle cx="40" cy="18" r="3" fill="#3b82b8" /><circle cx="26" cy="54" r="3" fill="#3b82b8" />
      </>
    )}
    {kind === 'cloud' && (
      <>
        <defs><radialGradient id="cl"><stop offset="0" stopColor="#3b82b8" stopOpacity="0.65" /><stop offset="1" stopColor="#3b82b8" stopOpacity="0" /></radialGradient></defs>
        <circle cx="40" cy="40" r="30" fill="url(#cl)" />
        <circle cx="40" cy="40" r="4" fill="#d9644a" />
      </>
    )}
  </svg>
)

const TIMELINE = [
  { y: '1803', name: 'دالتون', idea: 'الذرة كرة صلبة صغيرة لا تتجزأ.', kind: 'dalton' as const, badge: 'إثراء' },
  { y: '1897', name: 'طومسون', idea: 'اكتشف الإلكترون، وتصوّر الذرة كرة موجبة تتوزع فيها الإلكترونات.', kind: 'thomson' as const, badge: 'الكتاب' },
  { y: '1911', name: 'رذرفورد', idea: 'نواة موجبة صغيرة تحمل معظم الكتلة، ومعظم حجم الذرة فراغ.', kind: 'rutherford' as const, badge: 'الكتاب' },
  { y: '1913', name: 'بور', idea: 'إلكترونات في سويات طاقة محددة؛ قفزها يمتص الضوء أو يصدره.', kind: 'bohr' as const, badge: 'الكتاب' },
  { y: '1926', name: 'النموذج الحديث', idea: 'الإلكترون يوصف بسحابة احتمالات لا بمسار ثابت (يُدرس لاحقاً).', kind: 'cloud' as const, badge: 'إثراء' },
]

const CHAIN = [
  ['بنية الذرة', 'نواة + إلكترونات'],
  ['السويات والتوزيع', 'y = 2n² ، الأخيرة ≤ 8'],
  ['العدد الذري والكتلي', 'هوية العنصر والنظائر'],
  ['قاعدة الثمانية', 'سبب النشاط الكيميائي'],
  ['الأيونات', 'فقد واكتساب الإلكترونات'],
  ['تمثيل لويس', 'رسم الإلكترونات السطحية'],
]

const FORMULAS: { t: string; c: string; n: string }[] = [
  { t: 'السعة العظمى للسوية', c: r`y=2\times(n)^{2}`, n: 'نربّع n أولاً ثم نضرب في 2' },
  { t: 'العدد الكتلي', c: r`A=Z+N`, n: 'بروتونات + نيوترونات' },
  { t: 'عدد النيوترونات', c: r`N=A-Z`, n: 'تُستخدم في جداول النظائر' },
  { t: 'الشحنة', c: r`q=p-e`, n: 'بروتونات − إلكترونات' },
  { t: 'الذرة المتعادلة', c: r`p=e=Z`, n: 'عدد الإلكترونات = العدد الذري' },
  { t: 'طاقة سوية الهيدروجين (إثراء)', c: r`E_n=-\dfrac{13.6}{n^{2}}\ \text{eV}`, n: 'تفسّر طيف الانبعاث' },
]

const GLOSSARY: [string, string][] = [
  ['النواة', 'الجزء المركزي الموجب في الذرة، وتتركز فيه معظم كتلتها.'],
  ['الإلكترونات', 'جسيمات سالبة الشحنة توجد حول النواة، كتلة كل منها ≈ 1/1860 من كتلة نواة الهيدروجين.'],
  ['النظائر', 'ذرات العنصر الواحد المتفقة في العدد الذري والمختلفة في العدد الكتلي.'],
  ['السويات الرئيسية', 'سبع سويات طاقة (K…Q) توجد فيها الإلكترونات حول النواة.'],
  ['قاعدة الثمانية', 'سعي الذرة إلى ثمانية إلكترونات في سويتها الأخيرة (إلكترونان للهيدروجين).'],
  ['النشاط الكيميائي', 'قابلية الذرة لاكتساب الإلكترونات أو فقدها للوصول إلى الاستقرار.'],
  ['الأيون', 'ذرة فقدت أو اكتسبت إلكتروناً أو أكثر فأصبحت مشحونة.'],
  ['العنصر', 'ذرات لها العدد الذري نفسه (صياغة المختبر).'],
]

function Flip({ term, meaning }: { term: string; meaning: ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <button
      onClick={() => setOpen(!open)}
      aria-pressed={open}
      className={cn('group relative min-h-[110px] rounded-2xl border p-3 text-start transition-all duration-300', open ? 'border-leaf-500 bg-leaf-100' : 'border-leaf-200 bg-white hover:-translate-y-0.5 hover:shadow-md')}
    >
      <div className="mb-1 flex items-center justify-between">
        <span className="font-bold text-leaf-900">{term}</span>
        <span className="text-[0.7rem] text-leaf-500">{open ? 'إخفاء' : 'اضغط'}</span>
      </div>
      {open ? <p className="anim-fade-up text-sm leading-[1.85] text-leaf-800">{meaning}</p> : <p className="text-sm text-leaf-500">ما معنى «{term}»؟ فكّر ثم اضغط.</p>}
    </button>
  )
}

const TAB_LIST = [
  ['thomson', 'الإلكترون وطومسون'],
  ['rutherford', 'تجربة رذرفورد'],
  ['bohr', 'نموذج بور'],
  ['levels', 'السويات والتوزيع'],
  ['element', 'العدد الذري والعنصر'],
  ['ions', 'الثمانية والأيونات'],
  ['lewis', 'تمثيل لويس'],
  ['isotopes', 'النظائر'],
  ['quiz', 'الاختبار الشامل'],
]

export default function SummaryTab({ go, visited }: { go: (id: string) => void; visited: Set<string> }) {
  const count = TAB_LIST.filter(([id]) => visited.has(id)).length
  return (
    <div className="space-y-6">
      <Card>
        <H2 icon={<MapIcon size={20} />} sub="قصة واحدة لا عشر قصص">من النموذج الذري إلى النظائر</H2>
        <P>حاول العلماء تفسير ما لا يُرى، فبنوا نموذجاً، ثم اصطدم بالتجربة، فعدّلوه. النموذج الأول جعل الشحنة الموجبة منتشرة، فجاءت تجربة رذرفورد لتدلّ على نواة صغيرة كثيفة. ثم رتّب بور الإلكترونات في سويات طاقة، فصار تفسير الضوء الصادر عن الذرات ممكناً. ومن ترتيب الإلكترونات نفسه خرجت بقية الدرس: عدد ذري يحدد الهوية، وعدد كتلي يحدد النظائر، وقاعدة ثمانية تفسر الأيونات والنشاط الكيميائي، وتمثيل لويس يختصر كل ذلك.</P>
        <div className="mt-5 grid gap-3 md:grid-cols-5">
          {TIMELINE.map((t, i) => (
            <div key={t.y} className="relative rounded-2xl border border-leaf-200 bg-white p-3 text-center">
              <span className="mathfont absolute -top-2.5 start-3 rounded-full bg-leaf-700 px-2 py-0.5 text-xs font-bold text-white">{t.y}</span>
              <span className={cn('absolute -top-2.5 end-3 rounded-full px-2 py-0.5 text-[0.65rem] font-semibold', t.badge === 'الكتاب' ? 'bg-leaf-100 text-leaf-700' : 'bg-sand-100 text-sand-700')}>{t.badge}</span>
              <div className="mx-auto mt-1 w-fit"><ModelIcon kind={t.kind} /></div>
              <div className="font-bold text-leaf-900">{t.name}</div>
              <p className="mt-1 text-[0.8rem] leading-[1.75] text-leaf-800">{t.idea}</p>
              {i < TIMELINE.length - 1 && <span className="absolute -bottom-3 start-1/2 z-10 -translate-x-1/2 text-leaf-400 md:hidden"><ArrowDown size={18} /></span>}
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <H2 sub="كل مفهوم يعتمد على الذي قبله">خريطة المفاهيم</H2>
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CHAIN.map(([a, b], i) => (
            <li key={a} className="flex items-center gap-3 rounded-2xl border border-leaf-200 bg-gradient-to-l from-leaf-50 to-white p-3">
              <span className="mathfont grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-leaf-700 text-lg font-bold text-white">{i + 1}</span>
              <div>
                <div className="font-bold text-leaf-900">{a}</div>
                <div className="text-sm text-leaf-700">{b}</div>
              </div>
            </li>
          ))}
          <li className="flex items-center gap-3 rounded-2xl border border-leaf-200 bg-gradient-to-l from-leaf-50 to-white p-3">
            <span className="mathfont grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-leaf-700 text-lg font-bold text-white">7</span>
            <div><div className="font-bold text-leaf-900">النظائر</div><div className="text-sm text-leaf-700">نفس Z وأعداد كتلية مختلفة</div></div>
          </li>
        </ol>
      </Card>

      <Card>
        <H2 icon={<Sigma size={20} />} sub="بطاقة المراجعة السريعة">القوانين والعلاقات</H2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {FORMULAS.map((f) => (
            <div key={f.t} className="rounded-2xl border border-leaf-200 bg-white p-3 text-center">
              <div className="mb-1 text-sm font-semibold text-leaf-700">{f.t}</div>
              <div className="rounded-xl bg-leaf-50 py-1"><Tex block c={f.c} /></div>
              <div className="mt-1 text-xs text-leaf-600">{f.n}</div>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <H2 icon={<BookMarked size={20} />} sub="اضغط كل بطاقة بعد أن تحاول تعريف المصطلح بنفسك">معجم الدرس</H2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {GLOSSARY.map(([t, m]) => (
            <Flip key={t} term={t} meaning={m} />
          ))}
        </div>
      </Card>

      <Card>
        <H2 sub={`أنجزت ${count} من ${TAB_LIST.length} محطات`}>رحلة تقدّمك في المختبر</H2>
        <div className="mb-4 h-3 overflow-hidden rounded-full bg-leaf-100" dir="ltr">
          <div className="h-full rounded-full bg-gradient-to-r from-leaf-400 to-leaf-700 transition-all duration-700" style={{ width: `${(count / TAB_LIST.length) * 100}%` }} />
        </div>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {TAB_LIST.map(([id, label]) => {
            const done = visited.has(id)
            return (
              <button key={id} onClick={() => go(id)} className={cn('flex items-center gap-2 rounded-xl border px-3 py-2 text-start text-sm font-medium transition hover:-translate-y-0.5', done ? 'border-leaf-400 bg-leaf-100 text-leaf-900' : 'border-leaf-200 bg-white text-leaf-700')}>
                <span className={cn('grid h-6 w-6 place-items-center rounded-full', done ? 'bg-leaf-600 text-white' : 'bg-leaf-100 text-leaf-400')}><Check size={14} /></span>
                {label}
              </button>
            )
          })}
        </div>
      </Card>

      <Callout tone="think" title="للتأمل">
        <p>أغلب ما تعلّمناه اليوم وصف لما يحدث في الذرة بنماذج بسيطة. لو كان عليك أن تقنع صديقاً بأن الذرة «فراغ في معظمها» بدليل تجريبي واحد، فماذا ستقول له؟ جرّب أن تشرحها بصوت عالٍ — إذا استطعت فقد فهمت الدرس.</p>
      </Callout>
    </div>
  )
}
