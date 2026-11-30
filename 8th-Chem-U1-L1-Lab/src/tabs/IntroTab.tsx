import { useState } from 'react'
import { Target, ArrowLeft, Check } from 'lucide-react'
import { AtomDiagram } from '@/components/AtomDiagram'
import { Callout, Card, H2, Lab, MathBox } from '@/components/ui'
import { P, Tex, r } from '@/lib/rich'
import { cn } from '@/utils/cn'

const OBJECTIVES = [
  { t: 'يتعرّف نموذج رذرفورد للذرّة.', tab: 'rutherford' },
  { t: 'يتعرّف نموذج بور للذرّة.', tab: 'bohr' },
  { t: 'يمثّل توزّع الإلكترونات على مداراتها حول النواة في سويّات الطاقة الرئيسيّة.', tab: 'levels' },
  { t: 'يحدّد البُنية الإلكترونيّة للذرّة من عددها الذرّي.', tab: 'levels' },
  { t: 'يحدّد مفهوم العنصر الكيميائي.', tab: 'element' },
  { t: 'يشرح تشكّل الأيون أحادي التكافؤ.', tab: 'ions' },
  { t: 'يكتب تمثيل لويس للذرّات.', tab: 'lewis' },
  { t: 'يتعرّف النظائر.', tab: 'isotopes' },
]

const KEYWORDS = ['النواة', 'الإلكترونات', 'النظائر', 'السويات الرئيسية', 'قاعدة الثمانية', 'النشاط الكيميائي', 'الأيون']

export default function IntroTab({ go, visited }: { go: (id: string) => void; visited: Set<string> }) {
  const [dAtom, setDAtom] = useState(100)
  const dNuc = dAtom / 1e5 // metres
  const mm = dNuc * 1000
  const dotPx = Math.max(2, Math.min(14, mm * 6))

  return (
    <div className="space-y-6">
      {/* HERO */}
      <section className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-leaf-700 via-leaf-600 to-leaf-800 p-6 text-white shadow-xl sm:p-10">
        <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.12]" aria-hidden="true">
          <defs>
            <pattern id="hexdots" width="28" height="28" patternUnits="userSpaceOnUse">
              <circle cx="3" cy="3" r="1.6" fill="#fff" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hexdots)" />
        </svg>
        <div className="relative grid items-center gap-6 md:grid-cols-[1.2fr_0.8fr]">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm ring-1 ring-white/25">
              الكيمياء البنيوية · الوحدة الأولى · الدرس الأول
            </div>
            <h1 className="text-4xl font-bold leading-tight sm:text-5xl">الذرّة والعنصر</h1>
            <p className="mt-3 max-w-xl text-lg leading-[1.9] text-leaf-50">
              مختبر تفاعلي كامل: ادخل إلى قلب الذرّة، أعد تجارب العلماء بنفسك، وابنِ الإلكترونات والأيونات والنظائر بيديك.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <button className="btn !border-white !bg-white !text-leaf-800" onClick={() => go('thomson')}>
                ابدأ الرحلة <ArrowLeft size={16} />
              </button>
              <button className="btn !border-white/40 !bg-white/10 !text-white hover:!bg-white/20" onClick={() => go('quiz')}>
                اختبر مستواك
              </button>
            </div>
            <div className="mt-6 grid max-w-md grid-cols-3 gap-3 text-center">
              {[
                ['11', 'تبويباً'],
                ['10+', 'مختبرات تفاعلية'],
                ['40+', 'نشاطاً وسؤالاً'],
              ].map(([n, l]) => (
                <div key={l} className="rounded-2xl bg-white/12 p-2.5 ring-1 ring-white/20">
                  <div className="mathfont text-2xl font-bold">{n}</div>
                  <div className="text-xs text-leaf-100">{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="floaty mx-auto w-full max-w-[300px] rounded-full bg-white/10 p-2 ring-1 ring-white/25">
            <AtomDiagram shells={[2, 8, 1]} protons={11} neutrons={12} showParticles={false} size={300} className="h-auto w-full" showShellNames={false} />
          </div>
        </div>
      </section>

      <Card>
        <H2 icon={<Target size={20} />} sub="سؤال يفتح الدرس">ماذا لو كان معظم ما تلمسه فراغاً؟</H2>
        <Callout tone="think" title="فكّر قبل أن تتابع">
          <p>
            ضع يدك على الطاولة أمامك: تبدو صلبة وممتلئة. لكن التجارب التي ستعيد إجراءها في هذا المختبر قادت العلماء إلى استنتاج أن
            <strong> معظم حجم كل ذرّة فراغ</strong>، وأن كتلتها كلّها تقريباً محصورة في جزء متناهي الصغر في مركزها. أين ذهب «الامتلاء» الذي نشعر به؟
          </p>
        </Callout>
        <div className="mt-4 space-y-4">
          <P>الجواب يبدأ من سؤال أعمق: مِمَّ تتكوّن الذرّة؟ لم تأتِ الإجابة من النظر في المجهر، بل من تجارب قاست آثار جسيمات صغيرة على المادة. سنمشي على الخط نفسه: **طومسون**، ثم **رذرفورد**، ثم **بور**، ثم نستخدم ما تعلّمناه لتفسير الأيونات والنظائر وتمثيل لويس.</P>
        </div>
      </Card>

      <Lab title="مقياس الذرّة: كم هي صغيرة النواة؟" hint="حرّك المنزلق لتكبير الذرّة">
        <div className="grid items-center gap-5 md:grid-cols-2">
          <div className="space-y-4">
            <P>{r`تخيّل أنّنا كبّرنا الذرّة حتى صار قطرها بقدر ملعب. القطر الحقيقي للذرّة نحو $10^{-10}\ \text{m}$ وقطر النواة نحو $10^{-15}\ \text{m}$؛ أي أنّ نسبة القطرين $10^{5}$ تقريباً.`}</P>
            <label className="block text-sm font-semibold text-leaf-800">
              قطر الذرّة بعد التكبير: <span className="mathfont text-base">{dAtom}</span> متراً
              <input type="range" min={10} max={500} step={10} value={dAtom} onChange={(e) => setDAtom(+e.target.value)} aria-label="قطر الذرة المكبرة" />
            </label>
            <MathBox title="حساب قطر النواة (من اليسار إلى اليمين)">
              <Tex
                block
                c={r`d_{\text{nucleus}}=\dfrac{d_{\text{atom}}}{10^{5}}=\dfrac{${dAtom}}{100000}=${dNuc} \text{ m}=${Number(mm.toFixed(2))}\text{ mm}`}
              />
            </MathBox>
            <Callout tone="enrich" title="لماذا نشعر بالصلابة إذاً؟">
              <p>
                لأنّ إلكترونات الذرّات المتجاورة <strong>تتنافر</strong> (شحنات سالبة تتنافر)، فلا تستطيع ذرّات يدك أن تخترق ذرّات الطاولة. الصلابة قوّة كهربائية وليست امتلاءً بالمادة.
              </p>
            </Callout>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="relative grid aspect-square w-full max-w-[290px] place-items-center rounded-full border-2 border-dashed border-leaf-400 bg-[radial-gradient(circle,#e3f0e6_0%,#f3f8f4_70%)]">
              <div className="absolute inset-3 rounded-full border border-leaf-200" />
              <div
                className="rounded-full bg-proton shadow-[0_0_14px_3px_rgba(217,100,74,0.55)] transition-all"
                style={{ width: dotPx, height: dotPx }}
                aria-label="النواة"
              />
              <span className="absolute bottom-6 text-xs font-semibold text-leaf-700">الذرّة (فراغ في معظمها)</span>
            </div>
            <div className="text-center text-sm text-leaf-800">
              النقطة الحمراء = النواة <span className="mathfont">({Number(mm.toFixed(2))} mm)</span>، مرسومة بحجم أكبر قليلاً من حجمها الحقيقي كي تُرى.
            </div>
          </div>
        </div>
      </Lab>

      <Card>
        <H2 icon={<Check size={20} />} sub="ثمانية أهداف كما وردت في الكتاب — اضغط الهدف لتنتقل إلى المختبر الذي يحققه">
          أهداف الدرس
        </H2>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {OBJECTIVES.map((o, i) => {
            const done = visited.has(o.tab)
            return (
              <button
                key={i}
                onClick={() => go(o.tab)}
                className={cn(
                  'group flex items-center gap-3 rounded-2xl border p-3 text-start transition hover:-translate-y-0.5 hover:shadow-md',
                  done ? 'border-leaf-400 bg-leaf-100' : 'border-leaf-200 bg-white',
                )}
              >
                <span className={cn('mathfont grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-bold', done ? 'bg-leaf-600 text-white' : 'bg-leaf-100 text-leaf-700')}>
                  {done ? <Check size={16} /> : i + 1}
                </span>
                <span className="flex-1 text-[0.95rem] leading-[1.8]">{o.t}</span>
                <ArrowLeft size={16} className="text-leaf-400 transition group-hover:-translate-x-1" />
              </button>
            )
          })}
        </div>
        <div className="mt-5">
          <div className="mb-2 text-sm font-semibold text-leaf-700">الكلمات المفتاحية (كما في الكتاب)</div>
          <div className="flex flex-wrap gap-2">
            {KEYWORDS.map((k) => (
              <span key={k} className="rounded-full border border-leaf-300 bg-leaf-50 px-3 py-1 text-sm font-medium text-leaf-800">{k}</span>
            ))}
          </div>
        </div>
      </Card>

      <Callout tone="method" title="كيف تستخدم هذا المختبر؟">
        <ul className="list-disc space-y-1 ps-5">
          <li>كل تبويب في الأعلى يعالج فكرة واحدة من الدرس، ويضم نصّ الكتاب، وشرحاً موسّعاً، ومختبراً تفاعلياً، وأسئلة.</li>
          <li>الصناديق تُعلِمك بمصدر كل معلومة: <strong>من الكتاب</strong>، أو <strong>شرح المختبر</strong>، أو <strong>إثراء</strong> يتجاوز الكتاب.</li>
          <li>جميع الأعداد والرموز والمعادلات تُكتب من اليسار إلى اليمين، حتى داخل النص العربي.</li>
        </ul>
      </Callout>
    </div>
  )
}
