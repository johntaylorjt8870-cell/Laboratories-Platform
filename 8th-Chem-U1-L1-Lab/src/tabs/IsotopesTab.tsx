import { useState } from 'react'
import { Copy, Check, Clock, FlaskConical } from 'lucide-react'
import { AtomDiagram, Legend } from '@/components/AtomDiagram'
import { Callout, Card, H2, Lab, MathBox, Pill, Question, Stepper, type Q } from '@/components/ui'
import { P, Tex, r } from '@/lib/rich'
import { byZ, distribute, nuclearTex } from '@/lib/chem'
import { cn } from '@/utils/cn'

interface Iso {
  a: number
  ab: number
  name?: string
  rad?: boolean
}
const ISO: Record<number, Iso[]> = {
  1: [
    { a: 1, ab: 99.98, name: 'الهيدروجين العادي (بروتيوم)' },
    { a: 2, ab: 0.02, name: 'الديوتيريوم' },
    { a: 3, ab: 0, name: 'التريتيوم (مشع)', rad: true },
  ],
  6: [
    { a: 12, ab: 98.93, name: 'كربون-12' },
    { a: 13, ab: 1.07, name: 'كربون-13' },
    { a: 14, ab: 0, name: 'كربون-14 (مشع)', rad: true },
  ],
  8: [
    { a: 16, ab: 99.76, name: 'أكسجين-16' },
    { a: 17, ab: 0.04, name: 'أكسجين-17' },
    { a: 18, ab: 0.2, name: 'أكسجين-18' },
  ],
  10: [
    { a: 20, ab: 90.48, name: 'نيون-20' },
    { a: 21, ab: 0.27, name: 'نيون-21' },
    { a: 22, ab: 9.25, name: 'نيون-22' },
  ],
  12: [
    { a: 24, ab: 78.99, name: 'مغنزيوم-24' },
    { a: 25, ab: 10.0, name: 'مغنزيوم-25' },
    { a: 26, ab: 11.01, name: 'مغنزيوم-26' },
  ],
  17: [
    { a: 35, ab: 75.76, name: 'كلور-35' },
    { a: 37, ab: 24.24, name: 'كلور-37' },
  ],
}
const ZS = Object.keys(ISO).map(Number)

/* ------------------------------------------------------------ */
function HydrogenTrio() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {ISO[1].map((iso) => (
        <div key={iso.a} className="rounded-2xl border border-leaf-200 bg-white p-2 text-center">
          <AtomDiagram shells={[1]} protons={1} neutrons={iso.a - 1} size={170} className="mx-auto" showShellNames={false} />
          <Tex c={nuclearTex('H', iso.a, 1)} className="!text-2xl" />
          <div className="text-sm font-semibold text-leaf-900">{iso.name}</div>
          <div className="text-xs text-leaf-700">بروتون واحد · {iso.a - 1 === 0 ? 'بلا نيوترونات' : iso.a - 1 === 1 ? 'نيوترون واحد' : 'نيوترونان'}</div>
        </div>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------ */
function IsotopeLab() {
  const [z, setZ] = useState(8)
  const el = byZ(z)!
  const list = ISO[z]
  const [n, setN] = useState(8)
  const a = z + n
  const known = list.find((x) => x.a === a)
  const pickEl = (zz: number) => {
    setZ(zz)
    setN(ISO[zz][0].a - zz)
  }
  const maxAb = Math.max(...list.map((x) => x.ab), 1)
  return (
    <Lab title="مختبر النظائر: ثبّت البروتونات وغيّر النيوترونات" hint="العدد الذري ثابت ← العنصر نفسه">
      <div className="mb-3 flex flex-wrap justify-center gap-2" role="radiogroup" aria-label="العنصر">
        {ZS.map((zz) => {
          const x = byZ(zz)!
          return (
            <button key={zz} role="radio" aria-checked={zz === z} className={cn('btn', zz === z && 'btn-active')} onClick={() => pickEl(zz)}>
              <span className="mathfont">{x.sym}</span> {x.ar}
            </button>
          )
        })}
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <div>
          <div className="rounded-3xl border border-leaf-200 bg-gradient-to-b from-white to-leaf-50 p-2">
            <AtomDiagram shells={distribute(z)} protons={z} neutrons={n} size={330} className="mx-auto h-auto w-full max-w-[330px]" />
          </div>
          <div className="mt-1"><Legend /></div>
        </div>
        <div className="space-y-3">
          <Stepper label={`نيوترونات ${el.ar}`} value={n} min={0} max={z + 14} color="bg-neutron" onChange={setN} hint={`البروتونات ثابتة: ${z}`} />
          <div className="rounded-2xl border border-leaf-200 bg-white p-3 text-center">
            <div key={n} className="anim-pop"><Tex c={nuclearTex(el.sym, a, z)} className="!text-[2.6rem]" /></div>
            <div className="mb-1 text-sm font-semibold text-leaf-900">
              {known ? known.name : 'نظير غير موجود طبيعياً بكميات تُذكر'}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 text-sm">
              {known ? <Pill tone={known.rad ? 'clay' : 'leaf'}>{known.rad ? 'مشع (غير مستقر)' : 'نظير مستقر'}</Pill> : <Pill tone="sand">غير مألوف</Pill>}
              {known && <Pill tone="sky">النسبة في الطبيعة: <span className="mathfont">{known.ab > 0 ? `${known.ab}%` : 'أثر ضئيل'}</span></Pill>}
            </div>
          </div>
          <MathBox title="ماذا يتغير وماذا يثبت؟">
            <Tex block c={r`Z=${z}\;(\text{fixed}),\quad e=${z},\quad N=${n}\;\Rightarrow\;A=Z+N=${z}+${n}=${a}`} />
          </MathBox>
          <div className="rounded-2xl border border-leaf-200 bg-white p-3">
            <div className="mb-1 text-xs font-semibold text-leaf-700">النظائر الطبيعية لـ {el.ar} (طول الشريط ∝ النسبة)</div>
            <div className="space-y-1" dir="ltr">
              {list.map((x) => (
                <div key={x.a} className="flex items-center gap-2">
                  <span className="mathfont w-12 text-xs font-semibold">{x.a}{el.sym}</span>
                  <div className="h-3.5 flex-1 overflow-hidden rounded-full bg-leaf-100">
                    <div className={cn('h-full rounded-full transition-all', x.a === a ? 'bg-leaf-600' : 'bg-leaf-300')} style={{ width: `${Math.max(x.ab > 0 ? 2 : 0, (x.ab / maxAb) * 100)}%` }} />
                  </div>
                  <span className="mathfont w-14 text-end text-xs">{x.ab > 0 ? `${x.ab}%` : 'trace'}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Lab>
  )
}

/* ------------------------------------------------------------ */
interface Row {
  sym: string
  z: number
  a: number
}
function FillTable({ title, rows, hint }: { title: string; rows: Row[]; hint: string }) {
  const [v, setV] = useState<Record<string, string>>({})
  const [checked, setChecked] = useState(false)
  const set = (k: string, x: string) => {
    setChecked(false)
    setV({ ...v, [k]: x.replace(/[^0-9]/g, '') })
  }
  const right = (row: Row, f: 'p' | 'e' | 'n') => (f === 'n' ? row.a - row.z : row.z)
  const allOk = rows.every((row) => (['p', 'e', 'n'] as const).every((f) => Number(v[`${row.a}-${f}`]) === right(row, f) && v[`${row.a}-${f}`] !== undefined && v[`${row.a}-${f}`] !== ''))
  return (
    <Lab title={title} hint={hint}>
      <div className="overflow-x-auto scroll-thin" dir="ltr">
        <table className="w-full min-w-[480px] border-separate border-spacing-0 overflow-hidden rounded-2xl border border-leaf-200 text-center">
          <thead>
            <tr className="bg-leaf-700 text-sm text-white">
              <th className="p-2">symbol</th>
              <th className="p-2" dir="rtl">عدد البروتونات</th>
              <th className="p-2" dir="rtl">عدد الإلكترونات</th>
              <th className="p-2" dir="rtl">عدد النيوترونات</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.a} className="border-t border-leaf-100 even:bg-leaf-50">
                <td className="p-2"><Tex c={nuclearTex(row.sym, row.a, row.z)} className="!text-2xl" /></td>
                {(['p', 'e', 'n'] as const).map((f) => {
                  const k = `${row.a}-${f}`
                  const ok = checked && Number(v[k]) === right(row, f) && v[k] !== undefined && v[k] !== ''
                  const bad = checked && !ok
                  return (
                    <td key={f} className="p-1.5">
                      <input
                        inputMode="numeric"
                        aria-label={`${f} ${row.a}`}
                        value={v[k] ?? ''}
                        onChange={(e) => set(k, e.target.value)}
                        className={cn('mathfont w-16 rounded-lg border px-1 py-1.5 text-center text-lg outline-none focus:ring-2 focus:ring-leaf-300', ok && 'border-leaf-500 bg-leaf-100', bad && 'border-clay bg-clay/10', !checked && 'border-leaf-300')}
                      />
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button className="btn btn-primary" onClick={() => setChecked(true)}><Check size={15} /> تحقق</button>
        <button
          className="btn"
          onClick={() => {
            const o: Record<string, string> = {}
            rows.forEach((row) => (['p', 'e', 'n'] as const).forEach((f) => (o[`${row.a}-${f}`] = String(right(row, f)))))
            setV(o)
            setChecked(true)
          }}
        >
          أظهر الحل
        </button>
        {checked && <span className="text-sm font-semibold text-leaf-800">{allOk ? 'ممتاز! كل الخانات صحيحة.' : 'راجع الخانات الحمراء: N = A − Z، والبروتونات = الإلكترونات = Z.'}</span>}
      </div>
    </Lab>
  )
}

/* ------------------------------------------------------------ */
function AverageMassLab() {
  const [x, setX] = useState(24.24)
  const f = x / 100
  const avg = 35 * (1 - f) + 37 * f
  const t1 = 35 * (1 - f)
  const t2 = 37 * f
  return (
    <Lab title="إثراء: لماذا الكتلة الذرية للكلور 35.5؟" hint="الجدول الدوري يعطي متوسط كتل النظائر حسب نسبها">
      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-3">
          <label className="block text-sm font-semibold text-leaf-800">
            نسبة الكلور-37 في العينة: <span className="mathfont text-base">{x.toFixed(2)}%</span>
            <input type="range" min={0} max={100} step={0.01} value={x} onChange={(e) => setX(+e.target.value)} aria-label="نسبة الكلور-37" />
          </label>
          <button className="btn" onClick={() => setX(24.24)}>القيمة الحقيقية في الطبيعة (24.24%)</button>
          <div dir="ltr" className="flex h-12 overflow-hidden rounded-xl ring-1 ring-black/10">
            <div className="grid place-items-center bg-leaf-400 text-xs font-bold text-white transition-all" style={{ width: `${100 - x}%` }}>
              {100 - x > 14 && <span className="mathfont">35Cl · {(100 - x).toFixed(1)}%</span>}
            </div>
            <div className="grid place-items-center bg-sky text-xs font-bold text-white transition-all" style={{ width: `${x}%` }}>
              {x > 14 && <span className="mathfont">37Cl · {x.toFixed(1)}%</span>}
            </div>
          </div>
        </div>
        <div className="space-y-3">
          <MathBox title="المتوسط المرجّح (من اليسار إلى اليمين)">
            <Tex block c={r`\bar{A}=35\times${(1 - f).toFixed(4)}+37\times${f.toFixed(4)}`} />
            <Tex block c={r`\bar{A}=${t1.toFixed(2)}+${t2.toFixed(2)}\approx ${avg.toFixed(2)}`} />
          </MathBox>
          <Callout tone="explain">
            <p>في الطبيعة نحو ثلاثة أرباع ذرات الكلور من النوع 35 وربعها من النوع 37، فالمتوسط قريب من <Tex c="35.5" /> (والجدول الدوري يعطي <Tex c="35.45" /> باستخدام الكتل الدقيقة). لا توجد ذرة كلور كتلتها 35.5 فعلاً — هذا متوسط فقط!</p>
          </Callout>
        </div>
      </div>
    </Lab>
  )
}

/* ------------------------------------------------------------ */
function CarbonClock() {
  const [t, setT] = useState(5730)
  const frac = Math.pow(0.5, t / 5730)
  const halves = t / 5730
  const marks = [
    { t: 0, l: 'أثر حديث' },
    { t: 2000, l: 'العصر الروماني' },
    { t: 5000, l: 'الحضارة السومرية' },
    { t: 12000, l: 'نهاية العصر الجليدي' },
  ]
  return (
    <Lab title="إثراء: ساعة الكربون-14 — كيف نعرف عمر الأثر؟" hint="نصف عمر الكربون-14 يساوي 5730 سنة">
      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-3">
          <label className="block text-sm font-semibold text-leaf-800">
            عمر الأثر: <span className="mathfont text-base">{t.toLocaleString('en-US')}</span> سنة
            <input type="range" min={0} max={30000} step={100} value={t} onChange={(e) => setT(+e.target.value)} aria-label="عمر الأثر" />
          </label>
          <div className="flex flex-wrap gap-1.5">
            {marks.map((m) => (
              <button key={m.t} className="btn !px-2.5 !py-1 !text-xs" onClick={() => setT(m.t)}>{m.l}</button>
            ))}
          </div>
          <MathBox title="قانون التناقص">
            <Tex block c={r`\dfrac{N}{N_{0}}=\left(\dfrac{1}{2}\right)^{t/5730}=\left(\dfrac{1}{2}\right)^{${halves.toFixed(2)}}\approx ${(frac * 100).toFixed(1)}\%`} />
          </MathBox>
        </div>
        <div className="flex flex-col items-center justify-center gap-3">
          <div className="relative h-44 w-24 overflow-hidden rounded-2xl border-2 border-sand-500 bg-white shadow-inner" aria-label="نسبة الكربون-14 المتبقية">
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-clay to-[#f0b08c] transition-all duration-300" style={{ height: `${frac * 100}%` }} />
            <div className="absolute inset-0 grid place-items-center">
              <span className="mathfont rounded-lg bg-white/85 px-2 py-0.5 text-lg font-bold text-leaf-900">{(frac * 100).toFixed(1)}%</span>
            </div>
            {[25, 50, 75].map((m) => (
              <i key={m} className="absolute inset-x-0 border-t border-dashed border-sand-500/50" style={{ bottom: `${m}%` }} />
            ))}
          </div>
          <div className="text-center text-xs text-leaf-700">نسبة ذرات <Tex c={r`\ce{^{14}_{6}C}`} /> المتبقية</div>
        </div>
      </div>
      <Callout tone="enrich" title="الفكرة">
        <p>
          النباتات والحيوانات تمتص كربوناً يحوي نسبة ثابتة من <Tex c={r`\ce{^{14}C}`} /> المشع طوال حياتها. عند الموت يتوقف الامتصاص ويبدأ <Tex c={r`\ce{^{14}C}`} /> بالتحلل. قياس النسبة المتبقية يكشف الزمن المنقضي. النظائر الثلاثة للكربون لها <strong>الخواص الكيميائية نفسها</strong> لكن نواة الكربون-14 غير مستقرة.
        </p>
      </Callout>
    </Lab>
  )
}

/* ------------------------------------------------------------ */
const QS: Q[] = [
  {
    q: r`$\ce{^{16}_{8}O}$ و $\ce{^{18}_{8}O}$ هما:`,
    options: ['عنصران مختلفان', 'نظيران لعنصر الأكسجين', 'أيونان للأكسجين', 'ذرة وأيونها'],
    answer: 1,
    why: 'العدد الذري واحد (8) والعدد الكتلي مختلف (16 و18)؛ إذاً هما نظيران لعنصر واحد، والفرق في عدد النيوترونات (8 و10).',
  },
  {
    q: r`ما الفرق بين $\ce{Na}$ و $\ce{Na+}$؟`,
    options: ['عدد البروتونات', 'عدد النيوترونات', 'عدد الإلكترونات', 'العدد الكتلي بشكل كبير'],
    answer: 2,
    why: 'الأيون يختلف بعدد الإلكترونات (11 مقابل 10)، أما البروتونات والنيوترونات فثابتة. هذا هو الفرق الجوهري بين الأيون والنظير.',
  },
  {
    q: r`$\ce{^{12}_{6}C}$ و $\ce{^{14}_{7}N}$ هما:`,
    options: ['نظيران', 'عنصران مختلفان', 'أيونان', 'الذرة نفسها'],
    answer: 1,
    why: 'العدد الذري مختلف (6 و7) فهما عنصران مختلفان، ولو تقاربت كتلتاهما.',
  },
  {
    q: r`ما عدد النيوترونات في الديوتيريوم $\ce{^{2}_{1}H}$؟`,
    options: [r`$0$`, r`$1$`, r`$2$`, r`$3$`],
    answer: 1,
    why: r`$N=A-Z=2-1=1$.`,
  },
  {
    q: 'لماذا تتماثل النظائر في خواصها الكيميائية وتختلف في خواصها الفيزيائية؟',
    options: ['لأن الخواص الكيميائية تعتمد على الإلكترونات (المتماثلة) والفيزيائية تتأثر بالكتلة (المختلفة)', 'لأنها تملك عدداً مختلفاً من البروتونات', 'لأنها أيونات', 'لأنها عناصر مختلفة'],
    answer: 0,
    why: 'التفاعلات الكيميائية تقوم على الإلكترونات (عددها واحد في النظائر)، بينما تتأثر الكتلة والكثافة ونقطة الغليان باختلاف عدد النيوترونات. الكتاب: تتماثل بالعدد الذري وتختلف بالعدد الكتلي.',
  },
]

export default function IsotopesTab() {
  return (
    <div className="space-y-6">
      <Card>
        <H2 icon={<Copy size={20} />} sub="الصفحة 10 من الكتاب">النظائر: نظائر الهيدروجين الثلاثة</H2>
        <div className="space-y-4">
          <Callout tone="book" title="ألاحظ وأستنتج">
            <p>الذرّات الآتية هي لعنصر واحد هو الهيدروجين: الهيدروجين العادي <Tex c={r`\ce{^{1}_{1}H}`} />، والديوتيريوم <Tex c={r`\ce{^{2}_{1}H}`} />، والتريتيوم <Tex c={r`\ce{^{3}_{1}H}`} />.</p>
          </Callout>
          <HydrogenTrio />
          <P>لاحظ ما يتغير وما يثبت: الحرف H والعدد السفلي 1 ثابتان في الحالات الثلاث، والعدد العلوي 1 ثم 2 ثم 3 يتغير. ثبات العدد الذري يعني أن العنصر واحد. وتغيّر العدد الكتلي سببه اختلاف **عدد النيوترونات**: صفر في العادي، وواحد في الديوتيريوم، واثنان في التريتيوم.</P>
          <Callout tone="book" title="تعريف النظائر (ص11)">
            <p>هي ذرّات للعنصر نفسه تتماثل بالعدد الذري (فهي تتماثل بخاصياتها الكيميائية)، وتختلف بالعدد الكتلي (فهي تختلف بخاصياتها الفيزيائية).</p>
          </Callout>
        </div>
      </Card>

      <IsotopeLab />

      <FillTable title="نشاط الكتاب (ص10): أكمل جدول نظائر الهيدروجين" hint="N = A − Z" rows={[{ sym: 'H', z: 1, a: 1 }, { sym: 'H', z: 1, a: 2 }, { sym: 'H', z: 1, a: 3 }]} />
      <FillTable title="نشاط الكتاب (ص11): أملأ جدول نظائر الأكسجين" hint="الرمز يعطيك Z و A" rows={[{ sym: 'O', z: 8, a: 16 }, { sym: 'O', z: 8, a: 17 }, { sym: 'O', z: 8, a: 18 }]} />

      <Card>
        <H2 icon={<FlaskConical size={20} />} sub="إثراء من خارج الكتاب">كيف تختلف الخواص الفيزيائية؟ الماء العادي والماء الثقيل</H2>
        <div className="overflow-x-auto scroll-thin">
          <table className="w-full min-w-[460px] border-separate border-spacing-0 overflow-hidden rounded-2xl border border-leaf-200 text-center text-sm">
            <thead>
              <tr className="bg-leaf-700 text-white">
                <th className="p-2.5 text-start">الخاصية</th>
                <th className="p-2.5"><Tex c={r`\ce{H2O}`} /> (ماء عادي)</th>
                <th className="p-2.5"><Tex c={r`\ce{D2O}`} /> (ماء ثقيل)</th>
              </tr>
            </thead>
            <tbody className="[&_td]:border-t [&_td]:border-leaf-200 [&_td]:p-2.5 [&_tr:nth-child(even)]:bg-leaf-50">
              <tr><td className="text-start font-semibold">الكثافة (g/cm³)</td><td><Tex c="1.00" /></td><td><Tex c="1.11" /></td></tr>
              <tr><td className="text-start font-semibold">نقطة التجمد (°C)</td><td><Tex c="0.0" /></td><td><Tex c="3.8" /></td></tr>
              <tr><td className="text-start font-semibold">نقطة الغليان (°C)</td><td><Tex c="100.0" /></td><td><Tex c="101.4" /></td></tr>
              <tr><td className="text-start font-semibold">الخواص الكيميائية</td><td colSpan={2}>متماثلة تقريباً (الإلكترونات نفسها)</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm leading-[1.9] text-leaf-700">مكعب ثلج مصنوع من الماء الثقيل <strong>يغرق</strong> في الماء العادي! الفرق في الكتلة (نيوترون إضافي في كل ذرة هيدروجين) يغيّر الخواص الفيزيائية دون أن يغيّر السلوك الكيميائي.</p>
      </Card>

      <AverageMassLab />
      <CarbonClock />

      <Card>
        <H2 sub="النظير والأيون: لا تخلط بينهما (إضافة من المختبر)">مقارنة النظير والأيون</H2>
        <div className="overflow-x-auto scroll-thin">
          <table className="w-full min-w-[520px] border-separate border-spacing-0 overflow-hidden rounded-2xl border border-leaf-200 text-sm">
            <thead>
              <tr className="bg-leaf-700 text-white">
                <th className="p-2.5 text-start">الجانب</th><th className="p-2.5 text-start">النظير</th><th className="p-2.5 text-start">الأيون</th>
              </tr>
            </thead>
            <tbody className="[&_td]:border-t [&_td]:border-leaf-200 [&_td]:p-2.5 [&_tr:nth-child(even)]:bg-leaf-50">
              <tr><td className="font-semibold">ما الذي يتغير؟</td><td>عدد النيوترونات</td><td>عدد الإلكترونات</td></tr>
              <tr><td className="font-semibold">ما الذي يثبت؟</td><td>البروتونات والإلكترونات</td><td>البروتونات والنيوترونات</td></tr>
              <tr><td className="font-semibold">هل تتغير الشحنة؟</td><td>لا — الذرة تبقى متعادلة</td><td>نعم — تصبح مشحونة</td></tr>
              <tr><td className="font-semibold">هل يتغير العنصر؟</td><td>لا</td><td>لا</td></tr>
              <tr><td className="font-semibold">هل تتغير الكتلة؟</td><td>نعم — يتغير العدد الكتلي</td><td>تقريباً لا — كتلة الإلكترون ضئيلة</td></tr>
              <tr><td className="font-semibold">مثال</td><td><Tex c={r`\ce{^{16}O}`} /> و <Tex c={r`\ce{^{18}O}`} /></td><td><Tex c="Na" /> و <Tex c={r`\ce{Na+}`} /></td></tr>
            </tbody>
          </table>
        </div>
        <Callout tone="warn" title="خطأ شائع" className="mt-4">
          <p>لا تقل «الأيون نظير مشحون». النظير لا يكون مشحوناً بالضرورة، والأيون لا يختلف بالضرورة في عدد النيوترونات. هما مفهومان مستقلان: الأول يصف تنوع النواة، والثاني يصف فقد أو اكتساب الإلكترونات.</p>
        </Callout>
      </Card>

      <Card>
        <H2 sub="تطبيقات في حياتنا (إثراء)">لماذا نهتم بالنظائر؟</H2>
        <div className="grid gap-3 md:grid-cols-2">
          {[
            ['الطب', r`يُستخدم اليود-131 لعلاج الغدة الدرقية، والتكنيتيوم-99m للتصوير الطبي.`],
            ['علم الآثار', r`الكربون-14 يحدد عمر الأحافير والآثار العضوية حتى نحو 50 ألف سنة.`],
            ['الطاقة', r`اليورانيوم-235 وقود المفاعلات النووية، والديوتيريوم يُستعمل في بعض المفاعلات وأبحاث الاندماج.`],
            ['علوم الأرض والمناخ', r`نسبة الأكسجين-18 إلى الأكسجين-16 في جليد القطبين تكشف درجات حرارة المناخ القديم.`],
          ].map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-sand-200 bg-sand-50 p-3">
              <div className="mb-1 font-bold text-leaf-900">{t}</div>
              <p className="text-sm leading-[1.9] text-leaf-800">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2 text-xs text-leaf-600"><Clock size={14} /> تفاصيل التطبيقات للإثراء فقط وليست من مفردات الكتاب.</div>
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
