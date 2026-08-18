"use client";

/**
 * ServiceCard — Servicio NOKTA Studio.
 * Carbón oscuro, borde aqua al hover, acento naranja sutil, editorial técnico.
 */
import { Link } from "@/i18n/navigation";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import type { Service } from "@/data";
import { fadeUp } from "@/lib/motion";

export default function ServiceCard({ service }: { service: Service }) {
  const t = useTranslations("services");
  return (
    <motion.article
      variants={fadeUp}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-steel/50 bg-[#1F1F1F]/90 p-7 transition-all duration-500 hover:border-petrol/45 hover:shadow-[0_0_36px_-8px_rgba(14,107,118,0.3)] hover:bg-[#1F1F1F]"
    >
      {/* Índice grande de fondo */}
      <span className="pointer-events-none absolute -right-2 -top-6 select-none font-display text-8xl font-bold text-steel/30 transition-colors duration-500 group-hover:text-petrol-deep/30">
        {service.index}
      </span>

      {/* Acento naranja: línea superior visible en hover */}
      <span className="absolute inset-x-0 top-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-amber/60 to-transparent transition-transform duration-500 group-hover:scale-x-100" />

      <div className="relative">
        {/* Título */}
        <h3 className="font-display text-xl font-semibold text-bone transition-colors group-hover:text-bone">
          {service.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-mist/85">
          {service.description}
        </p>

        {/* Beneficios / Entregables */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-petrol-glow">
              {t("benefitsLabel")}
            </p>
            <ul className="mt-2.5 space-y-2">
              {service.benefits.map((b) => (
                <li key={b} className="flex gap-2.5 text-xs leading-snug text-bone/75">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-petrol" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-amber/80">
              {t("deliverablesLabel")}
            </p>
            <ul className="mt-2.5 space-y-2">
              {service.deliverables.map((d) => (
                <li key={d} className="flex gap-2.5 text-xs leading-snug text-bone/75">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-amber/70" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* CTA */}
        <Link
          href="/contacto"
          className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-petrol-glow transition-colors hover:text-bone"
        >
          {service.cta}
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </Link>
      </div>
    </motion.article>
  );
}
