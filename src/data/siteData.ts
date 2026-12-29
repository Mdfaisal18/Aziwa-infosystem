import type { PhotoKey } from './photos';

export const COMPANY = {
  brandName: 'AZIWA INFOSYSTEMS',
  legalName: 'Aziwa Infosystems Private Limited',
  domain: 'https://aziwainfosys.com',
  domainLabel: 'aziwainfosys.com',
  tagline: 'Delivering Actionable Information',
  industry: 'Information Technology (IT)',
  businessModel: 'IT Services and Software Products',
  incorporationDate: 'January 27, 2011',
  registrationAuthority: 'Registrar of Companies, Chennai',
  registeredAddress: {
    line1: 'Flat No. G6, Sathya Apartment',
    line2: 'No. 1, Dr. Thomas Road, 2nd Street, T.\u00a0Nagar',
    cityStatePin: 'Chennai, Tamil Nadu – 600017',
    country: 'India',
    full: 'Flat No. G6, Sathya Apartment, No. 1, Dr. Thomas Road, 2nd Street, T. Nagar, Chennai, Tamil Nadu – 600017, India',
  },
  /** Shown on the contact and legal pages once filled in. Leave '' to hide. */
  contact: { email: 'support@aziwainfosys.com', phone: '', hours: '' },
} as const;

/** Main menu, repeated in the footer. The header shows Contact as its button. */
export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Products', to: '/products' },
  { label: 'Team', to: '/team' },
  { label: 'Contact', to: '/contact' },
] as const;

/** The footer lists the main services only; the Services page has them all. */
export const FOOTER_SERVICES = [
  { label: 'AI & Machine Learning', to: '/services/artificial-intelligence' },
  { label: 'Cloud Computing', to: '/services/cloud-computing' },
  { label: 'Cybersecurity', to: '/services/cybersecurity' },
  { label: 'Software Development', to: '/services/software-development' },
  { label: 'Automation & Digital Transformation', to: '/services/business-process-automation' },
] as const;

/** Official profiles only. While a value is '' the footer shows that icon without a link. */
export const SOCIAL_LINKS: Record<'linkedin' | 'instagram' | 'facebook' | 'youtube', string> = {
  linkedin: 'https://www.linkedin.com/company/aziwa-infosystems-pvt-ltd',
  instagram: '',
  facebook: '',
  youtube: '',
};

export const LEGAL_LINKS = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms & Conditions', to: '/terms-and-conditions' },
  { label: 'Imprint', to: '/imprint' },
] as const;

export interface ProductItem {
  slug: string;
  category: string;
  name: string;
  summary: string;
  overview: string;
  photo: PhotoKey;
  features: string[];
  benefits: string[];
  useCases: string[];
}

/** Product catalogue. Add an entry here and it appears across the site. */
export const PRODUCTS: ProductItem[] = [
  {
    slug: 'analytics-reporting-platform',
    photo: 'reportLaptop',
    category: 'Analytics & BI',
    name: 'Executive Dashboard & Analytics Platform',
    summary:
      'Dashboards and scheduled reports that turn daily transactions into figures management can act on.',
    overview:
      'One place to see how the business is running. Dashboards, scheduled reports and survey results draw on the same structured data, so management and operations review the same numbers.',
    features: [
      'Configurable dashboards for key figures and daily operations',
      'Survey capture with combined response reporting',
      'Central database queries and scheduled summary exports',
      'Role-based views for management and operational teams',
    ],
    benefits: [
      'Reduces manual spreadsheet consolidation across departments',
      'Creates a single structured view of operational activity',
      'Gives leadership the same figures at every review',
    ],
    useCases: [
      'Periodic management performance reviews',
      'Multi-location retail and branch reporting',
      'Customer and field survey aggregation',
    ],
  },
  {
    slug: 'retail-operations-suite',
    photo: 'storePayment',
    category: 'Retail & Commerce',
    name: 'Retail Operations & Billing Suite',
    summary:
      'Store billing, stock and accounting in one connected system, from the counter to the back office.',
    overview:
      'Connects the billing counter to the back office. Sales, stock and invoices are recorded once and flow through to accounting and management reports across every outlet.',
    features: [
      'Billing and transaction records for each store',
      'Stock status by item and location',
      'Integration with accounting and tax reporting',
      'Standard exports for finance and audit review',
    ],
    benefits: [
      'Keeps counter sales and back-office records in step',
      'Improves visibility into stock movement and daily turnover',
      'Reduces duplicate entry between sales and accounting',
    ],
    useCases: [
      'Multi-outlet retail chains and specialty stores',
      'Wholesale distribution counters',
      'Online and physical stores that share stock',
    ],
  },
  {
    slug: 'business-process-workflow-suite',
    photo: 'stickyFlow',
    category: 'Enterprise Software',
    name: 'Business Process Engineering Suite',
    summary:
      'Configurable workflows that standardise approvals, handoffs and requests between teams.',
    overview:
      'Turns approvals and handoffs into a tracked workflow. Every request has an owner, a stage and a history, and connects to the databases your teams already use.',
    features: [
      'Workflow routing with stage-by-stage approvals',
      'Central record history and change logs for audits',
      'API-driven integration with existing enterprise databases',
      'Modular screens tailored to department-specific processes',
    ],
    benefits: [
      'Replaces fragmented email and spreadsheet handoffs',
      'Shows who owns each request and what is pending',
      'Keeps records consistent across departments',
    ],
    useCases: [
      'Procurement and vendor coordination pipelines',
      'Internal service requests and exception tracking',
      'Supply chain milestone documentation',
    ],
  },
  {
    slug: 'mobile-field-operations-app',
    photo: 'storeTablet',
    category: 'Mobile Solutions',
    name: 'Mobile Field & Survey Application Framework',
    summary:
      'Android and cross-platform app modules for field data capture, inspections and surveys.',
    overview:
      'Puts data capture where the work happens. Field teams complete surveys and inspections on their phones, and the results reach your central reporting systems through an API.',
    features: [
      'Mobile forms for field surveys and inspections',
      'Synchronisation with central databases through an API',
      'Secure sign-in and role-based screens',
      'Interfaces designed for one-handed use in the field',
    ],
    benefits: [
      'Captures data where the work happens',
      'Removes the wait for paper forms to be typed up',
      'Connects field teams with central reporting',
    ],
    useCases: [
      'Field service verification and status updates',
      'On-site retail audits and feedback surveys',
      'Supply chain check-ins across sites',
    ],
  },
];

export const CORE_VALUES = [
  {
    title: 'Clarity over complexity',
    description: 'We organise data cleanly and present it so that people can understand it and act on it straight away.',
  },
  {
    title: 'Process before technology',
    description: 'Tools are chosen after we understand the work. Every screen, model and integration must serve a purpose you can name.',
  },
  {
    title: 'Security from the start',
    description: 'Access rights, data protection and recovery are part of the first design, not an addition before launch.',
  },
  {
    title: 'Direct accountability',
    description: 'We scope realistically, document what we build and tell you early when something needs to change.',
  },
];

/** Ways to work with us, shown on the About page. */
export const ENGAGEMENTS = [
  {
    title: 'A defined project',
    description: 'You have a system to build, move or replace. We agree the scope and deliver it in stages you can review.',
  },
  {
    title: 'A product, configured for you',
    description: 'One of our software products covers most of your needs. We set it up, load your data and adapt the rest.',
  },
  {
    title: 'Advice before a decision',
    description: 'You need an outside view on architecture, security or suppliers. You receive a written recommendation.',
  },
  {
    title: 'Ongoing support',
    description: 'Your applications need monitoring, maintenance and small improvements under an agreed service scope.',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Information you can act on',
    description: 'Each application, dashboard and AI model is judged by one question: does it help someone make a better decision?',
  },
  {
    title: 'Process and product experience',
    description: 'We build our own products as well as custom systems, so we know what software needs after its first release.',
  },
  {
    title: 'One team across the stack',
    description: 'Application, data, cloud and security work is planned together, with no gaps between separate suppliers.',
  },
  {
    title: 'Grounded in your industry',
    description: 'Our experience spans supply chain, retail, telecom and hospitality, where systems have to work during the busiest hour.',
  },
];

/** Opens the contact form with the topic already chosen. */
export const enquiryLink = (topic: string) => `/contact?subject=${encodeURIComponent(topic)}`;
