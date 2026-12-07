function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function officialUrl(value) {
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' && ['datumhq.com', 'www.datumhq.com'].includes(url.hostname)) {
      return url.href;
    }
  } catch {
    // A record without a valid source still has a readable local detail.
  }
  return null;
}

function searchText(value) {
  return String(value ?? '').toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('đ', 'd');
}

function createDetailDialog() {
  const dialog = element('dialog', 'datum-detail');
  dialog.setAttribute('aria-labelledby', 'datum-detail-title');

  const header = element('header', 'datum-detail-header');
  const category = element('p', 'datum-detail-category');
  const close = element('button', 'datum-detail-close', 'Close');
  close.type = 'button';
  close.autofocus = true;
  close.addEventListener('click', () => dialog.close());
  header.append(category, close);

  const title = element('h2', 'datum-detail-title');
  title.id = 'datum-detail-title';
  const summary = element('p', 'datum-detail-summary');
  const source = element('a', 'datum-detail-source', 'View official page');
  source.target = '_blank';
  source.rel = 'noopener';
  source.setAttribute('aria-label', 'View official page (opens in a new tab)');
  dialog.append(header, title, summary, source);
  document.body.append(dialog);

  return {
    open(record) {
      category.textContent = record.group ? `${record.category} / ${record.group}` : record.category;
      title.textContent = record.title;
      summary.textContent = record.description || '';
      summary.hidden = !record.description;
      const href = officialUrl(record.source);
      source.hidden = !href;
      if (href) source.href = href;
      else source.removeAttribute('href');
      if (!dialog.open) dialog.showModal();
    },
  };
}

function catalogueItem(item, category) {
  const itemNode = element('li', 'datum-catalog-item');
  const button = element('button', 'datum-catalog-card');
  button.type = 'button';
  button.dataset.datumItem = item.id;
  button.setAttribute('aria-haspopup', 'dialog');
  if (item.group) button.append(element('span', 'datum-catalog-item-category', item.group));
  button.append(element('span', 'datum-catalog-item-title', item.title));
  itemNode.append(button);

  return { itemNode, text: searchText([item.title, item.group, category, item.description].filter(Boolean).join(' ')) };
}

export function initDatumCatalog(data) {
  const mount = document.getElementById('datumCatalog');
  if (!mount || !data.groups.length) return;

  const header = element('header', 'datum-catalog-header');
  const title = element('h2', 'datum-catalog-heading', 'Explore Datum Consulting');
  title.id = 'datum-catalog-title';
  mount.classList.add('datum-catalog');
  mount.setAttribute('aria-labelledby', title.id);

  const field = element('div', 'datum-catalog-field');
  const label = element('label', 'sr-only', 'Search Datum content');
  label.htmlFor = 'datum-catalog-search';
  const filter = element('input', 'datum-catalog-search');
  filter.type = 'search';
  filter.id = 'datum-catalog-search';
  filter.placeholder = 'Search Datum content';
  field.append(label, filter);
  header.append(title, field);

  const status = element('p', 'datum-catalog-status');
  status.setAttribute('role', 'status');
  status.hidden = true;

  const list = element('div', 'datum-catalog-groups');
  const records = new Map();
  const groups = data.groups.filter(group => group.items.length).map(group => {
    const section = element('section', 'datum-catalog-group');
    section.id = `catalog-${group.id}`;
    const heading = element('h3', 'datum-catalog-group-title', group.label);
    heading.id = `${section.id}-title`;
    section.setAttribute('aria-labelledby', heading.id);
    section.append(heading);
    if (group.description) section.append(element('p', 'datum-catalog-group-summary', group.description));
    const items = element('ul', 'datum-catalog-items');
    const entries = group.items.map(item => {
      records.set(item.id, { ...item, category: group.label });
      const entry = catalogueItem(item, group.label);
      items.append(entry.itemNode);
      return entry;
    });
    section.append(items);
    list.append(section);
    return { section, entries };
  });
  mount.replaceChildren(header, status, list);

  function applyFilter() {
    const query = searchText(filter.value).trim();
    const terms = query.split(/\s+/).filter(Boolean);
    let count = 0;
    for (const { section, entries } of groups) {
      let visible = 0;
      for (const { itemNode, text } of entries) {
        const matches = terms.every(term => text.includes(term));
        itemNode.hidden = !matches;
        if (matches) visible += 1;
      }
      section.hidden = !visible;
      count += visible;
    }
    status.hidden = !query;
    status.textContent = count ? `${count} ${count === 1 ? 'result' : 'results'}` : 'No results. Try a different search.';
  }
  filter.addEventListener('input', applyFilter);

  const detail = createDetailDialog();
  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-datum-item]');
    if (!trigger) return;
    const record = records.get(trigger.dataset.datumItem);
    if (!record || (trigger.tagName === 'A' && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey))) return;
    event.preventDefault();
    detail.open(record);
  });

  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#catalog-"]');
    if (!link || !filter.value.trim()) return;
    const section = document.getElementById(link.hash.slice(1));
    if (section?.hidden) {
      filter.value = '';
      applyFilter();
    }
  });
}
