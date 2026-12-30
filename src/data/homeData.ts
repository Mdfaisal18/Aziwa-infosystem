import type { PhotoKey } from './photos';

export interface BusinessSystem {
  name: string;
  photo: PhotoKey;
  summary: string;
  modules: string[];
}

/** Systems we develop to order. They are a service, not packaged products. */
export const BUSINESS_SYSTEMS: BusinessSystem[] = [
  {
    name: 'ERP systems',
    photo: 'erpStockroom',
    summary:
      'We build and connect the modules your departments need, so purchasing, stock, orders and finance work from the same records.',
    modules: ['Purchasing and suppliers', 'Inventory and warehouses', 'Orders and dispatch', 'Finance integration'],
  },
  {
    name: 'CRM systems',
    photo: 'crmMeeting',
    summary:
      'We develop customer systems around the way your team sells and supports, with every lead, call and follow-up in one place.',
    modules: ['Leads and pipeline', 'Contact history', 'Follow-up reminders', 'Sales reports'],
  },
  {
    name: 'Billing and reporting systems',
    photo: 'billingCounter',
    summary:
      'We design billing around your prices and rules, link it to stock and accounts, and report on it in clear dashboards.',
    modules: ['Billing and invoicing', 'Stock and accounts links', 'Branch reporting', 'Management dashboards'],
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
    text: 'We talk to the people who do the work, map how information moves today and list what slows it down. Existing systems, data and constraints are part of the picture.',
    output: 'A process map and a list of priorities',
  },
  {
    name: 'Plan and design',
    text: 'We agree the scope, sketch each screen and choose the architecture before any code is written. Priorities, budget and responsibilities are set out in writing.',
    output: 'A written scope and screen designs',
  },
  {
    name: 'Build',
    text: 'We develop in short stages and show you working software along the way. You can comment and change priorities while adjustments are still inexpensive.',
    output: 'Regular demos you can comment on',
  },
  {
    name: 'Test',
    text: 'We check features, access rights, performance and data against real situations from your business, and your own team tries the system before launch.',
    output: 'A tested version your team has tried',
  },
  {
    name: 'Launch',
    text: 'We move your data, set up the live system and show each group of users what they need. The first days are followed closely, so questions are answered quickly.',
    output: 'A live system and user guidance',
  },
  {
    name: 'Support',
    text: 'We maintain, monitor and extend the system as your business changes. Updates, small improvements and larger additions follow an agreed scope.',
    output: 'Maintenance and planned improvements',
  },
];

export const EXPERTISE = [
  {
    area: 'AI and data',
    text: 'From raw records to forecasts, assistants and reports.',
    items: ['Machine learning models', 'Generative AI and chatbots', 'Document processing', 'Database design', 'Dashboards and reports'],
  },
  {
    area: 'Cloud',
    text: 'Environments that are planned, automated and monitored.',
    items: ['AWS, Azure and Google Cloud', 'Migration planning', 'DevOps and CI/CD pipelines', 'Infrastructure management', 'Backup and recovery'],
  },
  {
    area: 'Security',
    text: 'Protection for systems, accounts and business records.',
    items: ['Security assessments', 'Vulnerability management', 'Network security', 'Access management', 'Encryption'],
  },
  {
    area: 'Applications',
    text: 'Software for customers, office teams and people on the move.',
    items: ['Web and enterprise applications', 'Android and cross-platform apps', 'UI/UX design', 'REST APIs', 'System integration'],
  },
];

/** Everyday problems and the service that addresses each one. Shown on the homepage. */
export const CHALLENGES = [
  {
    title: 'Systems that do not talk to each other',
    text: 'Orders, customers and invoices are entered several times. We connect your applications so that information is recorded once and shared.',
    link: 'Software and integration',
    to: '/services/software-development',
  },
  {
    title: 'Routine work that takes up the day',
    text: 'Approvals wait in inboxes and data is copied by hand. We turn repeated steps into workflows that move on by themselves.',
    link: 'Automation',
    to: '/services/business-process-automation',
  },
  {
    title: 'Old applications and ageing servers',
    text: 'They still work, but nobody wants to touch them. We plan a renewal in stages, so the business can keep running.',
    link: 'Consulting and modernisation',
    to: '/services/it-consulting-digital-transformation',
  },
  {
    title: 'Doubts about security',
    text: 'You are not sure who can reach which data or whether a backup would work. We review the risks and close the serious gaps first.',
    link: 'Cybersecurity',
    to: '/services/cybersecurity',
  },
  {
    title: 'Interest in AI without a starting point',
    text: 'There are many ideas and no clear first project. We help you choose one useful task and test it with your own data.',
    link: 'AI and machine learning',
    to: '/services/artificial-intelligence',
  },
  {
    title: 'Systems that slow down as you grow',
    text: 'More users and more locations need more capacity. We set up cloud environments that can expand and keep costs visible.',
    link: 'Cloud computing',
    to: '/services/cloud-computing',
  },
];

export const FAQS = [
  {
    q: 'Can you develop an ERP, CRM or billing system for us?',
    a: 'Yes, as custom enterprise software. We do not sell packaged software: we design and build the modules you need, or connect and improve the systems you already have.',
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
    q: 'Which service should we start with?',
    a: 'Start with the problem that costs you the most time or worry. If you are not sure which service it belongs to, describe the situation and we will suggest a first step. Many projects combine two or three services.',
  },
  {
    q: 'Can we begin with a small project?',
    a: 'Yes. A review, a trial or a first version of an application is a sensible way to get to know each other. It also gives you a result to judge before you decide on anything larger.',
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

/** Client quotes. Add only genuine, approved ones; the homepage section then appears. */
export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
}
export const TESTIMONIALS: Testimonial[] = [];
