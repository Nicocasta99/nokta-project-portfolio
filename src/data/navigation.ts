/**
 * NAVEGACIÓN.
 * "key" referencia la traducción en messages/{locale}.json bajo "nav.<key>".
 * "href" es la ruta sin locale (next-intl la resuelve según el idioma activo).
 */

export type NavItem = {
  key: "home" | "about" | "projects" | "journal" | "services" | "lab" | "contact";
  href: string;
};

export const primaryNav: NavItem[] = [
  { key: "home", href: "/" },
  { key: "about", href: "/sobre-mi" },
  { key: "projects", href: "/proyectos" },
  { key: "journal", href: "/journal" },
  { key: "services", href: "/servicios" },
  { key: "lab", href: "/nokta-lab" },
  { key: "contact", href: "/contacto" },
];
