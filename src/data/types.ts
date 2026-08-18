/**
 * TIPOS COMPARTIDOS.
 * Usados por los archivos de datos en /src/data/es y /src/data/en,
 * que deben tener exactamente la misma forma en ambos idiomas.
 */

export type ProfileLink = {
  label: string;
  href: string;
  handle: string;
};

export type Profile = {
  brand: string;
  owner: string;
  fullName: string;
  role: string;
  roles: string[];
  tagline: string;
  location: string;
  email: string;
  phone: string;
  summaryShort: string;
  summaryLong: string;
  summaryEngineeringNote: string;
  stack: string[];
  languages: { name: string; level: string; value: number }[];
  links: ProfileLink[];
  cvPath: string;
};

export type SkillGroup = {
  id: string;
  title: string;
  caption: string;
  items: string[];
};

export type Experience = {
  id: string;
  role: string;
  company: string;
  period: string;
  current?: boolean;
  summary: string;
  achievements: string[];
  tools: string[];
  highlights?: string[];
};

export type Service = {
  id: string;
  index: string;
  title: string;
  description: string;
  benefits: string[];
  deliverables: string[];
  cta: string;
};

export type ProjectCategory =
  | "Business Intelligence"
  | "Automatización"
  | "Automation"
  | "Data Science"
  | "Data Engineering"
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
  domainTag?: string;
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

export type Education = {
  id: string;
  degree: string;
  institution: string;
  period: string;
  project?: string;
  highlights: string[];
};

export type Certification = {
  title: string;
  institution: string;
  year: string;
  detail: string;
};

export type Achievement = {
  place: string;
  title: string;
  detail: string;
};

export type JournalCategory =
  | "Lifestyle"
  | "Música"
  | "Music"
  | "Fotografía"
  | "Photography"
  | "Viajes"
  | "Travel"
  | "Entrenamiento"
  | "Training"
  | "Reflexiones"
  | "Reflections"
  | "Experiencias"
  | "Experiences";

export type JournalEntry = {
  id: string;
  category: JournalCategory;
  title: string;
  excerpt: string;
  date: string;
  image: string | null;
  featured?: boolean;
};
