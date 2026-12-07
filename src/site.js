import { datumArticles } from './datum-articles.js';
import { companyArticles } from './datum-company-articles.js';
import { datumBrand } from './datum-brand.js';
import { offeringsGroups } from './datum-offerings.js';
import { companyGroups } from './datum-company.js';
import { detailUrl, language, localizeLinks, vietnamese } from './site-locale.js';

const copy = vietnamese ? {
  title: 'Datum Consulting | Cloud, Phần mềm, Dữ liệu & AI',
  clients: 'Khách hàng',
  services: 'Dịch vụ',
  solutions: 'Giải pháp',
  industries: 'Ngành',
  stories: 'Dự án thành công',
  partners: 'Đối tác',
  contact: 'Liên hệ',
  story: 'Câu chuyện của chúng tôi',
  about: 'Về Datum',
  assistant: 'Trao đổi với Trợ lý Ngân hàng',
  explore: 'Khám phá dịch vụ',
  studio: 'Datum Consulting Studio',
  studioIntro: 'Khám phá văn phòng tương tác',
  studioRoles: 'Khám phá vai trò',
  rotate: 'Kéo để xoay',
  reset: 'Đặt lại góc nhìn',
  read: 'Tìm hiểu thêm',
  readCase: 'Xem dự án',
  perspectives: 'Chia sẻ từ khách hàng',
  team: 'Đội ngũ',
  atAGlance: 'Tổng quan về Datum',
  office: 'Tìm văn phòng',
  contactForm: 'Biểu mẫu liên hệ',
  categories: ['Ngân hàng', 'Ngân hàng', 'Bảo hiểm', 'Năng lượng mặt trời', 'Quản lý API', 'Kỹ thuật dữ liệu'],
  metrics: ['Chuyên gia', 'Kiến trúc sư giải pháp', 'Chuyên gia Cloud có chứng chỉ', 'Nhân sự kỹ thuật giàu kinh nghiệm', 'Dự án khách hàng thành công', 'CAGR doanh thu trong 6 năm qua', 'Tỷ lệ triển khai thành công'],
} : {
  read: 'Explore service',
  readCase: 'Read case study',
  categories: ['Banking', 'Banking', 'Insurance', 'Solar energy', 'API management', 'Data engineering'],
};

const byId = id => document.getElementById(id);
const groups = Object.fromEntries([...offeringsGroups, ...companyGroups].map(group => [group.id, group.items]));
const articles = { ...datumArticles, ...companyArticles };

function make(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content) node.textContent = content;
  return node;
}

function arrow(diagonal = false) {
  const span = make('span', diagonal ? 'arrow arrow-up' : 'arrow');
  span.setAttribute('aria-hidden', 'true');
  return span;
}

function textWithArrow(node, label, diagonal = false) {
  node.replaceChildren(label, ' ', arrow(diagonal));
}

function linkTo(id, className) {
  const link = make('a', className);
  link.href = detailUrl(id);
  return link;
}

function officialImage({ src, alt }) {
  const image = make('img');
  image.src = src;
  image.alt = alt;
  image.loading = 'lazy';
  image.decoding = 'async';
  return image;
}

function renderHome() {
  const home = articles['datum-home'];
  const story = home?.sections.find(section => ['Our story', 'Về Datum'].includes(section.title));
  byId('home-title').textContent = home?.title || datumBrand.home.title;
  byId('homeDescription').textContent = home?.lead || datumBrand.home.description;
  byId('aboutDescription').textContent = story?.paragraphs?.[0] || datumBrand.home.sections.find(section => section.title === 'Our story').paragraphs[0];
  byId('datumOfficePhoto').append(officialImage(datumBrand.editorial.office));

  for (const [id, logos] of [['clientLogos', datumBrand.clients], ['partnerLogos', datumBrand.partners]]) {
    for (const logo of logos) {
      const entry = make('li');
      entry.append(officialImage({ src: logo.image, alt: logo.name }));
      byId(id).append(entry);
    }
  }

  for (const i of [0, 1, 2, 6]) {
    const metric = datumBrand.home.metrics[i];
    const item = make('div');
    item.append(make('dt', '', copy.metrics?.[i] || metric.label), make('dd', '', metric.value));
    byId('datumMetrics').append(item);
  }

  for (const item of groups.services) {
    const article = articles[item.id];
    const card = linkTo(item.id, 'service-link');
    const label = make('span', 'text-link', copy.read);
    label.append(arrow());
    card.append(
      make('h3', '', article.title),
      make('p', '', article.lead || article.subtitle),
      label,
    );
    byId('serviceOffers').append(card);
  }

  for (const [id, group] of [['solutionOffers', 'solutions'], ['industryOffers', 'industries']]) {
    for (const item of groups[group]) {
      const row = make('li');
      const link = linkTo(item.id);
      textWithArrow(link, articles[item.id].title, true);
      row.append(link);
      byId(id).append(row);
    }
  }

  groups.stories.filter(item => datumBrand.caseImages[item.id]).forEach((item, index) => {
    const link = linkTo(item.id, 'story-card');
    const photo = make('div', 'story-image');
    const image = datumBrand.caseImages[item.id];
    photo.append(officialImage({ ...image, alt: '' }));
    const body = make('div', 'story-text');
    const label = make('span', 'text-link', copy.readCase);
    label.append(arrow());
    body.append(
      make('span', 'eyebrow', copy.categories[index]),
      make('h3', '', articles[item.id].title),
      label,
    );
    link.append(photo, body);
    byId('caseStudies').append(link);
  });

  const contact = datumBrand.contact;
  const email = make('a', '', contact.email);
  email.href = `mailto:${contact.email}`;
  const phone = make('a', '', contact.phone);
  phone.href = contact.phoneLink;
  byId('contactLinks').replaceChildren(email, phone);
}

function translateInterface() {
  document.title = copy.title;
  for (const [id, key] of Object.entries({
    'clients-title': 'clients', 'services-title': 'services', 'solutions-title': 'solutions',
    'industries-title': 'industries', 'stories-title': 'stories', 'partners-title': 'partners',
    'about-title': 'story', aboutKicker: 'about', 'contact-title': 'contact', officeTitle: 'studio',
    teamToggle: 'studioRoles', resetView: 'reset',
  })) byId(id).textContent = copy[key];

  for (const [selector, key, diagonal] of [
    ['.hero-actions .button', 'assistant'],
    ['.hero-service-link', 'explore'],
    ['#stories .text-link', 'perspectives', true],
    ['.about-actions a:nth-child(1)', 'about', true],
    ['.about-actions a:nth-child(2)', 'team', true],
    ['.about-actions a:nth-child(3)', 'atAGlance', true],
    ['.contact-inner .button', 'office', true],
    ['.contact-form-link', 'contactForm', true],
  ]) textWithArrow(document.querySelector(selector), copy[key], diagonal);

  document.querySelector('.contact-form-link').href = 'https://datumhq.com/vi/contact-us/';
  document.querySelector('.office-heading p').textContent = copy.studioIntro;
  document.querySelector('.office-footer > span').textContent = copy.rotate;
  document.querySelector('.skip-link').textContent = 'Chuyển đến nội dung';
  byId('zoomIn').setAttribute('aria-label', 'Phóng to');
  byId('zoomOut').setAttribute('aria-label', 'Thu nhỏ');
  for (const [selector, labels] of [
    ['.footer-main nav a', ['Dịch vụ', 'Dự án thành công', 'Đội ngũ', 'Tuyển dụng', 'Liên hệ']],
    ['.footer-meta nav a:not([data-site-language])', ['Chính sách bảo mật', 'Điều khoản sử dụng']],
  ]) document.querySelectorAll(selector).forEach((link, index) => { link.textContent = labels[index]; });
}

if (vietnamese) {
  translateInterface();
  const [offerings, company] = await Promise.all([
    import('./datum-articles-vi.js'),
    import('./datum-company-vi.js'),
  ]);
  Object.assign(articles, offerings.datumArticlesVi, company.companyArticlesVi);
}
renderHome();
localizeLinks();

const languageToggle = byId('languageToggle');
let chatLanguage = language;
function updateChatLanguage() {
  languageToggle.textContent = chatLanguage.toUpperCase();
  languageToggle.setAttribute('aria-label', chatLanguage === 'en' ? 'Switch chat language to Vietnamese' : 'Chuyển ngôn ngữ trò chuyện sang tiếng Anh');
  document.dispatchEvent(new CustomEvent('datum:language', { detail: { language: chatLanguage } }));
}
if (vietnamese) {
  languageToggle.textContent = 'VI';
  languageToggle.setAttribute('aria-label', 'Chuyển ngôn ngữ trò chuyện sang tiếng Anh');
}

languageToggle.addEventListener('click', () => {
  chatLanguage = chatLanguage === 'en' ? 'vi' : 'en';
  updateChatLanguage();
});
