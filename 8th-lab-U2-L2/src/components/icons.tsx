type P = { className?: string };

const S = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const IconBolt = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden>
    <path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2Z" fill="currentColor" stroke="none" />
  </svg>
);

export const IconAtom = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden {...S}>
    <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
    <ellipse cx="12" cy="12" rx="9" ry="4.2" />
    <ellipse cx="12" cy="12" rx="9" ry="4.2" transform="rotate(60 12 12)" />
    <ellipse cx="12" cy="12" rx="9" ry="4.2" transform="rotate(120 12 12)" />
  </svg>
);

export const IconFlow = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden {...S}>
    <path d="M3 12h15" />
    <path d="m14 8 4 4-4 4" />
    <circle cx="5" cy="7" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="8.5" cy="17" r="1.4" fill="currentColor" stroke="none" />
  </svg>
);

export const IconAmp = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden {...S}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="m9.2 16 2.8-8 2.8 8M10.2 13.4h3.6" />
  </svg>
);

export const IconBattery = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden {...S}>
    <rect x="2.5" y="8" width="17" height="8" rx="2" />
    <path d="M21.5 11v2" strokeWidth={2.6} />
    <path d="m10.5 9.5-2 2.5h3l-2 2.5" />
  </svg>
);

export const IconVoltmeter = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden {...S}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="m8.6 8.5 3.4 7.5 3.4-7.5" />
  </svg>
);

export const IconOhm = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden {...S}>
    <path d="M6 20h4.2v-2.4C7.9 16.4 6.6 14.4 6.6 12A5.4 5.4 0 0 1 12 6.6 5.4 5.4 0 0 1 17.4 12c0 2.4-1.3 4.4-3.6 5.6V20H18" />
  </svg>
);

export const IconResistor = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden {...S}>
    <path d="M2.5 12h3l2-5 3 10 3-10 2 5h6" />
  </svg>
);

export const IconQuiz = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden {...S}>
    <path d="M12 3a8 8 0 0 1 8 8c0 4.4-3.6 8-8 8H5l-1.8 2V11A8 8 0 0 1 12 3Z" />
    <path d="M9.8 9.2a2.3 2.3 0 1 1 3.1 2.6c-.8.35-.9 1-.9 1.7" />
    <circle cx="12" cy="16" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const IconFlask = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden {...S}>
    <path d="M9.5 3h5M10.5 3v6L4.8 18.5A2 2 0 0 0 6.6 21h10.8a2 2 0 0 0 1.8-2.5L13.5 9V3" />
    <path d="M7.5 15.5h9" />
  </svg>
);

export const IconBulb = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden {...S}>
    <path d="M12 3a6.5 6.5 0 0 1 3.8 11.8c-.8.6-1.3 1.3-1.3 2.2h-5c0-.9-.5-1.6-1.3-2.2A6.5 6.5 0 0 1 12 3Z" />
    <path d="M9.8 20h4.4M10.6 22h2.8" />
  </svg>
);

export const IconDrop = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden {...S}>
    <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z" />
    <path d="M9.5 14a2.5 2.5 0 0 0 2.5 2.5" />
  </svg>
);

export const IconThermo = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden {...S}>
    <path d="M10 4a2 2 0 0 1 4 0v9.3a4.5 4.5 0 1 1-4 0V4Z" />
    <circle cx="12" cy="17" r="1.6" fill="currentColor" stroke="none" />
  </svg>
);

export const IconShield = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden {...S}>
    <path d="M12 3 5 5.8V11c0 5 3 8.6 7 10 4-1.4 7-5 7-10V5.8L12 3Z" />
    <path d="m9 11.5 2.2 2.2L15.5 9" />
  </svg>
);

export const IconWarn = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden {...S}>
    <path d="M12 4 2.8 19.5h18.4L12 4Z" />
    <path d="M12 10v4.5" />
    <circle cx="12" cy="17" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

export const IconCheck = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden {...S}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="m8.5 12.2 2.4 2.4 4.6-5" />
  </svg>
);

export const IconX = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden {...S}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="m9.2 9.2 5.6 5.6M14.8 9.2l-5.6 5.6" />
  </svg>
);

export const IconChevronDown = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden {...S}>
    <path d="m6 9.5 6 6 6-6" />
  </svg>
);

export const IconArrowPrev = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden {...S}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
);

export const IconArrowNext = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden {...S}>
    <path d="M20 12H5M11 6l-6 6 6 6" />
  </svg>
);

export const IconRefresh = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden {...S}>
    <path d="M20 12a8 8 0 1 1-2.5-5.8" />
    <path d="M20 3.5V7h-3.5" />
  </svg>
);

export const IconRuler = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden {...S}>
    <rect x="2.5" y="9" width="19" height="6" rx="1.5" />
    <path d="M6.5 9v2.5M10.5 9v3.5M14.5 9v2.5M18.5 9v3.5" />
  </svg>
);

export const IconPlug = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden {...S}>
    <path d="M9 3v5M15 3v5M7 8h10v3a5 5 0 0 1-5 5 5 5 0 0 1-5-5V8Z" />
    <path d="M12 16v5" />
  </svg>
);

export const IconStar = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden>
    <path
      d="m12 2.8 2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L3.3 9.1l6.1-.7L12 2.8Z"
      fill="currentColor"
    />
  </svg>
);

export const IconFlash = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden {...S}>
    <path d="M8 3h8l-1.5 6 1.5 2v10h-8V11l1.5-2L8 3Z" />
    <path d="M8 8.5h8" />
  </svg>
);

export const IconCar = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden {...S}>
    <path d="M4 13 5.5 8a2 2 0 0 1 1.9-1.5h9.2A2 2 0 0 1 18.5 8L20 13v5h-2.5v-1.5h-11V18H4v-5Z" />
    <circle cx="7.5" cy="15" r="1.2" fill="currentColor" stroke="none" />
    <circle cx="16.5" cy="15" r="1.2" fill="currentColor" stroke="none" />
  </svg>
);

export const IconToy = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden {...S}>
    <rect x="4" y="9" width="13" height="8" rx="2" />
    <circle cx="8" cy="19" r="1.6" />
    <circle cx="14" cy="19" r="1.6" />
    <path d="M17 12h3.5M19 7.5v2.5M9 4.5 10.5 7M13.5 4.5 12 7" />
  </svg>
);

export const IconSun = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden {...S}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5V5M12 19v2.5M2.5 12H5M19 12h2.5M5 5l1.8 1.8M17.2 17.2 19 19M19 5l-1.8 1.8M6.8 17.2 5 19" />
  </svg>
);

/** شعار واتساب مرسوم يدوياً */
export const IconWhatsApp = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden>
    <path
      d="M12 2a9.9 9.9 0 0 0-8.5 15L2 22l5.2-1.4A10 10 0 1 0 12 2Z"
      fill="currentColor"
    />
    <path
      d="M8.9 7.2c.25-.6.55-.6.85-.6h.65c.2 0 .45-.05.65.5.25.6.8 2 .9 2.15.08.15.13.33 0 .53-.12.2-.2.32-.35.5-.15.17-.32.4-.46.53-.15.15-.3.32-.13.62.17.3.75 1.24 1.6 2 1.1.98 2.05 1.3 2.35 1.44.3.15.47.12.65-.07.17-.2.74-.87.94-1.17.2-.3.4-.25.67-.15.28.1 1.75.83 2.05.98.3.15.5.22.57.35.08.12.08.62-.12 1.22-.2.6-1.17 1.17-1.62 1.22-.4.05-.97.24-3.3-.68-2.8-1.1-4.6-4-4.75-4.2-.14-.2-1.15-1.53-1.15-2.92s.72-2.07.98-2.35Z"
      fill="#fff"
    />
  </svg>
);
