"use client";

/**
 * CTASection
 * Bloque de cierre elegante con llamada a la acción. Reutilizable:
 * acepta título, texto y los botones por props (con valores por defecto).
 */
import { Link } from "@/i18n/navigation";
import { motion } from "framer-motion";
import { fadeUp, viewportOnce } from "@/lib/motion";

type CTAProps = {
  eyebrow?: string;
  title?: string;
  text?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export default function CTASection({
  eyebrow = "Siguiente paso",
  title = "Construyamos algo que valga la pena mostrar",
  text = "Si tienes datos por ordenar, procesos por automatizar o una idea por llevar a la web, hablemos.",
  primaryLabel = "Iniciar conversación",
  primaryHref = "/contacto",
  secondaryLabel = "Ver servicios",
  secondaryHref = "/servicios",
}: CTAProps) {
  return (
    <section className="shell py-24">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="panel relative overflow-hidden px-8 py-14 text-center md:px-16 md:py-20"
      >
        {/* Halo de fondo */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(28,110,126,0.18),_transparent_70%)]" />

        <div className="relative mx-auto max-w-2xl">
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-bone md:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-mist">{text}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href={primaryHref}
              className="rounded-full bg-bone px-7 py-3 text-sm font-semibold text-noir transition-transform hover:-translate-y-0.5"
            >
              {primaryLabel}
            </Link>
            <Link
              href={secondaryHref}
              className="rounded-full border border-steel px-7 py-3 text-sm font-semibold text-bone transition-colors hover:border-petrol hover:bg-petrol-deep/30"
            >
              {secondaryLabel}
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
