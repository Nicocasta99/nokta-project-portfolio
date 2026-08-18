import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import PageHeader from "@/components/PageHeader";
import JournalGrid from "@/components/JournalGrid";
import CTASection from "@/components/CTASection";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("seo.journal");
  return { title: t("title"), description: t("description") };
}

export default async function JournalPage() {
  const t = await getTranslations("journal");

  return (
    <>
      <PageHeader
        eyebrow={t("pageEyebrow")}
        title={t("pageTitle")}
        description={t("pageDescription")}
      />

      <section className="shell pb-12">
        <JournalGrid />
      </section>

      <CTASection
        eyebrow={t("ctaEyebrow")}
        title={t("ctaTitle")}
        text={t("ctaText")}
        primaryLabel={t("ctaPrimary")}
        primaryHref="/contacto"
        secondaryLabel={t("ctaSecondary")}
        secondaryHref="/sobre-mi"
      />
    </>
  );
}
