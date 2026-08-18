import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/CTASection";
import LabGrid from "@/components/LabGrid";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("seo.lab");
  return { title: t("title"), description: t("description") };
}

export default async function NoktaLabPage() {
  const t = await getTranslations("lab");
  const tCta = await getTranslations("cta.default");

  return (
    <>
      <PageHeader
        eyebrow={t("pageEyebrow")}
        title={t("pageTitle")}
        description={t("pageSubtitle")}
      />

      <section className="shell -mt-4 pb-8">
        <p className="max-w-2xl text-base leading-relaxed text-mist/70">
          {t("pageDescription")}
        </p>
      </section>

      <section className="shell pb-16">
        <LabGrid />
      </section>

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
