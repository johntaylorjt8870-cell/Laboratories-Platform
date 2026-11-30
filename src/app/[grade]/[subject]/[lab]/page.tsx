import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { FlaskIllustration, AtomIllustration } from "@/components/Illustrations";
import { PageHero } from "@/components/Cards";
import { getAllLabParams, getLab } from "@/lib/data";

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

const LAB_EMBED_MAP: Record<string, string> = {
  // المفتاح: grade|subject|lab → مسار ملف الـ HTML المبني داخل public/labs
  // نحتفظ باسم المجلد الأصلي 7th-l3-lab كما هو بدون إعادة تسمية
  "grade-7|physics|lesson-3": "/labs/7th-l3-lab/index.html",
  "grade-8|physics|unit-2-lesson-2": "/labs/8th-U2-L3-lab/index.html",
  "grade-8|chemistry|lesson-1": "/labs/8th-Chem-U1-L1-Lab/index.html",
};

function LabEmbed({ grade, subject, lab }: { grade: string; subject: string; lab: string }) {
  const key = `${grade}|${subject}|${lab}`;
  const relPath = LAB_EMBED_MAP[key];
  if (!relPath) return null;
  // basePath للـ GitHub Pages (مثال: /Laboratories-Platform) — يأتي من الـ workflow
  const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");
  const src = `${basePath}${relPath}`;
  return (
    <section className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
      <div className="rounded-[1.8rem] border border-emerald-900/10 bg-white/70 p-2 shadow-[0_16px_36px_-22px_rgba(6,78,59,0.35)] backdrop-blur sm:p-3">
        <div className="overflow-hidden rounded-[1.4rem] border border-emerald-900/5 bg-white">
          <iframe
            src={src}
            title={`${lab} — ${subject} — ${grade}`}
            loading="lazy"
            allowFullScreen
            className="h-[78vh] min-h-[640px] w-full border-0 sm:h-[860px] md:h-[900px]"
            style={{ display: "block" }}
          />
        </div>
        <p className="px-2 pb-1 pt-3 text-center text-xs leading-6 text-emerald-900/60 sm:text-sm">
          إن لم يظهر المخبر، افتحه مباشرةً:{" "}
          <a href={src} target="_blank" rel="noopener noreferrer" className="font-semibold text-emerald-700 underline decoration-emerald-300 underline-offset-4 hover:text-emerald-800">
            فتح المخبر في نافذة جديدة
          </a>
        </p>
      </div>
    </section>
  );
}

export default async function LabPage({
  params,
}: {
  params: Promise<{ grade: string; subject: string; lab: string }>;
}) {
  const { grade: g, subject: s, lab: l } = await params;
  const data = getLab(g, s, l);
  if (!data) notFound();
  const { grade, subject, lab } = data;

  const isReady = lab.status === "ready";

  return (
    <main className="pb-8">
      <PageHero
        breadcrumb={[
          { label: "الرئيسية", href: "/" },
          { label: grade.title, href: `/${grade.slug}` },
          { label: subject.title, href: `/${grade.slug}/${subject.slug}` },
          { label: lab.title },
        ]}
        eyebrow={`${subject.title} — ${grade.title}`}
        title={lab.title}
        text={lab.description || "المخبر قيد الإعداد."}
        art={
          subject.slug === "physics" ? (
            <AtomIllustration className="w-full" />
          ) : (
            <FlaskIllustration className="w-full" />
          )
        }
      />

      {isReady ? (
        <LabEmbed grade={g} subject={s} lab={l} />
      ) : (
        <section className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
          <div className="rounded-[1.8rem] border border-dashed border-emerald-700/30 bg-white/70 p-10 text-center text-emerald-900/70 backdrop-blur">
            هذا المخبر قيد الإعداد — سيتم تفعيله قريباً.
          </div>
        </section>
      )}
    </main>
  );
}
