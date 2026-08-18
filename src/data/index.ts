/**
 * Punto único para obtener los datos del sitio en el idioma activo.
 * Uso: const { experiences, projects } = getData(useLocale());
 */
import type { Locale } from "@/i18n/routing";

import { profile as profileEs } from "./es/profile";
import { skillGroups as skillGroupsEs, toolbelt as toolbeltEs } from "./es/skills";
import { experiences as experiencesEs } from "./es/experiences";
import { services as servicesEs } from "./es/services";
import { projects as projectsEs, projectCategories as projectCategoriesEs } from "./es/projects";
import { education as educationEs, certifications as certificationsEs, achievements as achievementsEs } from "./es/education";
import { journalEntries as journalEntriesEs, journalCategories as journalCategoriesEs } from "./es/journal";

import { profile as profileEn } from "./en/profile";
import { skillGroups as skillGroupsEn, toolbelt as toolbeltEn } from "./en/skills";
import { experiences as experiencesEn } from "./en/experiences";
import { services as servicesEn } from "./en/services";
import { projects as projectsEn, projectCategories as projectCategoriesEn } from "./en/projects";
import { education as educationEn, certifications as certificationsEn, achievements as achievementsEn } from "./en/education";
import { journalEntries as journalEntriesEn, journalCategories as journalCategoriesEn } from "./en/journal";

const dataByLocale = {
  es: {
    profile: profileEs,
    skillGroups: skillGroupsEs,
    toolbelt: toolbeltEs,
    experiences: experiencesEs,
    services: servicesEs,
    projects: projectsEs,
    projectCategories: projectCategoriesEs,
    education: educationEs,
    certifications: certificationsEs,
    achievements: achievementsEs,
    journalEntries: journalEntriesEs,
    journalCategories: journalCategoriesEs,
  },
  en: {
    profile: profileEn,
    skillGroups: skillGroupsEn,
    toolbelt: toolbeltEn,
    experiences: experiencesEn,
    services: servicesEn,
    projects: projectsEn,
    projectCategories: projectCategoriesEn,
    education: educationEn,
    certifications: certificationsEn,
    achievements: achievementsEn,
    journalEntries: journalEntriesEn,
    journalCategories: journalCategoriesEn,
  },
} satisfies Record<Locale, unknown>;

export function getData(locale: Locale) {
  return dataByLocale[locale];
}

export type { Profile, SkillGroup, Experience, Service, Project, ProjectCategory, ProjectMetric, Education, Certification, Achievement, JournalEntry, JournalCategory } from "./types";
