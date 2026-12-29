import type { PhotoKey } from './photos';

export interface BusinessSystem {
  name: string;
  photo: PhotoKey;
  summary: string;
  modules: string[];
  to: string;
}

export const BUSINESS_SYSTEMS: BusinessSystem[] = [
  {
    name: 'ERP software',
    photo: 'erpStockroom',
    summary:
      'Run purchasing, stock, orders and finance from one system. When goods arrive or leave, every department sees the same figures.',
    modules: ['Purchasing and suppliers', 'Inventory and warehouses', 'Orders and dispatch', 'Finance integration'],
    to: '/solutions#erp-crm',
  },
  {
    name: 'CRM software',
    photo: 'crmMeeting',
    summary:
      'Keep every lead, call and follow-up in one place, so a customer never has to explain the same thing twice.',
    modules: ['Leads and pipeline', 'Contact history', 'Follow-up reminders', 'Sales reports'],
    to: '/solutions#erp-crm',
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

export interface Service {
  name: string;
  photo: PhotoKey;
  text: string;
  points: string[];
  to: string;
}

export const SERVICES: Service[] = [
  {
    name: 'Custom software development',
    photo: 'customCode',
    text: 'When no ready-made product fits, we design a system around your process, your users and the rules your business follows.',
    points: ['Requirements and architecture', 'Client and staff portals', 'Rebuilding older systems'],
    to: '/solutions#engineering',
  },
  {
    name: 'Web application development',
    photo: 'webWireframes',
    text: 'Fast, responsive applications your team and customers can open in any browser, with access set by role.',
    points: ['Interface design', 'Secure sign-in and roles', 'API integration'],
    to: '/solutions#engineering',
  },
  {
    name: 'Mobile application development',
    photo: 'mobileDashboard',
    text: 'Android and cross-platform apps that let people record work where it happens and send it straight to your central system.',
    points: ['Field data and surveys', 'Backend sync', 'Rollout support'],
    to: '/solutions#mobility',
  },
  {
    name: 'Cloud, data and integration',
    photo: 'cloudNetwork',
    text: 'We connect the software you already use, move data out of spreadsheets and older databases, and set up cloud environments to run it.',
    points: ['Microsoft Azure environments', 'Data migration', 'Accounting and third-party APIs'],
    to: '/solutions#data-integration',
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

export const BENEFITS = [
  { feature: 'One shared database', benefit: 'Every department works from the same numbers, so meetings start with decisions instead of reconciling sheets.' },
  { feature: 'Role-based access', benefit: 'People see what their job needs. Sensitive records stay with those responsible for them.' },
  { feature: 'Live dashboards', benefit: 'Managers notice a problem while there is still time to act on it.' },
  { feature: 'Tracked approvals', benefit: 'Every request has an owner and a history, so nothing gets lost in an inbox.' },
  { feature: 'Modular design', benefit: 'Start with the part you need most and add outlets, users or modules later.' },
];

export const EXPERTISE = [
  { area: 'Web and enterprise', items: ['Responsive web applications', 'Enterprise portals', 'RESTful APIs', 'Role-based access control'] },
  { area: 'Mobile', items: ['Android applications', 'Cross-platform apps', 'Backend connectivity', 'Survey and field modules'] },
  { area: 'Data and analytics', items: ['Database design', 'Migration and consolidation', 'Dashboards and reports', 'Survey processing'] },
  { area: 'Cloud and delivery', items: ['Microsoft Azure', 'Release automation', 'System integration', 'Environment security'] },
];

export const FAQS = [
  {
    q: 'Do you sell ready-made products or build custom software?',
    a: 'Both. You can start with one of our products and have it configured for your process, or ask us to design and build a system from the ground up.',
  },
  {
    q: 'Can your software work with the systems we already use?',
    a: 'Usually, yes. We integrate with databases, accounting software and third-party services through their APIs. We review your current systems first and tell you what is practical.',
  },
  {
    q: 'We run on spreadsheets. Can you move our data?',
    a: 'Yes. Data migration is part of our service. We clean and check your records, load them into the new system and ask you to verify the result before launch.',
  },
  {
    q: 'How much does a project cost, and how long does it take?',
    a: 'It depends on the scope: how many users, screens, integrations and how much data. After a first conversation and a short discovery phase, you receive a written scope with an estimate to decide on.',
  },
  {
    q: 'Do you build mobile apps as well as web applications?',
    a: 'Yes. We build Android and cross-platform apps, often connected to a web application so office and field teams share the same data.',
  },
  {
    q: 'What happens after launch?',
    a: 'We can maintain and extend the software. The support you need and its terms are set out in a written agreement.',
  },
  {
    q: 'Where are you based?',
    a: 'Our registered office is in T. Nagar, Chennai, India. The company was incorporated in 2011.',
  },
];

export const ENQUIRY_TOPICS = ['ERP software', 'CRM software', 'Billing software', 'Custom software', 'Web or mobile app', 'Business automation', 'Something else'];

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
