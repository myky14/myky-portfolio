import type { CollectionEntry } from 'astro:content';
import { existsSync } from 'node:fs';
import type { Locale } from '../i18n/config';
import { getLocalizedPath } from '../i18n/config';

export const siteUrl = 'https://myky-portfolio.vercel.app';
export const defaultSeoImage = existsSync(new URL('../../public/og-image.png', import.meta.url)) ? '/og-image.png' : '/favicon.svg';
export const siteName = 'Ky Nguyen Portfolio';

type SeoInput = {
  image?: string;
  keywords?: string[];
};

export function absoluteUrl(pathOrUrl: string, base: URL | string = siteUrl) {
  return new URL(pathOrUrl, base).toString();
}

export function getCanonicalUrl(pathname: string, base: URL | string = siteUrl) {
  return absoluteUrl(pathname, base);
}

export function getAlternateUrls(pathname: string, locale: Locale, alternatePath?: string, base: URL | string = siteUrl) {
  const otherLocale: Locale = locale === 'en' ? 'vi' : 'en';
  const otherPath = alternatePath ?? getLocalizedPath(pathname, otherLocale);

  return {
    en: absoluteUrl(locale === 'en' ? pathname : otherPath, base),
    vi: absoluteUrl(locale === 'vi' ? pathname : otherPath, base),
    default: absoluteUrl(locale === 'en' ? pathname : otherPath, base),
  };
}

export function resolveSeoImage(seo?: SeoInput, base: URL | string = siteUrl) {
  return absoluteUrl(seo?.image ?? defaultSeoImage, base);
}

export function getProjectSeo(project: CollectionEntry<'projects'>, displayName: string) {
  return {
    title: project.data.seo?.title ?? `${project.data.title} — ${displayName}`,
    description: project.data.seo?.description ?? project.data.subtitle,
    image: project.data.seo?.image,
    keywords: project.data.seo?.keywords,
  };
}

export function getHomeSeo(home: CollectionEntry<'pages'>['data'], fallbackTitle: string, fallbackDescription: string) {
  return {
    title: home.seo?.title ?? fallbackTitle,
    description: home.seo?.description ?? fallbackDescription,
    image: home.seo?.image,
    keywords: home.seo?.keywords,
  };
}
