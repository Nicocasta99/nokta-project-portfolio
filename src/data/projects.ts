/**
 * PROYECTOS — NOKTA Project.
 * Fuente única de verdad para todos los casos de estudio.
 * Para agregar un proyecto nuevo: copia el objeto de ejemplo y completa los campos.
 * Imágenes en /public/images/projects/
 */

export type ProjectCategory =
  | "Business Intelligence"
  | "Automatización"
  | "Data Science"
  | "Ingeniería"
  | "Web / Digital Products";

export type ProjectMetric = {
  label: string;
  value: string;
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  year: number;
  status: string;
  featured: boolean;
  confidentiality?: string;
  shortDescription: string;
  description: string;
  context: string;
  problem: string;
  solution: string;
  process: string;
  impact: string;
  tools: string[];
  metrics: ProjectMetric[];
  visualHighlights: string[];
  cover: string;
  images: string[];
};

export const projects: Project[] = [
  {
    id: "airline-training-dashboard",
    slug: "dashboard-entrenamiento-aerolinea",
    title: "Dashboard de entrenamiento operacional para aerolínea internacional",
    category: "Business Intelligence",
    year: 2026,
    status: "Implementado",
    featured: true,
    confidentiality: "Información sensible anonimizada",
    shortDescription:
      "Dashboard desarrollado para centralizar, estructurar y monitorear el avance de entrenamientos de nuevos empleados en una aerolínea internacional.",
    description:
      "Sistema de Business Intelligence construido en Power BI para transformar información dispersa de entrenamientos operacionales en una herramienta visual, automatizada y útil para la toma de decisiones.",
    context:
      "La operación de entrenamiento de nuevos empleados dentro de la aerolínea involucraba múltiples áreas, responsables, instructores, módulos de formación, sedes y estados de avance. Aunque existía información recopilada, esta se encontraba distribuida en diferentes fuentes y no estaba completamente estructurada ni automatizada para ofrecer una visión clara del proceso.",
    problem:
      "El principal problema era la falta de una estructura centralizada y confiable para analizar la operación de entrenamientos. La información existía, pero estaba organizada de forma poco eficiente, lo que dificultaba rastrear el avance real de los entrenamientos, consolidar datos, evaluar cumplimiento y tomar decisiones oportunas.",
    solution:
      "Se desarrolló un dashboard en Power BI que permite visualizar y analizar el estado de los entrenamientos operacionales desde una única interfaz. El tablero integra información proveniente de diferentes responsables y fuentes de datos, permitiendo monitorear empleados en entrenamiento, avance por persona, cumplimiento por módulo, instructores involucrados, entrenamientos completados y pendientes, porcentaje de avance diario y desempeño por ubicación.",
    process:
      "Primero se estructuró el modelo de datos para ordenar la información recopilada por las diferentes áreas involucradas. El objetivo era mantener la facilidad de captura para los usuarios que alimentaban la información, pero al mismo tiempo construir internamente una estructura relacional más sólida, escalable y útil para análisis. Luego se conectaron fuentes como SharePoint, Smartsheet y Excel, se realizaron transformaciones, relaciones, métricas e indicadores en Power BI. Finalmente, el modelo fue documentado y presentado mediante visualizaciones claras para mejorar la toma de decisiones.",
    impact:
      "La solución permitió convertir información dispersa en un sistema de seguimiento claro, estructurado y útil para la operación. El dashboard redujo considerablemente el tiempo de consolidación manual, mejoró la visibilidad del proceso de entrenamiento y permitió tomar decisiones en tiempo real. Los equipos directivos pudieron rastrear con mayor eficiencia la operación, identificar retrasos y optimizar el seguimiento de empleados, instructores y módulos.",
    tools: [
      "Power BI",
      "Power Query",
      "DAX",
      "SharePoint",
      "Smartsheet",
      "Excel",
      "Modelado de datos",
      "Automatización",
    ],
    metrics: [
      { label: "Área",    value: "Operaciones / Entrenamiento" },
      { label: "Tipo",    value: "Dashboard ejecutivo-operativo" },
      { label: "Fuentes", value: "SharePoint · Smartsheet · Excel" },
      { label: "Estado",  value: "Implementado" },
    ],
    visualHighlights: [
      "Matriz de cumplimiento trimestral",
      "Seguimiento por empleado",
      "Estado de transcripciones",
      "Cumplimiento por ubicación",
      "Indicadores de avance diario",
      "Filtros por módulo, fase, fecha y estado",
    ],
    cover:  "/images/projects/airline-training-dashboard-cover.png",
    images: [
      "/images/projects/airline-training-dashboard-cover.png",
      "/images/projects/airline-training-dashboard-01.png",
      "/images/projects/airline-training-dashboard-02.png",
    ],
  },
];

/**
 * Categorías para los filtros de la página /proyectos.
 * "Todos" es el filtro por defecto.
 */
export const projectCategories = [
  "Todos",
  "Business Intelligence",
  "Automatización",
  "Data Science",
  "Ingeniería",
  "Web / Digital Products",
] as const;

export type ProjectFilter = (typeof projectCategories)[number];
