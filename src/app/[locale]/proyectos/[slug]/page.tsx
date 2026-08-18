import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { getData } from "@/data";
import type { Locale } from "@/i18n/routing";
import { routing } from "@/i18n/routing";
import ProjectDetailHero from "@/components/projects/ProjectDetailHero";
import ProjectMetrics from "@/components/projects/ProjectMetrics";
import ProjectCaseStudy from "@/components/projects/ProjectCaseStudy";
import ProjectGallery from "@/components/projects/ProjectGallery";
import CTASection from "@/components/CTASection";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getData(locale).projects.map((p) => ({ locale, slug: p.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getData(locale as Locale).projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.shortDescription,
    openGraph: {
      title: project.title,
      description: project.shortDescription,
      images: [{ url: project.cover }],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const project = getData(locale as Locale).projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const t = await getTranslations("projects");
  const tCta = await getTranslations("cta.default");

  return (
    <>
      <ProjectDetailHero project={project} />
      <ProjectMetrics metrics={project.metrics} />
      <ProjectCaseStudy project={project} />
      <ProjectGallery
        images={project.images.filter((img) => img !== project.cover)}
        title={project.title}
      />
      <CTASection
        eyebrow={t("detailCtaEyebrow")}
        title={t("detailCtaTitle")}
        text={t("detailCtaText")}
        primaryLabel={tCta("primary")}
        secondaryLabel={t("allProjects")}
        secondaryHref="/proyectos"
      />
    </>
  );
}
