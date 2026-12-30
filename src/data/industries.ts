import { Factory, GraduationCap, HandHeart, HeartPulse, Landmark, type LucideIcon, ShoppingCart, Truck, Users } from 'lucide-react';
import type { Topic } from './topics';

/**
 * Sectors our services can support. These texts describe possible applications.
 * Name clients or completed projects only when they are confirmed (see projects.ts).
 */
export const INDUSTRIES: Topic[] = [
  {
    id: 'healthcare',
    title: 'Healthcare',
    menuText: 'Appointments, records and access rights for clinics and practices.',
    photo: 'healthcareTablet',
    problem:
      'Clinics and practices handle sensitive information under time pressure. Appointments, forms and messages often arrive through different channels, and staff spend valuable time on administration.',
    approach:
      'Technology can bring these channels together and limit access to those who need it. Medical decisions stay with professionals; software takes care of the organisation around them.',
    points: ['Online appointment requests and reminders', 'Digital patient forms before a visit', 'Access by role and a record of who viewed what', 'Secure backup and recovery'],
    example:
      'Patients complete a form at home before their appointment. The details are checked at reception and filed in the right record, with no paper to scan.',
    services: [
      { label: 'Web applications', to: '/services/software-development#web-application-development' },
      { label: 'Data protection', to: '/services/cybersecurity#data-protection-and-access-management' },
    ],
  },
  {
    id: 'education',
    title: 'Education',
    menuText: 'Portals, enrolment and learning tools for schools and institutes.',
    photo: 'universityStudents',
    problem:
      'Schools, universities and training providers communicate with students, parents and teachers at the same time. Enrolment periods create peaks, and information is spread over noticeboards, emails and chat groups.',
    approach:
      'A shared portal can hold timetables, documents and fees in one place. Cloud hosting adds capacity during enrolment and results periods, when everyone signs in at once.',
    points: ['Student and parent portals', 'Online enrolment and document upload', 'Fee overviews and payment links', 'Assistants for common questions'],
    example:
      'Applicants upload their certificates online and can see the status of their application. The office works through a clear list and no longer sorts email attachments.',
    services: [
      { label: 'Web applications', to: '/services/software-development#web-application-development' },
      { label: 'Cloud capacity', to: '/services/cloud-computing#scalability-performance-and-cost-optimisation' },
    ],
  },
  {
    id: 'transportation-logistics',
    title: 'Transportation & Logistics',
    menuText: 'Shipment status, delivery proof and documents without phone calls.',
    photo: 'containerTerminal',
    problem:
      'A delivery passes through many hands, and everyone wants to know where it is. Status updates by phone and paper delivery notes cost time and lead to disputes.',
    approach:
      'Mobile apps for drivers and a shared status for customers and planners keep everyone informed. Automatic document processing shortens the time from delivery to invoice.',
    points: ['Driver apps that also work offline', 'Shipment status for customers', 'Digital proof of delivery', 'Automatic reading of freight documents'],
    example:
      'The driver records a signature and a photo at the destination. The customer receives the confirmation, and the invoice can be prepared without waiting for the paper.',
    services: [
      { label: 'Mobile apps', to: '/services/software-development#mobile-application-development' },
      { label: 'AI-powered automation', to: '/services/business-process-automation#ai-powered-automation' },
    ],
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing',
    menuText: 'Production data, maintenance and materials in one view.',
    photo: 'erpFactory',
    problem:
      'Production depends on material, machines and people being ready at the same moment. When order status and stoppages are recorded on paper, the office learns about problems too late.',
    approach:
      'Simple data entry on the shop floor, connected to planning and purchasing, shows the current status of each order. Collected data can later help to plan maintenance.',
    points: ['Order and material tracking', 'Tablet screens for the shop floor', 'Maintenance schedules and fault reports', 'Dashboards for output and downtime'],
    example:
      'An operator reports a fault on a tablet and adds a photo. Maintenance is informed immediately, and planning can see which orders are affected.',
    services: [
      { label: 'Enterprise applications', to: '/services/software-development#enterprise-application-development' },
      { label: 'Operational efficiency', to: '/services/business-process-automation#operational-efficiency-improvements' },
    ],
  },
  {
    id: 'financial-services',
    title: 'Financial Services',
    menuText: 'Document checks, approvals and secure access to customer data.',
    photo: 'financeCharts',
    problem:
      'Financial companies must work quickly and still be able to explain each decision. Documents are checked by hand, and information about one customer sits in several systems.',
    approach:
      'Automation can collect and check documents, while approval rules make each step traceable. Strict access rights, encryption and logging belong to the design from the beginning.',
    points: ['Document capture with completeness checks', 'Approval workflows with full history', 'Alerts for unusual transactions', 'Multi-factor sign-in and access reviews'],
    example:
      'A customer application is checked for missing documents as soon as it arrives. Complete cases go to an adviser, and incomplete ones trigger a request for the missing item.',
    services: [
      { label: 'Intelligent automation', to: '/services/artificial-intelligence#intelligent-workflow-automation' },
      { label: 'Security assessments', to: '/services/cybersecurity#security-consulting-and-assessments' },
    ],
  },
  {
    id: 'retail-ecommerce',
    title: 'Retail & E-commerce',
    menuText: 'Stock, orders and payments that agree online and in store.',
    photo: 'storeTablet',
    problem:
      'Customers expect the website, the shop and the service desk to know the same things. When stock and orders are kept separately, items are sold twice or appear unavailable although they are on the shelf.',
    approach:
      'Connecting the online shop, till, stock and accounting creates one current picture. Past sales can then support better ordering decisions.',
    points: ['Links between shop, stock and accounting', 'Online shops and customer accounts', 'Demand forecasts for ordering', 'Hosting that copes with campaign peaks'],
    example:
      'A sale in the store reduces the stock shown online within moments. When a product falls below its minimum, the buyer receives a suggested order.',
    services: [
      { label: 'API and integration', to: '/services/software-development#api-development-and-integration' },
      { label: 'Predictive analytics', to: '/services/artificial-intelligence#machine-learning-and-predictive-analytics' },
    ],
  },
  {
    id: 'non-profit',
    title: 'Non-Profit Organisations',
    menuText: 'Donations, campaigns and supporter data with less administration.',
    photo: 'charityHandover',
    problem:
      'Non-profit organisations want to spend their time and money on their mission. Donations, receipts and supporter details often involve a surprising amount of manual work.',
    approach:
      'Clear donation pages, connected payment services and well-kept supporter records reduce that effort. Our team has practical experience here through its work on the DonorFit website and donation workflows.',
    points: ['Donation and campaign pages', 'Payment gateway integration', 'Supporter records and receipts', 'Websites that are easy to update'],
    example:
      'A supporter chooses a campaign, donates on a phone and receives a confirmation at once. The donation appears in the right campaign without anyone entering it.',
    services: [
      { label: 'See our DonorFit work', to: '/#experience' },
      { label: 'Workflow automation', to: '/services/business-process-automation#workflow-automation' },
    ],
  },
  {
    id: 'professional-services',
    title: 'Professional Services',
    menuText: 'Client files, deadlines and knowledge for firms and agencies.',
    photo: 'advisoryMeeting',
    problem:
      'Consultancies, law and accounting firms and agencies sell time and knowledge. Both are lost when files are hard to find, deadlines are tracked privately and time is recorded days later.',
    approach:
      'A shared client file, clear workflows and a good internal search keep knowledge available. Confidential matters stay visible only to the people assigned to them.',
    points: ['Client portals for secure file exchange', 'Deadline and approval workflows', 'Search across internal knowledge', 'Time recording linked to invoicing'],
    example:
      'An adviser asks the internal search for a comparable case and finds the relevant document in seconds, limited to files that person is allowed to open.',
    services: [
      { label: 'Generative AI', to: '/services/artificial-intelligence#generative-ai-solutions' },
      { label: 'Process improvement', to: '/services/it-consulting-digital-transformation#business-process-improvement' },
    ],
  },
];

export const INDUSTRY_ICONS: Record<string, LucideIcon> = {
  healthcare: HeartPulse,
  education: GraduationCap,
  'transportation-logistics': Truck,
  manufacturing: Factory,
  'financial-services': Landmark,
  'retail-ecommerce': ShoppingCart,
  'non-profit': HandHeart,
  'professional-services': Users,
};

/** Address of the sector's own page. Its long content is in industryDetails/, under the same id. */
export const industryPath = (id: string) => `/industries/${id}`;

export const INDUSTRY_LINKS = INDUSTRIES.map((industry) => ({ label: industry.title, to: industryPath(industry.id) }));
