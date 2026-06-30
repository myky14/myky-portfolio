import type { CollectionEntry } from 'astro:content';

type ProjectHeading = { depth: number; slug: string; text: string };

const supplementaryDividerPattern = /<hr\s*\/?>/i;
const headingIdPattern = /<h[23][^>]*\sid="([^"]+)"/g;

function getHeadingIds(html: string): Set<string> {
  return new Set([...html.matchAll(headingIdPattern)].map((match) => match[1]));
}

export function splitProjectContent(project: CollectionEntry<'projects'>, headings: ProjectHeading[]) {
  const html = project.rendered?.html ?? '';
  const [contentHtml = html, ...supplementaryParts] = html.split(supplementaryDividerPattern);
  const supplementaryHtml = supplementaryParts.join('<hr />').trim();

  if (!supplementaryHtml) return { contentHtml, supplementaryHtml, headings };

  const contentHeadingIds = getHeadingIds(contentHtml);
  const contentHeadings = headings.filter((heading) => contentHeadingIds.has(heading.slug));

  return { contentHtml, supplementaryHtml, headings: contentHeadings };
}
