import { siWhatsapp } from "simple-icons";
import { Award, Atom, ShieldCheck, Sparkles } from "lucide-react";
import { Tex } from "./Tex";
import { useProgress } from "../lib/progress";

const PHONE_LOCAL = "0930215022";
const WA_URL = `https://wa.me/963930215022?text=${encodeURIComponent("مرحباً م. سومر، أتواصل معك من مختبر الروابط الكيميائية (الصف الثامن) 🌿")}`;

export function WaLogo({ size = 44, ring = true }: { size?: number; ring?: boolean }) {
  return (
    <span className="relative grid place-items-center shrink-0" style={{ width: size, height: size }}>
      {ring && <span className="wa-ring" />}
      <span className="relative grid place-items-center rounded-full shadow-lg" style={{ width: size, height: size, background: "linear-gradient(145deg,#3fe27e,#1faa52)", boxShadow: "0 8px 20px -6px rgba(37,211,102,.7), inset 0 1px 0 rgba(255,255,255,.5)" }}>
        <svg viewBox="0 0 24 24" width={size * 0.58} height={size * 0.58} fill="#fff" aria-hidden="true">
          <path d={siWhatsapp.path} />
        </svg>
      </span>
    </span>
  );
}

export function WaLink({ big = false, dark = true }: { big?: boolean; dark?: boolean }) {
  return (
    <a
      href={WA_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل مع المهندس سومر شاهين عبر واتساب"
      className={`group relative inline-flex items-center gap-3 rounded-full ps-2 pe-5 transition hover:-translate-y-0.5 ${big ? "py-2.5" : "py-1.5"} ${dark ? "bg-white/10 hover:bg-white/15 border border-white/25 text-white" : "bg-white border border-g-200 text-g-900 hover:shadow-lg"}`}
      style={{ backdropFilter: "blur(6px)" }}
    >
      <WaLogo size={big ? 54 : 38} />
      <span className="flex flex-col leading-tight text-start">
        <span className={`${big ? "text-[13px]" : "text-[11px]"} opacity-80 font-medium`}>تواصل مباشر عبر واتساب</span>
        <span className={`${big ? "text-[22px]" : "text-[17px]"} font-bold tracking-[0.08em]`}>
          <Tex c={PHONE_LOCAL} />
        </span>
      </span>
    </a>
  );
}

function HeroAtoms() {
  const atoms = [
    { x: "6%", y: "18%", s: 120, d: 0, c: "#a7cdb3" },
    { x: "84%", y: "10%", s: 170, d: 2, c: "#f5ecd0" },
    { x: "70%", y: "62%", s: 90, d: 4, c: "#77b08a" },
    { x: "22%", y: "70%", s: 70, d: 1, c: "#f0b429" },
  ];
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {atoms.map((a, i) => (
        <svg key={i} viewBox="-50 -50 100 100" width={a.s} height={a.s} className="absolute opacity-[0.18]" style={{ left: a.x, top: a.y, animation: `floaty ${9 + i * 2}s ease-in-out ${a.d}s infinite` }}>
          {[18, 32, 46].map((r, k) => (
            <g key={r}>
              <circle r={r} fill="none" stroke={a.c} strokeWidth="1" />
              <circle r="3" cx={r} cy="0" fill={a.c}>
                <animateTransform attributeName="transform" type="rotate" from="0" to={k % 2 ? "-360" : "360"} dur={`${7 + k * 4}s`} repeatCount="indefinite" />
              </circle>
            </g>
          ))}
          <circle r="7" fill={a.c} />
        </svg>
      ))}
    </div>
  );
}

export function Header() {
  const { points, visited } = useProgress();
  const total = 12;
  const pct = Math.min(100, Math.round((visited.length / total) * 100));
  return (
    <header className="relative text-white" style={{ background: "linear-gradient(135deg,#10241a 0%,#1d3b2b 45%,#2e6f4a 100%)" }}>
      {/* الشريط العلوي: المهندس سومر شاهين */}
      <div className="relative z-10 border-b border-white/10 bg-black/15">
        <div className="mx-auto max-w-6xl px-4 py-2 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl grid place-items-center bg-gradient-to-br from-sand-200 to-sand-400 text-g-950 shadow">
              <ShieldCheck size={19} />
            </span>
            <div className="leading-tight">
              <div className="text-[11px] text-white/70">إعداد وتصميم وإشراف</div>
              <div className="font-bold text-[15px]">
                <span className="shimmer-text">المهندس سومر شاهين</span>
              </div>
            </div>
          </div>
          <WaLink />
        </div>
      </div>

      <div className="relative">
        <HeroAtoms />
        <div className="grain absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 pt-9 pb-14">
          <div className="flex flex-wrap items-center gap-2 mb-4 text-xs font-semibold">
            <span className="chip bg-white/12 border border-white/20">الصف الثامن</span>
            <span className="chip bg-white/12 border border-white/20">الكيمياء · الوحدة الأولى</span>
            <span className="chip bg-sand-200/90 text-g-950">الدرس الثاني</span>
          </div>
          <div className="flex items-start gap-4">
            <div className="hidden sm:grid w-20 h-20 shrink-0 rounded-3xl place-items-center bg-white/10 border border-white/20 shadow-xl">
              <Atom size={44} className="text-sand-200" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-5xl font-bold leading-tight">الروابط الكيميائية</h1>
              <p className="mt-2 text-white/80 text-[16px] sm:text-lg max-w-2xl leading-[1.9]">
                مختبر تفاعلي كامل: شاهد الإلكترونات وهي تنتقل وتُشارَك، ابنِ الأيونات والجزيئات بيدك، ثم اختبر فهمك واجمع النقاط.
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="chip bg-white/12 border border-white/20 !px-3.5 !py-1.5 text-sm">
              <Award size={16} className="text-sand-200" /> نقاطك: <span className="font-bold text-sand-100"><Tex c={String(points)} /></span>
            </div>
            <div className="flex items-center gap-2 text-sm bg-white/10 border border-white/20 rounded-full px-3.5 py-1.5">
              <Sparkles size={15} className="text-sand-200" />
              <span>استكشفتَ</span>
              <span className="font-bold"><Tex c={`${Math.min(visited.length, total)}/${total}`} /></span>
              <span>تبويباً</span>
              <span className="w-24 h-2 rounded-full bg-white/15 overflow-hidden"><span className="block h-full rounded-full bg-gradient-to-l from-sand-200 to-g-300 transition-all duration-700" style={{ width: `${pct}%` }} /></span>
            </div>
          </div>
        </div>
        <svg className="absolute bottom-0 left-0 w-full h-8 text-[#f6faf6]" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,40 L0,20 Q300,-10 600,18 T1200,14 L1200,40 Z" fill="currentColor" />
        </svg>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-14 relative overflow-hidden text-white" style={{ background: "linear-gradient(135deg,#10241a 0%,#1d3b2b 55%,#2e6f4a 100%)" }}>
      <HeroAtoms />
      <div className="grain absolute inset-0" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 py-10">
        <div className="rounded-3xl border border-white/20 bg-white/[0.07] p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6" style={{ backdropFilter: "blur(8px)" }}>
          <div className="flex items-center gap-4 text-center md:text-start flex-col md:flex-row">
            <span className="w-16 h-16 rounded-2xl grid place-items-center bg-gradient-to-br from-sand-200 to-sand-400 text-g-950 shadow-xl">
              <ShieldCheck size={32} />
            </span>
            <div>
              <div className="text-white/70 text-sm">لأي استفسار أو ملاحظة أو دعم تعليمي</div>
              <div className="text-2xl sm:text-3xl font-bold"><span className="shimmer-text">المهندس سومر شاهين</span></div>
              <div className="text-white/70 text-sm mt-1">اضغط على الشعار وتحدّث معه مباشرةً على واتساب</div>
            </div>
          </div>
          <WaLink big />
        </div>
        <p className="mt-6 text-center text-xs text-white/55 leading-[2]">
          مختبر الروابط الكيميائية · الصف الثامن · الدرس الثاني · صُمّم بعناية ليكون التعلّم رحلة اكتشاف.
        </p>
      </div>
    </footer>
  );
}
