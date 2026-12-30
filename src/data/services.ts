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
  /** The business problem behind the service. Shown on the homepage and services overview. */
  context: string;
  /** Two to four words each; shown as short lists. */
  highlights: string[];
  /** The practical first step we propose for this service. */
  firstStep: string;
  related: string[];
}

/**
 * Service catalogue: short texts for menus, cards and the enquiry form.
 * The long content of each page is in serviceDetails/, under the same slug.
 */
export const SERVICES: ServiceItem[] = [
  {
    slug: 'artificial-intelligence',
    label: 'AI and machine learning',
    name: 'AI and machine learning services',
    photo: 'aiChip',
    heroPhoto: 'aiAndroid',
    headline: 'AI that does a defined job, and does it reliably',
    summary:
      'Add AI to the systems you already run: assistants that answer from your own documents, models that forecast demand and applications that read incoming paperwork.',
    overview:
      'We build AI around a task you can measure, such as sorting incoming requests or answering customer questions. Each solution is tested on your data, connected to the software your team already uses and kept under human review where a decision matters.',
    context:
      'Many companies hold years of useful information in documents, emails and databases that nobody has time to read. AI can turn that material into answers, forecasts and drafts, as long as the task is well defined and a person can check the result.',
    highlights: ['AI integration', 'Generative AI', 'AI-powered applications', 'Chatbots and assistants', 'Intelligent automation', 'Machine learning models'],
    firstStep: 'Name one repetitive task and share a sample of the data behind it. We will tell you whether AI is a sensible fit.',
    related: ['business-process-automation', 'software-development', 'cloud-computing'],
  },
  {
    slug: 'cloud-computing',
    label: 'Cloud computing',
    name: 'Cloud computing services',
    photo: 'cloudNetwork',
    heroPhoto: 'serverCabling',
    headline: 'Cloud environments sized for the work you actually run',
    summary:
      'Move applications and data to AWS, Microsoft Azure or Google Cloud in planned stages, with access, backup and cost control set up from the first day.',
    overview:
      'We plan, build and manage cloud environments for business applications. Some systems are worth rebuilding for the cloud and others should simply be moved, so we assess each one before recommending a route.',
    context:
      'Ageing servers, slow systems at busy times and untested backups are business risks, not only technical ones. A planned cloud environment gives you capacity when you need it and a clear way to recover when something fails.',
    highlights: ['Cloud migration', 'Amazon Web Services', 'Microsoft Azure', 'Google Cloud', 'DevOps', 'Infrastructure management'],
    firstStep: 'List the systems you run today and where they are hosted. We will suggest which to move first and which to leave.',
    related: ['cybersecurity', 'it-consulting-digital-transformation', 'software-development'],
  },
  {
    slug: 'cybersecurity',
    label: 'Cybersecurity',
    name: 'Cybersecurity services',
    photo: 'cyberLock',
    heroPhoto: 'cyberSignin',
    headline: 'Find the weak points before someone else does',
    summary:
      'Protect systems, networks and business records with regular assessments, sensible access rules and a plan for when something goes wrong.',
    overview:
      'Security covers technology, people and process. We review how your systems are configured, who can reach which information and how an incident would be handled, then help you fix the highest risks first.',
    context:
      'Most incidents begin with ordinary gaps: a reused password, a missed update, an old account that still works. Regular reviews find these gaps early and show which ones deserve your budget first.',
    highlights: ['Security assessments', 'Vulnerability management', 'Data protection', 'Network security', 'Access management', 'Security consulting'],
    firstStep: 'Tell us which systems hold your most sensitive data. We will propose the scope for a first security review.',
    related: ['cloud-computing', 'it-consulting-digital-transformation', 'software-development'],
  },
  {
    slug: 'software-development',
    label: 'Software development',
    name: 'Software development services',
    photo: 'customCode',
    heroPhoto: 'pairReview',
    headline: 'Software designed around your process',
    summary:
      'Custom software, web and mobile applications and enterprise systems, designed around your workflow and connected to the tools you already use.',
    overview:
      'We take software from requirements to live use and stay on to maintain it. You see working versions throughout, and receive documented code that another developer can understand.',
    context:
      'When staff keep a spreadsheet beside the official system, the software no longer fits the work. We develop applications around your process and connect them to the tools you want to keep.',
    highlights: ['Custom software', 'Web applications', 'Mobile applications', 'Enterprise systems', 'API integrations', 'UI/UX design'],
    firstStep: 'Describe the process from start to finish, including the workarounds. We will outline what a first version should cover.',
    related: ['business-process-automation', 'cloud-computing', 'artificial-intelligence'],
  },
  {
    slug: 'business-process-automation',
    label: 'Automation',
    name: 'Automation services',
    photo: 'automationRobots',
    heroPhoto: 'robotSorting',
    headline: 'Take the chasing and re-typing out of routine work',
    summary:
      'Turn approvals, handoffs and routine data entry into workflows that move on their own and stop only when a person must decide.',
    overview:
      'We study how a request really travels through your company, simplify it and then automate it. Exceptions are planned for, so an unusual case reaches a person instead of getting stuck.',
    context:
      'Work often waits longer between the steps than it takes to do them. Automation passes requests on, copies data once and reminds the right person, while unusual cases still reach someone who can decide.',
    highlights: ['Business process automation', 'Workflow automation', 'Robotic process automation', 'System integration'],
    firstStep: 'Pick one process that depends on reminders and email. We will map it with you and mark what can be automated.',
    related: ['artificial-intelligence', 'software-development', 'it-consulting-digital-transformation'],
  },
  {
    slug: 'it-consulting-digital-transformation',
    label: 'IT consulting and transformation',
    name: 'IT consulting and digital transformation',
    photo: 'engineersLaptop',
    heroPhoto: 'consultingNotes',
    headline: 'Clear technology advice, and a plan your teams can follow',
    summary:
      'Independent advice on systems, infrastructure and suppliers, and a phased plan to modernise what you have while daily work continues.',
    overview:
      'Some clients need a second opinion before a large decision. Others want to replace paper, spreadsheets and ageing applications. We agree the business result first, then sequence the software, data and process changes that lead to it.',
    context:
      'Technology decisions stay with a company for years. An independent view of options, costs and risks helps you invest in the right order and renew older systems without stopping the business.',
    highlights: ['Technology consulting', 'Application modernisation', 'IT infrastructure', 'Digital transformation'],
    firstStep: 'Tell us what should be different a year from now. We will work backwards to a realistic first phase.',
    related: ['cloud-computing', 'business-process-automation', 'cybersecurity'],
  },
];

export const serviceBySlug = (slug?: string) => SERVICES.find((service) => service.slug === slug);

/** Sections of the former /solutions page, so existing links still reach the right service. */
export const OLD_SOLUTION_ANCHORS: Record<string, string> = {
  engineering: 'software-development',
  'erp-crm': 'software-development#enterprise-software',
  mobility: 'software-development',
  operations: 'business-process-automation',
  'data-integration': 'business-process-automation',
  intelligence: 'artificial-intelligence',
  commerce: 'software-development#enterprise-software',
};

/** Addresses of pages that no longer exist, and where their visitors are sent. */
export const REDIRECTS: Record<string, string> = {
  '/products': '/services',
  '/products/analytics-reporting-platform': '/services/software-development#enterprise-software',
  '/products/retail-operations-suite': '/services/software-development#enterprise-software',
  '/products/business-process-workflow-suite': '/services/business-process-automation',
  '/products/mobile-field-operations-app': '/services/software-development',
  '/services/web-mobile-development': '/services/software-development',
  '/services/enterprise-software': '/services/software-development#enterprise-software',
  '/services/data-analytics-integration': '/services/software-development#enterprise-software',
  '/services/it-consulting-managed-services': '/services/it-consulting-digital-transformation',
  '/services/digital-transformation': '/services/it-consulting-digital-transformation',
};
