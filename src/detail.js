import { offeringsGroups } from './datum-offerings.js';
import { companyGroups } from './datum-company.js';
import { homeGroup } from './datum-home.js';
import { datumArticles } from './datum-articles.js';
import { companyArticles } from './datum-company-articles.js';
import { datumBrand } from './datum-brand.js';
import { detailUrl, language, localizeLinks, vietnamese } from './site-locale.js';

const labels = vietnamese ? {
  home: 'Trang chủ',
  breadcrumb: 'Đường dẫn trang',
  source: 'Xem trang chính thức',
  newTab: 'mở trong thẻ mới',
  contents: 'Nội dung trang',
  related: 'Nội dung liên quan',
  missing: 'Không tìm thấy trang',
  returnHome: 'Trở về Datum Consulting',
  skip: 'Đến nội dung chính',
  footer: 'Điều hướng cuối trang',
  privacy: 'Chính sách bảo mật',
  terms: 'Điều khoản sử dụng',
  contact: 'Liên hệ',
} : {
  home: 'Home',
  breadcrumb: 'Breadcrumb',
  source: 'View official page',
  newTab: 'opens in a new tab',
  contents: 'On this page',
  related: 'Related content',
  missing: 'Page not found',
  returnHome: 'Return to Datum Consulting',
};

const vietnameseGroups = {
  services: 'Dịch vụ',
  solutions: 'Giải pháp',
  industries: 'Ngành',
  stories: 'Dự án thành công',
  about: 'Về chúng tôi',
  team: 'Đội ngũ',
  contact: 'Liên hệ',
  policy: 'Chính sách website',
};

const groups = [...offeringsGroups, ...companyGroups, homeGroup];
const entries = new Map(groups.flatMap(group =>
  group.items.map(item => [item.id, { group, item }])
));
const destinations = {
  services: '#services',
  solutions: '#solutions',
  industries: '#industries',
  stories: '#stories',
  about: '#about',
  team: '#about',
  contact: '#contact',
  policy: '#about',
  'company-profile': '',
};
const articleGroups = {
  'datum-home': 'company-profile',
  'our-team': 'team',
  'contact-us': 'contact',
  'privacy-statement': 'policy',
  'terms-of-use': 'policy',
  'success-story-2': 'stories',
};

function element(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value) node.textContent = value;
  return node;
}

function link(text, href, className) {
  const node = element('a', className, text);
  node.href = href;
  return node;
}

function officialUrl(url) {
  try {
    const source = new URL(url);
    return source.protocol === 'https:' && ['datumhq.com', 'www.datumhq.com'].includes(source.hostname) ? source : null;
  } catch {
    return null;
  }
}

function sourceLink(url) {
  const source = officialUrl(url);
  if (!source) return null;
  const node = link(labels.source, source.href, 'detail-source');
  node.target = '_blank';
  node.rel = 'noopener';
  node.setAttribute('aria-label', `${labels.source} (${labels.newTab})`);
  return node;
}

function urlKey(url) {
  return url.pathname.replace(/\/$/, '');
}

function publicationLink(item, byPath) {
  if (typeof item.label !== 'string') return null;
  try {
    const url = new URL(item.url);
    if (!['https:', 'mailto:', 'tel:'].includes(url.protocol)) return null;
    const slug = officialUrl(url.href) && !url.search && !url.hash && byPath.get(urlKey(url));
    const href = slug ? detailUrl(slug) : url.href;
    return link(item.label, href);
  } catch {
    return null;
  }
}

function localImage(path) {
  if (typeof path !== 'string' || !/^\.\/assets\/datum\/[\w.-]+$/.test(path)) return null;
  return path;
}

function formatBreadcrumb(group, title, articleLanguage) {
  const nav = element('nav', 'detail-breadcrumb');
  nav.setAttribute('aria-label', labels.breadcrumb);
  const list = element('ol');
  const home = element('li');
  home.append(link(labels.home, './index.html'));
  list.append(home);

  if (group && destinations[group.id]) {
    const category = element('li');
    const label = vietnamese ? vietnameseGroups[group.id] : group.label;
    category.append(link(label, `./index.html${destinations[group.id]}`));
    list.append(category);
  }

  const current = element('li', null, title);
  current.lang = articleLanguage;
  current.setAttribute('aria-current', 'page');
  list.append(current);
  nav.append(list);
  return nav;
}

function formatHero({ title, subtitle, lead, group, art, portrait, articleLanguage }) {
  const region = element('header', 'detail-hero');
  const shell = element('div', 'detail-shell');
  const layout = element('div', 'detail-hero-content');
  layout.lang = articleLanguage;
  const heading = element('div', 'detail-hero-heading');
  heading.append(element('h1', null, title));
  if (subtitle && subtitle !== title) heading.append(element('p', 'detail-subtitle', subtitle));
  if (lead) heading.append(element('p', 'detail-lead', lead));
  layout.append(heading);

  const src = localImage(art?.src);
  if (src) {
    const figure = element('figure', 'detail-hero-art');
    if (portrait) figure.classList.add('detail-portrait');
    const image = element('img');
    image.src = src;
    image.alt = art.alt || '';
    image.decoding = 'async';
    image.addEventListener('error', () => {
      figure.remove();
      layout.classList.remove('detail-hero-has-art');
    });
    figure.append(image);
    layout.classList.add('detail-hero-has-art');
    layout.append(figure);
  }

  shell.append(formatBreadcrumb(group, title, articleLanguage), layout);
  region.append(shell);
  return region;
}

function formatSections(sections, byPath, portraits) {
  const content = element('div', 'detail-prose');
  const headings = [];
  const usedIds = new Set();

  for (const [index, section] of sections.entries()) {
    const block = element('section', 'detail-section');
    const portrait = portraits[index];
    if (portrait) {
      const image = element('img', 'detail-team-image');
      image.src = portrait.src;
      image.alt = '';
      image.loading = 'lazy';
      image.decoding = 'async';
      block.classList.add('detail-team-section');
      block.append(image);
    }
    if (section.title) {
      const level = section.level === 3 ? 3 : 2;
      const heading = element(`h${level}`, null, section.title);
      if (level === 3) block.classList.add('detail-subsection');
      const base = section.title.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('đ', 'd')
        .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section';
      let id = base;
      let suffix = 2;
      while (usedIds.has(id)) id = `${base}-${suffix++}`;
      heading.id = id;
      usedIds.add(id);
      headings.push({ id, title: section.title, level });
      block.append(heading);
    }

    for (const text of section.paragraphs || []) block.append(element('p', null, text));
    if (section.bullets?.length) {
      const list = element('ul');
      for (const bullet of section.bullets) list.append(element('li', null, bullet));
      block.append(list);
    }
    if (section.figures?.length) {
      const figures = element('div', 'detail-figures');
      for (const { value, label } of section.figures) {
        const figure = element('figure');
        figure.append(element('strong', null, value), element('figcaption', null, label));
        figures.append(figure);
      }
      block.append(figures);
    }
    if (section.links?.length) {
      const list = element('ul', 'detail-publication-links');
      for (const item of section.links) {
        const anchor = publicationLink(item, byPath);
        if (!anchor) continue;
        const row = element('li');
        row.append(anchor);
        list.append(row);
      }
      if (list.childElementCount) block.append(list);
    }
    if (block.childElementCount) content.append(block);
  }

  return { content, headings };
}

function formatArticleBody(sections, source, byPath, articleLanguage, portraits) {
  const layout = element('div', 'detail-shell detail-body');
  const { content, headings } = formatSections(sections, byPath, portraits);
  content.lang = articleLanguage;
  if (source) {
    source.lang = language;
    content.append(source);
  }

  const primary = headings.filter(heading => heading.level === 2);
  const tocHeadings = primary.length > 1 ? primary : headings;
  if (tocHeadings.length > 1) {
    const aside = element('aside', 'detail-aside');
    const toc = element('nav', 'detail-toc');
    toc.setAttribute('aria-labelledby', 'detail-toc-title');
    const title = element('h2', null, labels.contents);
    title.id = 'detail-toc-title';
    const list = element('ul');
    list.lang = articleLanguage;
    for (const heading of tocHeadings) {
      const row = element('li');
      row.append(link(heading.title, `#${heading.id}`));
      list.append(row);
    }
    toc.append(title, list);
    aside.append(toc);
    layout.classList.add('detail-body-with-toc');
    layout.append(aside);
  }
  layout.append(content);

  return layout;
}

function formatRelated(articleId, group, translated) {
  if (!group) return null;
  const items = group.items.filter(item => item.id !== articleId && item.navigation !== false).slice(0, 3);
  if (!items.length) return null;

  const section = element('section', 'detail-related');
  const shell = element('div', 'detail-shell');
  const title = element('h2', null, labels.related);
  const list = element('ul', 'detail-related-list');
  for (const item of items) {
    const row = element('li');
    const translation = translated[item.id];
    const anchor = link(translation?.title || item.title, detailUrl(item.id), 'detail-related-link');
    anchor.lang = translation ? 'vi' : 'en';
    row.append(anchor);
    list.append(row);
  }
  shell.append(title, list);
  section.append(shell);
  return section;
}

function renderArticle(slug, articles, translated, brand) {
  const mount = document.getElementById('detail-content');
  const entry = entries.get(slug);
  const translatedArticle = Object.hasOwn(translated, slug) ? translated[slug] : null;
  const article = translatedArticle || (Object.hasOwn(articles, slug) ? articles[slug] : null);
  const articleLanguage = translatedArticle ? 'vi' : 'en';
  if (!entry && !article) {
    const missing = element('div', 'detail-shell detail-missing');
    missing.append(element('h1', null, labels.missing), link(labels.returnHome, './index.html'));
    mount.append(missing);
    document.title = `${labels.missing} | Datum Consulting`;
    return;
  }

  const title = article?.title || entry.item.title;
  const sections = article?.sections || [];
  const lead = article?.lead || (!sections.length && entry?.item.description) || '';
  const group = entry?.group || groups.find(group => group.id === articleGroups[slug]);
  const body = element('article', 'detail-article');
  const portrait = brand.teamImages?.[slug];
  const editorial = { 'about-datum': brand.editorial?.office, careers: brand.editorial?.careers };
  const art = brand.caseImages?.[slug] || portrait || editorial[slug];
  body.append(formatHero({ title, subtitle: article?.subtitle, lead, group, art, portrait, articleLanguage }));

  const source = sourceLink(article?.source || entry?.item.source);
  const byPath = new Map();
  for (const [id, page] of [...Object.entries(translated), ...Object.entries(articles)]) {
    const url = officialUrl(page.source);
    if (url && !byPath.has(urlKey(url))) byPath.set(urlKey(url), id);
  }
  const portraits = slug === 'our-team'
    ? groups.find(group => group.id === 'team').items.map(item => brand.teamImages?.[item.id])
    : [];
  if (sections.length || source) {
    body.append(formatArticleBody(sections, source, byPath, articleLanguage, portraits));
  }
  const related = formatRelated(slug, group, translated);
  if (related) body.append(related);
  mount.append(body);

  document.title = `${title} | Datum Consulting`;
  if (lead || entry?.item.description) {
    document.querySelector('meta[name="description"]').content = lead || entry.item.description;
  }
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

let translated = {};
if (vietnamese) {
  const [offerings, company] = await Promise.all([
    import('./datum-articles-vi.js'),
    import('./datum-company-vi.js'),
  ]);
  translated = { ...offerings.datumArticlesVi, ...company.companyArticlesVi };

  document.querySelector('.skip-link').textContent = labels.skip;
  document.querySelector('.detail-footer nav').setAttribute('aria-label', labels.footer);
  for (const anchor of document.querySelectorAll('[data-detail-footer]')) {
    anchor.textContent = labels[anchor.dataset.detailFooter];
  }
}

const slug = new URLSearchParams(location.search).get('id');
renderArticle(slug, { ...datumArticles, ...companyArticles }, translated, datumBrand);
localizeLinks();
