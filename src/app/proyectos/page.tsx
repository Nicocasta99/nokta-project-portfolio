import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import SectionIntro from "@/components/SectionIntro";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/CTASection";
import FeaturedProject from "@/components/projects/FeaturedProject";
import ProjectGrid from "@/components/projects/ProjectGrid";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Proyectos",
  description:
    "Casos de estudio en datos, automatización e inteligencia aplicada. Soluciones construidas para convertir información compleja en decisiones claras.",
};

export default function ProyectosPage() {
  const featured = projects.find((p) => p.featured) ?? projects[0];

  return (
    <>
      <PageHeader
        eyebrow="Proyectos · Casos de estudio"
        title="Proyectos."
        description="Soluciones de datos, automatización e inteligencia aplicada construidas para convertir información compleja en decisiones claras."
      />

      {/* Subtítulo complementario */}
      <section className="shell -mt-4 pb-14">
        <Reveal>
          <p className="max-w-2xl text-base leading-relaxed text-mist/70">
            Cada proyecto combina análisis, diseño, ingeniería y comunicación visual para resolver problemas reales.
          </p>
        </Reveal>
      </section>

      <div className="shell">
        <div className="hairline" />
      </div>

      {/* ── Proyecto destacado ──────────────────────────────── */}
      <section className="shell py-16">
        <Reveal className="mb-8">
          <span className="eyebrow inline-flex items-center gap-2">
            <span className="h-px w-6 bg-amber/60" />
            Proyecto destacado
          </span>
        </Reveal>

        {featured && <FeaturedProject project={featured} />}
      </section>

      <div className="shell">
        <div className="hairline" />
      </div>

      {/* ── Biblioteca de casos ─────────────────────────────── */}
      <section className="shell py-16">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <SectionIntro
            eyebrow="// Biblioteca de casos"
            title="Todos los proyectos."
            description="Casos documentados de principio a fin: contexto, problema, solución, proceso e impacto."
          />
        </div>

        <ProjectGrid projects={projects} />
      </section>

      {/* ── CTA ─────────────────────────────────────────────── */}
      <CTASection
        eyebrow="¿Tienes un reto similar?"
        title="Convirtamos tus datos en decisiones."
        text="Si tienes información dispersa, procesos manuales o necesitas visibilidad sobre tu operación, hablemos."
        primaryLabel="Iniciar conversación"
        primaryHref="/contacto"
        secondaryLabel="Ver servicios"
        secondaryHref="/servicios"
      />
    </>
  );
}
