import { AtomIllustration, FlaskIllustration, WaveBand } from "@/components/Illustrations";
import { GradeCard } from "@/components/Cards";
import { Tex } from "@/components/Tex";
import { getGrades } from "@/lib/data";

export const dynamic = "force-dynamic";

const FEATURES = [
  {
    title: "مخابر تفاعلية وحركية",
    text: "غيّر القيم وشاهد النتيجة فوراً بحركة حيّة.",
    tex: "\\Delta x=v\\,t",
    icon: "M13 2L4 14h7l-1 8 9-12h-7l1-8z",
  },
  {
    title: "شروحات وافية",
    text: "شرح مبسّط لكل درس خطوة بخطوة مع القوانين.",
    tex: "\\dfrac{m}{V}=\\rho",
    icon: "M4 5a2 2 0 012-2h12v16H6a2 2 0 00-2 2V5zM8 7h6M8 11h6",
  },
  {
    title: "تجارب من الحياة الواقعية",
    text: "نربط كل فكرة بما تراه حولك في يومك.",
    tex: "CO_2+H_2O",
    icon: "M12 3a7 7 0 00-4 12.7V18h8v-2.3A7 7 0 0012 3zM9 21h6",
  },
];

export default async function HomePage() {
  const grades = await getGrades();

  return (
    <main>
      {/* ===== الواجهة الرئيسية ===== */}
      <section className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12">
        <div className="relative overflow-hidden rounded-[2.6rem] border border-emerald-900/10 bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-800 p-7 text-white shadow-[0_40px_80px_-35px_rgba(6,78,59,0.8)] sm:p-12">
          <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:32px_32px]" />
          <div className="pointer-events-none absolute -right-20 -top-24 size-80 rounded-full bg-lime-300/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/4 size-72 rounded-full bg-emerald-300/20 blur-3xl" />
          <WaveBand className="pointer-events-none absolute inset-x-0 bottom-3 h-12 w-full text-lime-200/25" />

          <div className="relative grid items-center gap-10 md:grid-cols-[1.15fr_1fr]">
            <div className="anim-fade-up">
              <span className="inline-flex items-center gap-2 rounded-full border border-lime-200/30 bg-lime-200/10 px-4 py-1.5 text-xs font-medium text-lime-100">
                <span className="anim-blink size-2 rounded-full bg-lime-300" />
                منصة المخابر العلمية الافتراضية
              </span>
              <h1 className="mt-5 text-4xl font-bold leading-[1.25] sm:text-6xl">
                جرّب العلم
                <br />
                <span className="bg-gradient-to-l from-lime-200 via-emerald-200 to-teal-200 bg-clip-text text-transparent">
                  بيدك وعينك
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-emerald-50/85 sm:text-lg">
                مخابر تفاعلية وحركية، شروحات وافية، وتجارب من الحياة الواقعية لمادتي
                الفيزياء والكيمياء — للصفوف السابع والثامن والتاسع.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3 text-lg text-emerald-50">
                {["F=m\\,a", "2H_2+O_2\\rightarrow 2H_2O", "v=\\dfrac{d}{t}"].map((t) => (
                  <span key={t} className="rounded-2xl border border-white/15 bg-white/10 px-4 py-2 backdrop-blur">
                    <Tex tex={t} />
                  </span>
                ))}
              </div>
              <a
                href="#grades"
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-lime-300 px-7 py-3.5 font-bold text-emerald-950 shadow-lg shadow-lime-900/30 transition hover:gap-5 hover:bg-lime-200"
              >
                اختر صفّك وابدأ
                <svg viewBox="0 0 24 24" className="size-5 rotate-[-90deg]" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M19 12H5M11 6l-6 6 6 6" />
                </svg>
              </a>
            </div>

            {/* تركيبة بصرية */}
            <div className="relative mx-auto h-72 w-full max-w-md sm:h-96">
              <div className="absolute inset-4 rounded-full bg-gradient-to-br from-white/15 to-white/0 ring-1 ring-white/20" />
              <AtomIllustration className="anim-float absolute right-0 top-0 w-3/5 drop-shadow-2xl" />
              <FlaskIllustration className="anim-float-slow absolute bottom-0 left-0 w-3/5 drop-shadow-2xl" />
              <span className="anim-float-slow absolute left-2 top-6 rounded-xl bg-white/90 px-3 py-1.5 text-emerald-900 shadow-lg" style={{ animationDelay: "1s" }}>
                <Tex tex="E=mc^2" />
              </span>
              <span className="anim-float absolute bottom-10 right-2 rounded-xl bg-lime-200 px-3 py-1.5 text-emerald-950 shadow-lg" style={{ animationDelay: "2s" }}>
                <Tex tex="pH=7" />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== بطاقات الصفوف ===== */}
      <section id="grades" className="mx-auto max-w-6xl scroll-mt-6 px-4 pt-16 sm:px-6">
        <div className="mb-8 flex flex-col gap-2">
          <span className="w-fit rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
            الخطوة الأولى
          </span>
          <h2 className="text-3xl font-bold text-emerald-950 sm:text-4xl">اختر صفّك الدراسي</h2>
          <p className="text-emerald-900/70">لكل صف مخبر فيزياء ومخبر كيمياء بانتظارك.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {grades.map((g, i) => (
            <div key={g.id} className="anim-fade-up" style={{ animationDelay: `${i * 0.12}s` }}>
              <GradeCard grade={g} index={i} />
            </div>
          ))}
        </div>
      </section>

      {/* ===== مزايا المنصة ===== */}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
        <div className="grid gap-5 md:grid-cols-3">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="group relative overflow-hidden rounded-[1.8rem] border border-emerald-900/10 bg-white/75 p-6 backdrop-blur transition hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-900/10"
            >
              <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg transition group-hover:rotate-6">
                <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={f.icon} />
                </svg>
              </span>
              <h3 className="mt-4 text-lg font-bold text-emerald-950">{f.title}</h3>
              <p className="mt-2 text-sm leading-7 text-emerald-900/70">{f.text}</p>
              <div className="mt-4 inline-block rounded-xl bg-emerald-50 px-3 py-1 text-emerald-800 ring-1 ring-emerald-700/15">
                <Tex tex={f.tex} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
