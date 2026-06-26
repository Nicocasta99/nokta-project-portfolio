/**
 * EXPERIENCIA PROFESIONAL.
 * Para añadir un nuevo cargo, copia un objeto y edítalo.
 * El orden del array es el orden en que aparece en la línea de tiempo
 * (de más reciente a más antiguo).
 */

export type Experience = {
  id: string;
  role: string;
  company: string;
  period: string;
  current?: boolean;
  summary: string;
  achievements: string[];
  tools: string[];
};

export const experiences: Experience[] = [
  {
    id: "united-airlines",
    role: "Analista BI aplicado a operaciones",
    company: "Aerolinea (Freelance)",
    period: "Enero 2026 — Actualidad",
    current: true,
    summary:
      "Diseño de dashboards y herramientas de monitoreo para variables operativas de entrenamiento, disponibilidad de personal y desempeño en áreas clave.",
    achievements: [
      "Desarrollé dashboards y herramientas de monitoreo para el seguimiento de variables operativas relacionadas con entrenamiento, disponibilidad de personal y desempeño.",
      "Estructuré modelos de datos y métricas para analizar la interacción entre áreas operativas, identificando cuellos de botella y oportunidades de mejora.",
      "Implementé procesos automatizados de generación y distribución de reportes, mejorando la oportunidad y consistencia de la información.",
      "Diseñé soluciones de visualización clara que fortalecieron la adopción de herramientas analíticas dentro de los equipos.",
    ],
    tools: ["Power BI", "DAX", "Modelado de datos", "Automatización", "Integración de fuentes"],
  },
  {
    id: "ancp",
    role: "Científico de Datos",
    company: "Agencia Nacional de Contratación Pública",
    period: "Abril 2024 — Diciembre 2025",
    summary:
      "Análisis de grandes volúmenes de información para identificar patrones en sistemas complejos y apoyar la toma de decisiones institucional.",
    achievements: [
      "Analicé grandes volúmenes de información para identificar patrones y comportamientos en sistemas complejos.",
      "Desarrollé herramientas de monitoreo y visualización (Power BI) con seguimiento de indicadores mediante análisis estructurado y georreferenciado.",
      "Optimicé procesos de datos con automatización en Python y SQL, reduciendo tiempos de ejecución de ~5 horas a ~40 minutos.",
      "Implementé modelos de clasificación, clustering y búsqueda por similitud para estructurar información no organizada.",
      "Diseñé soluciones para automatizar la validación y el procesamiento de documentos, reduciendo tareas manuales.",
    ],
    tools: ["Python", "SQL", "Power BI", "Automatización", "Análisis de datos"],
  },
  {
    id: "safenetsys",
    role: "Líder de Proyecto · Data & Product",
    company: "SAFENETSYS S.A. (ERP para empresa energética)",
    period: "2025",
    summary:
      "Levantamiento de información y diseño de un ERP modular para centralizar datos antes dispersos en Excel y correos.",
    achievements: [
      "Realicé el levantamiento de información dispersa y diseñé un ERP modular: ofertas, requerimientos, compras, empleados, usuarios y auditoría de cambios.",
      "Integré APIs externas (Alegra), sincronización programada, conexión con correo y dashboards de seguimiento para dirección.",
      "Logré la centralización de datos y un ahorro significativo de horas hombre por automatización y trazabilidad.",
    ],
    tools: ["Python", "API REST", "Bases de datos relacionales", "Auditoría / control de cambios", "BI"],
  },
  {
    id: "cosenit",
    role: "Analista de Mercados de Gas Natural",
    company: "COSENIT S.A.",
    period: "Marzo 2022 — Mayo 2024",
    summary:
      "Análisis de variables clave del sistema gasífero colombiano y desarrollo de pipelines automatizados para el monitoreo del mercado de gas natural.",
    achievements: [
      "Analicé variables clave del sistema gasífero colombiano (producción, reservas, demanda e hidrología) generando insights para el sector energético.",
      "Desarrollé un sistema automatizado de captura y procesamiento (web scraping multifuente en Python) con flujos reproducibles y auditables.",
      "Implementé monitoreo y visualización en Power BI para el seguimiento casi en tiempo real de variables críticas del mercado.",
      "Reemplacé procesos manuales en Excel por pipelines estructurados, mejorando oportunidad, trazabilidad y confiabilidad.",
      "Desarrollé una herramienta ejecutable (.exe) para el cálculo de tarifas de transporte de gas bajo distintos escenarios regulatorios.",
    ],
    tools: ["Python (pandas, requests, bs4)", "Power BI", "Modelado de datos", "Automatización", "QA de datos"],
  },
];
