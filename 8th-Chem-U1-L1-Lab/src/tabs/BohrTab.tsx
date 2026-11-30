import { useMemo, useState } from 'react'
import { Orbit, Flame, ArrowDown, ArrowUp } from 'lucide-react'
import { Callout, Card, H2, Lab, MathBox, Pill, Question, type Q } from '@/components/ui'
import { P, Tex, r } from '@/lib/rich'
import { wavelengthToColor } from '@/lib/chem'
import { cn } from '@/utils/cn'

const E: Record<number, number> = { 1: -13.6, 2: -3.4, 3: -1.51, 4: -0.85, 5: -0.54, 6: -0.38 }
const SHELL = ['K', 'L', 'M', 'N', 'O', 'P']
const HC = 1240 // eV·nm
const f2 = (x: number) => x.toFixed(2)
const tn = (x: number) => (x < 0 ? `(${f2(x)})` : f2(x))

interface Ev {
  id: number
  from: number
  to: number
}

function BohrLab() {
  const [n, setN] = useState(1)
  const [ev, setEv] = useState<Ev | null>(null)
  const [lines, setLines] = useState<{ from: number; to: number }[]>([])
  const [mode, setMode] = useState<'emission' | 'absorption'>('emission')

  const go = (to: number) => {
    if (to === n) return
    setEv({ id: (ev?.id ?? 0) + 1, from: n, to })
    if (to < n) setLines((ls) => (ls.some((l) => l.from === n && l.to === to) ? ls : [...ls, { from: n, to }]))
    setN(to)
  }
  const showBalmer = () => {
    setLines((ls) => {
      const add = [3, 4, 5, 6].filter((k) => !ls.some((l) => l.from === k && l.to === 2)).map((k) => ({ from: k, to: 2 }))
      return [...ls, ...add]
    })
  }

  const rOrbit = (k: number) => 30 + (k - 1) * 21.5
  const eyY = (e: number) => 22 + (-e / 13.6) * 236

  const info = useMemo(() => {
    if (!ev) return null
    const absorb = ev.to > ev.from
    const dE = E[ev.to] - E[ev.from]
    const eph = Math.abs(dE)
    const lam = HC / eph
    const visible = lam >= 380 && lam <= 780
    return { absorb, dE, eph, lam, visible, color: visible ? wavelengthToColor(lam) : '#8b9aa3' }
  }, [ev])

  const lineData = lines.map((l) => {
    const eph = Math.abs(E[l.to] - E[l.from])
    const lam = HC / eph
    return { ...l, lam, visible: lam >= 380 && lam <= 780, color: wavelengthToColor(lam) }
  })
  const vis = lineData.filter((l) => l.visible)
  const hidden = lineData.filter((l) => !l.visible)

  return (
    <Lab title="مختبر بور: اقفز بالإلكترون بين السويات" hint="ذرة الهيدروجين — إلكترون واحد">
      <div className="grid gap-5 lg:grid-cols-2">
        {/* ORBIT VIEW */}
        <div>
          <div className="mb-1 text-center text-sm font-semibold text-leaf-700">مدارات الإلكترون حول النواة</div>
          <svg viewBox="0 0 300 300" className="mx-auto w-full max-w-[340px]" role="img" aria-label="مدارات بور">
            <defs>
              <radialGradient id="bn" cx="40%" cy="40%" r="70%">
                <stop offset="0" stopColor="#ffe3d9" />
                <stop offset="0.5" stopColor="#e97a5f" />
                <stop offset="1" stopColor="#b6452f" />
              </radialGradient>
              <radialGradient id="be" cx="35%" cy="35%" r="70%">
                <stop offset="0" stopColor="#d6ecfb" />
                <stop offset="1" stopColor="#2b6a9b" />
              </radialGradient>
            </defs>
            {[1, 2, 3, 4, 5, 6].map((k) => (
              <g key={k}>
                <circle cx="150" cy="150" r={rOrbit(k)} fill={k === n ? 'rgba(111,171,130,0.10)' : 'none'} stroke={k === n ? '#3a7350' : '#9dc8a8'} strokeWidth={k === n ? 2 : 1.1} />
                <text x={150 + rOrbit(k) * 0.707 + 3} y={150 - rOrbit(k) * 0.707 - 2} fontSize="10" fill="#4c8e63" style={{ fontFamily: 'KaTeX_Main, serif' }}>
                  {SHELL[k - 1]}
                </text>
              </g>
            ))}
            <circle cx="150" cy="150" r="13" fill="url(#bn)" stroke="#8f3321" />
            <text x="150" y="155" textAnchor="middle" fontSize="14" fontWeight="700" fill="#fff" style={{ fontFamily: 'KaTeX_Main, serif' }}>+</text>
            {/* electron */}
            <g style={{ transformOrigin: '150px 150px', animation: `spin-cw ${6 + n * 3}s linear infinite` }}>
              <circle cy="150" r="7" fill="url(#be)" stroke="#25577f" style={{ cx: 150 + rOrbit(n), transition: 'cx 0.7s cubic-bezier(.4,1.5,.6,1)' }} />
              <circle cy="150" r="13" fill="#4f9bd0" opacity="0.2" style={{ cx: 150 + rOrbit(n), transition: 'cx 0.7s cubic-bezier(.4,1.5,.6,1)' }} />
            </g>
            {/* photon */}
            {ev && info && (
              <g key={ev.id} style={{ animation: `${info.absorb ? 'photon-in' : 'photon-out'} 1.4s ease-out both`, transformBox: 'view-box' }}>
                <g transform={`translate(${150 + rOrbit(info.absorb ? ev.to : ev.from) + 6}, 150)`}>
                  <path
                    d="M 0 0 q 6 -12 12 0 t 12 0 t 12 0 t 12 0 t 12 0"
                    fill="none"
                    stroke={info.color}
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray={info.visible ? undefined : '4 4'}
                  />
                </g>
              </g>
            )}
          </svg>
        </div>

        {/* ENERGY DIAGRAM */}
        <div>
          <div className="mb-1 text-center text-sm font-semibold text-leaf-700">مخطط سويات الطاقة (بمقياس رسم حقيقي)</div>
          <svg viewBox="0 0 330 290" className="mx-auto w-full max-w-[380px]" role="img" aria-label="مخطط الطاقة">
            <defs>
              <marker id="arr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill={info?.color ?? '#3a7350'} />
              </marker>
            </defs>
            <line x1="38" y1="14" x2="38" y2="270" stroke="#305c42" strokeWidth="1.5" />
            <text x="12" y="150" fontSize="11" fill="#305c42" transform="rotate(-90 12 150)" textAnchor="middle">الطاقة E (eV)</text>
            <line x1="50" y1="22" x2="300" y2="22" stroke="#c7e0cd" strokeDasharray="4 4" />
            <text x="304" y="26" fontSize="11" fill="#6fab82" style={{ fontFamily: 'KaTeX_Main, serif' }}>0</text>
            {[1, 2, 3, 4, 5, 6].map((k) => (
              <g key={k} style={{ cursor: 'pointer' }} onClick={() => go(k)}>
                <rect x="50" y={eyY(E[k]) - 7} width="230" height="14" fill="transparent" />
                <line x1="70" y1={eyY(E[k])} x2="260" y2={eyY(E[k])} stroke={k === n ? '#2b5b3d' : '#6fab82'} strokeWidth={k === n ? 4 : 2.4} strokeLinecap="round" />
                <text x="46" y={eyY(E[k]) + 4} fontSize="11" textAnchor="end" fill="#305c42" fontWeight="600" style={{ fontFamily: 'KaTeX_Main, serif' }}>n={k}</text>
                <text x="268" y={eyY(E[k]) + (k >= 4 ? (k - 4) * 0 + 4 : 4)} fontSize="10.5" fill="#4c8e63" style={{ fontFamily: 'KaTeX_Main, serif' }}>
                  {f2(E[k])}
                </text>
              </g>
            ))}
            {ev && info && (
              <line
                x1={165 + (ev.from + ev.to) * 5}
                y1={eyY(E[ev.from])}
                x2={165 + (ev.from + ev.to) * 5}
                y2={eyY(E[ev.to])}
                stroke={info.color}
                strokeWidth="3"
                markerEnd="url(#arr)"
              />
            )}
            <circle cx="105" r="6" fill="url(#be)" stroke="#25577f" style={{ cy: eyY(E[n]) - 7, transition: 'cy 0.6s' }} />
          </svg>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-2" role="group" aria-label="اختيار السوية">
        <span className="text-sm font-semibold text-leaf-800">اقفز إلى السوية:</span>
        {[1, 2, 3, 4, 5, 6].map((k) => (
          <button key={k} onClick={() => go(k)} className={cn('btn', k === n && 'btn-active')}>
            <span className="mathfont">n={k}</span> ({SHELL[k - 1]})
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-leaf-200 bg-white p-3">
          <div className="mb-2 flex items-center gap-2 text-sm font-bold text-leaf-800">
            {info ? (info.absorb ? <ArrowUp size={16} className="text-clay" /> : <ArrowDown size={16} className="text-leaf-600" />) : null}
            {info ? (info.absorb ? 'امتصاص طاقة (صعود)' : 'إصدار ضوء (هبوط)') : 'ماذا يحدث عند القفز؟'}
          </div>
          {info && ev ? (
            <div className="space-y-2">
              <MathBox>
                <Tex
                  block
                  c={r`\Delta E=E_{${ev.to}}-E_{${ev.from}}=${tn(E[ev.to])}-${tn(E[ev.from])}=${info.dE > 0 ? '+' : '-'}${f2(info.eph)}\ \text{eV}`}
                />
                <Tex block c={r`\lambda=\dfrac{1240}{${f2(info.eph)}}\approx ${Math.round(info.lam)}\ \text{nm}`} />
              </MathBox>
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="inline-block h-5 w-10 rounded-md ring-1 ring-black/10" style={{ background: info.color }} />
                {info.visible ? <Pill tone="leaf">ضوء مرئي</Pill> : <Pill tone="sand">{info.lam < 380 ? 'فوق بنفسجي — غير مرئي' : 'تحت أحمر — غير مرئي'}</Pill>}
              </div>
              <p className="text-sm leading-[1.9] text-leaf-800">
                {info.absorb
                  ? 'لن يقفز الإلكترون إلا إذا امتصّ طاقة تساوي بالضبط الفرق بين السويتين.'
                  : 'الذرة تصدر هذه الطاقة على شكل ضوء، طاقته تساوي فرق الطاقة بين السويتين.'}
              </p>
            </div>
          ) : (
            <p className="text-sm leading-[1.9] text-leaf-800">اختر سوية من الأزرار أو من المخطط. القفز للأعلى يحتاج طاقة، والقفز للأسفل يُطلق ضوءاً.</p>
          )}
        </div>

        <div className="rounded-2xl border border-leaf-200 bg-white p-3">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <div className="text-sm font-bold text-leaf-800">طيف الهيدروجين الذي جمعته</div>
            <div className="inline-flex rounded-lg bg-leaf-100 p-0.5 text-xs">
              {(
                [
                  ['emission', 'طيف انبعاث'],
                  ['absorption', 'طيف امتصاص'],
                ] as const
              ).map(([m, l]) => (
                <button key={m} onClick={() => setMode(m)} className={cn('rounded-md px-2.5 py-1 font-semibold', mode === m ? 'bg-leaf-700 text-white' : 'text-leaf-800')}>
                  {l}
                </button>
              ))}
            </div>
          </div>
          <div dir="ltr" className="relative h-16 overflow-hidden rounded-lg ring-1 ring-black/20" style={{ background: mode === 'emission' ? '#0a0f0c' : 'linear-gradient(90deg,#6a00b8,#4b2cff,#00a2ff,#00e0a8,#6be32e,#f5e61b,#ff9a1b,#ff2a1b,#8a0000)' }}>
            {vis.map((l) => (
              <div
                key={`${l.from}-${l.to}`}
                className="absolute top-0 h-full w-[3px] rounded-full"
                style={{
                  left: `${((l.lam - 380) / 400) * 100}%`,
                  background: mode === 'emission' ? l.color : '#0a0f0c',
                  boxShadow: mode === 'emission' ? `0 0 8px 2px ${l.color}` : 'none',
                }}
                title={`${Math.round(l.lam)} nm`}
              />
            ))}
          </div>
          <div dir="ltr" className="mt-1 flex justify-between text-[0.7rem] text-leaf-600">
            <span className="mathfont">400 nm</span>
            <span className="mathfont">500</span>
            <span className="mathfont">600</span>
            <span className="mathfont">700 nm</span>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <button className="btn text-xs" onClick={showBalmer}>أضف سلسلة بالمر (الهبوط إلى n=2)</button>
            <button className="btn text-xs" onClick={() => setLines([])}>مسح</button>
          </div>
          {vis.length > 0 && (
            <ul dir="ltr" className="mt-2 flex flex-wrap gap-1.5 text-xs">
              {vis.map((l) => (
                <li key={`${l.from}-${l.to}`} className="mathfont inline-flex items-center gap-1 rounded-full border border-leaf-200 px-2 py-0.5">
                  <i className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: l.color }} />
                  {l.from}→{l.to}: {Math.round(l.lam)} nm
                </li>
              ))}
            </ul>
          )}
          {hidden.length > 0 && <p className="mt-2 text-xs text-leaf-600">وهناك {hidden.length} انتقال(ات) أطلقت أشعة غير مرئية، لذلك لا تظهر على الشريط.</p>}
        </div>
      </div>
    </Lab>
  )
}

const FLAMES = [
  { sym: 'Li', name: 'ليثيوم', c: '#d3304f', note: 'أحمر قرمزي' },
  { sym: 'Na', name: 'صوديوم', c: '#f5b50f', note: 'أصفر برتقالي ساطع' },
  { sym: 'K', name: 'بوتاسيوم', c: '#b58af0', note: 'بنفسجي فاتح' },
  { sym: 'Ca', name: 'كالسيوم', c: '#ee6a2f', note: 'أحمر برتقالي' },
  { sym: 'Cu', name: 'نحاس', c: '#2fc79a', note: 'أخضر مزرق' },
]

function FlameLab() {
  const [sel, setSel] = useState(1)
  const f = FLAMES[sel]
  return (
    <Lab title="إثراء: لون اللهب بصمة العنصر" hint="لكل عنصر انتقالات إلكترونية مختلفة، فلكلٍّ لونٌ مميز">
      <div className="grid items-center gap-5 md:grid-cols-[auto_1fr]">
        <div className="mx-auto">
          <svg viewBox="0 0 160 200" width="170" height="210" role="img" aria-label="لهب ملوّن">
            <defs>
              <radialGradient id="fl" cx="50%" cy="70%" r="60%">
                <stop offset="0" stopColor="#fff" />
                <stop offset="0.35" stopColor={f.c} />
                <stop offset="1" stopColor={f.c} stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect x="62" y="160" width="36" height="34" rx="6" fill="#7d6528" />
            <rect x="70" y="150" width="20" height="14" fill="#52665a" />
            <g style={{ transformOrigin: '80px 155px', animation: 'flame 1.4s ease-in-out infinite' }}>
              <path d="M80 12 C 112 56 124 92 104 128 C 96 142 90 152 80 152 C 70 152 64 142 56 128 C 36 92 48 56 80 12Z" fill="url(#fl)" style={{ transition: 'all .3s' }} />
              <path d="M80 70 C 94 92 96 112 86 132 C 83 138 82 144 80 146 C 78 144 77 138 74 132 C 64 112 66 92 80 70Z" fill="#fff" opacity="0.55" />
            </g>
          </svg>
        </div>
        <div>
          <div className="mb-3 flex flex-wrap gap-2" role="radiogroup" aria-label="اختيار العنصر">
            {FLAMES.map((x, i) => (
              <button key={x.sym} role="radio" aria-checked={i === sel} onClick={() => setSel(i)} className={cn('btn', i === sel && 'btn-active')}>
                <span className="mathfont">{x.sym}</span> {x.name}
              </button>
            ))}
          </div>
          <div className="rounded-2xl border border-leaf-200 bg-white p-4">
            <div className="mb-1 flex items-center gap-2 font-bold text-leaf-900">
              <Flame size={18} style={{ color: f.c }} /> لهب {f.name}: {f.note}
            </div>
            <p className="text-[0.95rem] leading-[1.95] text-leaf-800">
              عند تسخين الملح تمتص الذرات طاقة فتقفز إلكتروناتها إلى سويات أعلى، ثم تعود فتُصدر ضوءاً. كل عنصر له سويات مختلفة؛ إذاً أطوال موجية مختلفة؛ إذاً لون مختلف. بهذه الطريقة يتعرّف الكيميائيون على العناصر، ويعرف الفلكيون مكوّنات النجوم البعيدة من ضوئها.
            </p>
          </div>
        </div>
      </div>
    </Lab>
  )
}

const QS: Q[] = [
  {
    q: 'متى تمتص الذرة طاقة وفق نموذج بور؟',
    options: ['عندما يقفز الإلكترون من سوية أدنى إلى سوية أعلى', 'عندما يقفز الإلكترون من سوية أعلى إلى أدنى', 'عندما تدور الإلكترونات بسرعة', 'عندما يخرج بروتون من النواة'],
    answer: 0,
    why: 'الكتاب: تمتص الذرة طاقة محددة عندما يقفز الإلكترون من سوية أدنى إلى أعلى، وتساوي الطاقة الممتصة فرق الطاقة بين السويتين.',
  },
  {
    q: 'ما الذي يفسّره نموذج بور من ظواهر؟',
    options: ['تعادل الذرة كهربائياً', 'طيف الانبعاث الذي تصدره الذرات بعد إثارتها', 'ارتداد جسيمات ألفا', 'كتلة الإلكترون'],
    answer: 1,
    why: 'نصّ الكتاب: «هذا ما يفسر طيف الانبعاثات الذي تصدره الذرّات بعد إثارتها».',
  },
  {
    q: r`إذا كان $E_3=-1.51$ و $E_2=-3.40$ eV فما طاقة الضوء المنبعث عند الهبوط من $n=3$ إلى $n=2$؟`,
    options: [r`$1.89$ eV`, r`$-1.89$ eV كطاقة ضوء`, r`$4.91$ eV`, r`$0$ eV`],
    answer: 0,
    why: r`$\Delta E=(-3.40)-(-1.51)=-1.89$ ؛ الإشارة السالبة تعني أن الذرة فقدت طاقة، وقيمة الطاقة المنبعثة كضوء $1.89$ eV.`,
  },
]

export default function BohrTab() {
  return (
    <div className="space-y-6">
      <Card>
        <H2 icon={<Orbit size={20} />} sub="الصفحة 5 من الكتاب">نموذج بور للذرّة</H2>
        <div className="space-y-4">
          <Callout tone="book" title="نموذج بور">
            <ol className="list-decimal space-y-2 ps-5">
              <li>تتكوّن الذرّة من نواة موجبة وتدور حولها الإلكترونات في سويّات لها طاقة محدّدة.</li>
              <li>تمتصّ الذرّة طاقة محددة عندما يقفز الإلكترون من سوية طاقة أدنى إلى سوية طاقة أعلى بحيث تكون الطاقة الممتصّة تساوي فرق الطاقة بين السويتين اللتين قفز بينهما الإلكترون.</li>
              <li>تصدر الذرّة طاقة محددة على شكل ضوء عندما يقفز الإلكترون من سوية طاقة أعلى إلى سوية طاقة أدنى.</li>
            </ol>
            <p className="text-sm font-semibold text-leaf-700">(هذا ما يفسر طيف الانبعاثات الذي تصدره الذرّات بعد إثارتها)</p>
          </Callout>
          <P>لماذا احتاج العلماء إلى نموذج بور؟ لأن نموذج رذرفورد لم يُجب عن سؤال: ما الذي يمنع الإلكترون السالب من السقوط في النواة الموجبة؟ أجاب بور بأن الإلكترونات لا تدور على أي مسافة تشاء، بل على **مدارات مسموحة** لكل منها طاقة محددة.</P>
          <Callout tone="explain" title="تشبيه الدرج">
            <p>الإلكترون يشبه شخصاً على درج: يستطيع الوقوف على أي درجة، لكنه لا يستطيع الوقوف «بين» درجتين. لكي يصعد عليه أن يأخذ طاقة تكفي بالضبط للصعود درجة، وعندما ينزل يترك هذه الطاقة على شكل ضوء. الدرجات هي سويات الطاقة.</p>
          </Callout>
        </div>
      </Card>

      <BohrLab />

      <Card>
        <H2 icon={<Orbit size={20} />} sub="إثراء من خارج الكتاب — للمتميزين">الحساب وراء الضوء</H2>
        <div className="space-y-3">
          <P>في ذرة الهيدروجين تُعطى طاقة السوية رقم n بالعلاقة التالية (الإشارة السالبة تعني أن الإلكترون مرتبط بالنواة):</P>
          <MathBox title="طاقة السوية">
            <Tex block c={r`E_n=-\dfrac{13.6}{n^{2}}\ \text{eV}\qquad\Rightarrow\qquad E_1=-13.60,\ E_2=\dfrac{-13.6}{2^{2}}=-3.40,\ E_3=\dfrac{-13.6}{3^{2}}\approx-1.51`} />
          </MathBox>
          <P>وطول موجة الضوء المرافق لفرق طاقة معيّن يُحسب من:</P>
          <MathBox title="طول الموجة">
            <Tex block c={r`\lambda\,(\text{nm})=\dfrac{1240}{\Delta E\,(\text{eV})}`} />
          </MathBox>
          <Callout tone="think" title="تحقق بنفسك">
            <p>الهبوط من n=4 إلى n=2: فرق الطاقة <Tex c={r`(-0.85)-(-3.40)=2.55`} /> eV، فالطول الموجي <Tex c={r`\tfrac{1240}{2.55}\approx 486`} /> nm، وهو ضوء أزرق مخضر. جرّب الانتقال في المختبر وقارن النتيجة!</p>
          </Callout>
          <Callout tone="warn" title="حدود النموذج">
            <p>نموذج بور يفسّر طيف الهيدروجين بدقة، لكنه لا يفسّر الذرات الأكبر بالدقة نفسها؛ لذلك طوّر العلماء لاحقاً النموذج الحديث (السحابة الإلكترونية) الذي يصف احتمال وجود الإلكترون لا مساراً محدداً. في هذا الدرس نستخدم نموذج بور لأنه يكفي لفهم التوزيع الإلكتروني والأيونات.</p>
          </Callout>
        </div>
      </Card>

      <FlameLab />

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
