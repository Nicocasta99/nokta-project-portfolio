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
  | "Data Engineering"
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

  // ── Proyecto 4: Clasificación suelo urbano recreativo — Maestría ─────────
  {
    id: "urban-recreational-land-classification",
    slug: "clasificacion-suelo-urbano-recreativo-deep-learning",
    title: "Clasificación de suelo urbano recreativo con Deep Learning",
    category: "Data Science",
    year: 2024,
    status: "Proyecto aplicado de maestría",
    featured: true,
    confidentiality: "Proyecto académico",
    shortDescription:
      "Modelo de deep learning basado en redes neuronales convolucionales para clasificar, identificar y contar espacios públicos recreativos en imágenes satelitales urbanas.",
    description:
      "Proyecto aplicado de ciencia de datos orientado a la clasificación automática de espacios recreativos urbanos, como parques y canchas deportivas, mediante redes neuronales convolucionales aplicadas a imágenes satelitales.",
    context:
      "El rápido crecimiento urbano ha generado una mayor presión sobre los espacios públicos destinados a áreas verdes, parques y recreación. Sin embargo, muchas ciudades no cuentan con información precisa, actualizada y territorialmente detallada sobre la ubicación y extensión de estos espacios. Esta falta de información limita la capacidad de planificar, medir déficits urbanos y diseñar políticas públicas orientadas a mejorar la calidad de vida en entornos urbanos.",
    problem:
      "Los métodos tradicionales de clasificación de imágenes satelitales, como Random Forest, SVM o enfoques basados en índices de vegetación, presentan limitaciones para identificar de manera precisa objetos urbanos complejos como parques, canchas deportivas y espacios recreativos. El reto era construir un modelo capaz de clasificar, identificar y contar estos espacios a partir de imágenes satelitales, mejorando la precisión frente a métodos convencionales y facilitando su aplicación en contextos reales de planificación urbana.",
    solution:
      "Se implementó un modelo de clasificación de imágenes basado en Redes Neuronales Convolucionales (CNN) para detectar y clasificar espacios públicos recreativos en suelo urbano. El proyecto incluyó el uso de múltiples bases de datos de imágenes satelitales, entrenamiento de arquitecturas de deep learning, comparación con modelos tradicionales de machine learning y pruebas de conteo de áreas recreativas mediante división de imágenes en secciones.",
    process:
      "El desarrollo inició con la definición del problema de planificación urbana y la revisión de antecedentes sobre clasificación automática de imágenes satelitales. Luego se recopilaron y organizaron diferentes conjuntos de datos, incluyendo WHU-RS19, UCMerced LandUse, PatternNET, Optimal_31, MLRSNet, una base de datos mixta y una base propia con imágenes satelitales recortadas en QGIS. Posteriormente, se entrenaron y evaluaron arquitecturas de redes neuronales convolucionales para clasificar espacios recreativos. También se compararon los resultados con modelos tradicionales de machine learning como Random Forest, SVM y KNN. Finalmente, se probó el modelo en un entorno práctico, incluyendo una interfaz web para cargar imágenes, dividirlas y obtener resultados de clasificación y conteo.",
    impact:
      "El proyecto permitió construir una solución aplicada que combina visión por computadora, deep learning y análisis geoespacial para apoyar la identificación de espacios recreativos urbanos. Esta aproximación puede servir como base para generar inventarios más actualizados de parques y canchas deportivas, apoyar procesos de planificación urbana y facilitar futuras herramientas de monitoreo territorial mediante imágenes satelitales.",
    tools: [
      "Python",
      "TensorFlow",
      "Keras",
      "PyTorch",
      "Scikit-learn",
      "QGIS",
      "Flask",
      "CNN",
      "Deep Learning",
      "Computer Vision",
      "Remote Sensing",
      "Machine Learning",
      "Image Classification",
    ],
    metrics: [
      { label: "Área",     value: "Planeación urbana / Visión por computadora" },
      { label: "Tipo",     value: "Proyecto aplicado de maestría" },
      { label: "Enfoque",  value: "Clasificación de imágenes satelitales" },
      { label: "Estado",   value: "Finalizado" },
    ],
    visualHighlights: [
      "Clasificación de espacios recreativos urbanos",
      "Redes neuronales convolucionales",
      "Imágenes satelitales",
      "Comparación con modelos tradicionales",
      "Conteo de espacios recreativos",
      "Base de datos propia",
      "Pruebas con imágenes urbanas reales",
      "Interfaz web para análisis de imágenes",
    ],
    cover:  "/images/projects/urban-recreational-classification-cover.png",
    images: [
      "/images/projects/urban-recreational-classification-cover.png",
      "/images/projects/urban-recreational-classification-01.png",
    ],
  },

  // ── Proyecto 5: Microservicio predicción ROP — Pregrado ──────────────────
  {
    id: "rop-prediction-microservice",
    slug: "microservicio-prediccion-rop",
    title: "Microservicio para predicción de ROP en formación rocosa",
    category: "Ingeniería",
    year: 2021,
    status: "Trabajo de grado de pregrado",
    featured: true,
    confidentiality: "Información técnica anonimizada",
    shortDescription:
      "Microservicio de analítica predictiva para estimar la tasa de penetración (ROP) en una formación rocosa dura y abrasiva usando modelos de machine learning.",
    description:
      "Proyecto de ingeniería de petróleos orientado a predecir la tasa de penetración (ROP) en una formación rocosa específica mediante análisis exploratorio, modelamiento predictivo y despliegue de un microservicio web.",
    context:
      "Durante la perforación de pozos petroleros, la tasa de penetración (ROP) es una variable crítica para optimizar rendimiento, reducir tiempos operacionales y disminuir costos. En formaciones duras y abrasivas, la predicción de la ROP se vuelve más compleja debido al comportamiento no lineal de los parámetros de perforación, el desgaste de la broca y las condiciones propias de la formación. Muchos modelos tradicionales consideran un número limitado de variables, lo que puede reducir su efectividad en ambientes de perforación complejos.",
    problem:
      "El reto consistía en analizar datos reales de perforación provenientes de una formación rocosa específica y construir un modelo predictivo capaz de estimar la ROP con mayor precisión. La solución debía ir más allá del análisis teórico, integrando limpieza de datos, análisis estadístico, modelamiento de machine learning, evaluación de desempeño y despliegue en una aplicación web accesible para usuarios técnicos.",
    solution:
      "Se desarrolló un microservicio web para la predicción de ROP usando modelos de machine learning supervisado. El proyecto incluyó análisis exploratorio de datos, tratamiento de valores atípicos, análisis de correlación, preparación del dataset, comparación de modelos predictivos y selección del modelo con mejor desempeño para su despliegue. La aplicación permitió ingresar parámetros de perforación y obtener una predicción de ROP para la formación objeto de estudio.",
    process:
      "La metodología siguió un enfoque tipo CRISP-DM. Primero se realizó el entendimiento del negocio y del problema de perforación. Luego se depuraron datos de cuatro pozos, filtrando la información para conservar los registros correspondientes a la formación de interés y al tiempo efectivo de perforación. Después se ejecutó un análisis exploratorio y descriptivo, incluyendo histogramas, boxplots, tratamiento de outliers y análisis de correlación de Pearson y Spearman. Posteriormente se desarrolló el análisis predictivo, evaluando modelos como KNN, LightGBM y XGBoost. Se ajustaron hiperparámetros, se compararon métricas como R², MAE y RMSE, y finalmente se desplegó un microservicio con Streamlit, GitHub y Heroku.",
    impact:
      "El proyecto integró ingeniería de petróleos, analítica predictiva y desarrollo de software en una solución end-to-end. Permitió transformar datos operacionales de perforación en una herramienta predictiva accesible, orientada a apoyar decisiones técnicas en formaciones duras y abrasivas. Además, demostró el potencial de aplicar machine learning en operaciones de perforación para estimar variables clave, mejorar el entendimiento del proceso y facilitar futuras optimizaciones operacionales.",
    tools: [
      "Python",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Scikit-learn",
      "PyCaret",
      "Optuna",
      "Plotly",
      "Joblib",
      "Streamlit",
      "GitHub",
      "Heroku",
      "KNN",
      "LightGBM",
      "XGBoost",
      "Machine Learning",
      "Petroleum Engineering",
    ],
    metrics: [
      { label: "Área",              value: "Ingeniería de petróleos / Analítica predictiva" },
      { label: "Tipo",              value: "Trabajo de grado de pregrado" },
      { label: "Variable objetivo", value: "ROP" },
      { label: "Estado",            value: "Finalizado" },
    ],
    visualHighlights: [
      "Predicción de ROP",
      "Formación dura y abrasiva",
      "Análisis exploratorio de datos de perforación",
      "Modelos supervisados de machine learning",
      "Comparación entre KNN, LightGBM y XGBoost",
      "Evaluación con R², MAE y RMSE",
      "Aplicación web con Streamlit",
      "Deployment en Heroku",
    ],
    cover:  "/images/projects/rop-prediction-microservice-cover.png",
    images: [
      "/images/projects/rop-prediction-microservice-cover.png",
      "/images/projects/rop-prediction-microservice-01.png",
    ],
  },

  // ── Proyecto 6: Sistema de automatización empresarial ────────────────────
  {
    id: "enterprise-process-automation-system",
    slug: "sistema-automatizacion-procesos-empresariales",
    title: "Sistema de automatización empresarial para operación, compras y proyectos",
    category: "Automatización",
    year: 2026,
    status: "Diseño funcional y arquitectura tecnológica",
    featured: true,
    confidentiality: "Cliente confidencial · Información anonimizada",
    shortDescription:
      "Diseño de una plataforma web integral para centralizar procesos comerciales, operativos, administrativos, de compras, inventario y recursos humanos en una empresa de ingeniería energética.",
    description:
      "Proyecto de transformación digital orientado a reemplazar procesos manuales y fragmentados por un ecosistema web centralizado, trazable y medible, con formularios dinámicos, base de datos relacional, dashboards, roles de usuario, alertas automáticas y gestión integral de proyectos.",
    context:
      "Una empresa dedicada a brindar soluciones de ingeniería aplicada para la optimización de recursos energéticos y operacionales gestionaba gran parte de sus procesos mediante archivos de Excel, documentos aislados y herramientas básicas de ofimática. La información se encontraba dispersa entre diferentes áreas, lo que dificultaba la trazabilidad, generaba duplicidad de datos, limitaba el control operativo y hacía complejo obtener indicadores confiables para la toma de decisiones.",
    problem:
      "El principal problema era la ausencia de un sistema centralizado que permitiera conectar los procesos comerciales, administrativos, operativos, de compras, inventario y recursos humanos. Cada área gestionaba información crítica de forma independiente, lo que generaba reprocesos, baja visibilidad del estado de las propuestas y proyectos, dificultad para controlar costos, poca trazabilidad documental, ausencia de alertas oportunas y dependencia excesiva de procesos manuales.",
    solution:
      "Se diseñó una plataforma web integral para gestionar el ciclo completo de la operación: desde el registro de oportunidades comerciales y requerimientos, hasta la construcción de propuestas, cálculo de costos, aprobación de ofertas, generación de órdenes de compra, control de materiales, ejecución de proyectos, seguimiento de recursos humanos, contratación, asignación de dotación, cierre del proyecto y entrega al cliente. La solución fue planteada como un sistema centralizado con formularios dinámicos, gestión de usuarios y permisos, trazabilidad de estados, control de versiones, base de datos relacional, dashboards interactivos y alertas automáticas.",
    process:
      "El proceso inició con el levantamiento detallado de los flujos actuales de la empresa, identificando áreas, responsables, formularios, reglas de negocio, entradas, salidas esperadas y puntos críticos. Los procesos fueron organizados en dos fases principales y módulos complementarios.\n\nFase comercial: se diseñó el flujo para registrar oportunidades, analizar requerimientos, estructurar propuestas, calcular costos, incluir materiales y servicios, definir condiciones comerciales, aprobar ofertas y generar documentos. También se propuso la generación automática de ofertas en formato descargable usando datos almacenados en la base de datos y campos predefinidos como objeto, alcance, entregables, normas aplicadas, condiciones generales, forma de pago y notas aclaratorias.\n\nFase de ejecución: se planteó el control del proyecto desde la recepción de una orden de compra o contrato, la creación del centro de costos, la asignación de recursos, el plan de compras, la adquisición de materiales y herramientas, el seguimiento del avance operativo, la gestión de cambios, la entrega al cliente y la medición de satisfacción. También se incluyeron reportes diarios de avance, indicadores de eficiencia operacional y control de costos.\n\nCompras e inventario: se diseñó un flujo capaz de manejar diferentes escenarios — órdenes vinculadas a un proyecto, compras internas asociadas a centros de costos, cotizaciones libres, materiales disponibles en inventario, materiales faltantes, proveedores múltiples, seguimiento de despacho, confirmación de llegada a obra y validación contra la orden de compra.\n\nRecursos humanos: se diseñó el flujo de selección, contratación, inducción, afiliaciones, entrega de equipos, dotación, cursos, pruebas técnicas, evaluación de desempeño y vinculación de empleados a proyectos. La solución contempló una matriz de competencias para validar experiencia, disponibilidad y requisitos del cargo, conectada con inventario para descontar dotación y EPP entregados.",
    impact:
      "El impacto esperado fue transformar una operación manual y fragmentada en un ecosistema digital centralizado, trazable y medible. La solución permitiría reducir errores de digitación, mejorar la trazabilidad de propuestas y proyectos, acelerar la consulta de información, controlar costos, facilitar la toma de decisiones mediante indicadores, estandarizar procesos internos, mejorar el seguimiento de compras y recursos, fortalecer la gestión documental y permitir una visión integral del estado de cada proyecto. Al integrar dashboards y alertas, la empresa podría anticipar retrasos, identificar riesgos y hacer seguimiento oportuno a hitos críticos.",
    tools: [
      "Flask",
      "Python",
      "SQL Server",
      "AWS EC2",
      "Amazon RDS",
      "Power BI",
      "Outlook",
      "Formularios dinámicos",
      "Base de datos relacional",
      "Dashboards",
      "Alertas automáticas",
      "Gestión de usuarios y roles",
      "Modelado entidad-relación",
      "Automatización de procesos",
      "Arquitectura de software",
    ],
    metrics: [
      { label: "Área",    value: "Operación empresarial / Ingeniería energética" },
      { label: "Tipo",    value: "ERP personalizado / Plataforma web" },
      { label: "Alcance", value: "Comercial · Compras · Proyectos · Inventario · RR. HH." },
      { label: "Estado",  value: "Diseño funcional y arquitectura tecnológica" },
    ],
    visualHighlights: [
      "Modelo entidad-relación",
      "Flujos comerciales y operativos",
      "Formularios dinámicos",
      "Gestión de usuarios y permisos",
      "Trazabilidad de estados",
      "Control de compras e inventario",
      "Seguimiento de proyectos",
      "Dashboards interactivos",
      "Alertas automáticas",
      "Generación de documentos",
      "Matriz de competencias",
      "Control presupuestal",
    ],
    cover:  "/images/projects/enterprise-automation-system-cover.png",
    images: [
      "/images/projects/enterprise-automation-system-cover.png",
      "/images/projects/enterprise-automation-system-01.png",
      "/images/projects/enterprise-automation-system-02.png",
      "/images/projects/enterprise-automation-system-03.png",
    ],
  },

  // ── Proyecto 7: Clasificación de género por nombres ───────────────────────
  {
    id: "gender-classification-model",
    slug: "modelo-clasificacion-genero-nombres",
    title: "Modelo de clasificación de género por nombres",
    category: "Data Science",
    year: 2025,
    status: "Proyecto aplicado",
    featured: false,
    confidentiality: "Información sensible anonimizada",
    shortDescription:
      "Modelo de procesamiento de lenguaje natural y similitud textual para clasificar el género de personas a partir de su nombre en bases de datos masivas.",
    description:
      "Proyecto de ciencia de datos orientado a detectar el género probable de personas a partir de su nombre, combinando limpieza de datos, diccionarios oficiales, procesamiento textual, reglas de clasificación y similitud de Levenshtein sobre una base de aproximadamente 12 millones de registros.",
    context:
      "La organización necesitaba realizar análisis estadísticos y descriptivos enfocados en género, pero la variable disponible no estaba correctamente diligenciada o no existía en la calidad suficiente para análisis confiables. La base de datos contenía aproximadamente 12 millones de personas, por lo que cualquier solución manual era inviable. El reto consistía en construir una metodología reproducible, escalable y suficientemente precisa para inferir el género probable a partir del nombre de cada persona.",
    problem:
      "El principal problema era la ausencia de una variable de género confiable en una base de datos masiva. Esto limitaba la posibilidad de realizar análisis diferenciales, segmentaciones, reportes estadísticos y estudios descriptivos enfocados en género. Además, los nombres podían estar incompletos, mal escritos, duplicados, con errores de digitación, acentos, caracteres especiales o variaciones que impedían una clasificación directa mediante reglas simples.",
    solution:
      "Se construyó un modelo híbrido de clasificación basado en procesamiento textual, diccionarios de nombres, reglas de validación y similitud de Levenshtein. La solución recibía como entrada una base de datos masiva con nombres completos y generaba como salida una clasificación probable entre masculino y femenino, junto con registros no clasificables cuando el nivel de similitud o confianza no era suficiente.",
    process:
      "Primero se recopilaron y consolidaron bases de datos oficiales y fuentes de referencia con cerca de 60.000 nombres comunes en lengua española, clasificados entre nombres masculinos y femeninos. Luego se realizó un proceso de limpieza, normalización y eliminación de caracteres especiales, acentos, signos, espacios innecesarios y variaciones de escritura. En los casos donde un nombre aparecía en ambos géneros, se realizó una revisión y depuración manual para reducir ambigüedades.\n\nDespués se implementó una primera capa de clasificación exacta, en la que los nombres que coincidían directamente con el diccionario eran asignados a su categoría correspondiente. Para los nombres mal escritos o con variaciones respecto al diccionario, se aplicó similitud de Levenshtein con el fin de encontrar el nombre más cercano y estimar el género probable. Los registros cuyo nivel de similitud no superaba un umbral mínimo fueron marcados como no clasificables para evitar asignaciones poco confiables.",
    impact:
      "El proyecto permitió habilitar análisis de género sobre una base de datos masiva que antes no contaba con una variable suficientemente confiable. La solución logró clasificar aproximadamente el 95% de los registros, con una precisión cercana al 85% en los casos evaluados. Esto permitió generar análisis estadísticos de mayor valor, mejorar la segmentación de información y aprovechar una variable que antes estaba incompleta, mal diligenciada o no era utilizable para toma de decisiones.",
    tools: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Levenshtein",
      "Limpieza de datos",
      "NLP",
      "Similaridad textual",
      "Diccionarios de nombres",
      "Procesamiento masivo de datos",
    ],
    metrics: [
      { label: "Área",      value: "NLP / Data Science" },
      { label: "Tipo",      value: "Clasificación textual" },
      { label: "Escala",    value: "12 millones de registros" },
      { label: "Resultado", value: "95% de registros clasificados" },
    ],
    visualHighlights: [
      "Clasificación automática por nombre",
      "Limpieza y normalización textual",
      "Diccionarios de nombres en español",
      "Similitud de Levenshtein",
      "Procesamiento masivo de datos",
      "Clasificación masculino / femenino",
      "Registros no clasificables por baja confianza",
      "Habilitación de análisis estadísticos por género",
    ],
    cover:  "/images/projects/gender-classification-model-cover.png",
    images: [
      "/images/projects/gender-classification-model-cover.png",
    ],
  },

  // ── Proyecto 8: Normalización de entidades y matching por NIT ────────────
  {
    id: "entity-normalization-nit-matching",
    slug: "normalizacion-entidades-nit-matching",
    title: "Normalización de entidades y matching por NIT",
    category: "Data Engineering",
    year: 2025,
    status: "Proyecto aplicado",
    featured: false,
    confidentiality: "Información institucional anonimizada",
    shortDescription:
      "Proceso de limpieza, estandarización y matching para construir un maestro de entidades que permitiera unificar nombres, NIT y variaciones de escritura en bases de datos gubernamentales.",
    description:
      "Proyecto de calidad de datos enfocado en normalizar entidades a partir de nombres y NIT, construyendo un maestro de referencia capaz de conectar diferentes formas de escritura con una identidad institucional verificada.",
    context:
      "Las bases de datos gubernamentales utilizadas para análisis no estaban completamente estandarizadas ni verificadas. Una misma entidad podía aparecer con múltiples nombres, abreviaturas, errores de digitación, diferencias en caracteres, variaciones en razón social o inconsistencias en la identificación. Esto dificultaba el uso de variables como NIT y nombre de entidad para análisis confiables, especialmente cuando se requería cruzar información entre distintas plataformas o fuentes.",
    problem:
      "El principal problema era la falta de una estructura única y confiable para identificar entidades. Los nombres, identificaciones y variables descriptivas aparecían escritos de diferentes maneras en cada base de datos, lo que generaba duplicidad, errores de agregación, pérdida de trazabilidad y resultados estadísticos poco confiables. Sin un maestro de entidades, los análisis podían subestimar o sobreestimar información, afectar indicadores y limitar la toma de decisiones basada en datos.",
    solution:
      "Se construyó un maestro de entidades que permitía relacionar el nombre oficial de cada entidad con las diferentes formas en que podía aparecer en bases de datos no estandarizadas. Este maestro funcionaba como una tabla de referencia para procesos de matching, permitiendo identificar, homologar y consolidar entidades a partir de NIT, nombre oficial y variaciones textuales encontradas en distintas fuentes.",
    process:
      "Primero se recopilaron fuentes institucionales que contenían NIT y nombres oficiales de entidades. Luego se realizó un proceso de limpieza, normalización y estandarización textual, eliminando caracteres indebidos, acentos, signos, espacios innecesarios, diferencias de formato y variaciones irrelevantes en la escritura. Posteriormente se aplicaron reglas de aproximación por nombre, longitud de caracteres, similitud textual y validación cruzada con fuentes externas.\n\nUna vez consolidada la información, se construyó una tabla final que relacionaba el nombre oficial de la entidad, su NIT y las diferentes formas en que podía aparecer en bases de datos sucias o no estandarizadas. Finalmente, la información fue cargada en una base de datos SQL para ser utilizada en procesos de matching y análisis posteriores sobre distintas fuentes de información.",
    impact:
      "El proyecto permitió estandarizar alrededor de 25.000 entidades, mejorando la calidad y confiabilidad de análisis posteriores. El maestro de entidades permitió realizar cruces de información más precisos, reducir duplicidades, mejorar la agregación de indicadores y fortalecer la toma de decisiones basada en datos. Al contar con una referencia institucional más sólida, los análisis descriptivos y reportes posteriores tuvieron mayor valor, trazabilidad y consistencia.",
    tools: [
      "Python",
      "Pandas",
      "SQL",
      "SQL Server",
      "Power BI",
      "Limpieza de datos",
      "Normalización textual",
      "Matching",
      "Similaridad de nombres",
      "Fuentes institucionales",
      "Data Quality",
      "Data Engineering",
    ],
    metrics: [
      { label: "Área",    value: "Data Quality / Data Engineering" },
      { label: "Tipo",    value: "Maestro de entidades" },
      { label: "Escala",  value: "25.000 entidades estandarizadas" },
      { label: "Estado",  value: "Implementado" },
    ],
    visualHighlights: [
      "Maestro de entidades",
      "Normalización de NIT",
      "Limpieza de nombres institucionales",
      "Matching por nombre y número de identificación",
      "Homologación de entidades",
      "Integración con SQL",
      "Análisis más confiables",
      "Reducción de duplicidades",
      "Preparación de datos gubernamentales",
    ],
    cover:  "/images/projects/entity-normalization-nit-matching-cover.png",
    images: [
      "/images/projects/entity-normalization-nit-matching-cover.png",
    ],
  },

  // ── Proyecto 9: Dashboard de contratación pública — Alimentación ─────────
  {
    id: "public-contracting-food-dashboard",
    slug: "dashboard-contratacion-publica-alimentacion",
    title: "Dashboard de contratación pública para análisis de alimentación institucional",
    category: "Business Intelligence",
    year: 2025,
    status: "Proyecto aplicado con información pública",
    featured: true,
    confidentiality: "Información pública",
    shortDescription:
      "Dashboard construido con información pública de contratación estatal para analizar contratos asociados a alimentación institucional, proveedores, cuantías, cobertura territorial y comportamiento contractual.",
    description:
      "Proyecto de Business Intelligence y Machine Learning orientado a identificar, clasificar y visualizar contratos públicos asociados a alimentación institucional. La solución combinó procesamiento de lenguaje natural, clasificación automática de contratos, modelado de datos en Power BI, visualización geográfica y diseño de dashboard institucional.",
    context:
      "El proyecto fue desarrollado para analizar la contratación pública relacionada con alimentación institucional a partir de información disponible en plataformas públicas de contratación estatal. El objetivo era entender qué contratos estaban asociados a servicios o bienes de alimentación, cuáles eran sus cuantías, en qué zonas del país se ejecutaban, cuáles eran los principales proveedores y cómo se distribuía la contratación territorialmente.",
    problem:
      "El principal obstáculo fue que muchos contratos registrados en las plataformas públicas de contratación no mencionaban explícitamente palabras relacionadas con alimentos, alimentación o servicios alimentarios, aunque en la práctica sí correspondían a esta categoría. Esto hacía que una búsqueda directa por palabras clave fuera insuficiente y generara una visión incompleta del fenómeno. Además, la información requería ser estructurada, depurada, clasificada y convertida en un modelo analítico que permitiera explorar la contratación desde diferentes perspectivas.",
    solution:
      "Se construyó una solución en dos capas. Primero, se desarrolló un algoritmo de Machine Learning en Python para clasificar contratos públicos y determinar cuáles correspondían a alimentación institucional y cuáles no. Para esto se utilizó una muestra balanceada de contratos positivos y negativos, permitiendo entrenar un modelo capaz de identificar patrones textuales más allá de búsquedas exactas por palabras clave. Posteriormente, los contratos clasificados fueron integrados en Power BI para construir un dashboard interactivo, visualmente atractivo, fácil de navegar y orientado a la toma de decisiones.",
    process:
      "El proceso inició con la recopilación y depuración de información pública de contratación estatal. Luego se construyó una muestra balanceada con aproximadamente 1.000 contratos positivos y 1.000 contratos negativos, diferenciando contratos relacionados con alimentación de contratos no relacionados. A partir de esta base se aplicaron técnicas de limpieza textual, preparación de datos y entrenamiento de modelos de clasificación con Python.\n\nEl modelo permitió identificar contratos de alimentación dentro de la contratación estatal, obteniendo aproximadamente 10.000 contratos clasificados dentro de esta categoría. Posteriormente, se diseñó desde cero un modelo de datos en Power BI, organizando dimensiones, hechos, relaciones, medidas DAX, filtros y navegación interna. También se incorporó información geográfica precisa mediante mapas basados en archivos .json, permitiendo analizar la distribución territorial de los contratos.\n\nEl dashboard fue construido aplicando buenas prácticas de visualización, navegación integrada, jerarquía visual, diseño alineado a manual de marca y una estructura clara para que los usuarios pudieran explorar la información de forma intuitiva.",
    impact:
      "El proyecto permitió transformar información pública dispersa y difícil de analizar en una herramienta visual clara, navegable y orientada a decisiones. La solución facilitó la identificación de contratos relacionados con alimentación institucional, el análisis de cuantías, proveedores principales, zonas de cobertura y distribución territorial. Además, el dashboard se convirtió en una referencia visual y metodológica dentro de la organización, ya que a partir de este tablero se desarrollaron otros dashboards con un estilo similar, alineados a buenas prácticas de diseño, eficiencia analítica y manual de marca.",
    tools: [
      "Power BI",
      "Python",
      "Pandas",
      "Scikit-learn",
      "NLP",
      "Machine Learning",
      "Clasificación de texto",
      "DAX",
      "Power Query",
      "Mapas JSON",
      "Modelado de datos",
      "Visualización geográfica",
      "Contratación pública",
      "Data Cleaning",
      "Data Storytelling",
    ],
    metrics: [
      { label: "Área",                  value: "Contratación pública / Alimentación institucional" },
      { label: "Tipo",                  value: "Dashboard analítico con ML" },
      { label: "Base de entrenamiento", value: "1.000 contratos positivos y 1.000 negativos" },
      { label: "Resultado",             value: "~10.000 contratos clasificados" },
    ],
    visualHighlights: [
      "Clasificación automática de contratos públicos",
      "Análisis de contratación de alimentación institucional",
      "Visualización de cuantías contratadas",
      "Identificación de principales proveedores",
      "Análisis territorial por zonas",
      "Mapas geográficos con archivos JSON",
      "Navegación interna en Power BI",
      "Modelo de datos construido desde cero",
      "Diseño alineado a manual de marca",
      "Dashboard estándar para nuevos tableros institucionales",
    ],
    cover:  "/images/projects/public-contracting-food-dashboard-cover.png",
    images: [
      "/images/projects/public-contracting-food-dashboard-cover.png",
      "/images/projects/public-contracting-food-dashboard-01.png",
      "/images/projects/public-contracting-food-dashboard-02.png",
      "/images/projects/public-contracting-food-dashboard-03.png",
      "/images/projects/public-contracting-food-dashboard-04.png",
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
  "Data Engineering",
  "Ingeniería",
  "Web / Digital Products",
] as const;

export type ProjectFilter = (typeof projectCategories)[number];
