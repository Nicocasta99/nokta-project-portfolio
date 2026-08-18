import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import "../globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedBackground from "@/components/AnimatedBackground";
import { routing, type Locale } from "@/i18n/routing";
import { getData } from "@/data";
import dynamic from "next/dynamic";

// IntroLoader se carga solo en cliente (usa sessionStorage)
const IntroLoader = dynamic(() => import("@/components/IntroLoader"), {
  ssr: false,
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "seo" });
  const { profile } = getData(locale as Locale);

  return {
    metadataBase: new URL("https://nokta-project-portfolio.vercel.app"),
    title: {
      default: t("defaultTitle"),
      template: t("titleTemplate"),
    },
    description: t("defaultDescription"),
    keywords: t.raw("keywords") as string[],
    authors: [{ name: profile.fullName }],
    alternates: {
      languages: { es: "/", en: "/en" },
    },
    openGraph: {
      type: "website",
      locale: locale === "en" ? "en_US" : "es_CO",
      title: t("defaultTitle"),
      description: t("defaultDescription"),
      siteName: t("siteName"),
      images: [{ url: "/images/nokta/og.jpg", width: 1200, height: 630, alt: "NOKTA Project" }],
    },
    twitter: {
      card: "summary_large_image",
      title: t("defaultTitle"),
      description: t("defaultDescription"),
      images: ["/images/nokta/og.jpg"],
    },
    robots: { index: true, follow: true },
    icons: {
      icon: "/images/nokta/nokta-symbol.png",
      apple: "/images/nokta/nokta-symbol.png",
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#0D0D0D",
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  return (
    <html lang={locale}>
      <head>
        {/* Tipografías NOKTA — Sora (display), Manrope (cuerpo), JetBrains Mono (etiquetas) */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=Manrope:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
        />
      </head>
      <body className="min-h-screen bg-noir text-bone antialiased">
        <NextIntlClientProvider>
          {/* Animación de entrada cinematográfica (solo primera visita de sesión) */}
          <IntroLoader />

          <AnimatedBackground />
          <Navbar />
          <main className="relative">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
