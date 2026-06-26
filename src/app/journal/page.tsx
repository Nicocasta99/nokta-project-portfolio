import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import JournalGrid from "@/components/JournalGrid";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "El lado personal de NOKTA: lifestyle, música, fotografía, viajes, entrenamiento, reflexiones y experiencias de Nicolás Castaño.",
};

export default function JournalPage() {
  return (
    <>
      <PageHeader
        eyebrow="Journal · Lifestyle"
        title="Fuera del dashboard."
        description="Un cuaderno visual con el lado más humano: lo que escucho, veo, recorro y pienso."
      />

      <section className="shell pb-12">
        <JournalGrid />
      </section>

      <CTASection
        eyebrow="¿Conectamos?"
        title="Hablemos de datos, ingeniería o de la vida."
        text="El Journal es una invitación abierta. Si algo resonó, escríbeme."
        primaryLabel="Escríbeme"
        secondaryLabel="Ver perfil"
        secondaryHref="/sobre-mi"
      />
    </>
  );
}
