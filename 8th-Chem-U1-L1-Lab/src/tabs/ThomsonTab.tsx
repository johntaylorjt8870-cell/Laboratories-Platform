import { useMemo, useState } from 'react'
import { Zap, Atom as AtomIcon } from 'lucide-react'
import { Callout, Card, H2, Lab, MathBox, Pill, Question, Stepper, type Q } from '@/components/ui'
import { P, Tex, r } from '@/lib/rich'

/* ---------------------------------------------------------------- */
/* 1) Cathode-ray tube with deflecting plates                        */
/* ---------------------------------------------------------------- */
function CathodeRayLab() {
  const [v, setV] = useState(0)
  const y1 = 130 - 17.3 * (v / 10)
  const ys = y1 + ((y1 - 130) / 60) * 210
  const path = `M 112 130 L 190 130 Q 250 130 310 ${y1.toFixed(2)} L 520 ${ys.toFixed(2)}`
  const dir = v > 0 ? 'نحو اللوح العلوي (+)' : v < 0 ? 'نحو اللوح السفلي (+)' : 'لا انحراف'
  const topSign = v > 0 ? '+' : v < 0 ? '−' : '0'
  const botSign = v > 0 ? '−' : v < 0 ? '+' : '0'
  const col = (s: string) => (s === '+' ? '#d9644a' : s === '−' ? '#3b82b8' : '#9dc8a8')

  return (
    <Lab title="أنبوب الأشعة المهبطية: اختبر الشحنة بنفسك" hint="غيّر فرق الجهد بين اللوحين">
      <div className="overflow-x-auto scroll-thin">
        <svg viewBox="0 0 600 260" className="mx-auto w-full min-w-[520px] max-w-[760px]" role="img" aria-label="أنبوب الأشعة المهبطية">
          <defs>
            <linearGradient id="tube" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#e3f0e6" />
              <stop offset="1" stopColor="#c7e0cd" />
            </linearGradient>
            <radialGradient id="spot">
              <stop offset="0" stopColor="#d6ffd0" />
              <stop offset="0.5" stopColor="#7be07a" stopOpacity="0.8" />
              <stop offset="1" stopColor="#7be07a" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="elg" cx="35%" cy="35%" r="70%">
              <stop offset="0" stopColor="#d6ecfb" />
              <stop offset="1" stopColor="#2b6a9b" />
            </radialGradient>
          </defs>
          {/* glass tube */}
          <rect x="18" y="22" width="545" height="216" rx="40" fill="url(#tube)" stroke="#6fab82" strokeWidth="2.5" opacity="0.9" />
          <rect x="30" y="34" width="520" height="192" rx="30" fill="#f6fbf7" opacity="0.6" />
          {/* cathode */}
          <rect x="52" y="100" width="16" height="60" rx="4" fill="#305c42" />
          <text x="60" y="182" textAnchor="middle" fontSize="12" fill="#305c42" fontWeight="600">المهبط (−)</text>
          {/* anode slits */}
          <rect x="108" y="48" width="9" height="76" rx="2" fill="#7d6528" />
          <rect x="108" y="136" width="9" height="76" rx="2" fill="#7d6528" />
          <text x="112" y="232" textAnchor="middle" fontSize="12" fill="#7d6528" fontWeight="600">المصعد (+) بفتحة</text>
          {/* plates */}
          <rect x="190" y="66" width="120" height="9" rx="3" fill={col(topSign)} />
          <rect x="190" y="185" width="120" height="9" rx="3" fill={col(botSign)} />
          <g fontSize="13" fontWeight="700" fill="#fff" style={{ fontFamily: 'KaTeX_Main, serif' }}>
            {[205, 235, 265, 295].map((x) => (
              <g key={x}>
                <text x={x} y="102" fill={col(topSign)} textAnchor="middle" opacity={v === 0 ? 0 : 0.8}>{topSign}</text>
                <text x={x} y="170" fill={col(botSign)} textAnchor="middle" opacity={v === 0 ? 0 : 0.8}>{botSign}</text>
              </g>
            ))}
          </g>
          <text x="250" y="56" textAnchor="middle" fontSize="12" fill="#305c42" fontWeight="600">لوحان مشحونان</text>
          {/* screen */}
          <rect x="516" y="36" width="10" height="188" rx="4" fill="#9dc8a8" stroke="#305c42" />
          <text x="521" y="250" textAnchor="middle" fontSize="12" fill="#305c42" fontWeight="600">شاشة فلورية</text>
          <line x1="500" y1="130" x2="516" y2="130" stroke="#305c42" strokeDasharray="2 3" />
          {/* beam */}
          <path d={path} fill="none" stroke="#3b82b8" strokeWidth="5" opacity="0.18" strokeLinecap="round" />
          <path d={path} fill="none" stroke="#3b82b8" strokeWidth="1.2" strokeDasharray="4 5" opacity="0.7" />
          <g key={v}>
            {Array.from({ length: 7 }, (_, i) => (
              <circle key={i} r="4.2" fill="url(#elg)" stroke="#25577f" strokeWidth="0.5">
                <animateMotion dur="2.1s" begin={`${(i * 0.3).toFixed(2)}s`} repeatCount="indefinite" path={path} />
              </circle>
            ))}
          </g>
          <circle cx="518" cy={ys} r="18" fill="url(#spot)" />
          <circle cx="518" cy={ys} r="4" fill="#d6ffd0" />
        </svg>
      </div>
      <div className="mt-3 grid gap-4 md:grid-cols-[1.3fr_1fr]">
        <div>
          <label className="block text-sm font-semibold text-leaf-800">
            فرق الجهد بين اللوحين: <span className="mathfont text-base">{v > 0 ? '+' : ''}{v}</span> فولت
            <input type="range" min={-10} max={10} step={1} value={v} onChange={(e) => setV(+e.target.value)} aria-label="فرق الجهد" />
          </label>
          <div className="mt-1 flex justify-between text-[0.72rem] text-leaf-600" dir="ltr">
            <span>اللوح السفلي موجب</span>
            <button className="underline" onClick={() => setV(0)}>صفر</button>
            <span>اللوح العلوي موجب</span>
          </div>
        </div>
        <div className="rounded-2xl border border-leaf-200 bg-white p-3 text-sm">
          <div className="mb-1 font-semibold text-leaf-800">ماذا تلاحظ؟</div>
          <div className="flex flex-wrap items-center gap-2">
            <Pill tone="sky">الانحراف: {dir}</Pill>
          </div>
          <p className="mt-2 text-leaf-800">
            الحزمة تنجذب دائماً إلى اللوح <strong>الموجب</strong> وتنفر من اللوح السالب.
          </p>
        </div>
      </div>
      <Callout tone="explain" title="الاستنتاج">
        <p>
          الشحنات المختلفة تتجاذب. بما أنّ الحزمة تنحرف نحو اللوح الموجب في كل مرة، فالجسيمات التي تكوّنها <strong>سالبة الشحنة</strong>. وبما أنّ الحزمة تبقى كما هي مهما غيّرنا مادة المهبط، فهذه الجسيمات
          <strong> موجودة في ذرّات كل المواد</strong>. هذا هو الإلكترون.
        </p>
      </Callout>
    </Lab>
  )
}

/* ---------------------------------------------------------------- */
/* 2) Mass balance: 1860 electrons vs 1 hydrogen nucleus             */
/* ---------------------------------------------------------------- */
function MassBalanceLab() {
  const [n, setN] = useState(600)
  const ratio = n / 1860
  const angle = Math.max(-16, Math.min(16, (1 - ratio) * 16)) // positive → right (proton) side lower
  const cols = 62
  const filled = Math.min(n, 1860 + 640)
  const rows = Math.ceil(filled / cols)
  const dots = useMemo(() => Array.from({ length: filled }, (_, i) => i), [filled])
  const state = n < 1860 ? 'نواة الهيدروجين أثقل' : n === 1860 ? 'تتوازن الكفتان!' : 'الإلكترونات أثقل'

  return (
    <Lab title="ميزان الكتل: كم إلكتروناً يعادل نواة الهيدروجين؟" hint="الكتاب: كتلة الإلكترون تقريباً 1/1860">
      <div className="grid items-center gap-5 md:grid-cols-[1.1fr_1fr]">
        <svg viewBox="-24 0 388 240" className="mx-auto w-full max-w-[420px] overflow-visible" role="img" aria-label="ميزان">
          <path d="M 150 210 L 170 60 L 190 210 Z" fill="#c7e0cd" stroke="#6fab82" strokeWidth="2" />
          <rect x="120" y="208" width="100" height="12" rx="6" fill="#305c42" />
          <g style={{ transformOrigin: '170px 60px', transform: `rotate(${angle}deg)`, transition: 'transform 0.5s cubic-bezier(.3,1.4,.5,1)' }}>
            <rect x="20" y="55" width="300" height="10" rx="5" fill="#7d6528" />
            {/* left pan: electrons */}
            <g>
              <line x1="40" y1="62" x2="20" y2="150" stroke="#7d6528" />
              <line x1="40" y1="62" x2="60" y2="150" stroke="#7d6528" />
              <path d="M 8 150 H 72 Q 70 172 40 174 Q 10 172 8 150 Z" fill="#d6ecfb" stroke="#3b82b8" strokeWidth="1.5" />
              {Array.from({ length: Math.min(40, Math.ceil(n / 50)) }, (_, i) => (
                <circle key={i} cx={16 + (i % 9) * 6} cy={146 - Math.floor(i / 9) * 6} r="2.6" fill="#3b82b8" />
              ))}
            </g>
            {/* right pan: proton */}
            <g>
              <line x1="300" y1="62" x2="280" y2="150" stroke="#7d6528" />
              <line x1="300" y1="62" x2="320" y2="150" stroke="#7d6528" />
              <path d="M 268 150 H 332 Q 330 172 300 174 Q 270 172 268 150 Z" fill="#ffe3d9" stroke="#d9644a" strokeWidth="1.5" />
              <circle cx="300" cy="136" r="13" fill="#e2674c" stroke="#8f3321" />
              <text x="300" y="141" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff" style={{ fontFamily: 'KaTeX_Main, serif' }}>+</text>
            </g>
          </g>
          <circle cx="170" cy="60" r="6" fill="#305c42" />
          <text x="40" y="206" textAnchor="middle" fontSize="12" fill="#25577f" fontWeight="600">إلكترونات</text>
          <text x="300" y="206" textAnchor="middle" fontSize="12" fill="#9a4a2a" fontWeight="600">نواة H</text>
        </svg>
        <div className="space-y-3">
          <label className="block text-sm font-semibold text-leaf-800">
            عدد الإلكترونات في الكفّة: <span className="mathfont text-base">{n}</span>
            <input type="range" min={0} max={2500} step={10} value={n} onChange={(e) => setN(+e.target.value)} aria-label="عدد الإلكترونات" />
          </label>
          <div className="flex flex-wrap gap-2">
            <button className="btn btn-primary" onClick={() => setN(1860)}>اضبط على 1860</button>
            <button className="btn" onClick={() => setN(0)}>صفر</button>
          </div>
          <Pill tone={n === 1860 ? 'leaf' : 'sand'}>{state}</Pill>
          <MathBox title="النسبة">
            <Tex block c={r`m_{e}\approx\dfrac{1}{1860}\,m_{p}\;\Rightarrow\;\dfrac{${n}}{1860}\approx ${Number(ratio.toFixed(2))}`} />
          </MathBox>
        </div>
      </div>
      <div className="mt-4 overflow-x-auto scroll-thin rounded-2xl border border-leaf-200 bg-white p-3">
        <div className="mb-1 text-xs font-semibold text-leaf-700">كل نقطة زرقاء = إلكترون واحد (الشبكة الكاملة 62 × 30 = 1860)</div>
        <svg viewBox={`0 0 ${cols * 7 + 2} ${Math.max(rows, 1) * 7 + 2}`} className="mx-auto w-full max-w-[640px]" style={{ height: 'auto' }}>
          {dots.map((i) => (
            <circle
              key={i}
              cx={(i % cols) * 7 + 4.5}
              cy={Math.floor(i / cols) * 7 + 4.5}
              r="2.6"
              fill={i < 1860 ? '#3b82b8' : '#d9825b'}
              opacity={i < 1860 ? 0.9 : 0.7}
            />
          ))}
        </svg>
        <div className="mt-1 text-xs text-leaf-600">النقاط البرتقالية: ما زاد على 1860 (أي أثقل من النواة).</div>
      </div>
      <Callout tone="warn" title="تصحيح عبارة شائعة">
        <p>«الإلكترون ليس له كتلة» عبارة خاطئة. الكتاب ينصّ على كتلة صغيرة جداً (<Tex c={r`\tfrac{1}{1860}`} /> من كتلة نواة الهيدروجين). الصغر لا يعني العدم.</p>
      </Callout>
    </Lab>
  )
}

/* ---------------------------------------------------------------- */
/* 3) Thomson (plum pudding) charge balance                          */
/* ---------------------------------------------------------------- */
function PuddingLab() {
  const [pos, setPos] = useState(6)
  const [el, setEl] = useState(6)
  const net = pos - el
  const slots = useMemo(
    () =>
      Array.from({ length: 12 }, (_, k) => {
        const rad = 78 * Math.sqrt((k + 0.6) / 12.4)
        const a = k * 2.399963 + 0.6
        return { x: 130 + rad * Math.cos(a), y: 130 + rad * Math.sin(a) }
      }),
    [],
  )
  const tint = net === 0 ? ['#e3f0e6', '#9dc8a8'] : net > 0 ? ['#ffe8e0', '#e9967f'] : ['#dcecf8', '#79aedb']
  const status = net === 0 ? 'الذرّة متعادلة كهربائياً' : net > 0 ? `شحنة صافية موجبة (+${net}) — صارت أيوناً موجباً` : `شحنة صافية سالبة (${net}) — صارت أيوناً سالباً`
  return (
    <Lab title="نموذج طومسون: كرة موجبة تتوزع فيها إلكترونات سالبة" hint="وازن الشحنات لتحصل على ذرّة متعادلة">
      <div className="grid items-center gap-5 md:grid-cols-2">
        <svg viewBox="0 0 260 260" className="mx-auto w-full max-w-[300px]" role="img" aria-label="نموذج طومسون">
          <defs>
            <radialGradient id="pud" cx="40%" cy="35%" r="75%">
              <stop offset="0" stopColor="#fff" />
              <stop offset="0.35" stopColor={tint[0]} />
              <stop offset="1" stopColor={tint[1]} />
            </radialGradient>
          </defs>
          <circle cx="130" cy="130" r="108" fill="url(#pud)" stroke="#6fab82" strokeWidth="2" style={{ transition: 'all .4s' }} />
          {/* plus signs for positive charge */}
          {Array.from({ length: pos }, (_, i) => {
            const a = (i / Math.max(pos, 1)) * Math.PI * 2 + 0.3
            const rr = i % 2 ? 90 : 62
            return (
              <text key={i} x={130 + rr * Math.cos(a) - 5} y={130 + rr * Math.sin(a) + 5} fontSize="16" fontWeight="700" fill="#d9644a" opacity="0.55" style={{ fontFamily: 'KaTeX_Main, serif' }}>+</text>
            )
          })}
          {slots.slice(0, el).map((s, i) => (
            <g key={i} className="anim-pop">
              <circle cx={s.x} cy={s.y} r="9" fill="#3b82b8" stroke="#25577f" />
              <text x={s.x} y={s.y + 4} textAnchor="middle" fontSize="13" fill="#fff" fontWeight="700" style={{ fontFamily: 'KaTeX_Main, serif' }}>−</text>
            </g>
          ))}
        </svg>
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <Stepper label="الشحنة الموجبة المنتشرة" value={pos} onChange={setPos} min={1} max={10} color="bg-proton" hint="كم وحدة +؟" />
            <Stepper label="الإلكترونات (−)" value={el} onChange={setEl} min={0} max={12} color="bg-electron" hint="كم إلكتروناً؟" />
          </div>
          <MathBox title="المجموع الجبري للشحنات (من اليسار إلى اليمين)">
            <Tex block c={r`(+${pos})+(${el}\times(-1))=${pos}${el ? `-${el}` : ''}=${net > 0 ? '+' : ''}${net}`} />
          </MathBox>
          <Pill tone={net === 0 ? 'leaf' : net > 0 ? 'clay' : 'sky'}>{status}</Pill>
        </div>
      </div>
      <Callout tone="think" title="لاحظ">
        <p>
          عندما يختلف عدد الإلكترونات عن الشحنة الموجبة تظهر شحنة صافية. هذه بالضبط فكرة <strong>الأيون</strong> التي ستتعلمها لاحقاً في هذا الدرس.
        </p>
      </Callout>
    </Lab>
  )
}

const QS: Q[] = [
  {
    q: 'لماذا انحرفت حزمة الأشعة المهبطية نحو اللوح الموجب؟',
    options: ['لأنها جسيمات موجبة', 'لأنها جسيمات سالبة تنجذب إلى الموجب', 'لأنها جسيمات متعادلة', 'لأن الزجاج يجذبها'],
    answer: 1,
    why: 'الشحنات المختلفة تتجاذب؛ فانجذابها إلى اللوح الموجب يدل على أنها سالبة الشحنة.',
  },
  {
    q: r`وفق نموذج طومسون، ذرة فيها $8$ وحدات شحنة موجبة منتشرة. كم إلكتروناً يجب أن تحوي لتكون متعادلة؟`,
    options: [r`$0$`, r`$4$`, r`$8$`, r`$16$`],
    answer: 2,
    why: r`التعادل يعني أن المجموع الجبري صفر: $(+8)+(8\times(-1))=0$.`,
  },
  {
    q: 'ما الذي يصف نموذج طومسون؟',
    options: ['نواة صغيرة كثيفة تدور حولها الإلكترونات', 'كرة موجبة متجانسة تتوزع فيها الإلكترونات', 'إلكترونات في سويات طاقة محددة', 'ذرة كلها فراغ'],
    answer: 1,
    why: 'الكتاب: «الذرّة جسيم صغير متجانس المادة ويحمل شحنة موجبة تتوزع الإلكترونات السالبة داخله بحيث تكون الذرّة متعادلة كهربائيًا».',
  },
]

export default function ThomsonTab() {
  return (
    <div className="space-y-6">
      <Card>
        <H2 icon={<Zap size={20} />} sub="الصفحة 4 من الكتاب">كيف عرف العلماء بوجود الإلكترون؟</H2>
        <div className="space-y-4">
          <Callout tone="book">
            <p>
              بدأ العلماء في العصر الحديث يعتمدون المنهج التجريبي للتأكد من بنية الذرّة، وقد أدّى اكتشاف التيار الكهربائي ونقل محاليل الأملاح للتيار الكهربائي إلى أن الذرّة تتكوّن من جسيمات تحمل شحنات سالبة وأخرى موجبة.
            </p>
          </Callout>
          <P>هذه الفقرة تحمل فكرة منهجية مهمة: العلماء لم يروا الذرة، بل استنتجوا وجود جسيماتها من **آثار كهربائية**. دورة العمل العلمي هي: توقّع ← تجربة ← ملاحظة ← استنتاج.</P>
          <div className="grid grid-cols-2 gap-2 text-center text-sm font-semibold sm:grid-cols-4">
            {['Predict · توقّع', 'Experiment · تجربة', 'Observe · ملاحظة', 'Conclude · استنتاج'].map((s, i) => (
              <div key={s} className="relative rounded-xl border border-leaf-300 bg-leaf-50 px-2 py-2 text-leaf-800">
                <span className="mathfont absolute -top-2 start-2 rounded-full bg-leaf-700 px-1.5 text-[0.7rem] text-white">{i + 1}</span>
                <span>{s.split(' · ')[1]}</span>
              </div>
            ))}
          </div>
          <Callout tone="book" title="اكتشاف الإلكترون">
            <p>
              تمكّن العالم طومسون بعد دراسة التقريب الكهربائي من اكتشاف الإلكترون وهو جسيم صغير كتلته تقريبًا <Tex c={r`\left(\tfrac{1}{1860}\right)`} /> من كتلة نواة ذرّة الهيدروجين ويحمل شحنة سالبة.
            </p>
          </Callout>
        </div>
      </Card>

      <CathodeRayLab />
      <MassBalanceLab />

      <Card>
        <H2 icon={<AtomIcon size={20} />} sub="الصفحة 4 من الكتاب">نموذج طومسون</H2>
        <Callout tone="book">
          <p>الذرّة جسيم صغير متجانس المادة ويحمل شحنة موجبة تتوزع الإلكترونات السالبة داخله بحيث تكون الذرّة متعادلة كهربائيًا.</p>
        </Callout>
        <div className="mt-4 space-y-3">
          <P>لماذا كان هذا النموذج معقولاً في زمنه؟ لأنه يفسّر ملاحظتين معاً: تعادل الذرة كهربائياً، ووجود إلكترونات سالبة داخلها. ويُسمّى أيضاً «نموذج كعكة الزبيب» لأن الإلكترونات تشبه حبات الزبيب في عجينة موجبة.</P>
          <P>لكن هذه «المعقولية» ليست دليلاً. النموذج تنبّأ بأن كتلة الذرة موزعة تقريباً بالتساوي في حجمها، وهذا تنبؤ يمكن اختباره بجسيمات سريعة تُطلق على الذرات؛ وسنرى في التبويب التالي أن التجربة أثبتت خطأه.</P>
        </div>
      </Card>

      <PuddingLab />

      <Callout tone="enrich" title="إثراء: حقائق من خارج الكتاب">
        <ul className="list-disc space-y-1 ps-5">
          <li>
            أُجريت تجارب طومسون عام <Tex c="1897" /> وقاس نسبة شحنة الإلكترون إلى كتلته <Tex c={r`\tfrac{e}{m}\approx 1.76\times10^{11}\ \text{C/kg}`} />، وهي النسبة نفسها مهما كانت مادة المهبط.
          </li>
          <li>شاشات التلفاز القديمة (CRT) كانت أنابيب أشعة مهبطية تُحرَّف فيها حزمة الإلكترونات بالمجالات الكهربائية والمغناطيسية — تماماً كما فعلت في المختبر أعلاه.</li>
          <li>الإلكترون لا يُرى بالعين ولا بالمجهر الضوئي، لكن آثاره (الانحراف، الوميض على الشاشة) قابلة للقياس بدقة.</li>
        </ul>
      </Callout>

      <Card>
        <H2 sub="تحقّق من فهمك قبل الانتقال">أسئلة سريعة</H2>
        <div className="grid gap-3">
          {QS.map((q, i) => (
            <Question key={i} item={q} index={i + 1} />
          ))}
        </div>
      </Card>
    </div>
  )
}
