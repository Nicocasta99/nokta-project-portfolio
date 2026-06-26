import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ServicesGrid from "@/components/ServicesGrid";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Servicios · NOKTA Studio",
  description:
    "NOKTA Studio: dashboards en Power BI, automatización, portafolios y web, ERP a medida e IA aplicada a negocios e ingeniería.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="NOKTA Studio"
        title="Soluciones, no plantillas."
        description="Lo que construyo cuando un problema necesita datos, automatización o una buena interfaz. Primero el problema, después la herramienta."
      />

      {/* Grid de servicios */}
      <section className="shell pb-12">
        <ServicesGrid />
      </section>

      <CTASection
        eyebrow="Empecemos"
        title="Cuéntame qué quieres resolver."
        text="No necesitas tenerlo todo claro. Con un par de detalles podemos definir el alcance juntos."
        primaryLabel="Solicitar una propuesta"
      />
    </>
  );
}
