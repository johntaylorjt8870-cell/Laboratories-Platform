import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState, type ComponentType } from 'react'
import { Rocket, Zap, Crosshair, Orbit, Layers, Fingerprint, Magnet, CircleDot, Copy, Trophy, Map as MapIcon, ChevronLeft, ChevronRight } from 'lucide-react'
import { TopContactBar, BottomContactCard } from '@/components/Whatsapp'
import { cn } from '@/utils/cn'

const IntroTab = lazy(() => import('@/tabs/IntroTab'))
const ThomsonTab = lazy(() => import('@/tabs/ThomsonTab'))
const RutherfordTab = lazy(() => import('@/tabs/RutherfordTab'))
const BohrTab = lazy(() => import('@/tabs/BohrTab'))
const LevelsTab = lazy(() => import('@/tabs/LevelsTab'))
const ElementTab = lazy(() => import('@/tabs/ElementTab'))
const IonsTab = lazy(() => import('@/tabs/IonsTab'))
const LewisTab = lazy(() => import('@/tabs/LewisTab'))
const IsotopesTab = lazy(() => import('@/tabs/IsotopesTab'))
const QuizTab = lazy(() => import('@/tabs/QuizTab'))
const SummaryTab = lazy(() => import('@/tabs/SummaryTab'))

interface TabDef {
  id: string
  label: string
  short: string
  icon: ComponentType<{ size?: number }>
}

const TABS: TabDef[] = [
  { id: 'intro', label: 'انطلاق', short: 'انطلاق', icon: Rocket },
  { id: 'thomson', label: 'الإلكترون وطومسون', short: 'طومسون', icon: Zap },
  { id: 'rutherford', label: 'تجربة رذرفورد', short: 'رذرفورد', icon: Crosshair },
  { id: 'bohr', label: 'نموذج بور', short: 'بور', icon: Orbit },
  { id: 'levels', label: 'السويات والتوزيع', short: 'السويات', icon: Layers },
  { id: 'element', label: 'العدد الذري والعنصر', short: 'العنصر', icon: Fingerprint },
  { id: 'ions', label: 'الثمانية والأيونات', short: 'الأيونات', icon: Magnet },
  { id: 'lewis', label: 'تمثيل لويس', short: 'لويس', icon: CircleDot },
  { id: 'isotopes', label: 'النظائر', short: 'النظائر', icon: Copy },
  { id: 'quiz', label: 'الاختبار الشامل', short: 'اختبار', icon: Trophy },
  { id: 'summary', label: 'خلاصة وإثراء', short: 'الخلاصة', icon: MapIcon },
]

export default function App() {
  const [active, setActive] = useState<string>('intro')
  const [visited, setVisited] = useState<Set<string>>(() => new Set(['intro']))
  const navRef = useRef<HTMLDivElement>(null)
  const topRef = useRef<HTMLDivElement>(null)

  const go = useCallback((id: string) => {
    setActive(id)
    setVisited((v) => (v.has(id) ? v : new Set(v).add(id)))
    window.setTimeout(() => topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 30)
  }, [])

  useEffect(() => {
    const btn = navRef.current?.querySelector<HTMLElement>(`[data-tab="${active}"]`)
    btn?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
  }, [active])

  const idx = TABS.findIndex((t) => t.id === active)
  const prev = TABS[idx - 1]
  const next = TABS[idx + 1]
  const progress = useMemo(() => Math.round((visited.size / TABS.length) * 100), [visited])

  const body = (() => {
    switch (active) {
      case 'intro':
        return <IntroTab go={go} visited={visited} />
      case 'thomson':
        return <ThomsonTab />
      case 'rutherford':
        return <RutherfordTab />
      case 'bohr':
        return <BohrTab />
      case 'levels':
        return <LevelsTab />
      case 'element':
        return <ElementTab />
      case 'ions':
        return <IonsTab />
      case 'lewis':
        return <LewisTab />
      case 'isotopes':
        return <IsotopesTab />
      case 'quiz':
        return <QuizTab />
      default:
        return <SummaryTab go={go} visited={visited} />
    }
  })()

  return (
    <div dir="rtl" lang="ar" className="min-h-screen">
      <TopContactBar />

      <header className="sticky top-0 z-30 border-b border-leaf-200/80 bg-leaf-50/90 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-3 pt-2">
          <div className="mb-1.5 flex items-center justify-between gap-3 px-1">
            <div className="flex items-center gap-2 text-sm font-bold text-leaf-900">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-leaf-700 text-white">
                <Orbit size={16} />
              </span>
              مختبر الذرّة والعنصر
            </div>
            <div className="flex items-center gap-2 text-xs text-leaf-700">
              <span>التقدّم</span>
              <div className="h-2 w-24 overflow-hidden rounded-full bg-leaf-200" dir="ltr">
                <div className="h-full rounded-full bg-gradient-to-r from-leaf-400 to-leaf-700 transition-all duration-500" style={{ width: `${progress}%` }} />
              </div>
              <span className="mathfont w-9">{progress}%</span>
            </div>
          </div>
          <nav ref={navRef} className="scroll-thin flex gap-1.5 overflow-x-auto pb-2" aria-label="تبويبات الدرس" role="tablist">
            {TABS.map((t, i) => {
              const Icon = t.icon
              const on = t.id === active
              const seen = visited.has(t.id)
              return (
                <button
                  key={t.id}
                  data-tab={t.id}
                  role="tab"
                  aria-selected={on}
                  onClick={() => go(t.id)}
                  className={cn(
                    'group relative flex shrink-0 items-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold transition-all',
                    on
                      ? 'border-leaf-700 bg-gradient-to-br from-leaf-600 to-leaf-800 text-white shadow-lg shadow-leaf-700/25'
                      : 'border-leaf-200 bg-white text-leaf-800 hover:border-leaf-400 hover:bg-leaf-100',
                  )}
                >
                  <span className={cn('grid h-6 w-6 place-items-center rounded-lg', on ? 'bg-white/20' : seen ? 'bg-leaf-200 text-leaf-700' : 'bg-leaf-100 text-leaf-500')}>
                    <Icon size={15} />
                  </span>
                  <span className="hidden whitespace-nowrap lg:inline">{t.label}</span>
                  <span className="whitespace-nowrap lg:hidden">{t.short}</span>
                  <span className={cn('mathfont text-[0.65rem] opacity-60', on && 'opacity-80')}>{i}</span>
                  {seen && !on && <span className="absolute -top-1 end-1 h-2 w-2 rounded-full bg-leaf-500 ring-2 ring-white" />}
                </button>
              )
            })}
          </nav>
        </div>
      </header>

      <main ref={topRef} className="mx-auto max-w-6xl scroll-mt-28 px-3 py-6 sm:px-4">
        <Suspense
          fallback={
            <div className="grid min-h-[40vh] place-items-center text-leaf-600">
              <div className="flex items-center gap-3">
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-leaf-300 border-t-leaf-700" />
                جارٍ تحضير المختبر…
              </div>
            </div>
          }
        >
          <div key={active} className="anim-fade-up">
            {body}
          </div>
        </Suspense>

        <div className="mt-8 flex items-center justify-between gap-3">
          {prev ? (
            <button className="btn" onClick={() => go(prev.id)}>
              <ChevronRight size={18} /> {prev.label}
            </button>
          ) : (
            <span />
          )}
          {next ? (
            <button className="btn btn-primary" onClick={() => go(next.id)}>
              {next.label} <ChevronLeft size={18} />
            </button>
          ) : (
            <span />
          )}
        </div>

        <div className="mt-10">
          <BottomContactCard />
        </div>
        <p className="mt-6 pb-6 text-center text-xs leading-[1.9] text-leaf-600">
          مختبر تفاعلي مبني على الدرس الأول «الذرّة والعنصر» (الكيمياء البنيوية، الصف الثامن). الصناديق الموسومة «من الكتاب المدرسي» تنقل نص الكتاب، وما عداها شرحٌ وإثراءٌ من المختبر.
        </p>
      </main>
    </div>
  )
}
