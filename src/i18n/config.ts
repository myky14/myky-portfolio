import { en } from './en';
import { vi } from './vi';

export const locales = ['en', 'vi'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

const translations = { en, vi } as const;

export function getLocaleFromUrl(url: URL | string): Locale {
  const pathname = url instanceof URL ? url.pathname : url;
  return pathname === '/vi' || pathname.startsWith('/vi/') ? 'vi' : defaultLocale;
}

export function getTranslations(locale: Locale) {
  return translations[locale];
}

export function getLocalizedPath(path: string, locale: Locale): string {
  const normalized = `/${path}`.replace(/\/{2,}/g, '/').replace(/^\/vi(?=\/|$)/, '') || '/';
  return locale === defaultLocale ? normalized : normalized === '/' ? '/vi' : `/vi${normalized}`;
}
