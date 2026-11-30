import { useState, type ReactNode } from 'react'
import { BookOpen, Lightbulb, Sparkles, TriangleAlert, FlaskConical, CircleCheck, CircleX, RotateCcw, Compass, Minus, Plus } from 'lucide-react'
import { ELEMENTS, type Category } from '@/lib/chem'
import { Rich } from '@/lib/rich'
import { cn } from '@/utils/cn'

/* ------------------------------------------------------------------ */
/* Callouts — every block says where it comes from                     */
/* ------------------------------------------------------------------ */
type Tone = 'book' | 'explain' | 'enrich' | 'warn' | 'think' | 'method'

const TONES: Record<Tone, { label: string; icon: ReactNode; box: string; chip: string }> = {
  book: {
    label: 'من الكتاب المدرسي',
    icon: <BookOpen size={15} />,
    box: 'border-leaf-300 bg-leaf-50/90',
    chip: 'bg-leaf-700 text-white',
  },
  explain: {
    label: 'شرح المختبر',
    icon: <Lightbulb size={15} />,
    box: 'border-sky/30 bg-sky/5',
    chip: 'bg-sky text-white',
  },
  enrich: {
    label: 'إثراء',
    icon: <Sparkles size={15} />,
    box: 'border-sand-200 bg-sand-50',
    chip: 'bg-sand-500 text-white',
  },
  warn: {
    label: 'خطأ شائع',
    icon: <TriangleAlert size={15} />,
    box: 'border-clay/40 bg-clay/10',
    chip: 'bg-clay text-white',
  },
  think: {
    label: 'فكّر',
    icon: <Compass size={15} />,
    box: 'border-leaf-300 bg-white',
    chip: 'bg-leaf-500 text-white',
  },
  method: {
    label: 'طريقة الحل',
    icon: <FlaskConical size={15} />,
    box: 'border-leaf-300 bg-leaf-100/70',
    chip: 'bg-leaf-600 text-white',
  },
}

export function Callout({ tone, title, children, className }: { tone: Tone; title?: string; children: ReactNode; className?: string }) {
  const t = TONES[tone]
  return (
    <aside className={cn('rounded-2xl border p-4 sm:p-5', t.box, className)}>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <span className={cn('inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold', t.chip)}>
          {t.icon}
          {t.label}
        </span>
        {title && <span className="font-semibold text-leaf-900">{title}</span>}
      </div>
      <div className="space-y-2 text-[0.96rem] leading-[1.95] text-leaf-900/90">{children}</div>
    </aside>
  )
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('card p-4 sm:p-6', className)}>{children}</div>
}

export function H2({ icon, children, sub }: { icon?: ReactNode; children: ReactNode; sub?: string }) {
  return (
    <div className="mb-4 flex items-start gap-3">
      {icon && (
        <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-leaf-400 to-leaf-700 text-white shadow-md shadow-leaf-700/20">
          {icon}
        </span>
      )}
      <div>
        <h2 className="text-xl font-bold leading-snug text-leaf-900 sm:text-2xl">{children}</h2>
        {sub && <p className="mt-0.5 text-sm text-leaf-700">{sub}</p>}
      </div>
    </div>
  )
}

export function H3({ children }: { children: ReactNode }) {
  return <h3 className="mb-2 text-lg font-bold text-leaf-800">{children}</h3>
}

export function LabBadge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-leaf-900 px-3 py-1 text-xs font-semibold text-leaf-100">
      <FlaskConical size={13} />
      {children}
    </span>
  )
}

/** Frame for an interactive lab */
export function Lab({ title, children, hint }: { title: string; children: ReactNode; hint?: string }) {
  return (
    <section className="overflow-hidden rounded-[1.4rem] border border-leaf-300 bg-white shadow-[0_18px_40px_-24px_rgba(31,59,44,0.5)]">
      <header className="flex flex-wrap items-center justify-between gap-2 bg-gradient-to-l from-leaf-800 to-leaf-600 px-4 py-2.5 text-white">
        <div className="flex items-center gap-2 font-semibold">
          <FlaskConical size={18} />
          {title}
        </div>
        {hint && <span className="text-xs text-leaf-100">{hint}</span>}
      </header>
      <div className="bg-gradient-to-b from-leaf-50/70 to-white p-4 sm:p-5">{children}</div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Controls                                                            */
/* ------------------------------------------------------------------ */
export function Stepper({
  label,
  value,
  onChange,
  min = 0,
  max = 99,
  color = 'bg-leaf-700',
  hint,
}: {
  label: ReactNode
  value: number
  onChange: (v: number) => void
  min?: number
  max?: number
  color?: string
  hint?: string
}) {
  return (
    <div className="rounded-2xl border border-leaf-200 bg-white p-3 text-center">
      <div className="mb-1 flex items-center justify-center gap-2 text-sm font-semibold text-leaf-800">
        <span className={cn('inline-block h-3 w-3 rounded-full', color)} />
        {label}
      </div>
      <div className="flex items-center justify-center gap-3" dir="ltr">
        <button className="btn !px-2.5" onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} aria-label="إنقاص">
          <Minus size={16} />
        </button>
        <span className="mathfont w-12 text-3xl font-semibold tabular-nums text-leaf-900">{value}</span>
        <button className="btn !px-2.5" onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label="زيادة">
          <Plus size={16} />
        </button>
      </div>
      {hint && <div className="mt-1 text-[0.72rem] text-leaf-600">{hint}</div>}
    </div>
  )
}

const CAT_STYLE: Record<Category, string> = {
  nonmetal: 'bg-sky/10 border-sky/30 text-leaf-900 hover:bg-sky/20',
  metal: 'bg-sand-100 border-sand-200 text-leaf-900 hover:bg-sand-200',
  noble: 'bg-leaf-100 border-leaf-300 text-leaf-900 hover:bg-leaf-200',
}

export function ElementPicker({
  value,
  onChange,
  only,
  compact,
}: {
  value: number
  onChange: (z: number) => void
  only?: number[]
  compact?: boolean
}) {
  const list = only ? ELEMENTS.filter((e) => only.includes(e.z)) : ELEMENTS
  return (
    <div>
      <div
        dir="ltr"
        className={cn('grid gap-1.5', compact ? 'grid-cols-5 sm:grid-cols-10' : 'grid-cols-5 sm:grid-cols-10')}
        role="radiogroup"
        aria-label="اختيار العنصر"
      >
        {list.map((e) => (
          <button
            key={e.z}
            role="radio"
            aria-checked={value === e.z}
            title={e.ar}
            onClick={() => onChange(e.z)}
            className={cn(
              'relative rounded-xl border px-1 pb-1 pt-3 text-center transition',
              CAT_STYLE[e.cat],
              value === e.z && '!border-leaf-700 !bg-leaf-700 !text-white shadow-lg ring-2 ring-leaf-300',
            )}
          >
            <span className="mathfont absolute left-1.5 top-0.5 text-[0.65rem] opacity-70">{e.z}</span>
            <span className="mathfont block text-lg font-semibold leading-tight">{e.sym}</span>
          </button>
        ))}
      </div>
      <div className="mt-2 flex flex-wrap items-center justify-center gap-3 text-[0.72rem] text-leaf-700">
        <span className="inline-flex items-center gap-1"><i className="inline-block h-2.5 w-2.5 rounded bg-sand-200" />فلزّ</span>
        <span className="inline-flex items-center gap-1"><i className="inline-block h-2.5 w-2.5 rounded bg-sky/30" />لافلزّ</span>
        <span className="inline-flex items-center gap-1"><i className="inline-block h-2.5 w-2.5 rounded bg-leaf-300" />غاز نبيل</span>
      </div>
    </div>
  )
}

export function Pill({ children, tone = 'leaf' }: { children: ReactNode; tone?: 'leaf' | 'clay' | 'sky' | 'sand' }) {
  const m = {
    leaf: 'bg-leaf-100 text-leaf-800 border-leaf-300',
    clay: 'bg-clay/10 text-[#9a4a2a] border-clay/40',
    sky: 'bg-sky/10 text-[#2b5f80] border-sky/30',
    sand: 'bg-sand-100 text-sand-700 border-sand-200',
  }[tone]
  return <span className={cn('inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-sm font-semibold', m)}>{children}</span>
}

/** Box for math that must always flow left → right */
export function MathBox({ children, title }: { children: ReactNode; title?: string }) {
  return (
    <div className="rounded-2xl border border-leaf-200 bg-white p-3">
      {title && <div className="mb-1 text-center text-xs font-semibold text-leaf-600">{title}</div>}
      <div dir="ltr" className="overflow-x-auto scroll-thin text-center">
        {children}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Question                                                            */
/* ------------------------------------------------------------------ */
export interface Q {
  q: string
  options: string[]
  answer: number
  why: string
  /** Optional topic label */
  topic?: string
}

export function Question({
  item,
  index,
  onResult,
  compact,
  noRetry,
}: {
  item: Q
  index?: number
  onResult?: (correct: boolean) => void
  compact?: boolean
  noRetry?: boolean
}) {
  const [picked, setPicked] = useState<number | null>(null)
  const done = picked !== null
  return (
    <div className={cn('rounded-2xl border border-leaf-200 bg-white', compact ? 'p-3' : 'p-4')}>
      <div className="mb-3 flex items-start gap-2.5">
        {index !== undefined && (
          <span className="mathfont mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-leaf-700 text-sm font-semibold text-white">{index}</span>
        )}
        <div className="font-medium leading-[1.9] text-leaf-900">
          <Rich>{item.q}</Rich>
        </div>
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        {item.options.map((o, i) => {
          const isRight = i === item.answer
          const isPicked = picked === i
          return (
            <button
              key={i}
              disabled={done}
              onClick={() => {
                setPicked(i)
                onResult?.(i === item.answer)
              }}
              className={cn(
                'flex items-center gap-2 rounded-xl border px-3 py-2 text-start text-[0.95rem] transition',
                !done && 'border-leaf-200 bg-leaf-50/60 hover:border-leaf-400 hover:bg-leaf-100',
                done && isRight && 'border-leaf-500 bg-leaf-100 text-leaf-900',
                done && isPicked && !isRight && 'border-clay bg-clay/10',
                done && !isPicked && !isRight && 'opacity-55',
              )}
            >
              <span className="mathfont grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white text-xs font-semibold text-leaf-700 ring-1 ring-leaf-300">
                {String.fromCharCode(65 + i)}
              </span>
              <span className="flex-1">
                <Rich>{o}</Rich>
              </span>
              {done && isRight && <CircleCheck size={18} className="text-leaf-600" />}
              {done && isPicked && !isRight && <CircleX size={18} className="text-clay" />}
            </button>
          )
        })}
      </div>
      {done && (
        <div className={cn('anim-fade-up mt-3 rounded-xl p-3 text-sm leading-[1.9]', picked === item.answer ? 'bg-leaf-100 text-leaf-900' : 'bg-clay/10 text-[#7a3a20]')}>
          <div className="mb-1 flex items-center justify-between gap-2 font-semibold">
            <span>{picked === item.answer ? 'إجابة صحيحة ✓' : 'ليست الإجابة الصحيحة'}</span>
            {!noRetry && (
              <button className="inline-flex items-center gap-1 text-xs underline-offset-2 hover:underline" onClick={() => setPicked(null)}>
                <RotateCcw size={12} /> أعد المحاولة
              </button>
            )}
          </div>
          <Rich>{item.why}</Rich>
        </div>
      )}
    </div>
  )
}

export function Reveal({ label = 'أظهر الحل', children }: { label?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <button className={cn('btn', open && 'btn-active')} onClick={() => setOpen(!open)}>
        {open ? 'إخفاء الحل' : label}
      </button>
      {open && <div className="anim-fade-up mt-3">{children}</div>}
    </div>
  )
}
