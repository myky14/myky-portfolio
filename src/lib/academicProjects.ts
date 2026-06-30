import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../i18n/config';

export type AcademicProjectEntry = CollectionEntry<'academicProjects'>;

function validateAcademicProjects(projects: AcademicProjectEntry[]): void {
  const seen = new Map<string, string>();

  for (const project of projects) {
    const key = `${project.data.language}:${project.data.project_id}`;
    const existingId = seen.get(key);
    if (existingId) {
      throw new Error(
        `Duplicate academic project_id "${project.data.project_id}" found in "${existingId}" and "${project.id}". ` +
        `Academic project IDs must be unique within language "${project.data.language}".`,
      );
    }
    seen.set(key, project.id);
  }

  const ids = new Map<string, Set<Locale>>();
  for (const project of projects) {
    const present = ids.get(project.data.project_id) ?? new Set<Locale>();
    present.add(project.data.language);
    ids.set(project.data.project_id, present);
  }

  for (const [projectId, present] of ids) {
    for (const locale of ['en', 'vi'] as const) {
      if (!present.has(locale)) console.warn(`[academicProjects] Project "${projectId}" is missing its "${locale}" translation.`);
    }
  }
}

async function getValidatedAcademicProjects(): Promise<AcademicProjectEntry[]> {
  const projects = await getCollection('academicProjects');
  validateAcademicProjects(projects);
  return projects;
}

export async function getAcademicProjects(locale: Locale): Promise<AcademicProjectEntry[]> {
  return (await getValidatedAcademicProjects())
    .filter((project) => project.data.language === locale)
    .sort((a, b) => a.data.order - b.data.order);
}
