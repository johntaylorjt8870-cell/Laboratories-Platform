"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/* ------------------------------------------------------------------ */
/* أيقونات صغيرة (SVG مضمّن — بلا اعتماديات إضافية)                    */
/* ------------------------------------------------------------------ */

/** سهم لليمين = «رجوع» في الواجهة العربية */
function BackArrow({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function ExternalIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 4h6v6M20 4l-8.5 8.5M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" />
    </svg>
  );
}

function ExpandIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
    </svg>
  );
}

function CollapseIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />
    </svg>
  );
}

function EyeOffIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 3l18 18M10.6 5.2A9.9 9.9 0 0 1 12 5c5 0 9 4.5 10 7-.3.8-1.3 2.4-2.9 3.8M6.6 6.7C4.5 8.1 3.3 9.8 3 12c1 2.5 5 7 9 7 1.5 0 2.9-.5 4.1-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* المسرح: المخبر بملء الشاشة مع شريط علوي فيه زر العودة                  */
/* ------------------------------------------------------------------ */

export function LabStage({
  src,
  title,
  eyebrow,
  backHref,
  backLabel = "عودة للمنصة",
}: {
  /** الرابط الكامل لملف المخبر المبني (يشمل basePath إن وُجد). */
  src: string;
  /** عنوان المخبر كما يظهر في بطاقة المنصة. */
  title: string;
  /** سطر صغير فوق العنوان: المادة — الصف. */
  eyebrow: string;
  /** وجهة زر العودة: قائمة مخابر المادة داخل المنصة. */
  backHref: string;
  backLabel?: string;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [stalled, setStalled] = useState(false);
  const [chromeHidden, setChromeHidden] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  /* نتابع حالة ملء الشاشة الحقيقية (Esc يخرج منها أيضاً) */
  useEffect(() => {
    const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  /* إن تأخّر المخبر كثيراً نوقف مؤشر التحميل ونعرض رابطاً مباشراً */
  useEffect(() => {
    if (loaded) return;
    const t = window.setTimeout(() => setStalled(true), 12000);
    return () => window.clearTimeout(t);
  }, [loaded]);

  const toggleFullscreen = () => {
    const el = stageRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else if (typeof el.requestFullscreen === "function") {
      void el.requestFullscreen();
    }
  };

  const iconBtn =
    "grid size-9 place-items-center rounded-full text-emerald-50/85 ring-1 ring-white/15 transition hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-300 sm:size-10";

  return (
    <div
      ref={stageRef}
      className="relative flex h-dvh w-full flex-col overflow-hidden bg-emerald-950"
    >
      {/* ===== الشريط العلوي ===== */}
      {!chromeHidden && (
        <header className="relative z-10 shrink-0 overflow-hidden bg-gradient-to-l from-emerald-950 via-emerald-900 to-teal-900 text-white">
          <div className="pointer-events-none absolute inset-0 opacity-25 [background-image:radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.35)_1px,transparent_0)] [background-size:18px_18px]" />
          <div className="pointer-events-none absolute -top-12 left-1/4 size-32 rounded-full bg-lime-300/20 blur-2xl" />

          <div className="relative mx-auto flex max-w-[100rem] items-center gap-2 px-3 py-2 sm:gap-3 sm:px-4">
            {/* زر العودة للمنصة */}
            <Link
              href={backHref}
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-lime-300 px-3 py-2 text-sm font-bold text-emerald-950 shadow-lg shadow-lime-900/25 transition hover:bg-lime-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-300 sm:px-4"
            >
              <BackArrow className="size-4 transition group-hover:translate-x-0.5" />
              <span className="max-w-[9rem] truncate sm:max-w-none">{backLabel}</span>
            </Link>

            {/* عنوان المخبر */}
            <div className="min-w-0 flex-1 leading-tight">
              <h1 className="truncate text-sm font-bold text-white sm:text-base">{title}</h1>
              <p className="hidden truncate text-[11px] text-emerald-100/70 sm:block">{eyebrow}</p>
            </div>

            {/* أدوات */}
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <a
                href={src}
                target="_blank"
                rel="noopener noreferrer"
                title="فتح المخبر في نافذة جديدة"
                aria-label="فتح المخبر في نافذة جديدة"
                className={iconBtn}
              >
                <ExternalIcon />
              </a>
              <button
                type="button"
                onClick={toggleFullscreen}
                title={isFullscreen ? "الخروج من ملء الشاشة" : "ملء الشاشة"}
                aria-label={isFullscreen ? "الخروج من ملء الشاشة" : "ملء الشاشة"}
                aria-pressed={isFullscreen}
                className={iconBtn}
              >
                {isFullscreen ? <CollapseIcon /> : <ExpandIcon />}
              </button>
              <button
                type="button"
                onClick={() => setChromeHidden(true)}
                title="إخفاء الشريط لتكبير المخبر"
                aria-label="إخفاء الشريط لتكبير المخبر"
                className={`${iconBtn} hidden sm:grid`}
              >
                <EyeOffIcon />
              </button>
            </div>
          </div>
        </header>
      )}

      {/* ===== المخبر ===== */}
      <div className="relative min-h-0 flex-1 bg-white">
        <iframe
          src={src}
          title={`${title} — مخبر تفاعلي`}
          loading="eager"
          allow="fullscreen; autoplay; clipboard-write"
          onLoad={() => setLoaded(true)}
          className={`size-full border-0 bg-white transition-opacity duration-500 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
          style={{ display: "block" }}
        />

        {/* مؤشر التحميل */}
        {!loaded && (
          <div className="pointer-events-none absolute inset-0 grid place-items-center bg-emerald-950 text-center">
            <div>
              <span className="mx-auto block size-12 animate-spin rounded-full border-[3px] border-white/20 border-t-lime-300" />
              <p className="mt-4 text-sm font-medium text-emerald-50/85">
                {stalled ? "يستغرق المخبر وقتاً أطول من المتوقع…" : "جارٍ تشغيل المخبر…"}
              </p>
              {stalled && (
                <a
                  href={src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-lime-200 ring-1 ring-white/20 transition hover:bg-white/20"
                >
                  <ExternalIcon />
                  فتح المخبر في نافذة جديدة
                </a>
              )}
            </div>
          </div>
        )}

        {/* زر عائم لإرجاع الشريط بعد إخفائه */}
        {chromeHidden && (
          <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2 rounded-full bg-emerald-950/90 p-1.5 shadow-xl ring-1 ring-white/15 backdrop-blur">
            <Link
              href={backHref}
              title={backLabel}
              aria-label={backLabel}
              className="grid size-9 place-items-center rounded-full bg-lime-300 text-emerald-950 transition hover:bg-lime-200"
            >
              <BackArrow />
            </Link>
            <button
              type="button"
              onClick={() => setChromeHidden(false)}
              title="إظهار شريط المخبر"
              aria-label="إظهار شريط المخبر"
              className="grid size-9 place-items-center rounded-full text-emerald-50/85 transition hover:bg-white/15 hover:text-white"
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
                <circle cx="12" cy="12" r="2.6" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
