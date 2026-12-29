export const ASSETS = {
  heroArchitecture: '/src/assets/images/hero_corporate_architecture_1798519000068.jpg',
  aboutStudio: '/src/assets/images/about_engineering_studio_1798519000615.jpg',
  solutionsData: '/src/assets/images/solutions_data_visual_1798519000118.jpg',
  industryLogistics: '/src/assets/images/industry_logistics_facility_1798519001729.jpg',
  industryRetail: '/src/assets/images/industry_retail_interior_1798519002137.jpg',
} as const;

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
    line2: 'No. 1, Dr. Thomas Road, 2nd Street, T. Nagar',
    cityStatePin: 'Chennai, Tamil Nadu – 600017',
    country: 'India',
    full: 'Flat No. G6, Sathya Apartment, No. 1, Dr. Thomas Road, 2nd Street, T. Nagar, Chennai, Tamil Nadu – 600017, India',
    verificationNote:
      'Displayed from public corporate registration records. Confirm operational office address before final launch.',
  },
  contact: {
    emailPlaceholder: '[Official business email to be confirmed]',
    publicRecordEmail: 'anwer.basha@aziwa.com',
    phonePlaceholder: '[Official direct telephone number to be confirmed]',
    hoursPlaceholder: '[Business hours & support SLA to be confirmed]',
  },
} as const;

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Industries', to: '/industries' },
  { label: 'Technology', to: '/technology' },
] as const;

export interface ProductItem {
  slug: string;
  code: string;
  category: string;
  name: string;
  statusNote: string;
  summary: string;
  overview: string;
  image?: string;
  imageAlt?: string;
  features: string[];
  benefits: string[];
  useCases: string[];
  technologyNote: string;
}

/**
 * Reusable product catalog.
 * No fictional product names are invented. Each entry reflects a documented
 * offering area of AZIWA INFOSYSTEMS and is structured as a ready slot so
 * official product names, logos, screenshots, and release specs can be updated here.
 */
export const PRODUCTS: ProductItem[] = [
  {
    slug: 'analytics-reporting-platform',
    code: '01',
    category: 'Analytics & BI',
    name: 'Executive Dashboard & Analytics Platform',
    statusNote: 'Official product title & branding to be confirmed',
    summary:
      'Structured operational reporting and executive dashboard modules designed to convert transactional records into actionable business information.',
    overview:
      'Built around AZIWA INFOSYSTEMS’ documented dashboard creation, analytics, and survey processing capabilities. This modular entry represents the flagship BI product slot where official branding, module editions, and deployment options can be inserted.',
    image: ASSETS.solutionsData,
    imageAlt: 'Layered frosted glass and dark charcoal aluminum blocks symbolizing structured data systems',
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
    technologyNote:
      'Exact database engines, BI libraries, and hosting specifications to be confirmed by AZIWA INFOSYSTEMS.',
  },
  {
    slug: 'retail-operations-suite',
    code: '02',
    category: 'Retail & Commerce',
    name: 'Retail Operations & Billing Suite',
    statusNote: 'Official product title & branding to be confirmed',
    summary:
      'End-to-end retail software workflows covering store operations, billing hooks, and structured accounting integration.',
    overview:
      'Grounded in the company’s documented retail software solutions and invoicing integration work. Replace this slot with official product naming, screenshots, licensing tiers, and supported hardware details when finalized.',
    image: ASSETS.industryRetail,
    imageAlt: 'Minimalist modern retail flagship interior with limestone counters and recessed shelving',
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
    technologyNote:
      'Supported POS peripherals, payment gateways, and tax APIs to be confirmed before publication.',
  },
  {
    slug: 'business-process-workflow-suite',
    code: '03',
    category: 'Enterprise Software',
    name: 'Business Process Engineering Suite',
    statusNote: 'Official product title & branding to be confirmed',
    summary:
      'Custom-configured enterprise applications that standardize approvals, data handoffs, and cross-team operational workflows.',
    overview:
      'Aligned with AZIWA INFOSYSTEMS’ Business Process Engineering (BPE) and enterprise application development practice. Structured as a reusable product detail template for future proprietary releases.',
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
    technologyNote:
      'Runtime architecture and authentication standards to be verified by the engineering team.',
  },
  {
    slug: 'mobile-field-operations-app',
    code: '04',
    category: 'Mobile Solutions',
    name: 'Mobile Field & Survey Application Framework',
    statusNote: 'Official product title & branding to be confirmed',
    summary:
      'Android and cross-platform mobile application modules for field data capture, surveys, and real-time operational sync.',
    overview:
      'Reflecting AZIWA INFOSYSTEMS’ documented mobile application development capability (including Android solutions and API-backed mobile integrations). Ready to be updated with official app store links and release specifications.',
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
    technologyNote:
      'Exact mobile OS minimums, SDK versions, and offline-sync specs to be confirmed.',
  },
];

export interface SolutionCategory {
  index: string;
  category: string;
  title: string;
  description: string;
  capabilities: string[];
}

export const SOLUTIONS: SolutionCategory[] = [
  {
    index: '01',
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
    index: '02',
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
    index: '03',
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
    index: '04',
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
    index: '05',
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
    index: '06',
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

export interface IndustryItem {
  index: string;
  name: string;
  summary: string;
  focusAreas: string[];
  image?: string;
  imageAlt?: string;
}

export const INDUSTRIES: IndustryItem[] = [
  {
    index: '01',
    name: 'Supply Chain Management & Logistics',
    summary:
      'Information systems supporting coordinated movement, inventory tracking, exception visibility, and structured reporting across distribution operations.',
    focusAreas: [
      'Shipment and warehouse milestone visibility',
      'Data integration between ERP, inventory, and field teams',
      'Operational reporting dashboards for throughput review',
    ],
    image: ASSETS.industryLogistics,
    imageAlt: 'Modern sunlit supply chain logistics facility with symmetrical steel storage bays',
  },
  {
    index: '02',
    name: 'Retail & E-Commerce',
    summary:
      'Connected retail software and commerce workflows bridging storefront transactions, catalog accuracy, billing readiness, and management reporting.',
    focusAreas: [
      'Store operations, billing, and accounting integration',
      'Online and offline transaction consolidation',
      'Category, branch, and inventory analytics dashboards',
    ],
    image: ASSETS.industryRetail,
    imageAlt: 'Contemporary minimalist retail flagship store with clean limestone counters',
  },
  {
    index: '03',
    name: 'Telecom',
    summary:
      'Structured enterprise applications, backend data processing, and reporting interfaces built to handle high-volume service records and partner operations.',
    focusAreas: [
      'Service workflow tracking and operational portals',
      'Database engineering and structured record reconciliation',
      'Management dashboards and subscriber survey analysis',
    ],
  },
  {
    index: '04',
    name: 'Hospitality',
    summary:
      'Digital process tools and reporting solutions enabling hospitality teams to organize guest feedback, coordinate service workflows, and track daily performance.',
    focusAreas: [
      'Guest feedback and structured survey collection',
      'Internal service coordination and process tracking',
      'Centralized operational dashboards across properties',
    ],
  },
];

export interface TechnologyGroup {
  index: string;
  domain: string;
  summary: string;
  items: string[];
  verificationNote: string;
}

export const TECHNOLOGY_GROUPS: TechnologyGroup[] = [
  {
    index: '01',
    domain: 'Web & Enterprise Platforms',
    summary:
      'Modern web application engineering focused on responsive interfaces, maintainable codebases, and structured business logic for enterprise portals and dashboards.',
    items: [
      'Responsive Web Applications',
      'Enterprise Portals & Dashboards',
      'RESTful API Integration',
      'Role-Based Access Control',
    ],
    verificationNote: 'Confirm active frontend/backend languages and framework versions.',
  },
  {
    index: '02',
    domain: 'Mobile Application Platforms',
    summary:
      'Mobile engineering delivering dependable handheld workflows linked directly to enterprise APIs and reporting systems.',
    items: [
      'Android Application Development',
      'Cross-Platform Mobile Architecture',
      'API-Driven Backend Connectivity',
      'Field Data & Survey Modules',
    ],
    verificationNote: 'Confirm supported OS versions, native SDKs, and iOS release targets.',
  },
  {
    index: '03',
    domain: 'Database & Data Engineering',
    summary:
      'Structured data architecture supporting transactional integrity, migration accuracy, analytics consolidation, and reporting performance.',
    items: [
      'Database Design & Optimization',
      'Data Migration & Consolidation',
      'Structured Analytics & Reporting',
      'Survey Data Processing Pipelines',
    ],
    verificationNote: 'Confirm specific RDBMS/NoSQL engines and BI tooling in production.',
  },
  {
    index: '04',
    domain: 'Cloud Infrastructure & Delivery',
    summary:
      'Cloud deployment and operational workflows designed to keep enterprise applications accessible, monitored, and maintainable as needs evolve.',
    items: [
      'Microsoft Azure Cloud Environments',
      'Deployment & Release Automation',
      'System Integration Middleware',
      'Environment Security Practices',
    ],
    verificationNote: 'Confirm cloud partners, compliance certifications, and hosting regions.',
  },
];

export const CORE_VALUES = [
  {
    index: '01',
    title: 'Clarity Over Complexity',
    description:
      'We build systems that organize data cleanly and present information teams can immediately understand and act upon.',
  },
  {
    index: '02',
    title: 'Process-First Engineering',
    description:
      'Technology choices follow real operational requirements, ensuring every workflow, screen, and integration serves a concrete purpose.',
  },
  {
    index: '03',
    title: 'Long-Term Maintainability',
    description:
      'Clean architecture, documented interfaces, and structured data models keep software dependable as business requirements expand.',
  },
  {
    index: '04',
    title: 'Direct Accountability',
    description:
      'Transparent communication, realistic scoping, and honest documentation guide every engagement from discovery through delivery.',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    index: '01',
    title: 'Actionable Information Focus',
    description:
      'Every application, dashboard, and integration is designed to turn raw operational activity into reliable decision-ready information.',
  },
  {
    index: '02',
    title: 'Product & Process Alignment',
    description:
      'We pair product-minded software architecture with business process engineering so solutions fit real-world teams without unnecessary friction.',
  },
  {
    index: '03',
    title: 'Modular & Scalable Architecture',
    description:
      'Reusable application foundations and clean API integrations make it straightforward to expand features, outlets, or data sources over time.',
  },
  {
    index: '04',
    title: 'Cross-Industry Grounding',
    description:
      'Experience spanning supply chain, retail, telecom, and hospitality brings practical operational awareness to each implementation.',
  },
];
