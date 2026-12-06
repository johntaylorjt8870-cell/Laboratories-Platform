import { useState } from "react";
import { M } from "@/lib/Math";
import {
  BulbGlyph,
  Callout,
  CellRow,
  Deeper,
  FlowDots,
  Lab,
  Reveal,
  SectionHead,
  Seg,
  SliderRow,
} from "@/components/ui";
import { IconBolt, IconBulb, IconCar, IconFlash, IconSun, IconToy } from "@/components/icons";

/* ------------------------------------------------------------------ */
/* دارة حيّة: مفتاح + تبديل اتجاه التيار                                */
/* ------------------------------------------------------------------ */
const LOOP = "M80 62 H360 V238 H80 Z";

function LiveCircuit() {
  const [closed, setClosed] = useState(true);
  const [mode, setMode] = useState<"conv" | "elec">("conv");
  const dotsColor = mode === "conv" ? "#e89f22" : "#3f97d6";
  const reverse = mode === "elec";

  return (
    <div>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Seg
          className="sm:max-w-sm"
          value={mode}
          onChange={setMode}
          options={[
            { id: "conv", label: "الاتجاه الاصطلاحي + → −" },
            { id: "elec", label: "حركة الإلكترونات − → +" },
          ]}
        />
        <button
          type="button"
          onClick={() => setClosed((c) => !c)}
          className={`rounded-full px-4 py-2 text-sm font-bold transition-all duration-300 ${
            closed
              ? "bg-forest-100 text-forest-700 hover:bg-forest-200"
              : "bg-volt-400 text-forest-950 hover:bg-volt-300"
          }`}
        >
          {closed ? "افتح المفتاح ⏸" : "أغلق الدارة ▶"}
        </button>
      </div>

      <div className="rounded-2xl border border-forest-100 bg-paper bg-papergrid p-2">
        <svg viewBox="0 0 440 290" className="w-full">
          {/* الأسلاك */}
          <path d={LOOP} fill="none" stroke="#1c5a3e" strokeWidth="3.5" strokeLinejoin="round" />

          {/* المصباح أعلى اليسار */}
          <rect x="118" y="42" width="64" height="40" fill="#f2f7f1" />
          <BulbGlyph cx={150} cy={62} r={17} level={closed ? 1 : 0} />
          <text x="150" y="26" textAnchor="middle" fontSize="12" fill="#1c5a3e" fontFamily="IBM Plex Sans Arabic" fontWeight="700">مصباح</text>

          {/* المفتاح أعلى اليمين */}
          <g onClick={() => setClosed((c) => !c)} className="cursor-pointer">
            <rect x="258" y="34" width="84" height="56" fill="transparent" />
            <rect x="258" y="52" width="84" height="20" fill="#f2f7f1" />
            <path d="M258 62 h14 M328 62 h14" stroke="#1c5a3e" strokeWidth="3.5" />
            <circle cx="278" cy="62" r="4.5" fill="#c97f14" />
            <circle cx="322" cy="62" r="4.5" fill="#c97f14" />
            <line
              x1="278" y1="62"
              x2={closed ? 322 : 314} y2={closed ? 62 : 34}
              stroke="#17251e" strokeWidth="4" strokeLinecap="round"
              style={{ transition: "all .35s ease" }}
            />
          </g>
          <text x="300" y="26" textAnchor="middle" fontSize="12" fill="#1c5a3e" fontFamily="IBM Plex Sans Arabic" fontWeight="700">مفتاح</text>

          {/* المولد أسفل */}
          <rect x="178" y="228" width="84" height="20" fill="#f2f7f1" />
          <CellRow x={207} y={238} n={1} />
          <text x="220" y="276" textAnchor="middle" fontSize="12" fill="#1c5a3e" fontFamily="IBM Plex Sans Arabic" fontWeight="700">مولد (بطارية)</text>

          {/* النقاط المتحركة */}
          <FlowDots d={LOOP} n={10} dur={closed ? 7 : 1} r={4.5} color={dotsColor} reverse={reverse} running={closed} />

          {/* أسهم توضيحية */}
          {closed && (
            <g fill={mode === "conv" ? "#e89f22" : "#3f97d6"} opacity="0.9">
              {mode === "conv" ? (
                <>
                  <path d="M80 150 l-7 12 h14 Z" />
                  <path d="M200 62 l12 7 v-14 Z" />
                  <path d="M360 150 l7 -12 h-14 Z" />
                </>
              ) : (
                <>
                  <path d="M80 150 l7 -12 h-14 Z" />
                  <path d="M200 62 l-12 -7 v14 Z" />
                  <path d="M360 150 l-7 12 h14 Z" />
                </>
              )}
            </g>
          )}

          {/* لافتة الاتجاه */}
          <g transform="translate(300 200)">
            <rect x="-10" y="-16" width="140" height="30" rx="15" fill={mode === "conv" ? "#fdf3dc" : "#eaf4fc"} stroke={mode === "conv" ? "#e89f22" : "#3f97d6"} />
            <text x="60" y="4" textAnchor="middle" fontSize="12" fontWeight="700" fill={mode === "conv" ? "#a05f10" : "#2a6f9e"} fontFamily="IBM Plex Sans Arabic">
              {mode === "conv" ? "تيار اصطلاحي: من + إلى −" : "إلكترونات: من − إلى +"}
            </text>
          </g>
        </svg>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className={`rounded-xl border p-3 text-sm leading-6 transition-all duration-300 ${mode === "conv" ? "border-volt-400 bg-volt-100" : "border-forest-100 bg-white opacity-60"}`}>
          <b className="text-volt-700">الاتجاه الاصطلاحي:</b> اتُّفق عليه قبل اكتشاف الإلكترونات، وهو
          اتجاه خروج التيار من القطب <M tex="(+)" /> إلى القطب <M tex="(-)" /> خارج المولد. به نرسم
          المخططات وبه تُصمَّم الأجهزة.
        </div>
        <div className={`rounded-xl border p-3 text-sm leading-6 transition-all duration-300 ${mode === "elec" ? "border-skyel-400 bg-skyel-300/15" : "border-forest-100 bg-white opacity-60"}`}>
          <b className="text-skyel-700">الحقيقة الفيزيائية:</b> الإلكترونات سالبة، لذا تنطلق خارج المولد
          من القطب <M tex="(-)" /> نحو <M tex="(+)" /> — أي <b>عكس</b> الاتجاه الاصطلاحي تماماً.
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* تشبيه الماء                                                         */
/* ------------------------------------------------------------------ */
function WaterAnalogy() {
  const [h, setH] = useState(70);
  const [open, setOpen] = useState(65);
  const flow = (h / 100) * (open / 100);
  const dur = Math.min(13, Math.max(2.2, 2.4 / Math.max(flow, 0.001)));
  const waterY = 190 - 150 * (h / 100);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_290px]">
      <div className="rounded-2xl border border-forest-100 bg-paper bg-papergrid p-2">
        <svg viewBox="0 0 460 272" className="w-full">
          {/* الخزان */}
          <text x="96" y="24" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1c5a3e" fontFamily="IBM Plex Sans Arabic">خزان الماء (المولد)</text>
          <rect x="36" y="32" width="120" height="158" rx="4" fill="#ffffff" stroke="#1c5a3e" strokeWidth="3" />
          <rect x="39" y={waterY} width="114" height={Math.max(0, 187 - waterY)} fill="#9ed1f5" opacity="0.85" style={{ transition: "all .4s ease" }} />
          <ellipse cx="96" cy={waterY} rx="57" ry="4.5" fill="#6db9ec" style={{ transition: "all .4s ease" }} />
          {/* مؤشر الارتفاع */}
          <g stroke="#2a6f9e" strokeWidth="2">
            <line x1="22" y1={waterY} x2="22" y2="190" style={{ transition: "all .4s ease" }} />
            <path d={`M22 ${waterY} l-4 7 h8 Z`} fill="#2a6f9e" style={{ transition: "all .4s ease" }} />
            <path d="M22 190 l-4 -7 h8 Z" fill="#2a6f9e" />
          </g>
          <text x="14" y={(waterY + 190) / 2} fontSize="11" fill="#2a6f9e" fontFamily="IBM Plex Mono" transform={`rotate(-90 14 ${(waterY + 190) / 2})`} textAnchor="middle">h</text>

          {/* الأنبوب */}
          <rect x="156" y="168" width="190" height="16" fill="#e3ece6" stroke="#9fb5a7" strokeWidth="2" />
          <rect x="330" y="168" width="16" height="52" fill="#e3ece6" stroke="#9fb5a7" strokeWidth="2" />
          {flow > 0.03 && (
            <line x1="160" y1="176" x2="338" y2="176" stroke="#3f97d6" strokeWidth="8" strokeLinecap="round" strokeDasharray="16 10" style={{ animation: "dashflow 1s linear infinite" }} />
          )}
          <FlowDots d="M158 176 H338 V236" n={7} dur={dur} r={4} color="#3f97d6" running={flow > 0.03} />

          {/* الصمام */}
          <g>
            <circle cx="250" cy="176" r="14" fill="#fff" stroke="#1c5a3e" strokeWidth="3" />
            <g
              stroke="#c97f14" strokeWidth="3" strokeLinecap="round"
              style={{ transform: `rotate(${(1 - open / 100) * 90}deg)`, transformOrigin: "250px 176px", transition: "transform .4s ease" }}
            >
              <line x1="250" y1="165" x2="250" y2="187" />
              <line x1="239" y1="176" x2="261" y2="176" />
            </g>
            <circle cx="250" cy="176" r="3.5" fill="#17251e" />
            <text x="250" y="214" textAnchor="middle" fontSize="12" fontWeight="700" fill="#a05f10" fontFamily="IBM Plex Sans Arabic">صمام (المقاومة)</text>
          </g>

          {/* الدلو */}
          <rect x="306" y="220" width="64" height="42" rx="5" fill="#fff" stroke="#1c5a3e" strokeWidth="3" />
          <rect x="309" y="244" width="58" height="15" rx="3" fill="#9ed1f5" opacity="0.85" />
          <text x="338" y="271" textAnchor="middle" fontSize="11" fill="#1c5a3e" fontFamily="IBM Plex Sans Arabic">المصباح (المستفيد)</text>
        </svg>
      </div>

      <div className="flex flex-col justify-between gap-4">
        <div className="space-y-4">
          <SliderRow label="ارتفاع الماء في الخزان" value={h} onChange={setH} min={15} max={100} step={1} unit="%" color="sky" />
          <SliderRow label="فتحة الصمام" value={open} onChange={setOpen} min={0} max={100} step={1} unit="%" color="volt" />
        </div>

        <div>
          <div className="mb-1 flex items-center justify-between text-xs font-bold text-forest-800">
            <span>غزارة التدفق (الشدة)</span>
            <span dir="ltr" className="font-mono text-volt-600">{Math.round(flow * 100)}%</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-forest-100">
            <div
              className="h-full rounded-full bg-gradient-to-l from-forest-500 to-volt-400 transition-all duration-500"
              style={{ width: `${flow * 100}%` }}
            />
          </div>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between rounded-xl border border-skyel-300 bg-skyel-300/10 px-3 py-2 font-bold">
            <span className="text-skyel-700">ارتفاع الماء</span><span>↔</span><span className="text-forest-800">التوتر <M tex="V" /></span>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-forest-300 bg-forest-50 px-3 py-2 font-bold">
            <span className="text-forest-700">غزارة التدفق</span><span>↔</span><span className="text-forest-800">شدة التيار <M tex="I" /></span>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-volt-300 bg-volt-100 px-3 py-2 font-bold">
            <span className="text-volt-700">تضييق الصمام</span><span>↔</span><span className="text-forest-800">المقاومة <M tex="R" /></span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* متواصل أم متناوب؟                                                    */
/* ------------------------------------------------------------------ */
function DcAcScope() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="card-hover rounded-2xl border border-forest-200 bg-white p-4">
        <div className="mb-2 flex items-center justify-between">
          <p className="font-bold text-forest-800">تيار متواصل <span dir="ltr" className="font-mono text-xs text-forest-500">DC</span></p>
          <span className="rounded-full bg-forest-100 px-2.5 py-0.5 text-[11px] font-bold text-forest-700">بطارية · شاحن</span>
        </div>
        <svg viewBox="0 0 220 92" className="w-full rounded-lg bg-paper">
          <line x1="14" y1="80" x2="206" y2="80" stroke="#b9c9bf" strokeWidth="1.5" />
          <line x1="14" y1="12" x2="14" y2="80" stroke="#b9c9bf" strokeWidth="1.5" />
          <line x1="18" y1="46" x2="200" y2="46" stroke="#22704c" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="18" y1="46" x2="200" y2="46" stroke="#f2b647" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="10 18" style={{ animation: "dashflow 1.4s linear infinite" }} />
          <text x="20" y="28" fontSize="10" fill="#58705f" fontFamily="IBM Plex Mono">I ثابت</text>
        </svg>
        <p className="mt-2 text-sm leading-6 text-ink/75">شدة واتجاه <b>ثابتان</b> مع الزمن — مصدره البطاريات والخلايا الشمسية، وهو موضوع درسنا.</p>
      </div>
      <div className="card-hover rounded-2xl border border-skyel-300 bg-white p-4">
        <div className="mb-2 flex items-center justify-between">
          <p className="font-bold text-skyel-700">تيار متناوب <span dir="ltr" className="font-mono text-xs text-skyel-700/70">AC</span></p>
          <span className="rounded-full bg-skyel-300/20 px-2.5 py-0.5 text-[11px] font-bold text-skyel-700">مأخذ المنزل</span>
        </div>
        <svg viewBox="0 0 220 92" className="w-full rounded-lg bg-paper">
          <line x1="14" y1="46" x2="206" y2="46" stroke="#b9c9bf" strokeWidth="1.5" />
          <line x1="14" y1="12" x2="14" y2="80" stroke="#b9c9bf" strokeWidth="1.5" />
          <path d="M18 46 Q 40 8 63 46 T 108 46 T 153 46 T 198 46" fill="none" stroke="#3f97d6" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="14 10" style={{ animation: "dashflow 1.2s linear infinite" }} />
        </svg>
        <p className="mt-2 text-sm leading-6 text-ink/75">يعكس اتجاهه ويغيّر شدته <b>دورياً</b> (في سوريا 50 مرة في الثانية). سنلتقيه في دروس قادمة!</p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* الرموز الكهربائية                                                    */
/* ------------------------------------------------------------------ */
function Symbol({ children, name }: { children: React.ReactNode; name: string }) {
  return (
    <div className="card-hover flex flex-col items-center gap-1.5 rounded-xl border border-forest-200 bg-white p-3">
      <svg viewBox="0 0 84 46" className="w-full max-w-[92px]">{children}</svg>
      <span className="text-xs font-bold text-forest-800">{name}</span>
    </div>
  );
}

function SymbolChart() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <Symbol name="مولد (بطارية)">
        <line x1="6" y1="23" x2="34" y2="23" stroke="#1c5a3e" strokeWidth="2.5" />
        <line x1="36" y1="8" x2="36" y2="38" stroke="#c97f14" strokeWidth="3" />
        <line x1="48" y1="15" x2="48" y2="31" stroke="#2a6f9e" strokeWidth="6" />
        <line x1="50" y1="23" x2="78" y2="23" stroke="#1c5a3e" strokeWidth="2.5" />
      </Symbol>
      <Symbol name="مصباح">
        <line x1="6" y1="23" x2="28" y2="23" stroke="#1c5a3e" strokeWidth="2.5" />
        <circle cx="42" cy="23" r="12" fill="#fff8e2" stroke="#8a7a4d" strokeWidth="2.5" />
        <path d="m34 15 16 16M50 15l-16 16" stroke="#e89f22" strokeWidth="2" />
        <line x1="56" y1="23" x2="78" y2="23" stroke="#1c5a3e" strokeWidth="2.5" />
      </Symbol>
      <Symbol name="مقاومة">
        <line x1="6" y1="23" x2="26" y2="23" stroke="#1c5a3e" strokeWidth="2.5" />
        <rect x="26" y="14" width="32" height="18" fill="#fff" stroke="#1c5a3e" strokeWidth="2.5" />
        <line x1="58" y1="23" x2="78" y2="23" stroke="#1c5a3e" strokeWidth="2.5" />
      </Symbol>
      <Symbol name="مفتاح">
        <line x1="6" y1="30" x2="28" y2="30" stroke="#1c5a3e" strokeWidth="2.5" />
        <circle cx="32" cy="30" r="3.5" fill="#c97f14" />
        <circle cx="56" cy="30" r="3.5" fill="#c97f14" />
        <line x1="32" y1="30" x2="54" y2="14" stroke="#17251e" strokeWidth="3" strokeLinecap="round" />
        <line x1="60" y1="30" x2="78" y2="30" stroke="#1c5a3e" strokeWidth="2.5" />
      </Symbol>
      <Symbol name="أمبيرمتر">
        <circle cx="42" cy="23" r="13" fill="#fff" stroke="#1c5a3e" strokeWidth="2.5" />
        <text x="42" y="28" textAnchor="middle" fontSize="14" fontWeight="700" fill="#1c5a3e" fontFamily="IBM Plex Mono">A</text>
        <line x1="6" y1="23" x2="29" y2="23" stroke="#1c5a3e" strokeWidth="2.5" />
        <line x1="55" y1="23" x2="78" y2="23" stroke="#1c5a3e" strokeWidth="2.5" />
      </Symbol>
      <Symbol name="فولطمتر">
        <circle cx="42" cy="23" r="13" fill="#fff" stroke="#1c5a3e" strokeWidth="2.5" />
        <text x="42" y="28" textAnchor="middle" fontSize="14" fontWeight="700" fill="#1c5a3e" fontFamily="IBM Plex Mono">V</text>
        <line x1="6" y1="23" x2="29" y2="23" stroke="#1c5a3e" strokeWidth="2.5" />
        <line x1="55" y1="23" x2="78" y2="23" stroke="#1c5a3e" strokeWidth="2.5" />
      </Symbol>
      <Symbol name="فيوز (صهيرة)">
        <line x1="6" y1="23" x2="24" y2="23" stroke="#1c5a3e" strokeWidth="2.5" />
        <rect x="24" y="15" width="36" height="16" rx="3" fill="#fff" stroke="#1c5a3e" strokeWidth="2.5" />
        <path d="M24 23 q 6 -5 12 0 t 12 0 t 12 0" fill="none" stroke="#c2543f" strokeWidth="2" />
        <line x1="60" y1="23" x2="78" y2="23" stroke="#1c5a3e" strokeWidth="2.5" />
      </Symbol>
      <Symbol name="أسلاك توصيل">
        <line x1="6" y1="23" x2="78" y2="23" stroke="#1c5a3e" strokeWidth="2.5" />
        <circle cx="12" cy="23" r="3" fill="#17251e" />
        <circle cx="72" cy="23" r="3" fill="#17251e" />
      </Symbol>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* المحطة الكاملة                                                       */
/* ------------------------------------------------------------------ */
export function StationCurrent() {
  return (
    <div className="space-y-10">
      <Reveal>
        <Callout tone="def" title="ما التيار الكهربائي؟">
          <b>التيار الكهربائي</b> هو حركة الشحنات الكهربائية (الإلكترونات الحرّة) في ناقل معدني ضمن
          اتجاه واحد، بشرط وجود <b>فرق كمون (توتر)</b> بين طرفي الناقل و<b>دارة مغلقة</b> تسلكها
          هذه الإلكترونات.
        </Callout>
      </Reveal>

      <Reveal>
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-4 text-[15px] leading-8 text-ink/85">
            <SectionHead icon={<IconBolt className="size-5" />} title="لماذا تتحرك الإلكترونات أصلاً؟" />
            <p>
              في داخل كل سلك نحاسي ملياراتُ الإلكترونات <b>الحرّة</b> التي تركت ذرّاتها وتتجول عشوائياً
              بين الذرّات — حركة فوضوية لا تنتج تياراً، كحشدٍ يتجول في ساحة بلا وجهة.
            </p>
            <p>
              حين نصل بطارية بطرفي السلك، ينشأ <b>مجال كهربائي</b> يدفع الإلكترونات جميعها في اتجاه
              واحد فتتحول الفوضى إلى <b>نهرٍ جارٍ</b> — هذا النهر هو التيار الكهربائي. ولأن البطارية
              تدفع دائماً بالاتجاه نفسه، نسميه <b>التيار المتواصل (المستمر)</b>.
            </p>
            <Callout tone="warn" title="سلامتك أولاً!">
              التجارب في هذا المختبر افتراضية وآمنة. في الواقع: <b>لا تلمس أبداً</b> مأخذ الكهرباء
              (220V) ولا تُجرِّب إلا ببطاريات صغيرة (1.5 – 12V) وتحت إشراف الكبار.
            </Callout>
          </div>
          <div className="space-y-3">
            <SectionHead icon={<IconBulb className="size-5" />} title="شروط مرور التيار" />
            {[
              { t: "مصدر توتر", d: "بطارية أو مولد يخلق فرق الكمون — هو «المضخة» التي تدفع الشحنات." },
              { t: "ناقل معدني", d: "سلك نحاسي أو ألمنيوم يحوي إلكترونات حرّة قابلة للحركة." },
              { t: "دارة مغلقة", d: "مسار حلقي متصل بلا انقطاع؛ افتح المفتاح فيتوقف النهر فوراً." },
              { t: "مستفيد (حمل)", d: "مصباح أو جرس أو محرك يحوّل الطاقة الكهربائية إلى ضوء أو حركة." },
            ].map((c, i) => (
              <div key={c.t} className="card-hover flex items-start gap-3 rounded-xl border border-forest-200 bg-white p-3.5">
                <span dir="ltr" className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg bg-forest-700 font-mono text-sm font-bold text-volt-300">{i + 1}</span>
                <div>
                  <p className="text-sm font-bold text-forest-900">{c.t}</p>
                  <p className="text-[13px] leading-6 text-ink/70">{c.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal>
        <Lab icon={<IconBolt className="size-5" />} title="المختبر 1 · دارة حيّة واتجاهان للتيار">
          <LiveCircuit />
        </Lab>
      </Reveal>

      <Reveal>
        <Lab icon={<svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z" /></svg>} title="المختبر 2 · تشبيه الماء: افهمها حدساً">
          <WaterAnalogy />
          <p className="mt-4 rounded-xl bg-forest-50 p-3 text-sm leading-7 text-forest-800">
            <b>الخلاصة الحدسية:</b> ارفع الخزان (زد التوتر) يزداد التدفق، وضيّق الصمام (زد المقاومة)
            يقلّ التدفق. هذه الجملة الواحدة هي روح قانون أوم الذي سنصل إليه في المحطة السادسة!
          </p>
        </Lab>
      </Reveal>

      <Reveal>
        <div>
          <SectionHead icon={<IconBolt className="size-5" />} title="متواصل أم متناوب؟" desc="ليست كل التيارات سواء — قارن بين الشكلين على راسم الإشارة" />
          <DcAcScope />
        </div>
      </Reveal>

      <Reveal>
        <div>
          <SectionHead icon={<IconFlash className="size-5" />} title="لغة المخططات: الرموز الكهربائية" desc="لغة عالمية يرسم بها المهندسون داراتهم — احفظها جيداً" />
          <SymbolChart />
        </div>
      </Reveal>

      <Reveal>
        <div>
          <SectionHead icon={<IconBulb className="size-5" />} title="التيار المتواصل في بيتك ويومك" desc="أمثلة حقيقية تمرّ بك كل يوم دون أن تشعر" />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: <IconFlash className="size-6" />, t: "المصباح اليدوي", d: "بطاريتان (3V) تدفعان تياراً متواصلاً في فتيلة المصباح فيضيء." },
              { icon: <IconToy className="size-6" />, t: "لعبة الأطفال", d: "السيارة اللعبة والريموت كونترول تعملان ببطاريات جافة — تيار متواصل دوماً." },
              { icon: <IconSun className="size-6" />, t: "الخلية الشمسية", d: "تحوّل ضوء الشمس مباشرة إلى تيار متواصل — أساس الطاقة المتجددة." },
              { icon: <IconCar className="size-6" />, t: "بطارية السيارة", d: "تغذي الأنوار والراديو وبدء التشغيل بتيار متواصل 12V، ويعيد المولّد (الدينامو) شحنها." },
            ].map((c) => (
              <div key={c.t} className="card-hover rounded-2xl border border-forest-200 bg-white p-4">
                <span className="mb-3 grid size-11 place-items-center rounded-xl bg-forest-50 text-forest-600">{c.icon}</span>
                <p className="font-bold text-forest-900">{c.t}</p>
                <p className="mt-1 text-[13px] leading-6 text-ink/70">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal>
        <Deeper title="لماذا يضيء المصباح فوراً رغم بطء الإلكترونات؟">
          <p className="leading-8">
            المفاجأة: الإلكترون نفسه يزحف ببطء شديد (أقل من ميلي متر في الثانية!) — لكن المصباح يضيء
            فور الضغط على المفتاح. السبب أن <b>المجال الكهربائي</b> ينتشر في السلك بسرعة تقارب سرعة
            الضوء، فيدفع <b>جميع</b> الإلكترونات الحرّة دفعة واحدة، تماماً كما يدفع قضيبٌ طويل كرةً
            في طرفه البعيد فور دفعك لطرفه القريب. والذي ينتقل عبر السلك هو <b>الطاقة</b>، لا
            الإلكترونات نفسها!
          </p>
        </Deeper>
      </Reveal>
    </div>
  );
}
