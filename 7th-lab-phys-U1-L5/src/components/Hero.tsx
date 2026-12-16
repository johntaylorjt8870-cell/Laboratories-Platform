import { Gear } from "./Art";
import { M } from "./Math";

function HeroArt() {
  return (
    <svg viewBox="0 0 560 320" className="h-full w-full" aria-hidden>
      <style>{`
        @keyframes rock { 0%,100% { transform: rotate(-7deg);} 50% { transform: rotate(7deg);} }
        @keyframes crate-up { 0%,100% { transform: translateY(0);} 50% { transform: translateY(46px);} }
        @keyframes crate-dn { 0%,100% { transform: translateY(46px);} 50% { transform: translateY(0);} }
        @keyframes ball-bob { 0%,100% { transform: translateY(0);} 50% { transform: translateY(-3px);} }
      `}</style>
      {/* هالة */}
      <circle cx="300" cy="170" r="150" fill="rgba(255,255,255,.05)" />
      <circle cx="300" cy="170" r="108" fill="rgba(255,255,255,.05)" />
      {/* الأرض */}
      <path d="M20 290 H540" stroke="rgba(255,255,255,.35)" strokeWidth="3" strokeLinecap="round" />
      <path d="M40 300 H520" stroke="rgba(255,255,255,.15)" strokeWidth="3" strokeLinecap="round" />

      {/* ترسان */}
      <Gear cx={86} cy={96} rOut={46} teeth={12} fill="#cde3d3" duration={14} />
      <Gear cx={86 + 74} cy={96} rOut={30} teeth={8} fill="#e0c985" duration={9.33} reverse phase={22.5} />

      {/* بكرة وحبل */}
      <line x1="430" y1="0" x2="430" y2="40" stroke="rgba(255,255,255,.6)" strokeWidth="4" />
      <circle cx="430" cy="62" r="24" fill="#f4f9f5" stroke="#a6cdb2" strokeWidth="3" />
      <circle cx="430" cy="62" r="8" fill="#2f5f48" />
      <g style={{ animation: "crate-up 6s ease-in-out infinite" }}>
        <line x1="406" y1="62" x2="406" y2="128" stroke="#e0c985" strokeWidth="3" />
        <rect x="386" y="128" width="40" height="34" rx="6" fill="#c4553f" stroke="#fff" strokeWidth="2" strokeOpacity=".6" />
      </g>
      <g style={{ animation: "crate-dn 6s ease-in-out infinite" }}>
        <line x1="454" y1="62" x2="454" y2="150" stroke="#e0c985" strokeWidth="3" />
        <circle cx="454" cy="156" r="9" fill="#d98a2b" stroke="#fff" strokeWidth="2" />
      </g>

      {/* المحور */}
      <path d="M300 232 L262 290 H338 Z" fill="#e0c985" stroke="#fff" strokeOpacity=".7" strokeWidth="2" strokeLinejoin="round" />
      {/* العارضة تتأرجح */}
      <g style={{ transformOrigin: "300px 226px", animation: "rock 5s ease-in-out infinite" }}>
        <rect x="100" y="216" width="400" height="18" rx="9" fill="#f4f9f5" />
        <rect x="100" y="216" width="400" height="6" rx="3" fill="#fff" opacity=".7" />
        {[...Array(13)].map((_, i) => (
          <line key={i} x1={118 + i * 30.5} y1="226" x2={118 + i * 30.5} y2="234" stroke="#78b08c" strokeWidth="2" />
        ))}
        {/* ثقل كبير قريب */}
        <rect x="196" y="164" width="58" height="52" rx="8" fill="#c4553f" stroke="#fff" strokeOpacity=".6" strokeWidth="2" />
        <rect x="205" y="173" width="40" height="34" rx="5" fill="none" stroke="#fff" strokeOpacity=".45" strokeDasharray="5 4" />
        {/* ثقل صغير بعيد */}
        <circle cx="448" cy="196" r="20" fill="#d98a2b" stroke="#fff" strokeOpacity=".7" strokeWidth="2" />
        <circle cx="448" cy="196" r="20" fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth="6" />
      </g>
      <circle cx="300" cy="226" r="9" fill="#10261c" stroke="#fff" strokeWidth="3" />
      {/* نجوم/شرارات */}
      {[
        [520, 60],
        [60, 200],
        [350, 30],
      ].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <g style={{ animation: `ball-bob ${3 + i}s ease-in-out infinite` }}>
            <path d="M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2 Z" fill="#e0c985" opacity=".8" />
          </g>
        </g>
      ))}
    </svg>
  );
}

export function Hero({ done, total }: { done: number; total: number }) {
  const pct = Math.round((done / total) * 100);
  return (
    <div className="relative overflow-hidden bg-gradient-to-bl from-moss-900 via-moss-800 to-moss-700 text-white">
      <div className="pointer-events-none absolute inset-0 opacity-[0.16]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #fff 1px, transparent 1.4px)", backgroundSize: "26px 26px" }} />
      <svg className="pointer-events-none absolute -bottom-px left-0 h-8 w-full sm:h-12" viewBox="0 0 1440 48" preserveAspectRatio="none" aria-hidden>
        <path d="M0 48 V30 C240 4 480 4 720 24 C960 44 1200 44 1440 14 V48 Z" fill="#f1f7f3" />
        <path d="M0 30 C240 4 480 4 720 24 C960 44 1200 44 1440 14" fill="none" stroke="#a6cdb2" strokeWidth="2" opacity=".6" />
      </svg>
      <div className="relative mx-auto grid max-w-6xl items-center gap-4 px-4 pb-16 pt-9 md:grid-cols-[1.15fr_1fr] md:pt-12">
        <div className="animate-fade-up">
          <div className="mb-4 flex flex-wrap items-center gap-2 text-[0.82rem] font-semibold">
            <span className="rounded-full bg-white/14 px-3.5 py-1 ring-1 ring-white/25">الفيزياء والكيمياء — الصف السابع</span>
            <span className="rounded-full bg-sand-200 px-3.5 py-1 text-moss-950">الوحدة الأولى · الدرس الخامس</span>
          </div>
          <h1 className="text-[2.4rem] font-bold leading-[1.25] sm:text-5xl">
            مختبر <span className="bg-gradient-to-l from-sand-200 to-sand-300 bg-clip-text text-transparent">الآلات البسيطة</span>
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-9 text-moss-100">
            كيف نغيّر القوة المطلوبة وجهتها؟ اكتشف الآلات ووازن الروافع بنفسك — في <strong className="text-white"><M t={String(total)} /></strong> فكرة،
            لكلٍّ منها مختبر تفاعلي وتوقّع وتحدٍّ.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <div className="min-w-[14rem] flex-1 rounded-2xl bg-white/10 p-3.5 ring-1 ring-white/20 backdrop-blur sm:max-w-xs">
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <span className="font-semibold">تقدّمك في المختبر</span>
                <span className="font-bold text-sand-200">
                  <M t={`${done}/${total}`} />
                </span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-black/25">
                <div className="h-full rounded-full bg-gradient-to-l from-sand-200 to-moss-300 transition-all duration-700" style={{ width: `${pct}%` }} />
              </div>
            </div>
            <ul className="flex flex-wrap gap-2 text-sm text-moss-100">
              {["الجهد والمقاومة", "الفائدة الآلية", "قانون الرافعة", "العمل والاستطاعة"].map((t) => (
                <li key={t} className="rounded-full bg-black/20 px-3 py-1">{t}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mx-auto aspect-[560/320] w-full max-w-[560px] animate-float">
          <HeroArt />
        </div>
      </div>
    </div>
  );
}
