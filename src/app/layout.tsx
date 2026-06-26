import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedBackground from "@/components/AnimatedBackground";
import { profile } from "@/data/profile";
import dynamic from "next/dynamic";

// IntroLoader se carga solo en cliente (usa sessionStorage)
const IntroLoader = dynamic(() => import("@/components/IntroLoader"), {
  ssr: false,
});

// ─── SEO / Metadata ────────────────────────────────────────────────────────
export const metadata: Metadata = {
  metadataBase: new URL("https://nokta-project.vercel.app"),
  title: {
    default:  "NOKTA Project by Nicolás Castaño",
    template: "%s · NOKTA Project",
  },
  description:
    "Portafolio digital de Nicolás Castaño, Ingeniero de Petróleos, profesional de datos, BI Developer y constructor de soluciones digitales.",
  keywords: [
    "Nicolás Castaño",
    "NOKTA Project",
    "Ingeniero de Petróleos",
    "Data Scientist",
    "Power BI",
    "Python",
    "BI Developer",
    "Portafolio",
  ],
  authors: [{ name: profile.fullName }],
  openGraph: {
    type:        "website",
    locale:      "es_CO",
    title:       "NOKTA Project by Nicolás Castaño",
    description: "Ingeniero de Petróleos · Profesional de datos · BI Developer · Constructor de soluciones digitales.",
    siteName:    "NOKTA Project",
    images:      [{ url: "/images/nokta/og.jpg", width: 1200, height: 630, alt: "NOKTA Project" }],
  },
  twitter: {
    card:        "summary_large_image",
    title:       "NOKTA Project by Nicolás Castaño",
    description: "Portafolio digital · Ingeniería de petróleos + analítica de datos.",
    images:      ["/images/nokta/og.jpg"],
  },
  robots: { index: true, follow: true },
  icons: {
    icon:    "/images/nokta/nokta-symbol.png",
    apple:   "/images/nokta/nokta-symbol.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#0D0D0D",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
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
        {/* Animación de entrada cinematográfica (solo primera visita de sesión) */}
        <IntroLoader />

        <AnimatedBackground />
        <Navbar />
        <main className="relative">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
