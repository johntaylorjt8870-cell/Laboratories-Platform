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

export default async function LabPage({
  params,
}: {
  params: Promise<{ grade: string; subject: string; lab: string }>;
}) {
  const { grade: g, subject: s, lab: l } = await params;
  const data = getLab(g, s, l);
  if (!data) notFound();
  const { grade, subject, lab } = data;

  return (
    <main className="pb-4">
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
    </main>
  );
}
