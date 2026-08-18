import type { Metadata } from "next";
import { getTranslations, getLocale } from "next-intl/server";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { getData } from "@/data";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("seo.contact");
  return { title: t("title"), description: t("description") };
}

export default async function ContactPage() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("contact");
  const { profile } = getData(locale);

  return (
    <>
      <PageHeader
        eyebrow={t("pageEyebrow")}
        title={t("pageTitle")}
        description={t("pageDescription")}
      />

      <section className="shell grid gap-10 pb-24 lg:grid-cols-[1fr_1.4fr]">
        {/* Información de contacto */}
        <Reveal className="space-y-8">
          <div>
            <span className="eyebrow">{t("directLabel")}</span>
            <a
              href={`mailto:${profile.email}`}
              className="mt-3 block break-all font-display text-xl text-bone transition-colors hover:text-petrol-glow"
            >
              {profile.email}
            </a>
            <p className="mt-1 font-mono text-sm text-slate">{profile.phone}</p>
            <p className="mt-1 text-sm text-mist">{profile.location}</p>
          </div>

          <div>
            <span className="eyebrow">{t("networksLabel")}</span>
            <ul className="mt-4 space-y-3">
              {profile.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="group flex items-center justify-between border-b border-steel pb-3 text-sm text-mist transition-colors hover:text-bone"
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-xs text-slate transition-colors group-hover:text-petrol-glow">
                      {link.handle} ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="panel p-5">
            <p className="text-sm leading-relaxed text-mist">
              {t("responseNote")}
            </p>
          </div>
        </Reveal>

        {/* Formulario */}
        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </section>
    </>
  );
}
