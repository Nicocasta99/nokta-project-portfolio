import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Las fuentes se cargan vía <link> a Google Fonts en el layout.
  // Desactivamos la optimización automática para que el build no intente
  // descargar la hoja de estilos en tiempo de compilación (el navegador
  // la pide en runtime igual). Funciona idéntico en local y en Vercel.
  optimizeFonts: false,
  images: {
    // Si en el futuro cargas imágenes desde dominios externos (Unsplash, tu CDN, etc.)
    // agrégalos aquí como remotePatterns. Por ahora usamos solo /public/images.
    remotePatterns: [],
  },
};

export default withNextIntl(nextConfig);
