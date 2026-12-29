import type { PhotoKey } from './photos';

export const COMPANY = {
  brandName: 'AZIWA INFOSYSTEMS',
  legalName: 'Aziwa Infosystems Private Limited',
  domain: 'https://aziwainfosys.com',
  domainLabel: 'aziwainfosys.com',
  tagline: 'Delivering Actionable Information',
  industry: 'Information Technology (IT)',
  businessModel: 'Product-Based IT Company & Enterprise Software Engineering',
  incorporationDate: 'January 27, 2011',
  registrationAuthority: 'Registrar of Companies, Chennai',
  registeredAddress: {
    line1: 'Flat No. G6, Sathya Apartment',
    line2: 'No. 1, Dr. Thomas Road, 2nd Street, T.\u00a0Nagar',
    cityStatePin: 'Chennai, Tamil Nadu – 600017',
    country: 'India',
    full: 'Flat No. G6, Sathya Apartment, No. 1, Dr. Thomas Road, 2nd Street, T. Nagar, Chennai, Tamil Nadu – 600017, India',
  },
  /** Shown on the contact page and footer once filled in. Leave '' to hide. */
  contact: { email: 'support@aziwainfosys.com', phone: '', hours: '' },
} as const;

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Team', to: '/team' },
] as const;

export const LEGAL_LINKS = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms and Conditions', to: '/terms-and-conditions' },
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
      'Structured operational reporting and executive dashboard modules designed to convert transactional records into actionable business information.',
    overview:
      'One place to see how the business is running. Dashboards, scheduled reports and survey results draw on the same structured data, so management and operations review the same numbers.',
    features: [
      'Configurable KPI and operational dashboard layouts',
      'Structured survey capture and aggregated response reporting',
      'Centralized database querying and scheduled summary exports',
      'Role-scoped visibility for management and operational teams',
    ],
    benefits: [
      'Reduces manual spreadsheet consolidation across departments',
      'Creates a single structured view of operational activity',
      'Supports repeatable review cadences for leadership decisions',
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
      'End-to-end retail software workflows covering store operations, billing hooks, and structured accounting integration.',
    overview:
      'Connects the billing counter to the back office. Sales, stock and invoices are recorded once and flow through to accounting and management reports across every outlet.',
    features: [
      'Store-level billing and transactional record management',
      'Inventory and SKU status visibility across locations',
      'Integration readiness for accounting and tax reporting workflows',
      'Standardized reporting exports for finance and audit review',
    ],
    benefits: [
      'Aligns front-counter activity with back-office reconciliation',
      'Improves visibility into stock movement and daily turnover',
      'Minimizes duplicate data entry between sales and accounting',
    ],
    useCases: [
      'Multi-outlet retail chains and specialty stores',
      'Wholesale distribution counters',
      'E-commerce and physical storefront synchronization',
    ],
  },
  {
    slug: 'business-process-workflow-suite',
    photo: 'stickyFlow',
    category: 'Enterprise Software',
    name: 'Business Process Engineering Suite',
    summary:
      'Custom-configured enterprise applications that standardize approvals, data handoffs, and cross-team operational workflows.',
    overview:
      'Turns approvals and handoffs into a tracked workflow. Every request has an owner, a stage and a history, and connects to the databases your teams already use.',
    features: [
      'Structured workflow routing and stage-based approvals',
      'Centralized record history and audit-ready change logs',
      'API-driven integration with existing enterprise databases',
      'Modular screens tailored to department-specific processes',
    ],
    benefits: [
      'Replaces fragmented email and spreadsheet handoffs',
      'Clarifies ownership and pending action items across teams',
      'Maintains consistent data standards throughout operations',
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
      'Android and cross-platform mobile application modules for field data capture, surveys, and real-time operational sync.',
    overview:
      'Puts data capture where the work happens. Field teams complete surveys and inspections on their phones, and the results reach your central reporting systems through an API.',
    features: [
      'Mobile-first forms for structured field surveys and inspections',
      'Backend API synchronization with enterprise databases',
      'User authentication and role-aware screen access',
      'Responsive interfaces built for handheld field workflows',
    ],
    benefits: [
      'Captures accurate data directly at the point of activity',
      'Eliminates delayed paper-to-system transcription',
      'Connects field teams seamlessly with central reporting',
    ],
    useCases: [
      'Field service verification and status updates',
      'On-site retail audits and feedback surveys',
      'Distributed supply chain check-ins',
    ],
  },
];

export interface SolutionCategory {
  photo: PhotoKey;
  category: string;
  title: string;
  description: string;
  capabilities: string[];
}

export const SOLUTIONS: SolutionCategory[] = [
  {
    photo: 'pairReview',
    category: 'Engineering',
    title: 'Enterprise & Custom Application Development',
    description:
      'Design and build of tailored web and enterprise applications engineered around specific operational workflows, user roles, and long-term maintainability.',
    capabilities: [
      'Requirements analysis and solution architecture',
      'Custom web application and client portal development',
      'Legacy workflow modernization and modular rebuilds',
      'Ongoing maintenance and functional enhancement',
    ],
  },
  {
    photo: 'erpFactory',
    category: 'ERP & CRM',
    title: 'ERP & CRM Systems',
    description:
      'Business systems that bring purchasing, stock, finance, sales and customer records together, so each department works from the same information.',
    capabilities: [
      'Purchasing, inventory and order management',
      'Finance and accounting integration',
      'Lead, contact and follow-up tracking',
      'Role-based access for each department',
    ],
  },
  {
    photo: 'phoneInUse',
    category: 'Mobility',
    title: 'Mobile Application Development',
    description:
      'Business-focused mobile applications extending core enterprise data and field workflows onto Android and cross-platform devices.',
    capabilities: [
      'Android application engineering and API connectivity',
      'Field data collection and mobile survey tools',
      'Secure backend synchronization with enterprise systems',
      'Cross-platform interface design and rollout support',
    ],
  },
  {
    photo: 'processNotes',
    category: 'Operations',
    title: 'Business Process Engineering',
    description:
      'Structured review and software enablement of core business processes to remove operational bottlenecks and standardize how information flows.',
    capabilities: [
      'Current-state process mapping and gap review',
      'Standardized digital workflow design',
      'Exception handling and operational tracking',
      'Change adoption documentation for teams',
    ],
  },
  {
    photo: 'serverLights',
    category: 'Data & Integration',
    title: 'Database Services & System Integration',
    description:
      'Reliable database design, migration, optimization, and API integration connecting siloed business software into a cohesive data foundation.',
    capabilities: [
      'Relational database modeling and performance tuning',
      'Data migration and structural consolidation',
      'Third-party API and accounting system integration',
      'Cross-system synchronization and validation logic',
    ],
  },
  {
    photo: 'analyticsLaptop',
    category: 'Intelligence',
    title: 'Dashboard Creation, Analytics & Surveys',
    description:
      'Decision-support dashboards and structured survey pipelines that turn scattered records into clear, timely operational visibility.',
    capabilities: [
      'Executive and departmental reporting dashboards',
      'Structured survey collection and processing workflows',
      'Consolidated operational metrics and drill-downs',
      'Scheduled reporting exports for stakeholders',
    ],
  },
  {
    photo: 'touchBilling',
    category: 'Commerce',
    title: 'Retail & Billing Solutions',
    description:
      'Practical software capabilities tailored to retail environments, supporting store billing, operational control, and back-office alignment.',
    capabilities: [
      'Retail workflow digitization and storefront reporting',
      'Invoice and accounting workflow connectivity',
      'Multi-location visibility for stock and transactions',
      'Customer transaction record organization',
    ],
  },
];

export const CORE_VALUES = [
  {
    title: 'Clarity Over Complexity',
    description:
      'We build systems that organize data cleanly and present information teams can immediately understand and act upon.',
  },
  {
    title: 'Process-First Engineering',
    description:
      'Technology choices follow real operational requirements, ensuring every workflow, screen, and integration serves a concrete purpose.',
  },
  {
    title: 'Long-Term Maintainability',
    description:
      'Clean architecture, documented interfaces, and structured data models keep software dependable as business requirements expand.',
  },
  {
    title: 'Direct Accountability',
    description:
      'Transparent communication, realistic scoping, and honest documentation guide every engagement from discovery through delivery.',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Actionable Information Focus',
    description:
      'Every application, dashboard, and integration is designed to turn raw operational activity into reliable decision-ready information.',
  },
  {
    title: 'Product & Process Alignment',
    description:
      'We pair product-minded software architecture with business process engineering so solutions fit real-world teams without unnecessary friction.',
  },
  {
    title: 'Modular & Scalable Architecture',
    description:
      'Reusable application foundations and clean API integrations make it straightforward to expand features, outlets, or data sources over time.',
  },
  {
    title: 'Cross-Industry Grounding',
    description:
      'Experience spanning supply chain, retail, telecom, and hospitality brings practical operational awareness to each implementation.',
  },
];

/** Section id used for links such as /solutions#erp-crm */
export const solutionAnchor = (category: string) => category.toLowerCase().replace(/[^a-z]+/g, '-');
