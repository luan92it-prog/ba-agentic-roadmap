export const language = new URLSearchParams(location.search).get('lang') === 'vi' ? 'vi' : 'en';
export const vietnamese = language === 'vi';

export function detailUrl(id) {
  const query = new URLSearchParams({ id });
  if (vietnamese) query.set('lang', 'vi');
  return `./detail.html?${query}`;
}

export function localizeLinks() {
  document.documentElement.lang = language;
  for (const link of document.querySelectorAll('a[href]')) {
    if (link.hasAttribute('data-site-language')) {
      const next = vietnamese ? 'en' : 'vi';
      const url = new URL(location.href);
      if (next === 'vi') url.searchParams.set('lang', 'vi');
      else url.searchParams.delete('lang');
      link.href = url.href;
      link.lang = next;
      link.hreflang = next;
      const label = next === 'vi' ? 'Tiếng Việt' : 'English';
      link.textContent = link.dataset.siteLanguage === 'short' ? next.toUpperCase() : label;
      link.setAttribute('aria-label', label);
      continue;
    }
    if (!vietnamese) continue;
    const target = link.getAttribute('href');
    if (!/^\.\/(?:detail|index)\.html(?:[?#]|$)/.test(target)) continue;
    const url = new URL(target, location.href);
    url.searchParams.set('lang', 'vi');
    link.href = url.href;
  }
}
