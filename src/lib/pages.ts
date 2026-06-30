import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../i18n/config';

export type PageEntry = CollectionEntry<'pages'>;
export type HomeContent = PageEntry['data'];

export async function getHomeContent(locale: Locale): Promise<HomeContent> {
  const pages = await getCollection('pages');
  const home = pages.find((page) => page.data.page_id === 'home' && page.data.language === locale);

  if (!home) {
    const availablePages = pages
      .map((page) => `${page.data.page_id}/${page.data.language} (id: ${page.id})`)
      .sort()
      .join(', ');

    throw new Error(
      `[pages] Missing home page content for locale "${locale}". Available pages: ${availablePages || 'none'}.`,
    );
  }

  return home.data;
}
