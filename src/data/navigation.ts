/**
 * NAVEGACIÓN.
 * "primary" son los enlaces visibles en el navbar.
 * "upcoming" son secciones preparadas pero todavía no desarrolladas.
 * Cuando las construyas, agrega el item a primaryNav y crea su carpeta en /src/app/<href>.
 */

export type NavItem = {
  label: string;
  href: string;
  enabled: boolean;
  upcoming?: boolean;
};

export const primaryNav: NavItem[] = [
  { label: "Inicio",     href: "/",          enabled: true },
  { label: "Sobre mí",  href: "/sobre-mi",  enabled: true },
  { label: "Proyectos", href: "/proyectos", enabled: true },
  { label: "Journal",   href: "/journal",   enabled: true },
  { label: "Servicios", href: "/servicios", enabled: true },
  { label: "Contacto",  href: "/contacto",  enabled: true },
];

/**
 * Secciones futuras. La arquitectura está lista para añadirlas:
 * solo crea /src/app/energy-ai-lab/page.tsx y mueve el item a primaryNav.
 */
export const upcomingNav: NavItem[] = [
  { label: "Energy AI Lab", href: "/energy-ai-lab", enabled: false, upcoming: true },
];
