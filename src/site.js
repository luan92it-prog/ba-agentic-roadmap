import { initDatumCatalog } from './datum-catalog.js';
import { offeringsGroups } from './datum-offerings.js';
import { companyGroups } from './datum-company.js';
import { datumContact, homeGroup } from './datum-home.js';

const groups = [...offeringsGroups, ...companyGroups, homeGroup];
const records = new Map(groups.flatMap(group => group.items.map(item => [item.id, item])));
const nav = document.getElementById('navigation');
const mobile = document.getElementById('mobileMenu');
const experience = document.getElementById('experience');
const assistantInput = document.getElementById('message');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

for (const panel of nav.querySelectorAll('[data-datum-menu]')) {
  const group = groups.find(item => item.id === panel.dataset.datumMenu);
  if (!group) continue;

  for (const item of group.items) {
    if (item.navigation === false) continue;
    const link = document.createElement('a');
    link.textContent = item.title;
    link.href = item.source;
    link.dataset.datumItem = item.id;
    link.setAttribute('aria-haspopup', 'dialog');
    panel.append(link);
  }
  if (group.id === 'about') {
    panel.insertBefore(linkTo('Our Team', '#catalog-team'), panel.lastElementChild);
  }
}

const menuTriggers = [...nav.querySelectorAll('.nav-trigger')];
function setMenu(button, open) {
  button.setAttribute('aria-expanded', String(open));
  document.getElementById(button.getAttribute('aria-controls')).hidden = !open;
}

function closeMenus({ restoreFocus = false } = {}) {
  for (const button of menuTriggers) {
    if (restoreFocus && button.getAttribute('aria-expanded') === 'true') button.focus();
    setMenu(button, false);
  }
}

function setMobile(open) {
  mobile.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
  if (!open) closeMenus();
}

for (const button of menuTriggers) {
  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    closeMenus();
    setMenu(button, open);
  });

  button.addEventListener('keydown', event => {
    if (event.key !== 'ArrowDown') return;
    event.preventDefault();
    closeMenus();
    setMenu(button, true);
    document.getElementById(button.getAttribute('aria-controls')).querySelector('a')?.focus();
  });
}

mobile.addEventListener('click', () => setMobile(mobile.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', event => {
  if (!event.target.closest('.nav-item')) closeMenus();
});

document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || event.defaultPrevented || document.querySelector('dialog[open]')) return;
  closeMenus({ restoreFocus: true });
  if (nav.classList.contains('open')) {
    setMobile(false);
    mobile.focus();
  }
});

nav.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (link.dataset.datumItem) {
    const restoreTo = nav.classList.contains('open') && mobile.offsetWidth
      ? mobile
      : link.closest('.nav-item')?.querySelector('.nav-trigger');
    restoreTo?.focus();
  }
  setMobile(false);
});

const serviceIds = new Map([
  ['data', 'data-ai'],
  ['cloud', 'cloud'],
  ['software', 'software'],
]);
const serviceTabs = [...document.querySelectorAll('#serviceTabs [role=tab]')];
const serviceInfo = document.getElementById('serviceInfo');
const serviceTitle = document.getElementById('serviceTitle');
const serviceDescription = document.getElementById('serviceDescription');
const serviceDetails = document.getElementById('serviceDiscuss');
serviceDetails.setAttribute('aria-haspopup', 'dialog');

function selectService(id) {
  const banking = id === 'banking';
  const service = records.get(serviceIds.get(id));
  if (!banking && !service) return;

  for (const tab of serviceTabs) {
    const selected = tab.dataset.service === id;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
  }

  experience.hidden = !banking;
  serviceInfo.hidden = banking;
  if (service) {
    serviceTitle.textContent = service.title;
    serviceDescription.textContent = service.description;
    serviceDetails.dataset.datumItem = service.id;
    serviceInfo.setAttribute('aria-labelledby', `tab-${id}`);
  }
}

const tabList = document.getElementById('serviceTabs');
tabList.addEventListener('click', event => {
  const tab = event.target.closest('[role=tab]');
  if (tab) selectService(tab.dataset.service);
});

tabList.addEventListener('keydown', event => {
  const index = serviceTabs.indexOf(document.activeElement);
  if (index === -1) return;

  let next;
  switch (event.key) {
    case 'ArrowRight': next = (index + 1) % serviceTabs.length; break;
    case 'ArrowLeft': next = (index - 1 + serviceTabs.length) % serviceTabs.length; break;
    case 'Home': next = 0; break;
    case 'End': next = serviceTabs.length - 1; break;
    default: return;
  }
  event.preventDefault();
  selectService(serviceTabs[next].dataset.service);
  serviceTabs[next].focus();
});

let language = 'en';
const languageToggle = document.getElementById('languageToggle');
languageToggle.addEventListener('click', () => {
  language = language === 'en' ? 'vi' : 'en';
  languageToggle.firstChild.textContent = language.toUpperCase();
  languageToggle.setAttribute('aria-label', language === 'en'
    ? 'Switch chat language to Vietnamese'
    : 'Switch chat language to English');
  document.dispatchEvent(new CustomEvent('datum:language', { detail: { language } }));
  setMobile(false);
});

document.getElementById('focusAssistant').addEventListener('click', () => {
  selectService('banking');
  experience.scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  assistantInput.focus({ preventScroll: true });
});

function linkTo(label, href) {
  const link = document.createElement('a');
  link.textContent = label;
  link.href = href;
  return link;
}

document.getElementById('datumContactLinks').append(
  linkTo(datumContact.email, `mailto:${datumContact.email}`),
  ' · ',
  linkTo(datumContact.phone, datumContact.phoneLink),
  ' · ',
  linkTo('Our offices', '#catalog-contact'),
);
document.getElementById('datumFooterLinks').append(
  linkTo('Privacy', 'https://datumhq.com/en/privacy-statement'),
  linkTo('Terms of use', 'https://datumhq.com/en/terms-of-use'),
  linkTo('Datum in Vietnamese', 'https://datumhq.com/vi/'),
);

initDatumCatalog({ groups });
