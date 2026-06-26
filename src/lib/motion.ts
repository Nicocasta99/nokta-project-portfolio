/**
 * Variantes de animación reutilizables para Framer Motion
 * y un pequeño helper para combinar clases.
 */
import type { Variants } from "framer-motion";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

// Aparición suave desde abajo, pensada para scroll reveals.
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

// Contenedor que escalona la entrada de sus hijos.
export const stagger: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.9, ease: "easeOut" } },
};

// Configuración estándar para revelar al hacer scroll.
export const viewportOnce = { once: true, amount: 0.25 } as const;
