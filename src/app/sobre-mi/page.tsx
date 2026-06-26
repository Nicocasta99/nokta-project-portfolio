import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import SectionIntro from "@/components/SectionIntro";
import Reveal from "@/components/Reveal";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import EducationBlock from "@/components/EducationBlock";
import SkillCloud from "@/components/SkillCloud";
import CTASection from "@/components/CTASection";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Sobre mí",
  description:
    "Perfil profesional de Nicolás Castaño: experiencia, educación, habilidades y forma de trabajo.",
};

// Áreas de especialidad y forma de trabajo.
// Edita estos textos libremente; resumen tu propuesta de valor.
const specialties = [
  "Analítica aplicada a operaciones y upstream",
  "Business Intelligence y modelado de datos",
  "Automatización de procesos y pipelines",
  "Machine Learning aplicado a problemas reales",
];

const howIWork = [
  {
    step: "01",
    title: "Entender el problema",
    text: "Antes de tocar datos, entiendo la operación, los stakeholders y la decisión que hay que mejorar.",
  },
  {
    step: "02",
    title: "Estructurar la data",
    text: "Integro, limpio y modelo la información en flujos reproducibles, auditables y mantenibles.",
  },
  {
    step: "03",
    title: "Construir la solución",
    text: "Dashboards, automatizaciones o modelos: lo que el problema necesite, no lo que esté de moda.",
  },
  {
    step: "04",
    title: "Hacer que se use",
    text: "Una solución solo sirve si se adopta. Cuido la claridad, la documentación y la entrega.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Sobre mí · CV interactivo"
        title={profile.owner}
        description={profile.role + ". " + profile.tagline + "."}
      />

      {/* Resumen profesional + descarga de CV */}
      <section className="shell pb-12">
        <Reveal className="panel grid gap-8 p-7 md:grid-cols-[1.6fr_1fr] md:p-10">
          <div>
            <span className="eyebrow">Resumen profesional</span>
            <p className="mt-4 text-base leading-relaxed text-bone/80">
              {profile.summaryLong}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {profile.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-petrol/40 bg-petrol-deep/20 px-3 py-1 font-mono text-xs text-petrol-glow"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 border-t border-steel pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-slate">
                  Ubicación
                </dt>
                <dd className="mt-1 text-bone">{profile.location}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-slate">
                  Correo
                </dt>
                <dd className="mt-1 break-all text-bone">{profile.email}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-slate">
                  Idiomas
                </dt>
                <dd className="mt-1 space-y-1">
                  {profile.languages.map((l) => (
                    <span key={l.name} className="block text-bone/80">
                      {l.name} — <span className="text-mist">{l.level}</span>
                    </span>
                  ))}
                </dd>
              </div>
            </dl>

            {/* Botón de descarga del CV en PDF (ATS).
                Reemplaza el archivo en /public/documents/CV-Nicolas-Castano.pdf */}
            <a
              href={profile.cvPath}
              download
              className="inline-flex items-center justify-center gap-2 rounded-full bg-bone px-6 py-3 text-sm font-semibold text-noir transition-transform hover:-translate-y-0.5"
            >
              Descargar CV (PDF)
              <span>↓</span>
            </a>
          </div>
        </Reveal>
      </section>

      {/* Línea de tiempo de experiencia */}
      <section className="shell py-16">
        <SectionIntro
          eyebrow="// Trayectoria"
          title="Experiencia profesional"
          description="De los mercados de gas natural a la ciencia de datos institucional y la analítica operativa."
        />
        <div className="mt-12">
          <ExperienceTimeline />
        </div>
      </section>

      {/* Habilidades técnicas */}
      <section className="shell py-16">
        <SectionIntro
          eyebrow="// Capacidades"
          title="Habilidades técnicas y herramientas"
          description="Organizadas por dominio, del dato crudo a la decisión."
        />
        <div className="mt-12">
          <SkillCloud />
        </div>
      </section>

      {/* Áreas de especialidad */}
      <section className="shell py-16">
        <SectionIntro eyebrow="// Especialidad" title="En qué me enfoco" />
        <Reveal className="mt-10 grid gap-4 sm:grid-cols-2">
          {specialties.map((s, i) => (
            <div key={s} className="panel flex items-center gap-4 p-6">
              <span className="font-display text-2xl font-bold text-gradient">
                0{i + 1}
              </span>
              <p className="text-sm leading-snug text-bone/85">{s}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Forma de trabajo */}
      <section className="shell py-16">
        <SectionIntro
          eyebrow="// Método"
          title="Cómo trabajo"
          description="Un proceso simple que pone la decisión —no la herramienta— en el centro."
        />
        <Reveal className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {howIWork.map((w) => (
            <div key={w.step} className="panel p-6">
              <span className="font-mono text-xs tracking-widest text-petrol-glow">
                {w.step}
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-bone">
                {w.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">{w.text}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Educación, certificaciones y logros */}
      <section className="shell py-16">
        <SectionIntro eyebrow="// Formación" title="Educación y reconocimientos" />
        <div className="mt-12">
          <EducationBlock />
        </div>
      </section>

      <CTASection
        eyebrow="Trabajemos juntos"
        title="¿Un reto de datos o un proyecto en mente?"
        text="Si lo anterior encaja con lo que necesitas, conversemos sobre cómo puedo aportar."
      />
    </>
  );
}
