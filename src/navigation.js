import { offeringsGroups } from './datum-offerings.js';
import { detailUrl, vietnamese } from './site-locale.js';

const aboutItems = [
  { id: 'about-datum', title: 'About Datum' },
  { id: 'our-team', title: 'Our Team' },
  { id: 'careers', title: 'Careers' },
  { id: 'current-jobs', title: 'Current Jobs' },
];

const vietnameseTitles = {
  'cloud': 'Cloud',
  'data-ai': 'Dữ liệu & AI',
  'software': 'Phần mềm',
  'integration': 'Tích hợp',
  'platform-engineering': 'Kỹ thuật nền tảng',
  'digital-transformation': 'Chuyển đổi số',
  'banking': 'Ngân hàng',
  'insurance': 'Bảo hiểm',
  'solar-energy': 'Năng lượng mặt trời',
  'about-datum': 'Về Datum',
  'our-team': 'Đội ngũ',
  'careers': 'Tuyển dụng',
  'current-jobs': 'Vị trí tuyển dụng',
};

const menus = new Map([
  ...offeringsGroups.map(group => [group.id, group.items]),
  ['about', aboutItems],
]);
const nav = document.getElementById('navigation');
const mobile = document.getElementById('mobileMenu');
const narrow = matchMedia('(max-width: 880px)');

if (nav && mobile) {
  const triggers = [...nav.querySelectorAll('.nav-trigger')];
  const panelFor = button => document.getElementById(button.getAttribute('aria-controls'));

  if (vietnamese) {
    const labels = ['Dịch vụ', 'Giải pháp', 'Ngành', 'Dự án thành công', 'Về chúng tôi', 'Liên hệ'];
    nav.querySelectorAll('.nav-trigger, .nav-link').forEach((link, index) => {
      link.firstChild.textContent = labels[index] + ' ';
    });
    mobile.querySelector('span').textContent = 'Danh mục';
    nav.setAttribute('aria-label', 'Điều hướng chính');
  }

  for (const panel of nav.querySelectorAll('[data-datum-menu]')) {
    const group = panel.dataset.datumMenu;
    for (const item of menus.get(group) ?? []) {
      const link = document.createElement('a');
      link.textContent = vietnamese ? vietnameseTitles[item.id] : item.title;
      link.href = detailUrl(item.id);
      const arrow = document.createElement('span');
      arrow.className = 'arrow arrow-up';
      arrow.setAttribute('aria-hidden', 'true');
      link.append(arrow);
      panel.append(link);
    }
  }

  function closeMenus(except) {
    for (const trigger of triggers) {
      if (trigger === except) continue;
      trigger.setAttribute('aria-expanded', 'false');
      panelFor(trigger).hidden = true;
    }
  }

  function openMenu(trigger) {
    closeMenus(trigger);
    trigger.setAttribute('aria-expanded', 'true');
    panelFor(trigger).hidden = false;
  }

  function setMobile(open) {
    mobile.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
    if (!open) closeMenus();
  }

  for (const trigger of triggers) {
    trigger.addEventListener('click', () => {
      if (trigger.getAttribute('aria-expanded') === 'true') closeMenus();
      else openMenu(trigger);
    });
    trigger.addEventListener('keydown', event => {
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
      event.preventDefault();
      openMenu(trigger);
      const links = panelFor(trigger).querySelectorAll('a');
      (event.key === 'ArrowDown' ? links[0] : links[links.length - 1])?.focus();
    });
  }

  mobile.addEventListener('click', () => setMobile(mobile.getAttribute('aria-expanded') !== 'true'));
  narrow.addEventListener('change', () => setMobile(false));

  nav.addEventListener('click', event => {
    if (!event.target.closest('a')) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a');
    const trigger = link.closest('.nav-item')?.querySelector('.nav-trigger');
    if (narrow.matches) mobile.focus();
    else trigger?.focus();
    setMobile(false);
  });

  document.addEventListener('pointerdown', event => {
    if (!nav.contains(event.target) && !mobile.contains(event.target)) setMobile(false);
  });

  nav.addEventListener('focusout', event => {
    const item = event.target.closest('.nav-item');
    if (item && event.relatedTarget && !item.contains(event.relatedTarget)) closeMenus();
  });

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || event.defaultPrevented) return;
    const active = triggers.find(trigger => trigger.getAttribute('aria-expanded') === 'true');
    if (active) {
      closeMenus();
      active.focus();
    } else if (nav.classList.contains('open')) {
      setMobile(false);
      mobile.focus();
    }
  });
}
