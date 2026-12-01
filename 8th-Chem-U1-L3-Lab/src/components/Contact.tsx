import { Atom, MessageCircleHeart } from "lucide-react";
import { M } from "@/lib/tex";
import { cn } from "@/utils/cn";

const PHONE_INTL = "963930215022"; // 0930215022 ← سوريا +963 مع حذف الصفر الأول
const MESSAGE =
  "السلام عليكم م. سومر، أتواصل معك بخصوص مختبر الدرس الثالث: صيغة المركّبات الكيميائية (الكيمياء – الصف الثامن).";
export const WA_LINK = `https://wa.me/${PHONE_INTL}?text=${encodeURIComponent(MESSAGE)}`;

/** شعار واتساب (مسار رسمي مبسّط) داخل أيقونة مدوّرة بتدرّج أخضر */
export function WhatsAppLogo({ size = 44, pulse = true, className }: { size?: number; pulse?: boolean; className?: string }) {
  return (
    <span
      className={cn("relative inline-grid shrink-0 place-items-center", className)}
      style={{ width: size, height: size }}
      aria-hidden
    >
      {pulse && (
        <span
          className="wa-ring absolute inset-0 rounded-full bg-[#25D366]"
          style={{ animationDelay: "0s" }}
        />
      )}
      <span
        className="relative grid h-full w-full place-items-center rounded-full shadow-lg"
        style={{
          background: "linear-gradient(145deg, #4ee58a 0%, #25D366 45%, #128C7E 100%)",
          boxShadow: "0 6px 16px -4px rgba(18,140,126,.65), inset 0 1px 0 rgba(255,255,255,.45)",
        }}
      >
        <svg viewBox="0 0 24 24" width={size * 0.58} height={size * 0.58} fill="#fff">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.06 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </span>
    </span>
  );
}

const phoneTex = "0930\\,215\\,022";

/* ----------------------------------------------------------------------------
   الشريط العلوي
   ------------------------------------------------------------------------- */
export function TopBar() {
  return (
    <div className="no-print relative z-40 overflow-hidden bg-gradient-to-l from-leaf-950 via-leaf-900 to-leaf-800 text-white">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 50%, #fff 1px, transparent 1.5px), radial-gradient(circle at 70% 20%, #fff 1px, transparent 1.5px)",
          backgroundSize: "28px 28px, 44px 44px",
        }}
      />
      <div className="relative mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-5 gap-y-2 px-4 py-2.5">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/12 ring-1 ring-white/25">
            <Atom size={22} className="text-leaf-200" />
          </div>
          <div className="leading-tight">
            <div className="text-[0.74rem] font-medium text-leaf-200">إعداد وإشراف</div>
            <div className="text-[1.08rem] font-bold">المهندس سومر شاهين</div>
          </div>
        </div>

        <a
          href={WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="تواصل مع المهندس سومر شاهين عبر واتساب على الرقم 0930215022"
          className="group flex items-center gap-3 rounded-full bg-white/10 py-1.5 pe-5 ps-1.5 ring-1 ring-white/25 backdrop-blur transition hover:bg-white/20 hover:ring-white/50"
        >
          <WhatsAppLogo size={40} />
          <span className="leading-tight">
            <span className="block text-[0.74rem] text-leaf-100">تواصل مباشرة عبر واتساب</span>
            <span className="block text-white [&_.katex]:!text-[1.05em]">
              <M t={phoneTex} />
            </span>
          </span>
        </a>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------------------
   التذييل: بطاقة تواصل بارزة
   ------------------------------------------------------------------------- */
export function Footer() {
  return (
    <footer className="no-print relative mt-14 overflow-hidden bg-gradient-to-br from-leaf-950 via-leaf-900 to-leaf-700 text-white">
      <svg aria-hidden className="diagram pointer-events-none absolute -start-10 -top-8 h-64 w-64 opacity-[0.12]" viewBox="0 0 200 200">
        <g fill="none" stroke="#fff" strokeWidth="3">
          <circle cx="100" cy="100" r="30" />
          <ellipse cx="100" cy="100" rx="90" ry="34" />
          <ellipse cx="100" cy="100" rx="90" ry="34" transform="rotate(60 100 100)" />
          <ellipse cx="100" cy="100" rx="90" ry="34" transform="rotate(120 100 100)" />
        </g>
      </svg>
      <svg aria-hidden className="diagram pointer-events-none absolute -bottom-12 -end-8 h-72 w-72 opacity-[0.1]" viewBox="0 0 200 200">
        <g fill="none" stroke="#fff" strokeWidth="3">
          <path d="M100 20l70 40v80l-70 40-70-40V60z" />
          <path d="M100 60l35 20v40l-35 20-35-20V80z" />
        </g>
      </svg>

      <div className="relative mx-auto max-w-6xl px-4 py-10">
        <div className="grid items-center gap-8 md:grid-cols-[1.2fr_1fr]">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[0.82rem] font-medium text-leaf-100 ring-1 ring-white/20">
              <MessageCircleHeart size={15} /> هل لديك سؤال أو ملاحظة؟
            </div>
            <h2 className="text-[1.7rem] font-bold leading-snug sm:text-[2rem]">
              المهندس <span className="shimmer-text">سومر شاهين</span>
            </h2>
            <p className="mt-2 max-w-xl text-[1.02rem] leading-[1.95] text-leaf-100">
              أُعدّ هذا المختبر ليجعل الكيمياء تجربةً تُرى وتُلمس: من التكافؤ إلى الجذور، ومن الشحنة إلى الصيغة. يسعدني استقبال أسئلتكم واقتراحاتكم مباشرةً على واتساب.
            </p>
          </div>

          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="افتح محادثة واتساب مع المهندس سومر شاهين على الرقم 0930215022"
            className="group relative block overflow-hidden rounded-3xl bg-white p-5 text-leaf-950 shadow-2xl shadow-black/30 transition hover:-translate-y-1"
          >
            <div
              aria-hidden
              className="absolute -end-10 -top-10 h-36 w-36 rounded-full bg-[#25D366]/15 transition group-hover:scale-125"
            />
            <div className="relative flex items-center gap-4">
              <WhatsAppLogo size={68} />
              <div className="min-w-0">
                <div className="text-[0.82rem] font-semibold text-leaf-600">واتساب · محادثة مباشرة</div>
                <div className="text-[1.15rem] font-bold">المهندس سومر شاهين</div>
                <div className="mt-0.5 text-leaf-900 [&_.katex]:!text-[1.12em]">
                  <M t={phoneTex} />
                </div>
              </div>
            </div>
            <div className="relative mt-4 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-[#128C7E] to-[#25D366] py-2.5 text-[1rem] font-bold text-white transition group-hover:brightness-105">
              ابدأ المحادثة الآن
            </div>
          </a>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-5 text-[0.86rem] text-leaf-200">
          <span>الكيمياء · الصف الثامن · الوحدة الأولى · الدرس الثالث: صيغةُ المركّباتِ الكيميائيَّةِ</span>
          <span>مختبر تفاعلي · محتوى الكتاب مع إثراء من إعداد المنصّة</span>
        </div>
      </div>
    </footer>
  );
}
