"use client";

/**
 * ServicesGrid
 * Contenedor cliente que anima en cascada las tarjetas de servicio
 * al entrar en el viewport. Datos: services.ts
 */
import { motion } from "framer-motion";
import { useLocale } from "next-intl";
import ServiceCard from "@/components/ServiceCard";
import { getData } from "@/data";
import type { Locale } from "@/i18n/routing";
import { stagger, viewportOnce } from "@/lib/motion";

export default function ServicesGrid() {
  const { services } = getData(useLocale() as Locale);

  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className="grid gap-4 lg:grid-cols-2"
    >
      {services.map((service) => (
        <ServiceCard key={service.id} service={service} />
      ))}
    </motion.div>
  );
}
