/**
 * CONFIGURACIÓN DE LOCALES.
 * "as-needed" mantiene las URLs en español sin prefijo (/sobre-mi)
 * y solo antepone /en para el inglés (/en/sobre-mi), preservando
 * las rutas ya indexadas hoy.
 */
import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["es", "en"],
  defaultLocale: "es",
  localePrefix: "as-needed",
});

export type Locale = (typeof routing.locales)[number];
