import type { Service } from "../types";

export const services: Service[] = [
  {
    id: "bi-analytics",
    index: "01",
    title: "Business Intelligence & Analytics",
    description:
      "Diseño soluciones de Business Intelligence que conectan fuentes, modelos de datos y KPIs con dashboards claros para equipos operativos y directivos.",
    benefits: [
      "Visibilidad casi en tiempo real de tus indicadores",
      "Modelos de datos confiables y mantenibles",
      "Adopción real dentro de los equipos",
    ],
    deliverables: ["Modelo de datos y medidas DAX", "Dashboard ejecutivo y operativo", "Documentación y gobierno del reporte"],
    cta: "Hablemos de tus datos",
  },
  {
    id: "data-science-ml",
    index: "02",
    title: "Data Science & Machine Learning",
    description:
      "Desarrollo modelos y análisis avanzados para resolver problemas de clasificación, predicción, segmentación y procesamiento de información.",
    benefits: [
      "Modelos validados y explicables",
      "Predicción sobre variables clave del negocio",
      "Soluciones desplegadas y usables, no solo notebooks",
    ],
    deliverables: ["Modelo entrenado y evaluado", "Análisis exploratorio y de resultados", "Microservicio o prototipo desplegado"],
    cta: "Exploremos qué puede predecir tu data",
  },
  {
    id: "data-automation",
    index: "03",
    title: "Data Automation & Integration",
    description:
      "Automatizo procesos repetitivos e integro múltiples fuentes para crear pipelines de datos más rápidos, reproducibles y confiables.",
    benefits: [
      "Procesos auditables y repetibles",
      "Reducción significativa de tiempos de ejecución",
      "Menos errores humanos y menos horas manuales",
    ],
    deliverables: ["Pipeline o flujo automatizado (Python / Power Automate)", "Programación de tareas", "Guía de mantenimiento"],
    cta: "Automaticemos lo repetitivo",
  },
  {
    id: "data-products-ai",
    index: "04",
    title: "Data Products & AI Solutions",
    description:
      "Diseño herramientas, ERPs a medida y productos que convierten modelos, datos e inteligencia artificial en soluciones utilizables por personas y organizaciones.",
    benefits: [
      "Datos centralizados y trazables",
      "Integración con APIs y herramientas existentes",
      "Flujos de trabajo asistidos por IA",
    ],
    deliverables: ["Aplicación o módulo desplegado", "Integraciones (APIs, correo, bases de datos)", "Tableros para dirección"],
    cta: "Construyamos tu producto de datos",
  },
];
