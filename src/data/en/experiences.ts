import type { Experience } from "../types";

export const experiences: Experience[] = [
  {
    id: "data-product-lead",
    role: "Data & Product Lead",
    company: "Independent Consultant",
    period: "July 2026 — Present",
    current: true,
    summary:
      "Leading discovery, functional structuring and the analytics layer of a custom ERP for a private company in El Salvador, remotely.",
    achievements: [
      "Leading discovery, client communication, project structuring, backlog and functional definition for a custom ERP.",
      "Designing functional modules, the analytics layer and management dashboards to monitor bids, budgets, costs, revenue, resources and project progress.",
      "Contributing to the data architecture with PostgreSQL and a Python backend.",
      "Using generative AI and prompt engineering for requirements analysis, planning, prototyping, documentation and development support.",
    ],
    tools: ["PostgreSQL", "Python", "Power BI", "Generative AI", "Product Management"],
    highlights: ["ERP", "Analytics", "PostgreSQL", "Python", "AI", "Product"],
  },
  {
    id: "bi-consultant",
    role: "BI Consultant",
    company: "Independent Consultant",
    period: "January 2026 — June 2026",
    summary:
      "Built two operational Power BI dashboards for an international airline, monitoring close to 58,000 people.",
    achievements: [
      "Built two operational dashboards in Power BI for an international airline, monitoring close to 58,000 people across instructors, historically trained staff and pending trainees.",
      "Integrated data from Excel, SharePoint, Smartsheet and manual records, structuring data models, DAX measures and training, availability and compliance indicators.",
      "The solution cut consolidation time by roughly 70%, enabled up to seven daily refreshes, and became part of the operational team's regular workflow.",
    ],
    tools: ["Power BI", "DAX", "Power Query", "SharePoint", "Smartsheet"],
    highlights: ["Power BI", "DAX", "Power Query", "SharePoint", "Smartsheet"],
  },
  {
    id: "ancp",
    role: "Data Scientist",
    company: "Agencia Nacional de Contratación Pública",
    period: "May 2024 — December 2025",
    summary:
      "Analyzed large volumes of public procurement data and built classification, clustering and similarity solutions to structure unorganized information.",
    achievements: [
      "Analyzed large volumes of public procurement data and built classification, clustering and similarity solutions to structure unorganized information.",
      "Built a hybrid NLP, rules-based and text-similarity solution to work with roughly 12 million records.",
      "Automated processes in Python and SQL, cutting a critical workflow from about five hours to forty minutes.",
      "Integrated model outputs with Power BI and geo-referenced analysis to generate indicators and support institutional decision-making.",
    ],
    tools: ["Python", "SQL", "NLP", "Machine Learning", "Power BI"],
    highlights: ["Python", "SQL", "NLP", "Machine Learning", "Power BI"],
  },
  {
    id: "safenetsys",
    role: "Project Lead · Data & Product",
    company: "SAFENETSYS S.A.",
    period: "January 2025 — November 2025",
    summary:
      "Requirements discovery, functional architecture and data model for a modular ERP, with integrations and dashboards for leadership.",
    achievements: [
      "Ran requirements discovery and designed the functional architecture and data model for a modular ERP: bids, purchasing, employees, users and change auditing.",
      "Designed integrations (external APIs, scheduled sync, email connection) and tracking dashboards for leadership.",
      "The client operated in the energy sector; the challenge was centralizing and structuring their operation, not an energy-engineering problem.",
    ],
    tools: ["Python", "REST API", "Relational databases", "Data Modeling", "BI"],
    highlights: ["ERP", "Data Model", "APIs", "Dashboards", "Product"],
  },
  {
    id: "cosenit",
    role: "Natural Gas Market Analyst",
    company: "COSENIT S.A.",
    period: "March 2022 — April 2024",
    summary:
      "Market analytics, Python automation and Power BI monitoring for the Colombian natural gas market.",
    achievements: [
      "Analyzed large volumes of production, reserves, demand, infrastructure and hydrology data to support market decisions and planning.",
      "Built automated pipelines with Python and web scraping to replace manual Excel processes.",
      "Implemented visualization and monitoring in Power BI for systematic tracking of critical market variables in the Colombian natural gas market.",
      "This role gave me direct exposure to the energy sector and how it operates — the foundation of my current domain knowledge.",
    ],
    tools: ["Python (pandas, requests, bs4)", "Power BI", "Automation", "Data QA"],
    highlights: ["Python", "Power BI", "Automation", "Market Analytics"],
  },
];
