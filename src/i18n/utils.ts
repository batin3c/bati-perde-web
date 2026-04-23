import { ui, defaultLang, routes, type Lang, type UIKey } from './ui';

export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split('/');
  if (first === 'en') return 'en';
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

export function useRoutes(lang: Lang) {
  return routes[lang];
}

export function switchLangUrl(currentUrl: URL, target: Lang): string {
  const path = currentUrl.pathname;
  if (target === 'en') {
    if (path.startsWith('/en')) return path;
    const trToEn: Record<string, string> = {
      '/': '/en/',
      '/urunler': '/en/products',
      '/urunler/': '/en/products',
      '/hakkimizda': '/en/about',
      '/hakkimizda/': '/en/about',
      '/iletisim': '/en/contact',
      '/iletisim/': '/en/contact',
    };
    return trToEn[path] ?? '/en/';
  }
  const enToTr: Record<string, string> = {
    '/en': '/',
    '/en/': '/',
    '/en/products': '/urunler',
    '/en/products/': '/urunler',
    '/en/about': '/hakkimizda',
    '/en/about/': '/hakkimizda',
    '/en/contact': '/iletisim',
    '/en/contact/': '/iletisim',
  };
  return enToTr[path] ?? '/';
}
