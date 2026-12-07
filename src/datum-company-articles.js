import { datumBrand } from './datum-brand.js';

const source = slug => `https://datumhq.com/en/${slug}/`;

const leaders = [
  {
    id: 'nick-nguyen',
    name: 'Nick Nguyen',
    role: 'Chief Executive Officer (CEO)',
    bio: 'Passionate and dedicated tech leader with 20+ years as a principal software engineer and architect, he designed and delivered scalable, secure systems, building a customer-first business focused on trust, long-term value, and solving complex problems through pragmatic engineering. His expertise covers Financial Services, Renewable Energies, and Telcos across ASEAN and ANZ.',
  },
  {
    id: 'cordelius-azarcon',
    name: 'Cordelius Azarcon',
    role: 'President of Datum PH',
    bio: 'Results-driven senior executive with 32+ years experience in business, operations, technology, and telecom, specializing in company setup, P&L management, turnaround, and strong commercial, technical, and people leadership.',
  },
  {
    id: 'dinh-phu-minh',
    name: 'Dinh Phu Minh',
    role: 'Chief Commercial Officer (CCO)',
    bio: 'With nearly 25 years of leadership experience in banking and financial services, he has held senior executive roles at Vietcombank, BIDV, VIB, SeABank, and SHB. He specializes in commercial strategy and strategic partnerships, leveraging deep industry insight to drive sustainable growth, expand market opportunities, and create long-term value across Banking, Financial Services, and Government sectors.',
  },
  {
    id: 'keanu-ung',
    name: 'Keanu Ung',
    role: 'Head of Engagement Delivery cum Head of Commercial',
    bio: 'With over 12 years of experience, he specializes in Digital Banking transformation, helping financial institutions define business strategy and build end-to-end digital banks. His expertise spans business consulting, cloud transformation, and program delivery, driving sustainable growth across ASEAN.',
  },
  {
    id: 'michael-nguyen',
    name: 'Michael Nguyen',
    role: 'Head of Software Engineering',
    bio: 'Software Engineering leader with over 17 years of hands-on leadership experience, delivering large-scale platforms, cloud migrations, and engineering excellence. Prior to Datum, he was a key leadership member at a leading IT firm in Vietnam.',
  },
  {
    id: 'dang-tran-chien',
    name: 'Dang Tran Chien',
    role: 'Head of Platform Engineering',
    bio: 'Platform Engineering leader with over 15 years of experience in cloud architecture. GCP and Scrum certified, leading engineering teams to deliver mission-critical innovations, including a production-grade cryptocurrency exchange and AI-based visual testing solutions for the global SaaS market.',
  },
  {
    id: 'to-vu-tuan-hung',
    name: 'To Vu Tuan Hung',
    role: 'Head of Data Engineering',
    bio: 'Data Engineering leader with 11 years of experience in designing next-generation data foundations and multi-agent AI solutions. He leads technical team in building scalable data products and modern frameworks that transform complex infrastructural challenges into synchronized business value for the enterprises.',
  },
];

const about = {
  title: 'About Datum Consulting',
  lead: 'At Datum Consulting, we are more than just a technology consultancy—we are your strategic partner in digital transformation.',
  sections: [
    {
      paragraphs: [
        'We specialize in Cloud Engineering, Data and AI, Platform Engineering, and Software Integration, helping businesses scale, optimize, and secure their technology landscape.',
        'With deep expertise across Banking, Finance, Energy, Consumer goods, and Digital Enterprises, we deliver tailored, high-impact solutions that drive efficiency, innovation, and competitive advantage.',
      ],
    },
    {
      title: 'Data & AI',
      paragraphs: ['Enables businesses to harness the power of the Cloud and Data for enhanced decision-making and operational efficiency. From Cloud Migration to Data Lakehouse implementation, Datum Consulting helps clients scale their infrastructure and unlock valuable insights from their data.'],
    },
    {
      title: 'Platform engineering',
      paragraphs: ['Ensure that your technology is both secure and compliant with industry regulations. From secure data encryption to DevSecOps, Datum Consulting embeds security into every stage of the development and operational process.'],
    },
    {
      title: 'System & Data integration',
      paragraphs: ['Our integration services ensure that disparate systems across your organization work together seamlessly. Datum Consulting excels in legacy system integration, cloud migration, and secure data sharing mechanisms that enhance business agility and collaboration.'],
    },
    {
      title: 'How Datum delivers',
      bullets: [
        'Decades of experience in Banking, Finance, Energy, and Consumer technology.',
        'Technology tailored to your business goals, industry requirements, and regulatory landscape.',
        '99.9% uptime for critical banking applications, zero-downtime deployments, and long-term partnerships.',
        'From strategy to execution and continuous optimization, we ensure maximum ROI on every project.',
      ],
    },
    {
      title: 'Our values',
      bullets: [
        'Datum Consulting anticipates challenges before they arise. Our technology solutions align with your business strategy, providing a clear roadmap for long-term success.',
        'Time-to-value matters. Whether modernizing systems or deploying AI, we accelerate outcomes with surgical precision, minimizing risk while maximizing ROI.',
        'You’re the hero of your transformation story. We listen first, act second, and co-create solutions that align with your unique goals, culture, and challenges.',
        'Your local challenges meet our global perspective. Datum Consulting design solutions that respect regional nuances while harnessing best practices from industries worldwide.',
      ],
    },
    {
      title: 'Our partners and locations',
      paragraphs: [
        'Datum names AWS, Backbase, Thought Machine, Databricks, and Datadog in its partner overview. The company publishes locations in New Zealand, Australia, Vietnam, and the Philippines.',
      ],
    },
  ],
  source: source('about-datum'),
};

const team = {
  title: 'Our Team',
  lead: 'Meet the leaders Datum presents across its commercial, delivery, and engineering practices.',
  sections: leaders.map(({ name, role, bio }) => ({ title: name, paragraphs: [role, bio] })),
  source: source('our-team'),
};

const careers = {
  title: 'Careers',
  sections: [
    {
      title: 'Why join Datum Consulting',
      bullets: [
        'Everyday empowerment',
        'Flexibility to work your way',
        'A culture to feel good about what you do',
        'The opportunity to make an impact',
      ],
    },
    {
      title: 'Open positions',
      paragraphs: ['Datum’s careers page links to its Current Jobs page for opportunities.'],
    },
    {
      title: 'Life at Datum Consulting',
      paragraphs: ['The official page presents workplace photography. The associated article feed had no entries when reviewed.'],
    },
  ],
  source: source('careers'),
};

const contact = {
  title: 'Contact Us',
  lead: 'Bring a project or consultation inquiry to Datum Consulting.',
  sections: [
    { title: 'General inquiries', paragraphs: [`${datumBrand.contact.email} · ${datumBrand.contact.phone}`] },
    ...datumBrand.contact.offices.map(office => ({ title: office.country, paragraphs: [office.name, office.address] })),
  ],
  source: datumBrand.contact.source,
};

const privacy = {
  title: 'Privacy Statement',
  lead: 'January 1, 2026',
  sections: [
    {
      title: 'Privacy policy',
      paragraphs: ['“Datum Consulting Group (‘us,’ ‘we,’ or ‘our’) operates the datumhq.com website (‘our website’). This page outlines our policies regarding the collection, use, and disclosure of personal data when you browse our website, as well as the choices available to you regarding your data. We use your data to enhance and improve your experience on our website. By accessing and using our website, you agree to the collection and use of information as described in this Privacy Statement. Unless otherwise defined in this Privacy Statement, terms used here have the same meanings as in our Terms and Conditions, accessible from https://www.datumhq.com/terms-of-use/'],
    },
    {
      title: 'Information collection and usage',
      paragraphs: ['While browsing our website, we may request certain personally identifiable information to contact or identify you (‘Personal Data’). This may include, but is not limited to, your email address, cookies, and usage data. We use cookies and similar tracking technologies to monitor activity on our website and store certain information. Cookies are small data files that may include an anonymous unique identifier. These files are sent to your browser from our website and stored on your device. Additionally, tracking technologies such as beacons, tags, and scripts are used to collect and analyze information, helping us improve and optimize your experience on our website. You can configure your browser to refuse all cookies or notify you when a cookie is being sent. However, please note that if you choose not to accept cookies, some features of our website may not function as intended.'],
    },
    {
      title: 'Use of data',
      paragraphs: ['Datum Consulting Group uses the collected data for various purposes, including maintaining and improving the website, notifying users about updates to the website, enabling participation in interactive features when available, providing user support, analyzing website usage to enhance functionality, and ensuring the website operates smoothly by addressing technical issues'],
    },
    {
      title: 'Transfer of data',
      paragraphs: ['Your information, including Personal Data, may be transferred to and stored on servers located outside your state, province, country, or other governmental jurisdiction, where data protection laws may vary. Datum Consulting Group adheres strictly to international laws and standards for data protection, ensuring that any data transfer is conducted securely and responsibly. By providing your information, you consent to this Privacy Statement and the secure transfer and processing of your data in compliance with applicable regulations. We take all necessary steps to protect your information and ensure it is handled in accordance with recognized data security practices and legal requirements.'],
    },
    {
      title: 'Disclosure of data',
      paragraphs: ['Datum Consulting Group may disclose your personal data in good faith if deemed necessary to: comply with legal obligations, protect and defend the rights or property of Datum Consulting Group, address or investigate potential misuse of our website, safeguard the personal safety of website users or the public, and protect against legal liability.'],
    },
    {
      title: 'Security of data',
      paragraphs: ['The security of your data is important to us, but remember that no method of transmission over the internet, or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your Personal Data, we cannot guarantee its absolute security.'],
    },
    {
      title: 'Service providers',
      paragraphs: ['We may engage third-party companies and individuals to support the operation of our website (‘Service Providers’). These providers assist us in maintaining and improving the website, analyzing its usage, and delivering certain features. Service Providers have access to your Personal Data only to perform these tasks on our behalf and are contractually obligated to keep your information secure and use it solely for these purposes. For instance, we may use third-party tools such as Google Analytics and MailChimp to monitor website performance and manage communications, all while adhering to GDPR and other relevant regulations.'],
    },
    {
      title: 'Link to other sites',
      paragraphs: ['Our website may include links to external sites that are not operated by us. If you click on a third-party link, you will be redirected to the respective third-party site. We strongly encourage you to review the privacy policy of every site you visit, as we do not have control over and cannot be held responsible for the content, privacy policies, or practices of any third-party websites..'],
    },
    {
      title: 'Change to this privacy policy',
      paragraphs: ['We may update our Privacy Statement periodically. Any updates will be communicated by posting the revised Privacy Statement on this page. If significant changes are made, we will notify you through email and/or a prominent notice on our website before they take effect. The ‘effective date’ at the top of this Privacy Statement will be updated accordingly. We encourage you to review this page regularly to stay informed about any changes. Updates to this Privacy Statement are effective upon being posted..'],
    },
  ],
  source: source('privacy-statement'),
};

const terms = {
  title: 'Terms of Use',
  sections: [
    {
      paragraphs: ['Welcome to the Datum Consulting Group website (the “Website”). By accessing or using this Website, you agree to comply with and be bound by these Terms of Use. If you do not agree with these terms, please refrain from using the Website.'],
    },
    {
      title: '1. Acceptance of Terms',
      paragraphs: ['By accessing this Website, you acknowledge that you have read, understood, and agree to these Terms of Use. These terms may be updated periodically, and continued use of the Website constitutes accept'],
    },
    {
      title: '2. Purpose of the Website',
      paragraphs: ['This Website is intended to provide information about Datum Consulting Group, including our company profile, case studies, industry insights, and consultation services. The content is for informational purposes only and does not constitute professional advice or a binding offer.'],
    },
    {
      title: '3. Intellectual Property',
      paragraphs: ['All content on this Website, including text, images, graphics, logos, and other materials, is the property of Datum Consulting Group or its licensors and is protected by intellectual property laws. Unauthorized use, reproduction, or distribution of any content is prohibited.'],
    },
    {
      title: '4. User Conduct',
      paragraphs: ['When using this Website, you agree to:'],
      bullets: [
        'Use the Website only for lawful purposes.',
        'Refrain from engaging in any activity that disrupts or interferes with the Website’s functionality.',
        'Avoid uploading or transmitting harmful, offensive, or unauthorized content.',
        'Datum Consulting Group reserves the right to restrict access to users who violate these terms.',
      ],
    },
    {
      title: '5. Prohibited Uses:',
      paragraphs: ['When using this Website, you agree to:'],
      bullets: [
        'Engage in any unlawful activities or violate applicable laws and regulations.',
        'Attempt to gain unauthorized access to our systems, servers, or networks.',
        'Perform activities such as sniffing, Distributed Denial of Service (DDoS) attacks, SQL injection, or unauthorized crawling.',
        'Misuse the website\'s content or functionality in any way that disrupts its operation or compromises its security.',
        'Datum Consulting Group reserves the right to take appropriate action, including restricting access if prohibited uses are detected.',
      ],
    },
    {
      title: 'Termination of Access',
      paragraphs: ['We may terminate or restrict access to our website if we detect illegal activities, including but not limited to sniffing, DDoS attacks, SQL injection attempts, or unauthorized crawling. Such actions are taken to protect the integrity and security of our website and its users. Datum Consulting Group reserves the right to pursue legal remedies against individuals or entities engaging in such activities.'],
    },
    {
      title: '6. Third-Party Links',
      paragraphs: ['This Website may contain links to third-party websites for your convenience. Datum Consulting Group does not endorse or assume responsibility for the content, privacy policies, or practices of these external sites.'],
    },
    {
      title: '7. Disclaimer of Warranties',
      paragraphs: ['The Website and its content are provided “as is” without any warranties, express or implied. Datum Consulting Group does not guarantee the accuracy, completeness, or reliability of the information on the Website. Datum Consulting Group reserves the right to modify, update, or remove any content on this website at any time without prior notice. This includes case studies, insights, and other materials. Such modifications are intended to ensure the accuracy and relevance of the information provided.'],
    },
    {
      title: '8. Privacy Commitment',
      paragraphs: ['Your privacy is important to us. For details on how we collect, use, and protect your personal data, please refer to our Privacy Statement. By using our website, you acknowledge and agree to the practices outlined in our Privacy Statement.'],
    },
    {
      title: '9. Limitation of Liability',
      paragraphs: ['To the fullest extent permitted by law, Datum Consulting Group shall not be liable for any direct, indirect, incidental, or consequential damage arising from your use of the Website or reliance on its content.'],
    },
    {
      title: '10. Indemnification',
      paragraphs: ['You agree to indemnify and hold Datum Consulting Group harmless from any claims, damages, or expenses arising from your use of the Website or violation of these Terms of Use.'],
    },
    {
      title: '11. Governing Lawy',
      paragraphs: ['These Terms of Use are governed by the laws of New Zealand. Any disputes arising from these terms shall be resolved in the courts of New Zealand. For users accessing the website from other jurisdictions, local laws may apply to the extent required by those jurisdictions. Datum Consulting Group ensures compliance with applicable international and local regulations.'],
    },
    {
      title: '12. Changes to Terms',
      paragraphs: ['Datum Consulting Group reserves the right to modify these Terms of Use at any time. Updates will be posted on this page, and it is your responsibility to review them periodically.'],
    },
    {
      title: '13. Contact Information',
      paragraphs: ['For questions or concerns regarding these Terms of Use, please contact us at: contacts@datumhq.com'],
    },
  ],
  source: source('terms-of-use'),
};

const clientPerspectives = {
  title: 'Client Perspectives',
  sections: [
    {
      title: 'Sanjiv Vohra',
      paragraphs: [
        'President & CEO, Security Bank',
        'This technology transformation is strengthened by key partnerships with AWS, Accenture, IBM, and Datum; and core product platforms enabling real-time payments with software provider ACI Worldwide, a first in the Philippine market; and Intellect Design Arena in cash management, liquidity, and loan origination.',
      ],
    },
    {
      title: 'Chuong Thai',
      paragraphs: [
        'Head of Applications, BAOVIET Bank',
        'The partnership with Datum has empowered us to support the business lines, with your guidance and collaboration, we have improved our Automation Performance, reduce cost in operation.',
      ],
    },
  ],
  source: source('success-story-2'),
};

const publishedTeam = Object.fromEntries(leaders.map(({ id, name, role, bio }) => [id, {
  title: name,
  lead: role,
  sections: [{ paragraphs: [bio] }],
  source: team.source,
}]));

export const companyArticles = {
  'datum-home': {
    title: datumBrand.home.title,
    lead: datumBrand.home.description,
    sections: [
      ...datumBrand.home.sections.slice(0, 6),
      {
        title: 'Datum in figures',
        bullets: datumBrand.home.metrics.map(({ value, label }) => `${value} ${label}`),
      },
      ...datumBrand.home.sections.slice(6),
    ],
    source: datumBrand.home.source,
  },
  'about-datum': about,
  'our-team': team,
  ...publishedTeam,
  careers,
  'current-jobs': {
    title: 'Current Jobs',
    lead: 'Datum’s official Current Jobs page displayed a publishing placeholder when reviewed.',
    sections: [{ paragraphs: ['See the source listing for the latest job information.'] }],
    source: source('current-jobs'),
  },
  'contact-datum': contact,
  'contact-us': contact,
  'datum-privacy-statement': privacy,
  'privacy-statement': privacy,
  'datum-terms-of-use': terms,
  'terms-of-use': terms,
  'client-perspectives': clientPerspectives,
  'success-story-2': {
    title: 'Success Stories',
    sections: [
      {
        title: 'Featured banking projects',
        bullets: [
          'Platform Customization, with 99.9% platform uptime reported by Datum.',
          'Premier Banking, with more than 30 standardized environments reported by Datum.',
        ],
      },
      {
        title: 'Other achievements',
        bullets: [
          'GenAI Sales Dashboard for an insurer’s sales analysis.',
          'Solar Energy for battery use and energy sales planning.',
          'Kong Gateway on EKS for consistent API management.',
          'Time-to-Insight Optimization for NoSQL Datasets for faster data pipeline delivery.',
        ],
      },
      {
        title: 'Our partners and clients',
        paragraphs: ['The official case index names Datum’s technology partners and presents client feedback from Security Bank and BAOVIET Bank.'],
      },
    ],
    source: source('success-story-2'),
  },
};
