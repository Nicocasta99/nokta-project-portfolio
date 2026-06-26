import Link from "next/link";
import Hero from "@/components/Hero";
import SectionIntro from "@/components/SectionIntro";
import Reveal from "@/components/Reveal";
import JournalCard from "@/components/JournalCard";
import FeaturedProject from "@/components/projects/FeaturedProject";
import ProjectCard from "@/components/projects/ProjectCard";
import UpcomingSection from "@/components/UpcomingSection";
import CTASection from "@/components/CTASection";
import { profile } from "@/data/profile";
import { journalEntries } from "@/data/journal";
import { projects } from "@/data/projects";

export default function HomePage() {
  const teaser           = journalEntries.slice(0, 3);
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
  const [primary, ...rest] = featuredProjects;

  return (
    <>
      <Hero />

      {/* ── 01 — Enfoque ─────────────────────────────────── */}
      <section className="shell py-24">
        <SectionIntro
          eyebrow="// 01 — Enfoque"
          title="Ingeniería de petróleos, traducida a datos."
          description={profile.summaryLong}
        />

        <Reveal className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-steel bg-steel sm:grid-cols-2 lg:grid-cols-4">
          {profile.technicalInterests.map((interest, i) => (
            <div key={interest} className="bg-trench p-6">
              <span className="font-mono text-xs text-petrol-glow">
                0{i + 1}
              </span>
              <p className="mt-3 text-sm leading-snug text-bone/85">{interest}</p>
            </div>
          ))}
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <Link
            href="/sobre-mi"
            className="inline-flex items-center gap-2 text-sm font-medium text-petrol-glow transition-colors hover:text-bone"
          >
            Conocer el perfil completo
            <span>→</span>
          </Link>
        </Reveal>
      </section>

      <div className="shell">
        <div className="hairline" />
      </div>

      {/* ── 02 — Proyectos ───────────────────────────────── */}
      {primary && (
        <section className="shell py-24">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <SectionIntro
              eyebrow="// 02 — Proyectos"
              title="Casos de estudio."
              description="Soluciones de datos, automatización e inteligencia aplicada para convertir información compleja en decisiones claras."
            />
            <Reveal>
              <Link
                href="/proyectos"
                className="rounded-full border border-steel px-5 py-2.5 text-sm text-bone transition-colors hover:border-petrol hover:bg-petrol-deep/30"
              >
                Ver todos los proyectos
              </Link>
            </Reveal>
          </div>

          {/* Proyecto principal — card grande */}
          <FeaturedProject project={primary} />

          {/* Proyectos adicionales destacados — grid */}
          {rest.length > 0 && (
            <div className={`mt-5 grid gap-5 ${rest.length === 1 ? "sm:grid-cols-1 max-w-xl" : "sm:grid-cols-2"}`}>
              {rest.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          )}
        </section>
      )}

      <div className="shell">
        <div className="hairline" />
      </div>

      {/* ── 03 — Journal ─────────────────────────────────── */}
      <section className="shell py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionIntro
            eyebrow="// 03 — Journal"
            title="Una mirada más humana."
            description="Lifestyle, música, fotografía, viajes y reflexiones. El lado personal detrás del trabajo técnico."
          />
          <Reveal>
            <Link
              href="/journal"
              className="rounded-full border border-steel px-5 py-2.5 text-sm text-bone transition-colors hover:border-petrol hover:bg-petrol-deep/30"
            >
              Ver Journal completo
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {teaser.map((entry) => (
            <JournalCard key={entry.id} entry={{ ...entry, featured: false }} />
          ))}
        </div>
      </section>

      {/* ── Lo que viene ─────────────────────────────────── */}
      <UpcomingSection />

      {/* ── CTA final ────────────────────────────────────── */}
      <CTASection />
    </>
  );
}
