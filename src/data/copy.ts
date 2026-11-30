import { copyEs, type LocaleCopy } from './copy.es';
import { copyCa } from './copy.ca';

export type Locale = 'es' | 'ca';

export const locales: Locale[] = ['es', 'ca'];
export const defaultLocale: Locale = 'es';

export function isValidLocale(value: string): value is Locale {
  return value === 'es' || value === 'ca';
}

export function getCopy(locale: Locale): LocaleCopy {
  return locale === 'ca' ? copyCa : copyEs;
}

/**
 * Returns the clean public path for a given locale:
 * - Spanish ('es', default): root paths ('/', '/carta', '/#ubicacion', '/aviso-legal')
 * - Catalan ('ca'): '/ca' prefixed paths ('/ca', '/ca/carta', '/ca#ubicacion', '/ca/aviso-legal')
 */
export function localePath(locale: Locale, subpath = ''): string {
  if (!subpath || subpath === '/') {
    return locale === 'ca' ? '/ca' : '/';
  }
  if (subpath.startsWith('#')) {
    return locale === 'ca' ? `/ca${subpath}` : `/${subpath}`;
  }
  const normalized = subpath.startsWith('/') ? subpath : `/${subpath}`;
  return locale === 'ca' ? `/ca${normalized}` : normalized;
}

/**
 * Returns the full canonical URL for a given locale and subpath.
 */
export function localeUrl(siteUrl: string, locale: Locale, subpath = ''): string {
  const base = siteUrl.replace(/\/$/, '');
  const path = localePath(locale, subpath);
  return path === '/' ? base : `${base}${path}`;
}
