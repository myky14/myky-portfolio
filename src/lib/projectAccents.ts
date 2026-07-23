export const PROJECT_ACCENTS = [
  'pink',
  'yellow',
  'green',
  'blue',
  'purple',
  'red',
] as const;

export type ProjectAccent = (typeof PROJECT_ACCENTS)[number];

export function getProjectAccent(
  projectId: string,
  orderedProjectIds: readonly string[],
): ProjectAccent {
  const index = orderedProjectIds.indexOf(projectId);
  return PROJECT_ACCENTS[(index < 0 ? 0 : index) % PROJECT_ACCENTS.length];
}
