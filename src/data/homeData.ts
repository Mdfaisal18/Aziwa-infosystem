import type { PhotoKey } from './photos';

export interface BusinessSystem {
  name: string;
  photo: PhotoKey;
  summary: string;
  modules: string[];
  /** Product page, when a ready-made product covers this system. */
  to?: string;
}

export const BUSINESS_SYSTEMS: BusinessSystem[] = [
  {
    name: 'ERP software',
    photo: 'erpStockroom',
    summary:
      'Run purchasing, stock, orders and finance from one system. When goods arrive or leave, every department sees the same figures.',
    modules: ['Purchasing and suppliers', 'Inventory and warehouses', 'Orders and dispatch', 'Finance integration'],
  },
  {
    name: 'CRM software',
    photo: 'crmMeeting',
    summary:
      'Keep every lead, call and follow-up in one place, so a customer never has to explain the same thing twice.',
    modules: ['Leads and pipeline', 'Contact history', 'Follow-up reminders', 'Sales reports'],
  },
  {
    name: 'Billing software',
    photo: 'billingCounter',
    summary:
      'Bill quickly at the counter and close the day without re-entering a single invoice. Stock and accounts update as you sell.',
    modules: ['Counter billing', 'Returns and discounts', 'Multi-outlet stock', 'Day-close summary'],
    to: '/products/retail-operations-suite',
  },
];

/** One example process, before and after automation. */
export const AUTOMATION = {
  manual: [
    'An order arrives by email or phone',
    'Someone types it into a spreadsheet',
    'A manager is chased for approval',
    'Accounts enters it all again',
    'The report is built at month end',
  ],
  automated: [
    'The order is captured once',
    'Rules check price and stock',
    'The approver gets a notification',
    'Invoice and stock update together',
    'The dashboard shows it straight away',
  ],
};

export const PROCESS = [
  {
    name: 'Discover',
    text: 'We talk to the people who do the work and map how information moves today.',
    output: 'A process map and a list of priorities',
  },
  {
    name: 'Plan and design',
    text: 'We agree the scope, sketch each screen and choose the architecture before any code is written.',
    output: 'A written scope and screen designs',
  },
  {
    name: 'Build',
    text: 'We develop in short stages and show you working software along the way.',
    output: 'Regular demos you can comment on',
  },
  {
    name: 'Test',
    text: 'We check features, access rights and data against real situations from your business.',
    output: 'A tested version your team has tried',
  },
  {
    name: 'Launch',
    text: 'We move your data, set up the live system and show each group of users what they need.',
    output: 'A live system and user guidance',
  },
  {
    name: 'Support',
    text: 'We maintain the software and extend it as your business changes.',
    output: 'Maintenance and planned improvements',
  },
];

export const EXPERTISE = [
  { area: 'AI and data', items: ['Machine learning models', 'Document processing', 'Database design', 'Dashboards and reports'] },
  { area: 'Cloud', items: ['Microsoft Azure', 'Migration planning', 'Release automation', 'Backup and recovery'] },
  { area: 'Security', items: ['Access management', 'Security reviews', 'Encryption', 'Audit trails'] },
  { area: 'Applications', items: ['Web and enterprise portals', 'Android and cross-platform', 'RESTful APIs', 'System integration'] },
];

export const FAQS = [
  {
    q: 'Do you sell ready-made products or build custom software?',
    a: 'Both. You can start with one of our products and have it configured for your process, or ask us to design and build a system from the ground up.',
  },
  {
    q: 'Do we need a lot of data before we can use AI?',
    a: 'Not always. Document reading and assistants can work with the files you already have, while forecasting needs a reliable history. We review a sample first and tell you if a simpler solution would do the job.',
  },
  {
    q: 'Can you work with the systems we already use?',
    a: 'Usually, yes. We integrate with databases, accounting software and third-party services through their APIs. We review your current systems first and tell you what is practical.',
  },
  {
    q: 'How do you protect our data during a project?',
    a: 'Access is limited to the people who need it, test and live environments are kept apart, and confidentiality is agreed in writing before you share sensitive material.',
  },
  {
    q: 'How much does a project cost, and how long does it take?',
    a: 'It depends on the scope: users, screens, integrations and the amount of data. After a first conversation and a short discovery phase, you receive a written scope with an estimate to decide on.',
  },
  {
    q: 'What happens after launch?',
    a: 'We can maintain, monitor and extend the software. The support you need and its terms are set out in a written agreement.',
  },
  {
    q: 'Do you work with clients outside India?',
    a: 'We are based in Chennai and welcome enquiries from other countries. Workshops, demonstrations and reviews can take place online.',
  },
];

/**
 * Client proof. Add only verified projects and genuine, approved quotes.
 * The homepage section appears automatically once either list has an entry.
 */
export interface CaseStudy {
  client: string;
  title: string;
  summary: string;
  result: string;
}
export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
}
export const CASE_STUDIES: CaseStudy[] = [];
export const TESTIMONIALS: Testimonial[] = [];
