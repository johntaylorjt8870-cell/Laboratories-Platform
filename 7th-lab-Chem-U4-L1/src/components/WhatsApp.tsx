import { ArrowLeft, Phone, Sparkles } from "lucide-react";
import { cn } from "@/utils/cn";

const PHONE_LOCAL = "0930215022";
const PHONE_INTL = "963930215022";
const NAME = "المهندس سومر شاهين";
const MSG = "السلام عليكم م. سومر، تواصلت معك من مختبر الذرّة التفاعلي 🌿";
export const WA_LINK = `https://wa.me/${PHONE_INTL}?text=${encodeURIComponent(MSG)}`;

const WA_PATH =
  "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z";

/** شعار واتساب مميّز: مربّع مستدير متدرّج مع نبضة ضوئية. */
export function WhatsAppLogo({ size = 48, pulse = true, className }: { size?: number; pulse?: boolean; className?: string }) {
  return (
    <span className={cn("relative inline-grid shrink-0 place-items-center", className)} style={{ width: size, height: size }}>
      {pulse && <span className="ping-ring absolute inset-0 rounded-[32%] bg-[#25D366]/60" />}
      <span className="relative grid h-full w-full place-items-center rounded-[32%] bg-gradient-to-br from-[#5cf09a] via-[#25D366] to-[#0b8f62] shadow-[0_8px_22px_-6px_rgba(37,211,102,0.8)] ring-2 ring-white/80">
        <span className="pointer-events-none absolute inset-x-[12%] top-[7%] h-[34%] rounded-full bg-white/25 blur-[1px]" />
        <svg viewBox="0 0 24 24" width={size * 0.6} height={size * 0.6} fill="#fff" aria-hidden="true" className="relative drop-shadow">
          <path d={WA_PATH} />
        </svg>
      </span>
    </span>
  );
}

function PhoneNumber({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  return (
    <span
      dir="ltr"
      className={cn(
        "kx inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-lg tracking-wide",
        tone === "light" ? "bg-white/12 text-white ring-1 ring-white/25" : "bg-leaf-100 text-leaf-900 ring-1 ring-leaf-300",
        className,
      )}
    >
      <Phone size={14} className="opacity-80" />
      {PHONE_LOCAL}
    </span>
  );
}

/** الشريط العلوي. */
export function WhatsAppTopBar() {
  return (
    <a
      href={WA_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${NAME} — تواصل عبر واتساب ${PHONE_LOCAL}`}
      className="shine-bar group relative block overflow-hidden bg-gradient-to-l from-leaf-950 via-leaf-800 to-leaf-950 text-white"
    >
      <div className="pointer-events-none absolute inset-0 opacity-40 dots-bg" />
      <div className="relative mx-auto flex max-w-6xl items-center gap-3 px-4 py-2.5 sm:gap-4">
        <WhatsAppLogo size={44} />
        <div className="min-w-0 leading-tight">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-leaf-200">
            <Sparkles size={12} className="text-gold-300" />
            إشراف وتطوير المحتوى
          </div>
          <div className="truncate text-[15px] font-bold sm:text-lg">{NAME}</div>
        </div>
        <PhoneNumber className="ms-auto hidden sm:inline-flex" />
        <span className="ms-auto inline-flex items-center gap-2 rounded-full bg-[#25D366] px-3.5 py-2 text-sm font-semibold text-[#06361f] shadow-lg shadow-black/20 transition group-hover:bg-[#3cea7e] sm:ms-0">
          <span className="hidden sm:inline">راسلني على واتساب</span>
          <span className="kx text-[13px] sm:hidden">{PHONE_LOCAL}</span>
          <ArrowLeft size={16} className="transition group-hover:-translate-x-1" />
        </span>
      </div>
    </a>
  );
}

/** التذييل: بطاقة تواصل كبيرة. */
export function WhatsAppFooter() {
  return (
    <footer className="relative mt-14 overflow-hidden bg-gradient-to-b from-leaf-800 to-leaf-950 text-white">
      <svg className="pointer-events-none absolute -start-24 -top-24 h-96 w-96 opacity-[0.12]" viewBox="0 0 400 400" aria-hidden="true">
        {[60, 105, 150, 195].map((r, i) => (
          <circle key={r} cx="200" cy="200" r={r} fill="none" stroke="#fff" strokeWidth="2" strokeDasharray={i % 2 ? "4 8" : "none"} />
        ))}
        <circle cx="200" cy="200" r="22" fill="#fff" />
        <circle cx="305" cy="200" r="9" fill="#fff" />
        <circle cx="120" cy="120" r="9" fill="#fff" />
      </svg>
      <svg className="pointer-events-none absolute -bottom-28 -end-20 h-[26rem] w-[26rem] opacity-[0.1]" viewBox="0 0 400 400" aria-hidden="true">
        {[50, 100, 150, 190].map((r, i) => (
          <circle key={r} cx="200" cy="200" r={r} fill="none" stroke="#fff" strokeWidth="2" strokeDasharray={i % 2 ? "none" : "4 8"} />
        ))}
        <circle cx="200" cy="200" r="18" fill="#fff" />
        <circle cx="250" cy="200" r="8" fill="#fff" />
        <circle cx="200" cy="50" r="8" fill="#fff" />
      </svg>

      <div className="relative mx-auto max-w-4xl px-4 py-12 text-center">
        <div className="mx-auto mb-5 w-fit">
          <WhatsAppLogo size={84} />
        </div>
        <p className="mb-1 text-sm font-medium text-leaf-200">للاستفسار والدعم والتواصل المباشر</p>
        <h2 className="text-3xl font-extrabold sm:text-4xl">{NAME}</h2>
        <div className="mt-4 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <PhoneNumber className="!px-5 !py-2 !text-2xl" />
        </div>
        <a
          href={WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-6 inline-flex items-center gap-3 rounded-full bg-gradient-to-b from-[#3fe27f] to-[#1fb85a] px-7 py-3.5 text-lg font-bold text-[#05301b] shadow-[0_14px_34px_-10px_rgba(37,211,102,0.9)] transition hover:scale-[1.04] active:scale-95"
        >
          <svg viewBox="0 0 24 24" width="26" height="26" fill="#05301b" aria-hidden="true">
            <path d={WA_PATH} />
          </svg>
          ابدأ محادثة على واتساب
          <ArrowLeft size={20} className="transition group-hover:-translate-x-1.5" />
        </a>
        <div className="mx-auto mt-10 h-px w-40 bg-gradient-to-r from-transparent via-leaf-300/50 to-transparent" />
        <p className="mt-5 text-sm leading-7 text-leaf-200">
          مختبر الذرّة التفاعلي — الفيزياء والكيمياء، الصف السابع، الوحدة الرابعة: المادة والطاقة
        </p>
        <p className="text-xs text-leaf-300/80">صُمّم ليكون العلم أقرب وأجمل لكل طالب 💚</p>
      </div>
    </footer>
  );
}
