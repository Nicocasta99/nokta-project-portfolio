import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import PageHeader from "@/components/PageHeader";
import ServicesGrid from "@/components/ServicesGrid";
import CTASection from "@/components/CTASection";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("seo.services");
  return { title: t("title"), description: t("description") };
}

export default async function ServicesPage() {
  const t = await getTranslations("services");
  const tCta = await getTranslations("cta.default");

  return (
    <>
      <PageHeader
        eyebrow={t("pageEyebrow")}
        title={t("pageTitle")}
        description={t("pageDescription")}
      />

      {/* Grid de servicios */}
      <section className="shell pb-12">
        <ServicesGrid />
      </section>

      <CTASection
        eyebrow={t("ctaEyebrow")}
        title={t("ctaTitle")}
        text={t("ctaText")}
        primaryLabel={t("ctaPrimary")}
        secondaryLabel={tCta("secondary")}
      />
    </>
  );
}
