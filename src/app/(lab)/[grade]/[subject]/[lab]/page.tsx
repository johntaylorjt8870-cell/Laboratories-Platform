import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { LabStage } from "@/components/LabStage";
import { AtomIllustration, FlaskIllustration } from "@/components/Illustrations";
import { getAllLabParams, getLab, getLabAssetPath } from "@/lib/data";

/** كل مسارات المخابر تُبنى مسبقاً كصفحات ثابتة. */
export function generateStaticParams() {
  return getAllLabParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ grade: string; subject: string; lab: string }>;
}): Promise<Metadata> {
  const { grade: g, subject: s, lab: l } = await params;
  const data = getLab(g, s, l);
  if (!data) return {};
  return {
    title: `${data.lab.title} — ${data.subject.title} ${data.grade.title} | مخبرنا التفاعلي`,
    description: data.lab.description || "المخبر قيد الإعداد.",
  };
}

/**
 * صفحة المخبر = المخبر نفسه بملء الشاشة (Full Page).
 *
 * لا رأس ولا تذييل ولا بطاقة تعريف: المخبر يأخذ كامل ارتفاع الشاشة،
 * وشريط علوي صغير يحمل زر «عودة للمنصة» + أدوات (نافذة جديدة / ملء الشاشة).
 *
 * كل هذا عامّ لأي مخبر: المصدر الوحيد هو سجلّ READY_LABS في src/lib/data.ts،
 * فأي مخبر جديد يُعرض بنفس الطريقة بدون تعديل هذه الصفحة.
 */
export default async function LabPage({
  params,
}: {
  params: Promise<{ grade: string; subject: string; lab: string }>;
}) {
  const { grade: g, subject: s, lab: l } = await params;
  const data = getLab(g, s, l);
  if (!data) notFound();
  const { grade, subject, lab } = data;

  const backHref = `/${grade.slug}/${subject.slug}`;
  const eyebrow = `${subject.title} — ${grade.title}`;
  const assetPath = getLabAssetPath(lab);

  if (!assetPath) {
    // مخبر غير جاهز: نفس تجربة ملء الشاشة، مع زر عودة واضح.
    return (
      <main className="grid h-dvh place-items-center overflow-hidden bg-emerald-950 px-4">
        <div className="w-full max-w-md rounded-[2rem] border border-white/10 bg-white/5 p-8 text-center text-white backdrop-blur">
          <div className="mx-auto w-28 opacity-90">
            {subject.slug === "physics" ? (
              <AtomIllustration className="w-full anim-float" />
            ) : (
              <FlaskIllustration className="w-full anim-float" />
            )}
          </div>
          <p className="mt-6 w-fit mx-auto rounded-full bg-lime-300/15 px-3 py-1 text-xs font-semibold text-lime-200 ring-1 ring-lime-200/30">
            قريباً
          </p>
          <h1 className="mt-4 text-2xl font-bold">{lab.title}</h1>
          <p className="mt-3 text-sm leading-7 text-emerald-50/75">{eyebrow} — هذا المخبر قيد الإعداد وسيُفعَّل قريباً.</p>
          <Link
            href={backHref}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-lime-300 px-6 py-3 text-sm font-bold text-emerald-950 transition hover:bg-lime-200"
          >
            عودة للمنصة
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <LabStage
      src={assetPath}
      title={lab.title}
      eyebrow={eyebrow}
      backHref={backHref}
    />
  );
}
