import { getCollection, type CollectionEntry } from 'astro:content';
import { getLocalizedPath, type Locale } from '../i18n/config';

export type ProjectEntry = CollectionEntry<'projects'>;
export type ProjectVisualType = 'retail' | 'operations' | 'retention';

const expectedProjectIds = [
  'ledger-automation',
  'bi-data-model',
  'credit-score-classification',
  'bestprice-flight-booking',
  'bigdata-hadoop-spark',
] as const;
const featuredProjectId = 'ledger-automation';

function validateProjectTranslations(projects: ProjectEntry[]): void {
  const seen = new Map<string, string>();
  const ordersByLanguage = new Map<Locale, Map<number, string>>();

  for (const project of projects) {
    const key = `${project.data.language}:${project.data.project_id}`;
    const existingId = seen.get(key);
    if (existingId) {
      throw new Error(
        `Duplicate project_id "${project.data.project_id}" found in "${existingId}" and "${project.id}". ` +
        `Project IDs must be unique within language "${project.data.language}".`,
      );
    }
    seen.set(key, project.id);

    const orders = ordersByLanguage.get(project.data.language) ?? new Map<number, string>();
    const existingOrderId = orders.get(project.data.order);
    if (existingOrderId) {
      throw new Error(
        `[projects] Duplicate order "${project.data.order}" found in "${existingOrderId}" and "${project.id}" for language "${project.data.language}".`,
      );
    }
    orders.set(project.data.order, project.id);
    ordersByLanguage.set(project.data.language, orders);
  }

  const ids = new Map<string, Set<Locale>>();
  for (const project of projects) {
    const present = ids.get(project.data.project_id) ?? new Set<Locale>();
    present.add(project.data.language);
    ids.set(project.data.project_id, present);
  }

  if (ids.size !== expectedProjectIds.length) {
    throw new Error(`[projects] Expected exactly ${expectedProjectIds.length} main project IDs, found ${ids.size}.`);
  }

  for (const expectedId of expectedProjectIds) {
    if (!ids.has(expectedId)) throw new Error(`[projects] Missing required main project "${expectedId}".`);
  }

  for (const projectId of ids.keys()) {
    if (!expectedProjectIds.includes(projectId as (typeof expectedProjectIds)[number])) {
      throw new Error(`[projects] Unexpected main project "${projectId}". Update expectedProjectIds if this is intentional.`);
    }
  }

  for (const [projectId, present] of ids) {
    for (const locale of ['en', 'vi'] as const) {
      if (!present.has(locale)) {
        throw new Error(`[projects] Project "${projectId}" is missing its "${locale}" translation.`);
      }
    }
  }

  for (const projectId of ids.keys()) {
    const pair = projects.filter((project) => project.data.project_id === projectId);
    if (pair.length !== 2) continue;
    const [first, second] = pair;
    const sharedFields = ['order', 'tier'] as const;
    for (const field of sharedFields) {
      if (first.data[field] !== second.data[field]) {
        throw new Error(`Project "${projectId}" must use the same "${field}" in every language.`);
      }
    }

    const expectedTier = projectId === featuredProjectId ? 'featured' : 'pillar';
    if (first.data.tier !== expectedTier || second.data.tier !== expectedTier) {
      throw new Error(`Project "${projectId}" must use tier "${expectedTier}" in every language.`);
    }
  }
}

async function getValidatedProjects(): Promise<ProjectEntry[]> {
  const projects = await getCollection('projects');
  validateProjectTranslations(projects);
  return projects;
}

export async function getProjects(locale: Locale): Promise<ProjectEntry[]> {
  return (await getValidatedProjects()).filter((project) => project.data.language === locale).sort((a, b) => a.data.order - b.data.order);
}

export async function getFeaturedProjects(locale: Locale): Promise<ProjectEntry[]> {
  return (await getProjects(locale)).filter((project) => project.data.tier === 'featured');
}

export async function getProjectById(locale: Locale, projectId: string): Promise<ProjectEntry | undefined> {
  return (await getProjects(locale)).find((project) => project.data.project_id === projectId);
}

export async function getAdjacentProjects(locale: Locale, projectId: string) {
  const projects = await getProjects(locale);
  const index = projects.findIndex((project) => project.data.project_id === projectId);
  return { previous: index > 0 ? projects[index - 1] : null, next: index >= 0 ? projects[index + 1] ?? null : null };
}

export function getLocalizedProjectPath(locale: Locale, projectId: string): string {
  return getLocalizedPath(`/projects/${projectId}`, locale);
}

export function getProjectVisualType(project: ProjectEntry): ProjectVisualType {
  const visuals: ProjectVisualType[] = ['retail', 'operations', 'retention'];
  return visuals[(project.data.order - 1) % visuals.length];
}

export const getAllProjects = getProjects;
