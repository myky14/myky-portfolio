import { getCollection, type CollectionEntry } from 'astro:content';
import { getLocalizedPath, type Locale } from '../i18n/config';
import { getProjectAccent, type ProjectAccent } from './projectAccents';

export type ProjectEntry = CollectionEntry<'projects'>;
export type ProjectVisualType = 'retail' | 'operations' | 'retention';

const featuredProjectId = 'logistics-service-performance-analytics';

function validateProjectTranslations(projects: ProjectEntry[]): void {
  const seen = new Map<string, string>();
  const ordersByLanguageAndTier = new Map<string, Map<number, string>>();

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

    const orderKey = `${project.data.language}:${project.data.tier}`;
    const orders = ordersByLanguageAndTier.get(orderKey) ?? new Map<number, string>();
    const existingOrderId = orders.get(project.data.order);
    if (existingOrderId) {
      throw new Error(
        `[projects] Duplicate order "${project.data.order}" found in "${existingOrderId}" and "${project.id}" for language "${project.data.language}" and tier "${project.data.tier}".`,
      );
    }
    orders.set(project.data.order, project.id);
    ordersByLanguageAndTier.set(orderKey, orders);
  }

  const ids = new Map<string, Set<Locale>>();
  for (const project of projects) {
    const present = ids.get(project.data.project_id) ?? new Set<Locale>();
    present.add(project.data.language);
    ids.set(project.data.project_id, present);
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

    if (projectId === featuredProjectId && (first.data.tier !== 'featured' || second.data.tier !== 'featured')) {
      throw new Error(`Project "${featuredProjectId}" must use tier "featured" in every language.`);
    }
  }

  const featured = projects.filter((project) => project.data.tier === 'featured');
  if (featured.length !== 2 || featured.some((project) => project.data.project_id !== featuredProjectId)) {
    throw new Error(`[projects] "${featuredProjectId}" must be the only featured project.`);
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

export async function getPrimaryProjects(locale: Locale): Promise<ProjectEntry[]> {
  return (await getProjects(locale)).filter((project) => project.data.tier === 'featured' || project.data.tier === 'pillar');
}

export async function getMoreProjects(locale: Locale): Promise<ProjectEntry[]> {
  return (await getProjects(locale)).filter((project) => project.data.tier === 'more');
}

export async function getCanonicalProjectIds(locale: Locale): Promise<string[]> {
  const projects = await getProjects(locale);
  const primary = projects.filter((project) => project.data.tier === 'featured' || project.data.tier === 'pillar');
  const more = projects.filter((project) => project.data.tier === 'more');
  return [...primary, ...more].map((project) => project.data.project_id);
}

export async function getProjectAccentFor(locale: Locale, projectId: string): Promise<ProjectAccent> {
  return getProjectAccent(projectId, await getCanonicalProjectIds(locale));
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
  const visualIndex = ((project.data.order - 1) % visuals.length + visuals.length) % visuals.length;
  return visuals[visualIndex];
}
