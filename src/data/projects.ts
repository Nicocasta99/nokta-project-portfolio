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
  | "Web / Digital Products"
  | "Digital Product";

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

  // ── Proyecto 2: NOKTA Project — Portafolio digital ──────────────────────
  {
    id: "nokta-project-portfolio",
    slug: "nokta-project-portafolio-digital",
    title: "NOKTA Project — Portafolio digital interactivo",
    category: "Digital Product",
    year: 2026,
    status: "Proyecto propio · En evolución",
    featured: true,
    confidentiality: "Proyecto público",
    shortDescription:
      "Portafolio digital diseñado como una experiencia interactiva para presentar perfil profesional, servicios, proyectos, journal y marca personal bajo la identidad visual de NOKTA.",
    description:
      "NOKTA Project es una plataforma digital personal construida para reunir experiencia profesional, proyectos de datos, servicios digitales, visión creativa y elementos de lifestyle en una experiencia web moderna, cinematográfica y fácil de navegar.",
    context:
      "NOKTA Project nace como una plataforma personal para reunir en un solo lugar experiencia profesional, proyectos de datos, servicios digitales, visión creativa y elementos de lifestyle. El objetivo no era construir un CV tradicional, sino una experiencia digital que comunicara de manera clara, moderna y memorable quién es Nicolás Castaño y qué tipo de soluciones puede construir.",
    problem:
      "El reto principal era transformar información profesional dispersa —CV, proyectos, servicios, identidad visual, experiencias personales y habilidades técnicas— en una narrativa digital coherente, atractiva y fácil de navegar. Un portafolio tradicional podía mostrar la información, pero no transmitía suficientemente la mezcla entre ingeniería, datos, automatización, pensamiento visual y marca personal. Se necesitaba una plataforma capaz de funcionar como carta de presentación profesional, vitrina de proyectos y base futura para servicios digitales.",
    solution:
      "Se construyó un portafolio web bajo la marca NOKTA Project, con una estética oscura, cinematográfica y minimalista, inspirada en profundidad, precisión, datos, ingeniería y el universo visual de la marca. La plataforma integra secciones de perfil profesional, CV interactivo, servicios, journal, contacto y proyectos. Además, fue diseñada con una arquitectura escalable para agregar nuevos casos de estudio, dashboards, proyectos de IA aplicada e integraciones futuras.",
    process:
      "El proceso inició con la definición de la identidad visual de NOKTA, incluyendo paleta de colores, uso del símbolo, estética cinematográfica y tono de comunicación. Luego se estructuró la arquitectura del sitio en secciones claras, priorizando una experiencia profesional antes que una página comercial. Posteriormente, se desarrolló la interfaz usando componentes reutilizables, archivos de datos editables y una estructura preparada para crecer. La idea fue que nuevas experiencias, servicios, proyectos o elementos del journal pudieran agregarse fácilmente sin rehacer el diseño completo.",
    impact:
      "El proyecto permitió convertir una hoja de vida tradicional en una experiencia digital más potente, visual y diferenciadora. NOKTA Project funciona como una plataforma viva, capaz de evolucionar con nuevos proyectos, servicios, dashboards, modelos de IA y contenido personal. Además, el portafolio sirve como prueba directa de habilidades en diseño web, estructuración de contenido, desarrollo frontend, marca personal y construcción de productos digitales.",
    tools: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Vercel",
      "GitHub",
      "UX/UI",
      "Storytelling digital",
      "Arquitectura de información",
    ],
    metrics: [
      { label: "Área",   value: "Marca personal / Producto digital" },
      { label: "Tipo",   value: "Portafolio web interactivo" },
      { label: "Stack",  value: "Next.js · React · Tailwind CSS" },
      { label: "Estado", value: "En evolución" },
    ],
    visualHighlights: [
      "Home cinematográfico",
      "CV interactivo",
      "Journal visual",
      "Servicios NOKTA Studio",
      "Sección de proyectos",
      "Identidad visual NOKTA",
      "Diseño responsive",
      "Arquitectura editable desde archivos de datos",
    ],
    cover:  "/images/projects/nokta-portfolio-cover.png",
    images: [
      "/images/projects/nokta-portfolio-cover.png",
      "/images/projects/nokta-portfolio-01.png",
      "/images/projects/nokta-portfolio-02.png",
      "/images/projects/nokta-portfolio-03.png",
      "/images/projects/nokta-portfolio-04.png",
    ],
  },

  // ── Proyecto 3: Automatización de recordatorios de entrenamiento ─────────
  {
    id: "training-reminders-automation",
    slug: "automatizacion-recordatorios-entrenamiento",
    title: "Automatización de recordatorios de entrenamiento con Power Automate",
    category: "Automatización",
    year: 2026,
    status: "Proyecto aplicado · Flujo automatizado",
    featured: true,
    confidentiality: "Información sensible anonimizada",
    shortDescription:
      "Sistema automatizado conectado a Power BI y fuentes externas para detectar empleados con entrenamientos pendientes y enviar recordatorios personalizados por correo y mensaje de texto.",
    description:
      "Automatización operativa desarrollada con Power Automate para identificar personas con entrenamientos virtuales pendientes y enviar alertas personalizadas por correo electrónico y SMS antes del cierre del día.",
    context:
      "La operación de entrenamiento requería hacer seguimiento diario a personas que aún no completaban sus ciclos de formación virtual. Estos entrenamientos tenían una medición en horas y debían finalizarse dentro de ventanas específicas de tiempo, por lo que era necesario generar alertas oportunas antes del cierre del día. El proceso manual no era suficientemente eficiente para identificar diariamente quiénes tenían entrenamientos pendientes, qué unidades debían completar y cómo contactarlos de manera rápida.",
    problem:
      "Se necesitaba un sistema capaz de detectar automáticamente a las personas que no habían completado su ciclo de entrenamiento virtual y enviarles recordatorios personalizados sobre las unidades pendientes antes de finalizar el día. Además, las alertas no debían enviarse de forma masiva e indiscriminada, sino únicamente a las personas involucradas en cada caso. También se requería que las notificaciones pudieran enviarse por correo electrónico y por mensaje de texto, para aumentar la probabilidad de contacto y cumplimiento.",
    solution:
      "Se construyó un flujo automatizado con Power Automate conectado a Power BI y diferentes fuentes externas. El sistema identifica diariamente a las personas que deben completar entrenamientos específicos y activa notificaciones personalizadas según las condiciones definidas. La solución permite enviar correos automáticos mediante Outlook y mensajes de texto mediante Twilio, integrando reglas de negocio, horarios de ejecución y depuración de datos para contactar únicamente a quienes realmente requieren el recordatorio.",
    process:
      "Primero se evaluaron las mejores alternativas de integración con Power BI y las fuentes disponibles. La conexión directa con el modelo de datos de Power BI fue considerada como una de las opciones principales para obtener la información más actualizada del proceso. Posteriormente, se diseñó un flujo en Power Automate con activadores programados en horas específicas del día. El flujo depura la información, identifica los registros que cumplen las condiciones de alerta y genera notificaciones personalizadas. Para el envío de correos se integró Outlook, mientras que para los mensajes de texto se utilizó Twilio como servicio externo conectado a Power Automate.",
    impact:
      "La automatización tuvo un impacto significativo en el seguimiento de entrenamientos. Al implementar recordatorios automáticos, la cantidad de personas que completaban los cursos aumentó considerablemente y la deserción en los procesos de entrenamiento disminuyó. Aunque el impacto no fue cuantificado formalmente, los equipos involucrados identificaron una mejora clara en el cumplimiento. A partir de este resultado, también se fortaleció el proceso de contacto directo con aspirantes mediante llamadas, lo que contribuyó a incrementar aún más la tasa de éxito en los entrenamientos.",
    tools: [
      "Power Automate",
      "Power BI",
      "SharePoint",
      "Twilio",
      "Outlook",
      "Excel",
      "Python",
      "Power Platform",
      "Reglas condicionales",
      "Automatización de procesos",
    ],
    metrics: [
      { label: "Área",     value: "Operaciones / Entrenamiento" },
      { label: "Tipo",     value: "Automatización de alertas" },
      { label: "Canales",  value: "Correo electrónico y SMS" },
      { label: "Estado",   value: "Implementado" },
    ],
    visualHighlights: [
      "Detección automática de usuarios pendientes",
      "Activadores programados por hora",
      "Integración con Power BI",
      "Envío automático de correos",
      "Envío automático de SMS con Twilio",
      "Depuración de información",
      "Notificaciones personalizadas",
      "Reducción de seguimiento manual",
    ],
    cover:  "/images/projects/training-reminders-automation-cover.png",
    images: [
      "/images/projects/training-reminders-automation-cover.png",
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
  "Digital Product",
  "Data Science",
  "Ingeniería",
  "Web / Digital Products",
] as const;

export type ProjectFilter = (typeof projectCategories)[number];
