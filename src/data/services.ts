import type { PhotoKey } from './photos';

export interface ServiceItem {
  slug: string;
  /** Short label for menus and buttons. */
  label: string;
  name: string;
  /** Photo on the services overview and homepage. */
  photo: PhotoKey;
  /** Photo at the top of the service's own page. */
  heroPhoto: PhotoKey;
  headline: string;
  summary: string;
  overview: string;
  /** Three or four words each; shown as short lists. */
  highlights: string[];
  deliverables: { title: string; text: string }[];
  outcomes: string[];
  useCases: string[];
  /** The practical first step we propose for this service. */
  firstStep: string;
  /** Slugs of products from siteData.ts that belong to this service. */
  products: string[];
  related: string[];
}

/** Service catalogue. Add an entry here and it appears in the menus, pages and enquiry form. */
export const SERVICES: ServiceItem[] = [
  {
    slug: 'artificial-intelligence',
    label: 'AI and machine learning',
    name: 'Artificial intelligence and machine learning',
    photo: 'aiChip',
    heroPhoto: 'aiRobotHand',
    headline: 'AI that does a defined job, and does it reliably',
    summary:
      'Put your own data to work: read documents automatically, forecast demand, and give staff an assistant that answers from your records.',
    overview:
      'We build AI around a task you can measure, such as sorting incoming requests or predicting stock needs. Each model is tested on your data, connected to the software your team already uses, and kept under human review where a decision matters.',
    highlights: ['Document processing', 'Forecasting models', 'AI assistants', 'Model monitoring'],
    deliverables: [
      { title: 'AI readiness review', text: 'We check which tasks suit AI, whether your data can support them and what a trial would cost.' },
      { title: 'Document and language processing', text: 'Invoices, forms and emails are read, classified and passed to the right system for checking.' },
      { title: 'Prediction and forecasting', text: 'Machine learning models estimate demand, flag unusual transactions or rank leads from your past records.' },
      { title: 'Assistants for staff and customers', text: 'Chat tools answer from your approved documents, show their sources and hand over to a person when needed.' },
      { title: 'Deployment and monitoring', text: 'We connect the model to your applications and track its accuracy, so you know when it needs retraining.' },
    ],
    outcomes: [
      'Less time spent reading, sorting and re-typing documents',
      'Earlier warning of changes in demand or unusual activity',
      'Faster answers drawn from information you already hold',
    ],
    useCases: ['Invoice and form capture', 'Sales and stock forecasting', 'Internal knowledge search'],
    firstStep: 'Name one repetitive task and share a sample of the data behind it. We will tell you whether AI is a sensible fit.',
    products: ['analytics-reporting-platform'],
    related: ['data-analytics-integration', 'business-process-automation', 'cloud-computing'],
  },
  {
    slug: 'cloud-computing',
    label: 'Cloud computing',
    name: 'Cloud computing',
    photo: 'cloudNetwork',
    heroPhoto: 'serverCabling',
    headline: 'Cloud environments sized for the work you actually run',
    summary:
      'Move applications and data to the cloud in planned stages, with access, backup and cost control set up from the first day.',
    overview:
      'We plan, build and maintain cloud environments for business applications. Some systems are worth rebuilding for the cloud and others should simply be moved, so we assess each one before recommending a route.',
    highlights: ['Migration planning', 'Microsoft Azure', 'Backup and recovery', 'Cost control'],
    deliverables: [
      { title: 'Cloud assessment and roadmap', text: 'An inventory of your systems, how they depend on each other and the order in which to move them.' },
      { title: 'Migration', text: 'Applications, files and databases are moved in stages, each with a test run and a way back.' },
      { title: 'Environment setup', text: 'Networks, access rights and separate test and live environments, built on platforms such as Microsoft Azure.' },
      { title: 'Release automation', text: 'New versions are tested and released through a repeatable pipeline instead of by hand.' },
      { title: 'Backup, recovery and cost review', text: 'Restores are rehearsed, and unused capacity is found and switched off.' },
    ],
    outcomes: [
      'Capacity that follows demand instead of a hardware purchase',
      'A tested way to recover data and services',
      'Secure access for teams in different locations',
    ],
    useCases: ['Replacing ageing office servers', 'Hosting customer-facing applications', 'Off-site backup for critical data'],
    firstStep: 'List the systems you run today and where they are hosted. We will suggest which to move first and which to leave.',
    products: [],
    related: ['cybersecurity', 'it-consulting-managed-services', 'software-development'],
  },
  {
    slug: 'cybersecurity',
    label: 'Cybersecurity',
    name: 'Cybersecurity and information security',
    photo: 'cyberLock',
    heroPhoto: 'cyberSignin',
    headline: 'Find the weak points before someone else does',
    summary:
      'Protect systems, accounts and business records with regular reviews, sensible access rules and a plan for when something goes wrong.',
    overview:
      'Security covers technology, people and process. We review how your systems are configured, who can reach which information and how an incident would be handled, then fix the highest risks first.',
    highlights: ['Security assessments', 'Access management', 'Secure configuration', 'Incident planning'],
    deliverables: [
      { title: 'Security assessment', text: 'A review of applications, networks and cloud settings, with findings ranked by business risk.' },
      { title: 'Identity and access management', text: 'Multi-factor sign-in, role-based permissions and a clean process for joiners and leavers.' },
      { title: 'Application and data protection', text: 'Secure coding checks, encryption and safe handling of personal and financial records.' },
      { title: 'Information security policies', text: 'Clear rules for data handling, devices and suppliers, written for the people who must follow them.' },
      { title: 'Incident response planning', text: 'Who to call, what to isolate and how to restore service, agreed before it is needed.' },
    ],
    outcomes: [
      'A ranked list of risks instead of a vague concern',
      'Fewer accounts with more access than they need',
      'A prepared team when an incident happens',
    ],
    useCases: ['Review before launching an application', 'Access clean-up after growth or staff changes', 'Preparing for a customer security questionnaire'],
    firstStep: 'Tell us which systems hold your most sensitive data. We will propose the scope for a first security review.',
    products: [],
    related: ['cloud-computing', 'it-consulting-managed-services', 'software-development'],
  },
  {
    slug: 'software-development',
    label: 'Software development',
    name: 'Software development',
    photo: 'customCode',
    heroPhoto: 'pairReview',
    headline: 'Software designed around your process',
    summary:
      'When no ready-made product fits, we design and build a system around your workflow, your users and the rules your business follows.',
    overview:
      'We take custom software from requirements to live use and stay on to maintain it. You see working versions throughout, and receive documented code that another developer can understand.',
    highlights: ['Solution architecture', 'Client and staff portals', 'API development', 'Legacy modernisation'],
    deliverables: [
      { title: 'Requirements and architecture', text: 'We map the process with its users and agree the structure before development starts.' },
      { title: 'Custom business applications', text: 'Portals, planning tools and internal systems with the screens and rules your teams need.' },
      { title: 'API development', text: 'Documented interfaces let your software exchange data with partners and other systems.' },
      { title: 'Modernising older systems', text: 'Ageing applications are rebuilt module by module, so daily work can continue.' },
      { title: 'Testing and maintenance', text: 'Functions, access rights and data are checked before release and looked after once live.' },
    ],
    outcomes: [
      'Software that follows your process, not the reverse',
      'Room to add users, sites and modules later',
      'Less dependence on undocumented older systems',
    ],
    useCases: ['Customer and supplier portals', 'Replacing a business-critical spreadsheet', 'Rebuilding an unsupported application'],
    firstStep: 'Describe the process from start to finish, including the workarounds. We will outline what a first version should cover.',
    products: ['business-process-workflow-suite'],
    related: ['web-mobile-development', 'enterprise-software', 'cloud-computing'],
  },
  {
    slug: 'web-mobile-development',
    label: 'Web and mobile apps',
    name: 'Web and mobile application development',
    photo: 'mobileDashboard',
    heroPhoto: 'phoneInUse',
    headline: 'Web and mobile apps people can use without a manual',
    summary:
      'Responsive web applications and Android or cross-platform apps that share one secure backend, for customers and for teams on the move.',
    overview:
      'We design the interface, build the application and connect it to your central systems. Office staff, field teams and customers each get the right screen while working with the same data.',
    highlights: ['Interface design', 'Web applications', 'Android and cross-platform', 'Field data capture'],
    deliverables: [
      { title: 'Interface and experience design', text: 'Wireframes and clickable screens are tested with users before we build them.' },
      { title: 'Web applications', text: 'Fast, accessible applications that work in any modern browser and on any screen size.' },
      { title: 'Mobile applications', text: 'Android and cross-platform apps for customers, sales teams and field staff.' },
      { title: 'Backend and synchronisation', text: 'Secure sign-in, and data that updates centrally as work is recorded.' },
      { title: 'Release and support', text: 'Help with publishing, device testing and updates after launch.' },
    ],
    outcomes: [
      'Records captured on site instead of copied from paper later',
      'One set of data behind web and mobile',
      'Interfaces that need little training',
    ],
    useCases: ['Customer self-service', 'Field inspections and surveys', 'Sales and order apps'],
    firstStep: 'Tell us who will use the app and the three things they must be able to do. We will sketch the first screens.',
    products: ['mobile-field-operations-app'],
    related: ['software-development', 'enterprise-software', 'data-analytics-integration'],
  },
  {
    slug: 'enterprise-software',
    label: 'ERP, CRM and billing',
    name: 'Enterprise software: ERP, CRM and billing',
    photo: 'erpStockroom',
    heroPhoto: 'erpFactory',
    headline: 'Purchasing, sales and finance working from the same records',
    summary:
      'ERP, CRM and billing systems set up around your departments and connected, so each sale, payment or delivery is recorded once.',
    overview:
      'Enterprise software should make a busy day calmer. We configure or build the modules you need, move your existing data and link the result to your accounting software.',
    highlights: ['ERP modules', 'CRM and pipeline', 'Retail billing', 'Accounting integration'],
    deliverables: [
      { title: 'Module selection and setup', text: 'We begin with the departments that gain most and leave out functions you will not use.' },
      { title: 'Data migration', text: 'Customers, items, balances and history are cleaned, loaded and checked by your team.' },
      { title: 'Accounting and tax integration', text: 'Invoices and payments reach your accounting software without a second entry.' },
      { title: 'Roles and approvals', text: 'Each department sees what it needs, and approvals follow your own limits.' },
      { title: 'Training and rollout', text: 'Groups move over one at a time, with guidance written for their daily tasks.' },
    ],
    outcomes: [
      'One figure for stock, sales and receivables',
      'Fewer duplicate entries between departments',
      'A complete history for every customer and order',
    ],
    useCases: ['Multi-outlet retail', 'Wholesale and distribution', 'Production and supply chain'],
    firstStep: 'Tell us which records your teams enter more than once. That is usually the right place to begin.',
    products: ['retail-operations-suite'],
    related: ['business-process-automation', 'data-analytics-integration', 'software-development'],
  },
  {
    slug: 'business-process-automation',
    label: 'Process automation',
    name: 'Business process automation',
    photo: 'automationRobots',
    heroPhoto: 'stickyFlow',
    headline: 'Take the chasing and re-typing out of routine work',
    summary:
      'Turn approvals, handoffs and routine data entry into tracked workflows that move on their own and stop only when a person must decide.',
    overview:
      'We study how a request really travels through your company, simplify it and then automate it. Exceptions are planned for, so an unusual case reaches a person instead of getting stuck.',
    highlights: ['Process mapping', 'Approval workflows', 'System-to-system tasks', 'Exception handling'],
    deliverables: [
      { title: 'Process mapping', text: 'We record the current steps, delays and duplicate work with the people who do it.' },
      { title: 'Workflow and approval design', text: 'Every request has an owner, a stage, a deadline and a history.' },
      { title: 'Task automation', text: 'Data entry, reminders, document creation and transfers between systems run by rule.' },
      { title: 'Exception handling', text: 'Cases outside the rules are routed to a named person with the facts attached.' },
      { title: 'Tracking and improvement', text: 'Reports show where work waits, so the next improvement is easy to choose.' },
    ],
    outcomes: [
      'Shorter waits between one step and the next',
      'Clear ownership of every open request',
      'A record of who approved what, and when',
    ],
    useCases: ['Purchase and expense approvals', 'Vendor and employee onboarding', 'Order-to-invoice processing'],
    firstStep: 'Pick one process that depends on reminders and email. We will map it with you and mark what can be automated.',
    products: ['business-process-workflow-suite'],
    related: ['artificial-intelligence', 'enterprise-software', 'digital-transformation'],
  },
  {
    slug: 'it-consulting-managed-services',
    label: 'Consulting and managed IT',
    name: 'IT consulting and managed services',
    photo: 'controlRoom',
    heroPhoto: 'consultingNotes',
    headline: 'Clear technology advice, and people to look after the result',
    summary:
      'Independent advice on systems, architecture and suppliers, followed by monitoring, maintenance and user support where you want it.',
    overview:
      'Some clients need a second opinion before a large decision. Others need a team to look after applications they already run. We offer both, with scope and response arrangements set out in writing.',
    highlights: ['Technology roadmaps', 'Architecture reviews', 'Application support', 'System monitoring'],
    deliverables: [
      { title: 'IT strategy and roadmap', text: 'Priorities, dependencies and budget ranges in a plan that management can act on.' },
      { title: 'Architecture and vendor review', text: 'A plain comparison of options, including the choice to keep what you have.' },
      { title: 'Application maintenance', text: 'Fixes, updates and small improvements for software already in use.' },
      { title: 'Monitoring and operations', text: 'Servers, databases, backups and scheduled jobs are watched and maintained.' },
      { title: 'User support', text: 'Requests are logged, prioritised and answered under an agreed service scope.' },
    ],
    outcomes: [
      'Decisions based on a documented comparison',
      'Known responsibility for every system',
      'More time for your own IT staff to spend on projects',
    ],
    useCases: ['Planning a system replacement', 'Taking over support for an existing application', 'Extending a small in-house IT team'],
    firstStep: 'Send us the decision you are facing or the systems you need supported. We will reply with the questions that matter.',
    products: [],
    related: ['digital-transformation', 'cloud-computing', 'cybersecurity'],
  },
  {
    slug: 'digital-transformation',
    label: 'Digital transformation',
    name: 'Digital transformation',
    photo: 'engineersLaptop',
    heroPhoto: 'processNotes',
    headline: 'Change how the business runs, one useful step at a time',
    summary:
      'Replace paper, spreadsheets and disconnected tools with a planned programme that your teams can absorb while daily work continues.',
    overview:
      'Digital transformation brings our services together under one plan. We agree the business result first, then sequence the software, data and process changes that lead to it.',
    highlights: ['Digital assessment', 'Phased roadmap', 'System consolidation', 'Change support'],
    deliverables: [
      { title: 'Digital assessment', text: 'We review tools, data and processes across departments to show where the gaps cost most.' },
      { title: 'Phased roadmap', text: 'Each phase has its own result, so value does not wait for the final stage.' },
      { title: 'System consolidation', text: 'Overlapping tools are retired and the remaining ones connected.' },
      { title: 'Paper-to-digital workflows', text: 'Forms, registers and files become searchable records with proper access rights.' },
      { title: 'Adoption and training', text: 'Guides, pilot groups and feedback rounds help people settle into the new way of working.' },
    ],
    outcomes: [
      'Fewer disconnected tools to pay for and maintain',
      'Progress you can review at the end of each phase',
      'Teams that take part in the change',
    ],
    useCases: ['Moving a paper-based operation online', 'Bringing branches onto shared systems', 'Joining up systems after an acquisition'],
    firstStep: 'Tell us what should be different a year from now. We will work backwards to a realistic first phase.',
    products: ['business-process-workflow-suite', 'analytics-reporting-platform'],
    related: ['it-consulting-managed-services', 'business-process-automation', 'cloud-computing'],
  },
  {
    slug: 'data-analytics-integration',
    label: 'Data and analytics',
    name: 'Data analytics and integration',
    photo: 'analyticsScreen',
    heroPhoto: 'analyticsLaptop',
    headline: 'One reliable set of figures for every decision',
    summary:
      'Connect scattered databases and applications, clean up the data and present it in dashboards that managers can trust.',
    overview:
      'Reports are only as good as the data beneath them. We design databases, connect your systems and agree what each figure means, then build the dashboards and surveys on top.',
    highlights: ['Dashboards and reports', 'Database services', 'System integration', 'Survey processing'],
    deliverables: [
      { title: 'Database design and tuning', text: 'Structures that keep records consistent and queries fast as volumes grow.' },
      { title: 'Data migration and quality', text: 'Duplicates and gaps are resolved before old records reach a new system.' },
      { title: 'System integration', text: 'Applications, accounting software and third-party services exchange data through APIs.' },
      { title: 'Dashboards and reporting', text: 'Current figures by department, with scheduled reports for those who prefer email.' },
      { title: 'Survey capture and analysis', text: 'Customer and field surveys are collected, processed and reported in one place.' },
    ],
    outcomes: [
      'Meetings that start with decisions, not with reconciling sheets',
      'Problems noticed while there is time to act',
      'No more manual consolidation at month end',
    ],
    useCases: ['Management reporting across branches', 'Combining sales, stock and finance data', 'Customer and field survey programmes'],
    firstStep: 'Show us the report that takes longest to prepare. We will trace where its figures come from and how to automate it.',
    products: ['analytics-reporting-platform'],
    related: ['artificial-intelligence', 'enterprise-software', 'cloud-computing'],
  },
];

export const serviceBySlug = (slug?: string) => SERVICES.find((service) => service.slug === slug);

/** Sections of the former /solutions page, so existing links still reach the right service. */
export const OLD_SOLUTION_ANCHORS: Record<string, string> = {
  engineering: 'software-development',
  'erp-crm': 'enterprise-software',
  mobility: 'web-mobile-development',
  operations: 'business-process-automation',
  'data-integration': 'data-analytics-integration',
  intelligence: 'data-analytics-integration',
  commerce: 'enterprise-software',
};
