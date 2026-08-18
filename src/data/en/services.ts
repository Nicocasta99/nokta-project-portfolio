import type { Service } from "../types";

export const services: Service[] = [
  {
    id: "bi-analytics",
    index: "01",
    title: "Business Intelligence & Analytics",
    description:
      "I design Business Intelligence solutions that connect sources, data models and KPIs into clear dashboards for operational teams and leadership.",
    benefits: [
      "Near real-time visibility into your metrics",
      "Reliable, maintainable data models",
      "Real adoption within teams",
    ],
    deliverables: ["Data model and DAX measures", "Executive and operational dashboard", "Documentation and report governance"],
    cta: "Let's talk about your data",
  },
  {
    id: "data-science-ml",
    index: "02",
    title: "Data Science & Machine Learning",
    description:
      "I build models and advanced analysis to solve classification, prediction, segmentation and information-processing problems.",
    benefits: [
      "Validated, explainable models",
      "Prediction on key business variables",
      "Deployed, usable solutions — not just notebooks",
    ],
    deliverables: ["Trained and evaluated model", "Exploratory and results analysis", "Deployed microservice or prototype"],
    cta: "Let's see what your data can predict",
  },
  {
    id: "data-automation",
    index: "03",
    title: "Data Automation & Integration",
    description:
      "I automate repetitive processes and integrate multiple sources to build data pipelines that are faster, reproducible and reliable.",
    benefits: [
      "Auditable, repeatable processes",
      "Significant reduction in execution time",
      "Fewer human errors and less manual work",
    ],
    deliverables: ["Automated pipeline or flow (Python / Power Automate)", "Task scheduling", "Maintenance guide"],
    cta: "Let's automate the repetitive stuff",
  },
  {
    id: "data-products-ai",
    index: "04",
    title: "Data Products & AI Solutions",
    description:
      "I design tools, custom ERPs and products that turn models, data and artificial intelligence into solutions people and organizations can actually use.",
    benefits: [
      "Centralized, traceable data",
      "Integration with existing APIs and tools",
      "AI-assisted workflows",
    ],
    deliverables: ["Deployed application or module", "Integrations (APIs, email, databases)", "Dashboards for leadership"],
    cta: "Let's build your data product",
  },
];
