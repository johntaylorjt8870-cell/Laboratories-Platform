import { useCallback, useEffect, useRef, useState } from 'react'
import { Crosshair, Pause, Play, RotateCcw, Rocket } from 'lucide-react'
import { Callout, Card, H2, Lab, MathBox, Question, type Q } from '@/components/ui'
import { P, Tex, r } from '@/lib/rich'
import { cn } from '@/utils/cn'

type Model = 'thomson' | 'rutherford'

interface Particle {
  x: number
  y: number
  h: number
  theta: number
  turned: number
  phase: 0 | 1
  trail: [number, number][]
  done: boolean
  fade: number
}

const W = 760
const H = 340
const CX = 340
const CY = 170
const RING = 150
const FOIL_X0 = 322
const FOIL_X1 = 358

const gauss = () => {
  const u = 1 - Math.random()
  const v = Math.random()
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v)
}

function sampleTheta(model: Model): number {
  if (model === 'thomson') return (gauss() * 1.4 * Math.PI) / 180 // tiny diffuse spread only
  // Rutherford scattering: tan(θ/2) = k / b, impact parameter b uniform across the atom's cross-section
  const k = 1.0
  const B = 140
  const b = Math.random() * B
  const s = Math.random() < 0.5 ? 1 : -1
  const theta = 2 * Math.atan(k / Math.max(b, 0.05))
  return -s * theta // pushed away from the nucleus
}

export function RutherfordLab() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [model, setModel] = useState<Model>('rutherford')
  const [running, setRunning] = useState(true)
  const [rate, setRate] = useState(14)
  const [stats, setStats] = useState({ total: 0, straight: 0, side: 0, back: 0 })

  const modelRef = useRef(model)
  const runRef = useRef(running)
  const rateRef = useRef(rate)
  const burstRef = useRef(0)
  const partsRef = useRef<Particle[]>([])
  const hitsRef = useRef<{ x: number; y: number; c: string }[]>([])
  const flashRef = useRef<{ x: number; y: number; t: number; c: string }[]>([])
  const statRef = useRef({ total: 0, straight: 0, side: 0, back: 0 })

  useEffect(() => {
    modelRef.current = model
  }, [model])
  useEffect(() => {
    runRef.current = running
  }, [running])
  useEffect(() => {
    rateRef.current = rate
  }, [rate])

  const reset = useCallback(() => {
    partsRef.current = []
    hitsRef.current = []
    flashRef.current = []
    burstRef.current = 0
    statRef.current = { total: 0, straight: 0, side: 0, back: 0 }
    setStats({ total: 0, straight: 0, side: 0, back: 0 })
  }, [])

  const switchModel = (m: Model) => {
    setModel(m)
    modelRef.current = m
    reset()
  }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = W * dpr
    canvas.height = H * dpr
    ctx.scale(dpr, dpr)

    let raf = 0
    let last = performance.now()
    let acc = 0
    let statTimer = 0

    const spawn = () => {
      const y0 = CY + (Math.random() * 2 - 1) * 105
      partsRef.current.push({
        x: 62,
        y: y0,
        h: 0,
        theta: sampleTheta(modelRef.current),
        turned: 0,
        phase: 0,
        trail: [[62, y0]],
        done: false,
        fade: 1,
      })
    }

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const parts = partsRef.current

      if (runRef.current || burstRef.current > 0) {
        const perSec = burstRef.current > 0 ? 60 : rateRef.current
        acc += dt * perSec
        while (acc >= 1) {
          acc -= 1
          if (parts.length < 450) spawn()
          if (burstRef.current > 0) burstRef.current -= 1
        }
      }

      const v = 340
      for (const p of parts) {
        if (p.done) {
          p.fade -= dt * 1.3
          continue
        }
        const step = v * dt
        p.x += Math.cos(p.h) * step
        p.y += Math.sin(p.h) * step
        if (p.phase === 0 && p.x >= FOIL_X0) p.phase = 1
        if (p.phase === 1 && Math.abs(p.turned) < Math.abs(p.theta)) {
          let add = p.theta * (step / (FOIL_X1 - FOIL_X0))
          if (Math.abs(p.turned + add) > Math.abs(p.theta)) add = p.theta - p.turned
          p.turned += add
          p.h += add
        }
        p.trail.push([p.x, p.y])
        if (p.trail.length > 70) p.trail.shift()
        const d = Math.hypot(p.x - CX, p.y - CY)
        if (p.phase === 1 && d >= RING) {
          p.done = true
          const ang = Math.abs(p.theta)
          const cat = ang < (10 * Math.PI) / 180 ? 'straight' : ang < Math.PI / 2 ? 'side' : 'back'
          const s = statRef.current
          s.total += 1
          s[cat] += 1
          const color = cat === 'straight' ? '#8be08f' : cat === 'side' ? '#ffd166' : '#ff7b6b'
          const hx = CX + ((p.x - CX) / d) * RING
          const hy = CY + ((p.y - CY) / d) * RING
          flashRef.current.push({ x: hx, y: hy, t: 1, c: color })
          hitsRef.current.push({ x: hx, y: hy, c: color })
          if (hitsRef.current.length > 900) hitsRef.current.shift()
        } else if (p.x < -10 || p.x > W + 10 || p.y < -10 || p.y > H + 10) {
          p.done = true
          p.fade = 0
        }
      }
      partsRef.current = parts.filter((p) => !(p.done && p.fade <= 0))
      for (const f of flashRef.current) f.t -= dt * 2.2
      flashRef.current = flashRef.current.filter((f) => f.t > 0)

      draw(ctx)

      statTimer += dt
      if (statTimer > 0.15) {
        statTimer = 0
        setStats({ ...statRef.current })
      }
      raf = requestAnimationFrame(frame)
    }

    const draw = (c: CanvasRenderingContext2D) => {
      const m = modelRef.current
      c.clearRect(0, 0, W, H)
      const bg = c.createLinearGradient(0, 0, 0, H)
      bg.addColorStop(0, '#13271c')
      bg.addColorStop(1, '#0c1a13')
      c.fillStyle = bg
      c.fillRect(0, 0, W, H)
      // faint grid
      c.strokeStyle = 'rgba(157,200,168,0.07)'
      c.lineWidth = 1
      for (let x = 0; x < W; x += 38) {
        c.beginPath()
        c.moveTo(x, 0)
        c.lineTo(x, H)
        c.stroke()
      }
      for (let y = 0; y < H; y += 38) {
        c.beginPath()
        c.moveTo(0, y)
        c.lineTo(W, y)
        c.stroke()
      }

      // ZnS screen ring (with opening at the source side)
      const gap = (8 * Math.PI) / 180
      c.lineWidth = 8
      c.strokeStyle = 'rgba(120,230,150,0.2)'
      c.beginPath()
      c.arc(CX, CY, RING + 4, Math.PI + gap, 3 * Math.PI - gap, false)
      c.stroke()
      c.lineWidth = 2
      c.strokeStyle = 'rgba(160,240,180,0.6)'
      c.beginPath()
      c.arc(CX, CY, RING + 4, Math.PI + gap, 3 * Math.PI - gap, false)
      c.stroke()

      // persistent hits
      for (const h of hitsRef.current) {
        c.fillStyle = h.c
        c.globalAlpha = 0.55
        c.beginPath()
        c.arc(h.x, h.y, 2.2, 0, 7)
        c.fill()
      }
      c.globalAlpha = 1

      // foil
      if (m === 'thomson') {
        const g = c.createLinearGradient(FOIL_X0, 0, FOIL_X1, 0)
        g.addColorStop(0, 'rgba(233,150,127,0.35)')
        g.addColorStop(1, 'rgba(233,150,127,0.55)')
        c.fillStyle = g
        c.fillRect(FOIL_X0, 40, FOIL_X1 - FOIL_X0, 260)
        c.fillStyle = 'rgba(255,255,255,0.45)'
        c.font = '11px KaTeX_Main, serif'
        for (let y = 52; y < 296; y += 20) {
          c.fillText('+', FOIL_X0 + 6, y)
          c.fillText('+', FOIL_X0 + 22, y + 10)
        }
        c.fillStyle = 'rgba(100,170,230,0.9)'
        for (let y = 60; y < 296; y += 34) {
          c.beginPath()
          c.arc(FOIL_X0 + 14 + ((y * 7) % 11), y, 2.2, 0, 7)
          c.fill()
        }
      } else {
        const g = c.createLinearGradient(FOIL_X0, 0, FOIL_X1, 0)
        g.addColorStop(0, 'rgba(235,200,110,0.22)')
        g.addColorStop(1, 'rgba(235,200,110,0.32)')
        c.fillStyle = g
        c.fillRect(FOIL_X0, 40, FOIL_X1 - FOIL_X0, 260)
        for (let layer = 0; layer < 3; layer++) {
          for (let j = 0; j < 12; j++) {
            const ax = FOIL_X0 + 6 + layer * 13
            const ay = 52 + j * 22 + layer * 7
            c.strokeStyle = 'rgba(235,200,110,0.4)'
            c.lineWidth = 1
            c.beginPath()
            c.arc(ax, ay, 9, 0, 7)
            c.stroke()
            c.fillStyle = '#ff6b4a'
            c.beginPath()
            c.arc(ax, ay, 2.2, 0, 7)
            c.fill()
          }
        }
      }
      c.strokeStyle = 'rgba(235,200,110,0.8)'
      c.lineWidth = 1.5
      c.strokeRect(FOIL_X0, 40, FOIL_X1 - FOIL_X0, 260)

      // source
      c.fillStyle = '#52665a'
      c.fillRect(10, 140, 54, 60)
      c.fillStyle = '#0c1a13'
      c.fillRect(56, 163, 10, 14)
      c.fillStyle = '#3a4a41'
      c.fillRect(10, 140, 54, 6)
      c.fillRect(10, 194, 54, 6)

      // trails
      c.lineCap = 'round'
      for (const p of partsRef.current) {
        const a = p.done ? Math.max(0, p.fade) * 0.5 : 0.55
        c.strokeStyle = `rgba(255,170,120,${a})`
        c.lineWidth = 1
        c.beginPath()
        p.trail.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)))
        c.stroke()
        if (!p.done) {
          c.fillStyle = '#ffb27a'
          c.beginPath()
          c.arc(p.x, p.y, 3, 0, 7)
          c.fill()
        }
      }
      // flashes
      for (const f of flashRef.current) {
        const g = c.createRadialGradient(f.x, f.y, 0, f.x, f.y, 16 * (1.4 - f.t * 0.4))
        g.addColorStop(0, f.c)
        g.addColorStop(1, 'rgba(0,0,0,0)')
        c.globalAlpha = Math.max(0, f.t)
        c.fillStyle = g
        c.beginPath()
        c.arc(f.x, f.y, 18, 0, 7)
        c.fill()
        c.globalAlpha = 1
      }
      // labels
      c.fillStyle = 'rgba(235,245,238,0.9)'
      c.font = '600 13px "IBM Plex Sans Arabic", sans-serif'
      c.textAlign = 'center'
      c.direction = 'rtl'
      c.fillText('مصدر ألفا', 37, 130)
      c.fillText('صفيحة الذهب', CX, 30)
      c.fillText('شاشة ZnS', CX, CY + RING + 26 > H - 4 ? H - 6 : CY + RING + 26)
    }

    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [])

  const pct = (n: number) => (stats.total ? (100 * n) / stats.total : 0)
  const bars = [
    { k: 'straight', label: 'نفذت دون انحراف', n: stats.straight, c: 'bg-[#6fd07a]' },
    { k: 'side', label: 'انحرفت بزوايا مختلفة', n: stats.side, c: 'bg-[#f2c14e]' },
    { k: 'back', label: 'ارتدّت للخلف', n: stats.back, c: 'bg-[#ef6f5e]' },
  ]

  return (
    <Lab title="تجربة رذرفورد: أطلق جسيمات ألفا على صفيحة الذهب" hint="قارن بين توقّع طومسون والنتيجة الفعلية">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <div className="inline-flex rounded-xl bg-leaf-100 p-1" role="tablist" aria-label="النموذج">
          {(
            [
              ['thomson', 'ما يتوقعه نموذج طومسون'],
              ['rutherford', 'ما حدث فعلاً (رذرفورد)'],
            ] as [Model, string][]
          ).map(([m, l]) => (
            <button
              key={m}
              role="tab"
              aria-selected={model === m}
              onClick={() => switchModel(m)}
              className={cn('rounded-lg px-3 py-1.5 text-sm font-semibold transition', model === m ? 'bg-leaf-700 text-white shadow' : 'text-leaf-800 hover:bg-leaf-200')}
            >
              {l}
            </button>
          ))}
        </div>
        <button className="btn" onClick={() => setRunning(!running)}>
          {running ? <Pause size={15} /> : <Play size={15} />} {running ? 'إيقاف' : 'تشغيل'}
        </button>
        <button className="btn btn-primary" onClick={() => (burstRef.current += 150)}>
          <Rocket size={15} /> أطلق ١٥٠ جسيماً دفعة واحدة
        </button>
        <button className="btn" onClick={reset}>
          <RotateCcw size={15} /> تصفير
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-leaf-800 bg-[#0c1a13] shadow-inner">
        <canvas ref={canvasRef} style={{ width: '100%', aspectRatio: `${W} / ${H}`, display: 'block' }} role="img" aria-label="محاكاة تجربة رذرفورد" />
      </div>

      <div className="mt-3 grid gap-4 md:grid-cols-[1fr_1.25fr]">
        <div className="space-y-3">
          <label className="block text-sm font-semibold text-leaf-800">
            معدل الإطلاق: <span className="mathfont text-base">{rate}</span> جسيم/ثانية
            <input type="range" min={2} max={50} value={rate} onChange={(e) => setRate(+e.target.value)} aria-label="معدل الإطلاق" />
          </label>
          <div className="rounded-xl border border-leaf-200 bg-white p-3 text-sm leading-[1.9] text-leaf-800">
            <div className="mb-1 flex items-center gap-2 font-semibold">
              <Crosshair size={15} /> مفتاح الألوان
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              <span><i className="me-1.5 inline-block h-2.5 w-2.5 rounded-full bg-[#6fd07a]" />وميض أخضر: نفذ</span>
              <span><i className="me-1.5 inline-block h-2.5 w-2.5 rounded-full bg-[#f2c14e]" />أصفر: انحرف</span>
              <span><i className="me-1.5 inline-block h-2.5 w-2.5 rounded-full bg-[#ef6f5e]" />أحمر: ارتدّ</span>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-leaf-200 bg-white p-3">
          <div className="mb-2 flex items-center justify-between text-sm font-semibold text-leaf-800">
            <span>إحصاء النتائج</span>
            <span>
              المجموع: <span className="mathfont">{stats.total}</span>
            </span>
          </div>
          <div className="space-y-2">
            {bars.map((b) => (
              <div key={b.k}>
                <div className="mb-0.5 flex justify-between text-xs text-leaf-800">
                  <span>{b.label}</span>
                  <span className="mathfont">
                    {b.n} ({pct(b.n).toFixed(1)}%)
                  </span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-leaf-100" dir="ltr">
                  <div className={cn('h-full rounded-full transition-all duration-300', b.c)} style={{ width: `${pct(b.n)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-3 text-xs leading-[1.9] text-leaf-700">
        ملاحظة: المحاكاة تبالغ في نسبة الجسيمات المرتدة لتصبح مرئية؛ في التجربة الحقيقية ارتدّ نحو جسيم واحد من كل ثمانية آلاف تقريباً.
      </p>
    </Lab>
  )
}

const QS: Q[] = [
  {
    q: 'ماذا استنتج رذرفورد من نفاذ معظم جسيمات ألفا دون انحراف؟',
    options: ['أن الذهب لا يحوي إلكترونات', 'أن معظم حجم الذرة فراغ', 'أن الذرة كرة صلبة', 'أن جسيمات ألفا سالبة'],
    answer: 1,
    why: 'لو كانت الذرة ممتلئة لاصطدمت بها الجسيمات وانحرفت؛ نفاذها دون انحراف يدل أن معظم الحجم فراغ.',
  },
  {
    q: 'ما الذي دلّ عليه ارتداد جزء صغير من جسيمات ألفا وانحراف بعضها بزوايا مختلفة؟',
    options: ['وجود جزء موجب صغير يمثل معظم كتلة الذرة (النواة)', 'وجود شحنة سالبة منتشرة في الذرة', 'أن الإلكترونات تدفع جسيمات ألفا', 'أن الصفيحة غير رقيقة'],
    answer: 0,
    why: 'ألفا موجبة؛ ولا يردّها للخلف إلا جسم موجب كثيف الكتلة والشحنة في حجم صغير جداً: النواة.',
  },
  {
    q: 'لماذا لا تستطيع الإلكترونات ردّ جسيمات ألفا عن مسارها بشكل ملحوظ؟',
    options: ['لأنها موجبة', 'لأن كتلتها أصغر بآلاف المرات من كتلة جسيم ألفا', 'لأنها لا تتحرك', 'لأنها داخل النواة'],
    answer: 1,
    why: r`كتلة الإلكترون صغيرة جداً ($\tfrac{1}{1860}$ من كتلة نواة الهيدروجين) فلا تؤثر في جسيم ألفا الأثقل بكثير، كأن كرة بولينغ تعبر سحابة من ذرات الغبار.`,
  },
]

export default function RutherfordTab() {
  return (
    <div className="space-y-6">
      <Card>
        <H2 icon={<Crosshair size={20} />} sub="الصفحة 4 من الكتاب">تجربة رذرفورد والنواة</H2>
        <div className="space-y-4">
          <Callout tone="book" title="تجربة رذرفورد">
            <p>قام رذرفورد بتجربته الآتية: أسقط رزمة من جسيمات ألفا (جسيمات موجبة الشحنة) على صفيحة ذهب رقيقة.</p>
          </Callout>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              ['١', 'مصدر جسيمات ألفا', 'يقذف حزمة من الجسيمات الموجبة.'],
              ['٢', 'صفيحة ذهب رقيقة جداً', 'في مسار الحزمة، فتمرّ عبر طبقات قليلة من الذرات.'],
              ['٣', 'شاشة مطلية بـ ZnS', 'ترصد مواضع اصطدام الجسيمات بوميض ضوئي.'],
            ].map(([n, t, d]) => (
              <div key={n} className="rounded-2xl border border-leaf-200 bg-white p-3">
                <div className="mb-1 flex items-center gap-2 font-semibold text-leaf-800">
                  <span className="grid h-7 w-7 place-items-center rounded-lg bg-leaf-700 text-sm text-white">{n}</span>
                  {t}
                </div>
                <p className="text-sm leading-[1.85] text-leaf-800/90">{d}</p>
              </div>
            ))}
          </div>
          <P>لماذا الذهب؟ لأنه يمكن طرقه إلى صفائح رقيقة جداً. هذا اختيار عملي من التجربة؛ والكتاب يذكر «صفيحة ذهب رقيقة» دون تفصيل السبب.</P>
        </div>
      </Card>

      <RutherfordLab />

      <Card>
        <H2 sub="الصفحة 4 من الكتاب — من الملاحظة إلى الاستنتاج">ماذا لاحظ رذرفورد؟ وماذا استنتج؟</H2>
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-2xl border border-leaf-300 bg-leaf-50 p-4">
            <div className="mb-1 text-sm font-bold text-leaf-700">الملاحظة ١ (من الكتاب)</div>
            <p>معظم جسيمات ألفا تنفذ من صفيحة الذهب دون أن تنحرف.</p>
            <div className="my-2 text-center text-leaf-500">↓ مما يدل أنّ</div>
            <p className="font-semibold text-leaf-900">معظم حجم الذرة فراغ.</p>
          </div>
          <div className="rounded-2xl border border-leaf-300 bg-leaf-50 p-4">
            <div className="mb-1 text-sm font-bold text-leaf-700">الملاحظة ٢ (من الكتاب)</div>
            <p>جزء صغير من جسيمات ألفا ارتدّ وبعضها انحرف بزوايا مختلفة.</p>
            <div className="my-2 text-center text-leaf-500">↓ مما يدل أنّ</div>
            <p className="font-semibold text-leaf-900">الذرة تحوي جزءاً موجباً يمثل معظم كتلتها، سمّاه رذرفورد «النواة».</p>
          </div>
        </div>

        <div className="mt-5 overflow-x-auto scroll-thin">
          <table className="w-full min-w-[520px] border-separate border-spacing-0 overflow-hidden rounded-2xl border border-leaf-200 text-sm">
            <caption className="mb-2 text-start font-semibold text-leaf-800">مقارنة: نموذج طومسون ونموذج رذرفورد (إضافة من المختبر)</caption>
            <thead>
              <tr className="bg-leaf-700 text-white">
                <th className="p-2.5 text-start">الجانب</th>
                <th className="p-2.5 text-start">طومسون</th>
                <th className="p-2.5 text-start">رذرفورد</th>
              </tr>
            </thead>
            <tbody className="[&_td]:border-t [&_td]:border-leaf-200 [&_td]:p-2.5 [&_tr:nth-child(even)]:bg-leaf-50">
              <tr><td className="font-semibold">الشحنة الموجبة</td><td>منتشرة في كامل الذرة</td><td>مركّزة في نواة صغيرة</td></tr>
              <tr><td className="font-semibold">الكتلة</td><td>موزعة بانتظام</td><td>معظمها في النواة</td></tr>
              <tr><td className="font-semibold">الفراغ</td><td>لا فراغ</td><td>معظم الحجم فراغ</td></tr>
              <tr><td className="font-semibold">الإلكترونات</td><td>مغروسة داخل الكرة</td><td>حول النواة</td></tr>
              <tr><td className="font-semibold">الدليل التجريبي</td><td>تفسير للتعادل فقط</td><td>انحراف وارتداد جسيمات ألفا</td></tr>
            </tbody>
          </table>
        </div>
      </Card>

      <Callout tone="enrich" title="إثراء: كيف فكّر رذرفورد؟">
        <ul className="list-disc space-y-1 ps-5">
          <li>
            جسيم ألفا هو نواة هيليوم، وكتلته تقارب <Tex c={r`4\times 1836\approx 7344`} /> ضعف كتلة الإلكترون؛ لذلك لا تهزّه الإلكترونات.
          </li>
          <li>قال رذرفورد إن ارتداد ألفا كان «أشبه بإطلاق قذيفة على ورقة رقيقة فترتدّ إليك».</li>
          <li>
            قُدِّر قطر النواة بنحو <Tex c={r`10^{-15}\ \text{m}`} /> مقابل <Tex c={r`10^{-10}\ \text{m}`} /> للذرّة كلها؛ أي أن النواة أصغر من الذرة بنحو مئة ألف مرة.
          </li>
          <li>
            بقي نموذج رذرفورد ناقصاً: لماذا لا تسقط الإلكترونات السالبة نحو النواة الموجبة؟ هذا السؤال قاد <strong>بور</strong> إلى نموذجه — التبويب التالي.
          </li>
        </ul>
      </Callout>

      <MathBox title="مقارنة الأحجام (من اليسار إلى اليمين)">
        <Tex block c={r`\dfrac{d_{\text{atom}}}{d_{\text{nucleus}}}\approx\dfrac{10^{-10}}{10^{-15}}=10^{-10-(-15)}=10^{5}=100\,000`} />
      </MathBox>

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
