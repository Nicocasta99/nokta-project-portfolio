import type { Metadata } from "next";
import { getTranslations, getLocale } from "next-intl/server";
import PageHeader from "@/components/PageHeader";
import SectionIntro from "@/components/SectionIntro";
import Reveal from "@/components/Reveal";
import IntroVideo from "@/components/IntroVideo";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import EducationBlock from "@/components/EducationBlock";
import SkillCloud from "@/components/SkillCloud";
import CTASection from "@/components/CTASection";
import { getData } from "@/data";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("seo.about");
  return { title: t("title"), description: t("description") };
}

export default async function AboutPage() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations();
  const { profile } = getData(locale);

  const howIWork = t.raw("about.howIWork") as { step: string; title: string; text: string }[];
  const specialties = t.raw("about.specialties") as string[];

  return (
    <>
      <PageHeader
        eyebrow={t("about.pageEyebrow")}
        title={profile.owner}
        description={profile.summaryShort}
      />

      {/* Intro + video */}
      <section className="shell pb-12">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <Reveal className="space-y-5">
            <p className="text-base leading-relaxed text-bone/80">{t("about.intro.p1")}</p>
            <p className="text-base leading-relaxed text-bone/80">{t("about.intro.p2")}</p>
            <p className="text-base leading-relaxed text-bone/80">{t("about.intro.p3")}</p>
            <p className="text-base leading-relaxed text-bone/80">{t("about.intro.p4")}</p>
            <p className="border-l border-petrol/40 pl-4 text-sm leading-relaxed text-mist">
              {t("about.intro.engineeringNote")}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <IntroVideo />
          </Reveal>
        </div>
      </section>

      {/* Resumen profesional + descarga de CV */}
      <section className="shell pb-12">
        <Reveal className="panel grid gap-8 p-7 md:grid-cols-[1.6fr_1fr] md:p-10">
          <div>
            <span className="eyebrow">{t("about.summaryLabel")}</span>
            <p className="mt-4 text-base leading-relaxed text-bone/80">
              {profile.summaryLong}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {profile.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-petrol/40 bg-petrol-deep/20 px-3 py-1 font-mono text-xs text-petrol-glow"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 border-t border-steel pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-slate">
                  {t("about.locationLabel")}
                </dt>
                <dd className="mt-1 text-bone">{profile.location}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-slate">
                  {t("about.emailLabel")}
                </dt>
                <dd className="mt-1 break-all text-bone">{profile.email}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-slate">
                  {t("about.languagesLabel")}
                </dt>
                <dd className="mt-1 space-y-1">
                  {profile.languages.map((l) => (
                    <span key={l.name} className="block text-bone/80">
                      {l.name} — <span className="text-mist">{l.level}</span>
                    </span>
                  ))}
                </dd>
              </div>
            </dl>

            {/* Botón de descarga del CV en PDF (ATS).
                Reemplaza el archivo en /public/documents/CV-Nicolas-Castano.pdf */}
            <a
              href={profile.cvPath}
              download
              className="inline-flex items-center justify-center gap-2 rounded-full bg-bone px-6 py-3 text-sm font-semibold text-noir transition-transform hover:-translate-y-0.5"
            >
              {t("about.downloadCv")}
              <span>↓</span>
            </a>
          </div>
        </Reveal>
      </section>

      {/* Línea de tiempo de experiencia */}
      <section className="shell py-16">
        <SectionIntro
          eyebrow={t("about.experienceEyebrow")}
          title={t("about.experienceTitle")}
          description={t("about.experienceDescription")}
        />
        <div className="mt-12">
          <ExperienceTimeline />
        </div>
      </section>

      {/* Habilidades técnicas */}
      <section className="shell py-16">
        <SectionIntro
          eyebrow={t("about.skillsEyebrow")}
          title={t("about.skillsTitle")}
          description={t("about.skillsDescription")}
        />
        <div className="mt-12">
          <SkillCloud />
        </div>
      </section>

      {/* Áreas de especialidad */}
      <section className="shell py-16">
        <SectionIntro eyebrow={t("about.specialtyEyebrow")} title={t("about.specialtyTitle")} />
        <Reveal className="mt-10 grid gap-4 sm:grid-cols-2">
          {specialties.map((s, i) => (
            <div key={s} className="panel flex items-center gap-4 p-6">
              <span className="font-display text-2xl font-bold text-gradient">
                0{i + 1}
              </span>
              <p className="text-sm leading-snug text-bone/85">{s}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Forma de trabajo */}
      <section className="shell py-16">
        <SectionIntro
          eyebrow={t("about.howIWorkEyebrow")}
          title={t("about.howIWorkTitle")}
          description={t("about.howIWorkDescription")}
        />
        <Reveal className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {howIWork.map((w) => (
            <div key={w.step} className="panel p-6">
              <span className="font-mono text-xs tracking-widest text-petrol-glow">
                {w.step}
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-bone">
                {w.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">{w.text}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Educación, certificaciones y logros */}
      <section className="shell py-16">
        <SectionIntro eyebrow={t("about.educationEyebrow")} title={t("about.educationTitle")} />
        <div className="mt-12">
          <EducationBlock />
        </div>
      </section>

      <CTASection
        eyebrow={t("cta.about.eyebrow")}
        title={t("cta.about.title")}
        text={t("cta.about.text")}
        primaryLabel={t("cta.default.primary")}
        secondaryLabel={t("cta.default.secondary")}
      />
    </>
  );
}
