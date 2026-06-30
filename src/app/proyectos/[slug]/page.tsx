import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import ProjectDetailHero from "@/components/projects/ProjectDetailHero";
import ProjectMetrics from "@/components/projects/ProjectMetrics";
import ProjectCaseStudy from "@/components/projects/ProjectCaseStudy";
import ProjectGallery from "@/components/projects/ProjectGallery";
import CTASection from "@/components/CTASection";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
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
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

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
        eyebrow="¿Tienes un proyecto similar?"
        title="Construyamos algo que valga la pena mostrar."
        text="Si tienes datos por ordenar, procesos por automatizar o una operación por visibilizar, hablemos."
        primaryLabel="Iniciar conversación"
        primaryHref="/contacto"
        secondaryLabel="Ver más proyectos"
        secondaryHref="/proyectos"
      />
    </>
  );
}
