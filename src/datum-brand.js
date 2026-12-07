const domain = 'https://datumhq.com';
const homeSource = `${domain}/en/`;
const contactSource = `${domain}/en/contact-us/`;
const storiesSource = `${domain}/en/success-story-2/`;
const partnerSource = 'uploads/2026/01/partner-logo-1.png';

function artwork(file, alt, original) {
  return {
    src: `./assets/datum/${file}`,
    alt,
    source: `${domain}/wp-content/${original}`,
  };
}

const office = artwork('editorial-office.jpg', 'An open-plan Datum workspace', 'uploads/2025/09/img_6.png');

const partners = [
  ['AWS', 'aws'],
  ['Backbase', 'backbase'],
  ['Datadog', 'datadog'],
  ['Huawei', 'huawei'],
  ['Databricks', 'databricks'],
  ['Thought Machine', 'thought-machine'],
].map(([name, id]) => {
  const { src, alt, source } = artwork(`partner-${id}.png`, name, partnerSource);
  return { name, image: src, src, alt, source };
});

const clients = [
  ['TymeGlobal', 'tyme', 'TymeGlobal.png'],
  ['Security Bank', 'security-bank', 'Security-bank.png'],
  ['BDO Unibank', 'bdo', 'BDO.png'],
  ['BAC A BANK', 'bac-a-bank', 'Bac-A-Bank.png'],
  ['TPBank', 'tpbank', 'TP-Bank.png'],
  ['BAOVIET Bank', 'baoviet-bank', 'BaoViet-Bank.png'],
  ['Maoneng', 'maoneng', '10.png'],
].map(([name, id, original]) => {
  const { src, alt, source } = artwork(`client-${id}.png`, name, `uploads/2026/02/${original}`);
  return { name, image: src, src, alt, source };
});

const teamImages = Object.fromEntries([
  ['nick-nguyen', 'Nick Nguyen', '2026/01/Nguyen-Trung-Nghia-1.jpg'],
  ['cordelius-azarcon', 'Cordelius Azarcon', '2026/09/bac-del-.png'],
  ['dinh-phu-minh', 'Dinh Phu Minh', '2026/09/anh_1129x900.png'],
  ['keanu-ung', 'Keanu Ung', '2026/07/Datum-Birthday-Card-900x900-3-1.jpg'],
  ['michael-nguyen', 'Michael Nguyen', '2026/07/Datum-Birthday-Card-900x900-5.jpg'],
  ['dang-tran-chien', 'Dang Tran Chien', '2026/01/Dang-Tran-Chien.png'],
  ['to-vu-tuan-hung', 'To Vu Tuan Hung', '2026/05/Datum-Birthday-Card-900x900-1.png'],
].map(([id, name, original]) => [id, artwork(`team-${id}.jpg`, name, `uploads/${original}`)]));

const logoImages = {
  white: artwork('logo-white.png', 'Datum Consulting', 'uploads/2025/04/logo_white.png'),
  color: artwork('logo-color.png', 'Datum Consulting', 'themes/theme/assets/images/logo.png'),
  icon: artwork('favicon.png', 'Datum Consulting', 'uploads/2025/04/favicon.png'),
};

const homeSections = [
  {
    title: 'What sets us apart',
    bullets: [
      'Unlock the full potential of your data with AI-driven insights. We transform raw data into intelligent strategies, enabling smarter decision-making and competitive advantage.',
      'Build a scalable and resilient Cloud Ecosystem tailored to your needs. We help businesses optimize their Cloud Infrastructure, enhance security, and drive operational efficiency.',
      'Elevate your business with Future-ready software solutions. From custom application development to enterprise systems, we craft intuitive and powerful software that accelerates growth.',
    ],
  },
  {
    title: 'Game-changing solutions',
    bullets: [
      'Build a strong digital foundation with scalable and agile infrastructure solutions.',
      'Harness the latest technologies to streamline operations, enhance customer experiences, and drive business innovation.',
      'Connect and unify your business systems seamlessly for optimized performance and enhanced security.',
    ],
  },
  {
    title: 'Why Datum Consulting',
    bullets: [
      'We start with your goals and craft tailored solutions that solve real business challenges.',
      'Open, honest, and frequent communication ensures transparency and alignment at every step.',
      'We deliver IT solutions right the first time, acting as a reliable partner invested in your success.',
    ],
  },
  {
    title: 'Success stories',
    bullets: [
      'Datum Consulting helped the bank create a secure and efficient Cloud system for easier Digital Banking.',
      'Datum Consulting delivered a resilient, secure, and automated EKS platform tailored for Enterprise Microservices.',
    ],
  },
  {
    title: 'Our story',
    paragraphs: [
      'Founded in 2017, Datum Consulting is an Engineering and Digital Transformation Consultancy based in Auckland, New Zealand. We’ve partnered with businesses of all sizes—from ambitious startups to one of Australia’s Big Four banks—to deliver high-quality software and drive digital transformation.',
    ],
  },
  {
    title: 'Our capabilities',
    paragraphs: [
      'Our expertise covers a variety of technology implementation focusing on Platform Modernization, Data Modernization and Security Enhancement for Business Efficiency and Automation Improvement of the Cloud Transformation.',
    ],
  },
  {
    title: 'Our partners',
    paragraphs: [
      'Datum pairs its engineering practice with AWS, Backbase, Thought Machine, Databricks, and Datadog. The site’s partner artwork also shows Huawei and certifications in cloud, data, and platform engineering.',
    ],
  },
  {
    title: 'Our clients',
    paragraphs: [
      'The homepage features TymeGlobal, Security Bank, BDO Unibank, BAC A BANK, TPBank, BAOVIET Bank, and Maoneng. Published client perspectives cover real-time payments, automation, and operating costs.',
    ],
  },
  {
    title: 'Join the Digital Revolution',
    paragraphs: [
      'Future-proof your business with Datum. Let’s build smarter, faster, and more powerful digital solutions together.',
    ],
  },
  {
    title: 'Locations',
    paragraphs: [
      'We’re growing across APAC guided by clarity in strategy, care for every client, and a clear sense of purpose. Our solutions are rooted in local understanding and built to drive meaningful impact across the region.',
    ],
  },
];

const testimonials = [
  {
    name: 'Sanjiv Vohra',
    role: 'President & CEO',
    company: 'Security Bank',
    description: 'Describes partnering with Datum and other providers to modernize banking systems and support real-time payments, cash management, liquidity, and loan origination.',
    source: storiesSource,
  },
  {
    name: 'Chuong Thai',
    role: 'Head of Applications',
    company: 'BAOVIET Bank',
    description: 'Describes how working with Datum helped the applications team improve automation and lower operating costs while supporting business teams.',
    source: storiesSource,
  },
];

export const datumBrand = {
  logo: { white: logoImages.white.src, color: logoImages.color.src },
  logoImages,
  favicon: logoImages.icon.src,
  home: {
    title: 'Pioneering the Future of Digital innovation',
    description: 'Datum Consulting is your trusted partner in Digital Transformation, seamlessly integrating Cloud Solutions, Software Engineering, and Data & AI to help businesses scale, innovate, and stay ahead.',
    cta: 'Schedule a consultation with our expert',
    source: homeSource,
    metrics: [
      { value: '220+', label: 'Professionals' },
      { value: '20+', label: 'Solution Architects' },
      { value: '70+', label: 'Certified Cloud professionals' },
      { value: '130+', label: 'Experienced technical headcounts' },
      { value: '+100', label: 'Customer success case studies' },
      { value: '+33', label: 'Sales CAGR over the last 6 years' },
      { value: '100%', label: 'Delivery success rate' },
    ],
    sections: homeSections,
    testimonials,
  },
  editorial: {
    office,
    careers: artwork('editorial-careers.jpg', 'Colleagues talking at work', 'uploads/2025/09/career.png'),
  },
  partners,
  partnerLogos: artwork('partner-logos.png', 'Datum technology partner badges', partnerSource),
  partnerCertifications: artwork('partner-certifications.png', 'Published engineering certifications', 'uploads/2026/01/partner-cert-1.png'),
  clients,
  caseImages: {
    'platform-customization': artwork('case-platform-customization.jpg', 'A blue-lit technology operations floor', 'uploads/2025/09/Upcoming.png'),
    'premier-banking': artwork('case-premier-banking.jpg', 'Two women working together at a desk', 'uploads/2025/09/hp-successful-stories.png'),
    'genai-sales-dashboard': artwork('case-genai-sales.jpg', 'A woman speaking to a colleague in a meeting', 'uploads/2025/09/image-26.png'),
    'solar-energy-case-study': artwork('case-solar-energy.jpg', 'Blue-toned technology illustration', 'uploads/2025/09/slide-digital1.jpg'),
    'kong-gateway-on-eks': artwork('case-kong-gateway.jpg', 'Kong Gateway wordmark over a circuit pattern', 'uploads/2026/02/kong-gateway--e1770353189993.png'),
    'nosql-time-to-insight': artwork('case-nosql.jpg', 'Connected blue shapes representing a data network', 'uploads/2025/04/Services-Software.png'),
  },
  teamImages,
  contact: {
    source: contactSource,
    email: 'contacts@datumhq.com',
    phone: '028 2215 0050',
    phoneLink: 'tel:+842822150050',
    offices: [
      { country: 'New Zealand', name: 'Datum Limited', address: '1A Handley Ave, Auckland 0624, New Zealand' },
      { country: 'Australia', name: 'Datum Consulting AU PTY', address: 'Level 1, 8 Beulah Road, Norwood SA 5067, Adelaide, Australia' },
      { country: 'Vietnam', name: 'Datum Consulting VN Company LTD', address: '52-54-56 B2 Street, Quarter 4, An Khanh Ward, Ho Chi Minh City, Vietnam' },
      { country: 'Philippines', name: 'Datum Consulting Philippines, Inc.', address: '7th Floor, Unit B, Center, 8 Rockwell Drive, Makati, 1209 Metro Manila, Philippines' },
    ],
  },
  languageRoutes: { en: homeSource, vi: `${domain}/vi/` },
};
