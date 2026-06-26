/**
 * SERVICIOS — NOKTA Studio.
 * Cada servicio tiene título, descripción, beneficios, entregables y un CTA suave.
 * Para añadir un servicio, copia un objeto y edítalo.
 */

export type Service = {
  id: string;
  index: string;
  title: string;
  description: string;
  benefits: string[];
  deliverables: string[];
  cta: string;
};

export const services: Service[] = [
  {
    id: "power-bi",
    index: "01",
    title: "Dashboards en Power BI",
    description:
      "Tableros claros y accionables que convierten datos dispersos en decisiones. Del modelado al gobierno del reporte.",
    benefits: [
      "Visibilidad casi en tiempo real de tus indicadores",
      "Modelos de datos confiables y mantenibles",
      "Adopción real dentro de los equipos",
    ],
    deliverables: ["Modelo de datos", "Dashboard publicado", "Documentación y medidas DAX"],
    cta: "Hablemos de tus datos",
  },
  {
    id: "automation",
    index: "02",
    title: "Automatización de procesos",
    description:
      "Reemplazo de tareas manuales por flujos reproducibles con Python, JavaScript y Power Automate. Menos horas hombre, más trazabilidad.",
    benefits: [
      "Procesos auditables y repetibles",
      "Reducción significativa de tiempos de ejecución",
      "Menos errores humanos",
    ],
    deliverables: ["Script o flujo automatizado", "Programación de tareas", "Guía de mantenimiento"],
    cta: "Automaticemos lo repetitivo",
  },
  {
    id: "portfolios",
    index: "03",
    title: "Portafolios digitales",
    description:
      "Sitios personales y profesionales con identidad propia, rápidos y fáciles de mantener. Como este que estás viendo.",
    benefits: ["Presencia profesional distintiva", "Contenido fácil de editar", "Optimizado y responsive"],
    deliverables: ["Sitio desplegado", "Estructura editable", "Guía de actualización"],
    cta: "Construyamos tu marca",
  },
  {
    id: "web",
    index: "04",
    title: "Desarrollo web moderno",
    description:
      "Páginas y aplicaciones web con Next.js y React: cuidadas en diseño, rendimiento y experiencia de usuario.",
    benefits: ["Rendimiento y SEO sólidos", "Diseño responsive premium", "Código escalable"],
    deliverables: ["Sitio o app desplegada", "Componentes reutilizables", "Documentación técnica"],
    cta: "Llevemos tu idea a la web",
  },
  {
    id: "erp",
    index: "05",
    title: "ERP personalizado",
    description:
      "Sistemas modulares para centralizar la operación: ofertas, compras, inventario, usuarios y auditoría de cambios, integrados con tus herramientas.",
    benefits: ["Datos centralizados y trazables", "Integración con APIs externas", "Ahorro de horas hombre"],
    deliverables: ["Módulos a medida", "Integraciones (APIs, correo)", "Tableros para dirección"],
    cta: "Centralicemos tu operación",
  },
  {
    id: "ai",
    index: "06",
    title: "IA aplicada a negocios",
    description:
      "Modelos predictivos y analítica avanzada aplicados a operaciones, ingeniería y negocio. De los datos a la decisión.",
    benefits: ["Modelos validados y explicables", "Predicción sobre variables clave", "Soluciones desplegadas y usables"],
    deliverables: ["Modelo entrenado y validado", "Microservicio o prototipo", "Documentación de resultados"],
    cta: "Exploremos qué puede predecir tu data",
  },
];
