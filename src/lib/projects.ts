import { getCollection, type CollectionEntry } from 'astro:content';

export type ProjectEntry = CollectionEntry<'projects'>;

function assertUniqueProjectSlugs(projects: ProjectEntry[]): void {
  const seen = new Map<string, string>();

  for (const project of projects) {
    const existingId = seen.get(project.data.slug);
    if (existingId) {
      throw new Error(
        `Duplicate project slug "${project.data.slug}" found in "${existingId}" and "${project.id}". ` +
        'Every project frontmatter slug must be unique.',
      );
    }
    seen.set(project.data.slug, project.id);
  }
}

export async function getProjects(): Promise<ProjectEntry[]> {
  const projects = await getCollection('projects');
  assertUniqueProjectSlugs(projects);
  return projects.sort((a, b) => a.data.order - b.data.order);
}

export async function getFeaturedProjects(): Promise<ProjectEntry[]> {
  return (await getProjects()).filter((project) => project.data.featured);
}
