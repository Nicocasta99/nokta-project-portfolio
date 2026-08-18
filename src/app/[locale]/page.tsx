import { getTranslations, getLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Hero from "@/components/Hero";
import ImpactMetrics from "@/components/ImpactMetrics";
import SectionIntro from "@/components/SectionIntro";
import Reveal from "@/components/Reveal";
import JournalCard from "@/components/JournalCard";
import FeaturedProject from "@/components/projects/FeaturedProject";
import ProjectCard from "@/components/projects/ProjectCard";
import CTASection from "@/components/CTASection";
import { getData } from "@/data";
import type { Locale } from "@/i18n/routing";

export default async function HomePage() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations();
  const { journalEntries, projects } = getData(locale);

  const teaser = journalEntries.slice(0, 3);
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
  const [primary, ...rest] = featuredProjects;

  const pillars = [
    t("homePillars.dataScience.title"),
    t("homePillars.bi.title"),
    t("homePillars.automation.title"),
    t("homePillars.products.title"),
  ];
  const pillarTexts = [
    t("homePillars.dataScience.text"),
    t("homePillars.bi.text"),
    t("homePillars.automation.text"),
    t("homePillars.products.text"),
  ];
  const pillarTags = [
    t("homePillars.dataScience.tags"),
    t("homePillars.bi.tags"),
    t("homePillars.automation.tags"),
    t("homePillars.products.tags"),
  ];

  return (
    <>
      <Hero />

      {/* ── Impacto ──────────────────────────────────────── */}
      <ImpactMetrics />

      {/* ── 01 — Enfoque ─────────────────────────────────── */}
      <section className="shell py-16">
        <SectionIntro
          eyebrow={t("homePillars.eyebrow")}
          title={t("homePillars.title")}
        />

        <Reveal className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-steel bg-steel sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((title, i) => (
            <div key={title} className="bg-trench p-6">
              <span className="font-mono text-xs text-petrol-glow">
                0{i + 1}
              </span>
              <h3 className="mt-3 font-display text-base font-semibold text-bone">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-snug text-bone/70">{pillarTexts[i]}</p>
              <p className="mt-3 font-mono text-[10px] leading-relaxed text-slate">
                {pillarTags[i]}
              </p>
            </div>
          ))}
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <Link
            href="/sobre-mi"
            className="inline-flex items-center gap-2 text-sm font-medium text-petrol-glow transition-colors hover:text-bone"
          >
            {t("homePillars.viewProfile")}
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
              eyebrow={t("home.projectsEyebrow")}
              title={t("home.projectsTitle")}
              description={t("home.projectsDescription")}
            />
            <Reveal>
              <Link
                href="/proyectos"
                className="rounded-full border border-steel px-5 py-2.5 text-sm text-bone transition-colors hover:border-petrol hover:bg-petrol-deep/30"
              >
                {t("home.viewAllProjects")}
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
            eyebrow={t("home.journalEyebrow")}
            title={t("home.journalTitle")}
            description={t("home.journalDescription")}
          />
          <Reveal>
            <Link
              href="/journal"
              className="rounded-full border border-steel px-5 py-2.5 text-sm text-bone transition-colors hover:border-petrol hover:bg-petrol-deep/30"
            >
              {t("home.viewFullJournal")}
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {teaser.map((entry) => (
            <JournalCard key={entry.id} entry={{ ...entry, featured: false }} />
          ))}
        </div>
      </section>

      {/* ── CTA final ────────────────────────────────────── */}
      <CTASection
        eyebrow={t("cta.default.eyebrow")}
        title={t("cta.default.title")}
        text={t("cta.default.text")}
        primaryLabel={t("cta.default.primary")}
        secondaryLabel={t("cta.default.secondary")}
      />
    </>
  );
}
