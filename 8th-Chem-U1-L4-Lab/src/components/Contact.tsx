import { ArrowUpLeft, MessageCircleHeart } from "lucide-react";
import { Num } from "./ui";

export const PHONE_LOCAL = "0930215022";
export const WA_URL =
  "https://wa.me/963930215022?text=" +
  encodeURIComponent("السلام عليكم م. سومر، أتواصل معك بخصوص مختبر الكيمياء التفاعلي (الدرس الرابع: التفاعلات الكيميائية).");

/** شعار واتساب (مربع مدوّر بتدرج أخضر + الشعار الأبيض). */
export function WhatsAppLogo({ className = "h-11 w-11" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} role="img" aria-label="شعار واتساب">
      <rect width="48" height="48" rx="13" fill="url(#wa-g)" />
      <rect x="1" y="1" width="46" height="46" rx="12" fill="none" stroke="#ffffff" strokeOpacity="0.35" />
      <g transform="translate(9 9) scale(1.25)">
        <path
          fill="#ffffff"
          d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
        />
      </g>
    </svg>
  );
}

/** شريط التواصل العلوي: كبسولة بيضاء مع شعار واتساب نابض. */
export function ContactChip() {
  return (
    <a
      href={WA_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`تواصل مع المهندس سومر شاهين عبر واتساب على الرقم ${PHONE_LOCAL}`}
      className="group relative inline-flex max-w-full items-center gap-3 rounded-full bg-white py-1.5 ps-1.5 pe-3 text-leaf-900 shadow-lg shadow-leaf-950/25 ring-1 ring-white/70 transition hover:-translate-y-0.5 hover:shadow-xl sm:pe-4"
    >
      <span className="relative grid h-11 w-11 shrink-0 place-items-center">
        <span className="animate-ping-ring absolute inset-0 rounded-2xl bg-[#25D366]" />
        <WhatsAppLogo className="relative h-11 w-11 drop-shadow-md transition group-hover:scale-105" />
      </span>
      <span className="flex min-w-0 flex-col text-start leading-tight">
        <span className="text-[11.5px] font-medium text-muted">تواصل عبر واتساب</span>
        <span className="truncate text-[14.5px] font-bold sm:text-[15.5px]">المهندس سومر شاهين</span>
      </span>
      <span className="ms-1 rounded-full bg-gradient-to-l from-[#e6f9ee] to-[#c8f1d8] px-3 py-1.5 text-[15px] font-bold tracking-wider text-leaf-900 ring-1 ring-[#25D366]/40">
        <Num>{PHONE_LOCAL}</Num>
      </span>
    </a>
  );
}

/** بطاقة التواصل الكبيرة في أسفل الصفحة. */
export function ContactCard() {
  return (
    <div className="hex-bg relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-leaf-950 via-leaf-900 to-leaf-700 p-6 text-white shadow-2xl shadow-leaf-950/30 md:p-9">
      <div className="pointer-events-none absolute -start-16 -top-20 h-64 w-64 rounded-full bg-[#25D366]/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -end-10 h-64 w-64 rounded-full bg-sun-300/15 blur-3xl" />
      <div className="relative flex flex-col items-center gap-6 text-center md:flex-row md:items-center md:justify-between md:text-start">
        <div className="max-w-xl">
          <p className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm text-leaf-100 ring-1 ring-white/20">
            <MessageCircleHeart size={16} /> هل لديك سؤال أو ملاحظة؟
          </p>
          <h3 className="text-2xl font-bold leading-snug md:text-3xl">تواصل مباشرةً مع المهندس سومر شاهين</h3>
          <p className="mt-2 leading-8 text-leaf-100/90">
            اضغط على الزر لتفتح محادثة واتساب فورية — للاستفسار عن المختبر التفاعلي أو لاقتراح فكرة تطوّره.
          </p>
        </div>
        <a
          href={WA_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`فتح محادثة واتساب مع المهندس سومر شاهين على الرقم ${PHONE_LOCAL}`}
          className="group relative flex shrink-0 items-center gap-4 rounded-[1.6rem] bg-white py-3 ps-3 pe-6 text-leaf-950 shadow-xl transition hover:-translate-y-1 hover:shadow-2xl"
        >
          <span className="relative grid h-16 w-16 place-items-center">
            <span className="animate-ping-ring absolute inset-0 rounded-[1.1rem] bg-[#25D366]" />
            <WhatsAppLogo className="relative h-16 w-16 drop-shadow-lg transition group-hover:rotate-6 group-hover:scale-105" />
          </span>
          <span className="flex flex-col text-start leading-tight">
            <span className="text-xs font-medium text-muted">المهندس سومر شاهين</span>
            <span className="my-0.5 text-[26px] font-bold tracking-widest text-leaf-900">
              <Num>{PHONE_LOCAL}</Num>
            </span>
            <span className="inline-flex items-center gap-1 text-[13px] font-bold text-[#128c4a]">
              ابدأ المحادثة على واتساب <ArrowUpLeft size={15} />
            </span>
          </span>
        </a>
      </div>
    </div>
  );
}
