import type { Experience } from "../types";

export const experiences: Experience[] = [
  {
    id: "data-product-lead",
    role: "Data & Product Lead",
    company: "Consultor independiente",
    period: "Julio 2026 — Actualidad",
    current: true,
    summary:
      "Lidero el descubrimiento, la estructuración funcional y la capa analítica de un ERP personalizado para una empresa privada en El Salvador, de forma remota.",
    achievements: [
      "Lidero el descubrimiento, la comunicación con el cliente, la estructuración del proyecto, el backlog y la definición funcional de un ERP personalizado.",
      "Diseño módulos funcionales, la capa analítica y dashboards gerenciales para monitorear ofertas, presupuestos, costos, ingresos, recursos y avance de proyectos.",
      "Participo en la arquitectura de datos con PostgreSQL y backend en Python.",
      "Utilizo IA generativa y prompt engineering para análisis de requerimientos, planificación, prototipado, documentación y apoyo al desarrollo.",
    ],
    tools: ["PostgreSQL", "Python", "Power BI", "IA generativa", "Product Management"],
    highlights: ["ERP", "Analytics", "PostgreSQL", "Python", "AI", "Product"],
  },
  {
    id: "bi-consultant",
    role: "BI Consultant",
    company: "Consultor independiente",
    period: "Enero 2026 — Junio 2026",
    summary:
      "Desarrollo de dos dashboards operacionales en Power BI para una aerolínea internacional, monitoreando cerca de 58.000 personas.",
    achievements: [
      "Desarrollé dos dashboards operacionales en Power BI para una aerolínea internacional, monitoreando cerca de 58.000 personas entre instructores, personal históricamente capacitado y población pendiente de formación.",
      "Integré información proveniente de Excel, SharePoint, Smartsheet y registros manuales, estructurando modelos de datos, medidas DAX e indicadores de entrenamiento, disponibilidad y cumplimiento.",
      "La solución redujo aproximadamente 70% el tiempo de consolidación, permitió hasta siete actualizaciones diarias y quedó en uso regular por el equipo operativo.",
    ],
    tools: ["Power BI", "DAX", "Power Query", "SharePoint", "Smartsheet"],
    highlights: ["Power BI", "DAX", "Power Query", "SharePoint", "Smartsheet"],
  },
  {
    id: "ancp",
    role: "Científico de Datos",
    company: "Agencia Nacional de Contratación Pública",
    period: "Mayo 2024 — Diciembre 2025",
    summary:
      "Análisis de grandes volúmenes de contratación pública y desarrollo de soluciones de clasificación, clustering y similitud para estructurar información no organizada.",
    achievements: [
      "Analicé grandes volúmenes de contratación pública y desarrollé soluciones de clasificación, clustering y similitud para estructurar información no organizada.",
      "Construí una solución híbrida de NLP, reglas y similitud textual para trabajar con aproximadamente 12 millones de registros.",
      "Automaticé procesos en Python y SQL, reduciendo un flujo crítico de aproximadamente cinco horas a cuarenta minutos.",
      "Integré resultados de modelos con Power BI y análisis georreferenciado para generar indicadores y facilitar la toma de decisiones institucionales.",
    ],
    tools: ["Python", "SQL", "NLP", "Machine Learning", "Power BI"],
    highlights: ["Python", "SQL", "NLP", "Machine Learning", "Power BI"],
  },
  {
    id: "safenetsys",
    role: "Project Lead · Data & Product",
    company: "SAFENETSYS S.A.",
    period: "Enero 2025 — Noviembre 2025",
    summary:
      "Levantamiento de requerimientos, arquitectura funcional y modelo de datos de un ERP modular, con integraciones y dashboards para dirección.",
    achievements: [
      "Realicé el levantamiento de requerimientos y diseñé la arquitectura funcional y el modelo de datos de un ERP modular: ofertas, compras, empleados, usuarios y auditoría de cambios.",
      "Diseñé integraciones (APIs externas, sincronización programada, conexión con correo) y dashboards de seguimiento para dirección.",
      "El cliente pertenecía al sector energético; el reto fue centralizar y estructurar su operación, no un problema de ingeniería energética.",
    ],
    tools: ["Python", "API REST", "Bases de datos relacionales", "Modelado de datos", "BI"],
    highlights: ["ERP", "Data Model", "APIs", "Dashboards", "Product"],
  },
  {
    id: "cosenit",
    role: "Analista de Mercados de Gas Natural",
    company: "COSENIT S.A.",
    period: "Marzo 2022 — Abril 2024",
    summary:
      "Analítica de mercados, automatización con Python y monitoreo en Power BI del mercado colombiano de gas natural.",
    achievements: [
      "Analicé grandes volúmenes de información de producción, reservas, demanda, infraestructura e hidrología para apoyar decisiones de mercado y planeación.",
      "Desarrollé pipelines automatizados con Python y web scraping para reemplazar procesos manuales en Excel.",
      "Implementé visualizaciones y monitoreo en Power BI para el seguimiento sistemático de variables críticas del mercado colombiano de gas natural.",
      "Esta experiencia me dio exposición directa al sector energético y su forma de operar, base de mi conocimiento de dominio actual.",
    ],
    tools: ["Python (pandas, requests, bs4)", "Power BI", "Automatización", "QA de datos"],
    highlights: ["Python", "Power BI", "Automation", "Market Analytics"],
  },
];
