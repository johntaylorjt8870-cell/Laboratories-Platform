const WA_PATH =
  'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z'

export const WA_NUMBER_LOCAL = '0930215022'
export const WA_LINK =
  'https://wa.me/963930215022?text=' + encodeURIComponent('مرحباً م. سومر، أتواصل معك من مختبر الذرّة والعنصر التفاعلي')

export function WhatsappLogo({ size = 44, pulse = true }: { size?: number; pulse?: boolean }) {
  return (
    <span className="relative inline-flex shrink-0 items-center justify-center" style={{ width: size, height: size }}>
      {pulse && (
        <span
          className="absolute inset-0 rounded-full bg-[#25D366]/50"
          style={{ animation: 'pulse-ring 2.2s ease-out infinite' }}
        />
      )}
      <span
        className="relative inline-flex items-center justify-center rounded-full shadow-[0_6px_16px_-6px_rgba(18,140,70,0.9)] ring-2 ring-white/80"
        style={{
          width: size,
          height: size,
          background: 'linear-gradient(145deg,#3be07d 0%,#25D366 45%,#128C7E 100%)',
        }}
      >
        <svg viewBox="0 0 24 24" width={size * 0.58} height={size * 0.58} fill="#fff" aria-hidden="true">
          <path d={WA_PATH} />
        </svg>
      </span>
    </span>
  )
}

/** Slim top bar */
export function TopContactBar() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-l from-leaf-900 via-leaf-800 to-leaf-900 text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 50%, rgba(157,200,168,.55), transparent 40%), radial-gradient(circle at 80% 50%, rgba(235,220,180,.35), transparent 35%)',
        }}
      />
      <div className="relative mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2.5">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/10 ring-1 ring-white/25">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#c7e0cd" strokeWidth="1.6" strokeLinecap="round">
              <circle cx="12" cy="12" r="2" fill="#c7e0cd" />
              <ellipse cx="12" cy="12" rx="10" ry="4" />
              <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
              <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
            </svg>
          </span>
          <div className="leading-tight">
            <div className="text-[0.7rem] tracking-wide text-leaf-200">إعداد وتصميم</div>
            <div className="text-sm font-semibold sm:text-base">المهندس سومر شاهين</div>
          </div>
        </div>
        <a
          href={WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="تواصل مع المهندس سومر شاهين عبر واتساب"
          className="group inline-flex items-center gap-3 rounded-full bg-white/10 py-1 pe-4 ps-1.5 ring-1 ring-white/25 backdrop-blur transition hover:bg-white/20"
        >
          <WhatsappLogo size={34} />
          <span className="flex flex-col leading-tight">
            <span className="text-[0.68rem] text-leaf-100">تواصل عبر واتساب</span>
            <bdi dir="ltr" className="mathfont text-[0.95rem] font-semibold tracking-wider">
              0930215022
            </bdi>
          </span>
        </a>
      </div>
    </div>
  )
}

/** Large footer card */
export function BottomContactCard() {
  return (
    <section className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-leaf-800 via-leaf-700 to-leaf-900 p-6 text-white shadow-xl sm:p-8">
      <svg className="pointer-events-none absolute -left-10 -top-10 opacity-20" width="260" height="260" viewBox="0 0 100 100" fill="none" stroke="#c7e0cd" strokeWidth="0.8">
        <circle cx="50" cy="50" r="10" />
        <circle cx="50" cy="50" r="22" />
        <circle cx="50" cy="50" r="34" />
        <circle cx="50" cy="50" r="46" />
        <circle cx="72" cy="50" r="2.2" fill="#c7e0cd" />
        <circle cx="28" cy="50" r="2.2" fill="#c7e0cd" />
        <circle cx="50" cy="16" r="2.2" fill="#c7e0cd" />
      </svg>
      <div className="relative flex flex-col items-center gap-5 text-center md:flex-row md:justify-between md:text-start">
        <div>
          <div className="mb-1 text-sm text-leaf-200">هل لديك سؤال أو اقتراح لتطوير المختبر؟</div>
          <h3 className="text-2xl font-bold sm:text-3xl">المهندس سومر شاهين</h3>
          <p className="mt-1 text-leaf-100">يسعدني تواصلك — اضغط على الزر لتبدأ محادثة واتساب مباشرة.</p>
        </div>
        <a
          href={WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="فتح محادثة واتساب مع المهندس سومر شاهين"
          className="group relative inline-flex items-center gap-4 rounded-[1.4rem] bg-white py-3 pe-6 ps-3 text-leaf-900 shadow-[0_18px_40px_-14px_rgba(0,0,0,0.6)] transition hover:-translate-y-1 hover:shadow-[0_24px_50px_-14px_rgba(0,0,0,0.7)]"
        >
          <WhatsappLogo size={58} />
          <span className="flex flex-col leading-tight">
            <span className="text-xs font-medium text-leaf-600">راسلني عبر واتساب</span>
            <bdi dir="ltr" className="mathfont text-2xl font-bold tracking-wider text-leaf-900">
              0930215022
            </bdi>
            <span className="mt-0.5 text-[0.7rem] text-leaf-500">اضغط للانتقال مباشرة إلى المحادثة ←</span>
          </span>
        </a>
      </div>
    </section>
  )
}
