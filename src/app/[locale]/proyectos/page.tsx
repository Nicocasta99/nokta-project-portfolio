import type { Metadata } from "next";
import { getTranslations, getLocale } from "next-intl/server";
import PageHeader from "@/components/PageHeader";
import SectionIntro from "@/components/SectionIntro";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/CTASection";
import FeaturedProject from "@/components/projects/FeaturedProject";
import ProjectGrid from "@/components/projects/ProjectGrid";
import { getData } from "@/data";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("seo.projects");
  return { title: t("title"), description: t("description") };
}

export default async function ProyectosPage() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("projects");
  const tCta = await getTranslations("cta.default");
  const { projects } = getData(locale);
  const featured = projects.find((p) => p.featured) ?? projects[0];

  return (
    <>
      <PageHeader
        eyebrow={t("pageEyebrow")}
        title={t("pageTitle")}
        description={t("pageDescription")}
      />

      {/* Subtítulo complementario */}
      <section className="shell -mt-4 pb-14">
        <Reveal>
          <p className="max-w-2xl text-base leading-relaxed text-mist/70">
            {t("subtitle")}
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
            {t("featuredLabel")}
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
            eyebrow={t("libraryEyebrow")}
            title={t("libraryTitle")}
            description={t("libraryDescription")}
          />
        </div>

        <ProjectGrid projects={projects} />
      </section>

      {/* ── CTA ─────────────────────────────────────────────── */}
      <CTASection
        eyebrow={t("ctaEyebrow")}
        title={t("ctaTitle")}
        text={t("ctaText")}
        primaryLabel={tCta("primary")}
        secondaryLabel={tCta("secondary")}
      />
    </>
  );
}
