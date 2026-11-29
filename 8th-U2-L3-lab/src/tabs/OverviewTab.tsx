import { M, Num } from "../components/Math";
import { Badge, Button, Callout, Card, SectionTitle } from "../components/ui";
import { Defs } from "../components/svg";

export default function OverviewTab({ goTo }: { goTo: (id: string) => void }) {
  const path = [
    { id: "charge", e: "⚛️", t: "الشحنة", d: "من أين تأتي الشحنة؟ q = n·e" },
    { id: "electroscope", e: "🔬", t: "الكاشف", d: "كيف نرى الشحنات؟" },
    { id: "rubbing", e: "🧤", t: "الدلك", d: "هجرة الإلكترونات" },
    { id: "interaction", e: "🎱", t: "تجاذب وتنافر", d: "قاعدتا الشحنات" },
    { id: "methods", e: "🤝", t: "اللمس والتأثير", d: "طرق التكهرب" },
    { id: "coulomb", e: "⚖️", t: "قانون كولوم", d: "كم تبلغ القوة؟" },
    { id: "lightning", e: "⛈️", t: "البرق", d: "التفريغ الكهربائي" },
    { id: "quiz", e: "🏆", t: "اختبر نفسك", d: "أسئلة الكتاب والإثراء" },
  ];
  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-moss-800 via-moss-700 to-moss-600 p-6 text-white shadow-xl md:p-10">
        <div className="pointer-events-none absolute -end-10 -top-10 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-16 -start-10 h-64 w-64 rounded-full bg-emerald-300/20 blur-3xl" />
        <div className="relative grid items-center gap-6 md:grid-cols-5">
          <div className="md:col-span-3">
            <p className="text-sm font-semibold text-moss-100">الفيزياء · الصف الثامن · الوحدة الثانية: الكهرباء</p>
            <h2 className="mt-2 text-3xl font-bold md:text-4xl">الدرس الأول: الكهرباء الساكنة</h2>
            <p className="mt-3 max-w-xl leading-relaxed text-moss-50/90">
              مختبر تفاعلي كامل: ثماني محطات، كل محطة فيها محاكاة تُجرّبها بيدك، نصّ الكتاب كما هو، شرح مستفيض، إثراء علمي، وتجارب من
              حياتك اليومية. ابدأ من أي محطة تريد.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Button variant="soft" className="bg-white! text-moss-800!" onClick={() => goTo("charge")}>
                🚀 ابدأ من المحطة الأولى
              </Button>
              <Button variant="ghost" className="border-white/40! text-white! hover:bg-white/10!" onClick={() => goTo("coulomb")}>
                ⚖️ اذهب لقانون كولوم
              </Button>
            </div>
          </div>
          <div className="md:col-span-2">
            <svg viewBox="0 0 260 220" className="mx-auto w-full max-w-xs animate-float" role="img" aria-label="شعار الدرس">
              <Defs />
              <defs>
                <radialGradient id="heroGlow" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#fde68a" stopOpacity="0.5" /><stop offset="1" stopColor="#fde68a" stopOpacity="0" /></radialGradient>
              </defs>
              <circle cx="130" cy="110" r="100" fill="url(#heroGlow)" />
              {[...Array(8)].map((_, i) => (
                <ellipse key={i} cx="130" cy="110" rx="112" ry="40" transform={`rotate(${i * 22.5} 130 110)`} fill="none" stroke="#fff" strokeOpacity="0.12" strokeDasharray="3 6" />
              ))}
              {/* field lines between charges */}
              {[-50, -28, 0, 28, 50].map((o) => (
                <path key={o} d={`M104 110 Q 130 ${110 + o * 1.6} 156 110`} fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="1.2" />
              ))}
              <g filter="url(#fShadow)">
                <circle cx="70" cy="110" r="36" fill="url(#gPos)" />
                <ellipse cx="58" cy="96" rx="12" ry="7" fill="#fff" opacity="0.5" />
                <g stroke="#fff" strokeWidth="5" strokeLinecap="round"><line x1="54" y1="110" x2="86" y2="110" /><line x1="70" y1="94" x2="70" y2="126" /></g>
                <circle cx="190" cy="110" r="36" fill="url(#gNeg)" />
                <ellipse cx="178" cy="96" rx="12" ry="7" fill="#fff" opacity="0.5" />
                <line x1="174" y1="110" x2="206" y2="110" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
              </g>
              <g filter="url(#fGlowStrong)" fill="none" strokeLinejoin="round" strokeLinecap="round">
                <polyline points="118,30 134,58 116,70 136,100" stroke="#fde68a" strokeWidth="6" opacity="0.6" />
                <polyline points="118,30 134,58 116,70 136,100" stroke="#fff" strokeWidth="2.5" />
                <polyline points="142,190 126,162 144,150 124,120" stroke="#fde68a" strokeWidth="6" opacity="0.6" />
                <polyline points="142,190 126,162 144,150 124,120" stroke="#fff" strokeWidth="2.5" />
              </g>
            </svg>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card title="أهداف الدرس" icon="🎯" badge={<Badge>من الكتاب · ص 73</Badge>} tone="book">
          <ul className="space-y-2 text-sm text-moss-900">
            {["يتعرّف الكهرباء الساكنة.", "يتعرّف الشحنات الكهربائية.", "يميّز بين الأجسام المشحونة وغير المشحونة.", "يفسّر طرائق التكهرب.", "يفسّر قوى التنافر والتجاذب بين الشحنات.", "يتعرّف قانون كولوم."].map((g, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-moss-600">✦</span>
                {g}
              </li>
            ))}
          </ul>
        </Card>
        <Card title="الكلمات المفتاحية" icon="🔑" badge={<Badge>من الكتاب</Badge>} tone="book">
          <div className="flex flex-wrap gap-2">
            {["الكهرباء الساكنة", "التكهرب", "قوى التنافر", "قوى التجاذب", "قانون كولوم", "الكاشف الكهربائي", "التفريغ الكهربائي"].map((k) => (
              <span key={k} className="rounded-full border border-moss-300 bg-white px-3 py-1.5 text-sm font-semibold text-moss-800">
                {k}
              </span>
            ))}
          </div>
          <Callout tone="enrich" icon="🗣️" title="أصل الكلمة">
            كلمة <bdi dir="ltr" className="font-semibold">Electricity</bdi> مشتقّة من <bdi dir="ltr" className="font-semibold">ēlektron</bdi> اليونانية وتعني «الكهرمان»؛
            لأن الإغريق لاحظوا قبل <Num>2600</Num> سنة أن الكهرمان المدلوك بالفرو يجذب الريش والقشّ!
          </Callout>
        </Card>
        <Card title="المعادلات التي ستتقنها" icon="🧮" badge={<Badge tone="lab">KaTeX</Badge>} tone="lab">
          <div className="space-y-2 rounded-2xl bg-white p-3">
            <M display tex="q = \pm\, n\cdot e" />
            <M display tex="e = 1.6\times10^{-19}\ \mathrm{C}" />
            <M display tex="F = K\dfrac{q_1\cdot q_2}{d^{2}}" />
            <M display tex="K = 9\times10^{9}\ \mathrm{N\cdot m^{2}\cdot C^{-2}}" />
          </div>
        </Card>
      </div>

      <div>
        <SectionTitle kicker="خريطة الرحلة" title="ثماني محطات تفاعلية" description="اضغط على أي محطة للانتقال إليها مباشرة." />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {path.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => goTo(p.id)}
              className="group relative overflow-hidden rounded-2xl border border-moss-200 bg-white p-4 text-start shadow-sm transition hover:-translate-y-1 hover:border-moss-400 hover:shadow-lg"
            >
              <span className="absolute -end-3 -top-3 text-6xl opacity-10 transition group-hover:opacity-20">{p.e}</span>
              <span className="text-xs font-bold text-moss-500">
                المحطة <Num>{i + 1}</Num>
              </span>
              <p className="mt-1 text-lg font-bold text-moss-900">
                {p.e} {p.t}
              </p>
              <p className="text-sm text-moss-700">{p.d}</p>
            </button>
          ))}
        </div>
      </div>

      <Card title="خريطة المفاهيم" icon="🗺️" badge={<Badge tone="enrich">ملخّص بصري</Badge>} tone="enrich">
        <div className="overflow-x-auto scrollbar-thin">
          <svg viewBox="0 0 760 300" className="min-w-[640px] w-full" role="img" aria-label="خريطة مفاهيم الكهرباء الساكنة">
            <defs>
              <marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <path d="M0,0 L8,4 L0,8 z" fill="#478b5f" />
              </marker>
            </defs>
            {(() => {
              const node = (x: number, y: number, w: number, label: string, main = false) => (
                <g key={label}>
                  <rect x={x - w / 2} y={y - 20} width={w} height="40" rx="12" fill={main ? "#356f4a" : "#fff"} stroke="#478b5f" strokeWidth="1.5" />
                  <text x={x} y={y + 5} textAnchor="middle" fontSize="13" fontWeight="700" fill={main ? "#fff" : "#1f3b2b"} fontFamily="IBM Plex Sans Arabic">
                    {label}
                  </text>
                </g>
              );
              const link = (x1: number, y1: number, x2: number, y2: number) => <line key={`${x1}${y1}${x2}${y2}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#478b5f" strokeWidth="1.5" markerEnd="url(#arr)" />;
              return (
                <>
                  {link(380, 50, 140, 130)}
                  {link(380, 50, 300, 130)}
                  {link(380, 50, 460, 130)}
                  {link(380, 50, 620, 130)}
                  {link(300, 150, 300, 220)}
                  {link(140, 150, 90, 220)}
                  {link(140, 150, 190, 220)}
                  {link(460, 150, 460, 220)}
                  {link(620, 150, 620, 220)}
                  {node(380, 30, 200, "الكهرباء الساكنة", true)}
                  {node(140, 130, 130, "الشحنات نوعان")}
                  {node(300, 130, 130, "طرق التكهرب")}
                  {node(460, 130, 130, "قانون كولوم")}
                  {node(620, 130, 130, "التفريغ الكهربائي")}
                  {node(90, 240, 90, "تنافر")}
                  {node(190, 240, 90, "تجاذب")}
                  {node(300, 240, 170, "دلك · لمس · تأثير")}
                  {node(460, 240, 120, "F ∝ q₁q₂ / d²")}
                  {node(620, 240, 150, "برق · صاعقة · مانعة")}
                </>
              );
            })()}
          </svg>
        </div>
      </Card>
    </div>
  );
}
