const PHONE_DISPLAY = "0930215022";
const WA_LINK = "https://wa.me/963930215022?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%20%D9%85%D9%87%D9%86%D8%AF%D8%B3%20%D8%B3%D9%88%D9%85%D8%B1%2C%20%D8%A3%D8%B1%D9%8A%D8%AF%20%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1%20%D8%B9%D9%86%20%D8%AF%D8%B1%D9%88%D8%B3%20%D8%A7%D9%84%D9%81%D9%8A%D8%B2%D9%8A%D8%A7%D8%A1";

export function WhatsAppIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="waGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5BF77E" />
          <stop offset="1" stopColor="#1FAF4F" />
        </linearGradient>
      </defs>
      <circle cx="16" cy="16" r="16" fill="url(#waGrad)" />
      <path
        fill="#fff"
        d="M16.04 6.5c-5.2 0-9.43 4.2-9.43 9.37 0 1.78.5 3.45 1.37 4.88L6.5 25.5l4.9-1.43a9.46 9.46 0 0 0 4.64 1.2c5.2 0 9.43-4.2 9.43-9.37S21.24 6.5 16.04 6.5Zm0 17.17a7.8 7.8 0 0 1-4.17-1.2l-.3-.18-2.9.85.86-2.8-.2-.3a7.7 7.7 0 0 1-1.2-4.17c0-4.3 3.5-7.8 7.9-7.8s7.9 3.5 7.9 7.8-3.5 7.8-7.9 7.8Zm4.33-5.83c-.24-.12-1.4-.69-1.62-.77-.22-.08-.38-.12-.54.12-.16.24-.62.77-.76.93-.14.16-.28.18-.52.06-.24-.12-1-.37-1.9-1.18-.7-.63-1.18-1.4-1.32-1.64-.14-.24-.01-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.1.16 1.52.1.46-.07 1.4-.57 1.6-1.13.2-.55.2-1.03.14-1.13-.06-.1-.22-.16-.46-.28Z"
      />
    </svg>
  );
}

export function WhatsAppBanner({ variant = "top" }: { variant?: "top" | "bottom" }) {
  const isTop = variant === "top";
  return (
    <div
      className={
        isTop
          ? "relative overflow-hidden bg-gradient-to-l from-moss-900 via-moss-800 to-moss-700 text-white"
          : "relative overflow-hidden bg-gradient-to-l from-moss-950 via-moss-900 to-moss-800 text-white"
      }
    >
      {/* decorative charges */}
      <div className="pointer-events-none absolute inset-0 opacity-20" aria-hidden="true">
        {["+", "−", "+", "−", "+", "−", "+"].map((s, i) => (
          <span
            key={i}
            className="absolute font-bold text-white/70"
            style={{
              left: `${8 + i * 14}%`,
              top: `${i % 2 === 0 ? 10 : 50}%`,
              fontSize: `${18 + (i % 3) * 8}px`,
              animation: `float ${3 + (i % 3)}s ease-in-out ${i * 0.3}s infinite`,
            }}
          >
            {s}
          </span>
        ))}
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-3 md:flex-row md:py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/30">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
          </div>
          <div className="leading-tight">
            <p className="text-xs font-medium text-moss-100/80">{isTop ? "إعداد وتقديم" : "للتواصل والاستفسار"}</p>
            <p className="text-lg font-bold">المهندس سومر شاهين</p>
          </div>
        </div>

        <a
          href={WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="animate-wa group flex items-center gap-3 rounded-full bg-white py-1.5 pe-5 ps-1.5 text-moss-900 shadow-lg transition hover:scale-[1.03]"
          aria-label={`تواصل عبر واتساب على الرقم ${PHONE_DISPLAY}`}
        >
          <WhatsAppIcon className="h-10 w-10 drop-shadow" />
          <span className="flex flex-col leading-tight">
            <span className="text-[11px] font-semibold text-emerald-700">تواصل عبر واتساب</span>
            <bdi dir="ltr" className="num text-xl font-bold tracking-wider text-moss-900">
              {PHONE_DISPLAY}
            </bdi>
          </span>
          <svg viewBox="0 0 24 24" className="h-5 w-5 text-emerald-600 transition group-hover:-translate-x-1 rtl:rotate-180" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </div>
  );
}
