import {
  BrainCircuit, ChartNoAxesCombined, CloudCog, Layers3, type LucideIcon, Puzzle, ServerCog, Smartphone, Workflow,
} from 'lucide-react';
import type { Topic } from './topics';

/** Business needs and how our services are combined to meet them. */
export const SOLUTIONS: Topic[] = [
  {
    id: 'ai-powered-business-solutions',
    title: 'AI-Powered Business Solutions',
    menuText: 'Find answers in documents and data that nobody has time to read.',
    photo: 'analyticsScreen',
    problem:
      'Useful information sits in emails, documents and databases, but people have to search, read and copy it by hand. Decisions wait for a report, and customers wait for a reply.',
    approach:
      'We choose one task with a clear result, such as reading invoices, answering routine questions or forecasting demand. The solution is tested on your own examples and then built into the software your team already uses.',
    points: ['Assistants that answer from approved documents', 'Data capture from invoices, forms and emails', 'Forecasts for demand, stock and workload', 'Human review where a decision matters'],
    example:
      'A service team receives similar questions every day. An assistant drafts each reply from the product manual and links to its source, and a colleague checks the draft before it is sent.',
    services: [
      { label: 'AI and machine learning', to: '/services/artificial-intelligence' },
      { label: 'AI integration', to: '/services/artificial-intelligence#ai-integration-with-existing-business-systems' },
    ],
  },
  {
    id: 'cloud-transformation',
    title: 'Cloud Transformation Solutions',
    menuText: 'Leave ageing servers behind without stopping daily work.',
    photo: 'cloudNetwork',
    problem:
      'Servers are near the end of their life, applications slow down at busy times and nobody is certain that the backups would work. Replacing everything at once feels risky.',
    approach:
      'We list your applications and their dependencies, decide what should move, and migrate in stages. Monitoring, access rights and backups are ready before the first system moves.',
    points: ['Migration order based on risk and benefit', 'Rehearsed moves with a way back', 'Automated releases and monitoring', 'Cost overview by system or team'],
    example:
      'File storage moves first, then the website and finally the main business application. Each step is completed and checked before the next one begins, and the old server is switched off at the end.',
    services: [
      { label: 'Cloud migration', to: '/services/cloud-computing#cloud-migration-and-deployment' },
      { label: 'DevOps and CI/CD', to: '/services/cloud-computing#devops-and-ci-cd-implementation' },
    ],
  },
  {
    id: 'enterprise-technology',
    title: 'Enterprise Technology Solutions',
    menuText: 'Give sales, stock, finance and service one shared set of records.',
    photo: 'erpStockroom',
    problem:
      'Each department has its own system or spreadsheet. The same customer exists three times, stock figures disagree and month-end reports are assembled by hand.',
    approach:
      'We develop ERP, CRM and billing functions around the way your departments work together. Shared records come first, followed by approvals, access by role and reports.',
    points: ['Modules for sales, purchasing, stock and finance', 'Access and approval rules by role', 'Transfer of data from older systems', 'Reports built on current records'],
    example:
      'A sales order reserves stock, prepares the delivery and creates the invoice. Finance and warehouse see the same order without sending each other files.',
    services: [
      { label: 'Enterprise applications', to: '/services/software-development#enterprise-application-development' },
      { label: 'Database design', to: '/services/software-development#database-design-and-development' },
    ],
  },
  {
    id: 'digital-transformation',
    title: 'Digital Transformation Solutions',
    menuText: 'Replace paper and disconnected tools in planned, useful steps.',
    photo: 'processNotes',
    problem:
      'Many small digital projects have been started, yet forms are still printed and staff still work around the systems. There is no shared picture of the goal or the order of steps.',
    approach:
      'We review processes, systems and costs, describe the target together with your teams and split the route into phases. Every phase delivers something people can use and ends with a decision about the next one.',
    points: ['Review of processes, tools and contracts', 'Roadmap with phases and budget ranges', 'Renewal of older applications in parts', 'Training and support for each change'],
    example:
      'A company begins with online applications in place of paper forms. The next phase connects them to the customer system, and the third adds reports for management.',
    services: [
      { label: 'Transformation planning', to: '/services/it-consulting-digital-transformation#digital-transformation-planning' },
      { label: 'Legacy modernisation', to: '/services/it-consulting-digital-transformation#legacy-application-modernisation' },
    ],
  },
  {
    id: 'business-process-automation',
    title: 'Business Process Automation',
    menuText: 'Stop re-typing, waiting for approvals and sending reminders.',
    photo: 'automationRobots',
    problem:
      'Requests wait in inboxes, data is typed from one system into another and someone spends the morning chasing answers. More orders simply mean more administration.',
    approach:
      'We map one process from start to finish, remove unnecessary steps and automate the rest. Unusual cases go to a named person with all the details attached.',
    points: ['Digital forms and approval paths', 'Automatic reminders and substitutes', 'Software robots for systems without an interface', 'History of every step and decision'],
    example:
      'A purchase request is checked against a spending limit. Small amounts are approved automatically, larger ones go to the manager, and the order is created as soon as the answer is given.',
    services: [
      { label: 'Workflow automation', to: '/services/business-process-automation#workflow-automation' },
      { label: 'Robotic process automation', to: '/services/business-process-automation#robotic-process-automation-rpa' },
    ],
  },
  {
    id: 'custom-application-solutions',
    title: 'Custom Application Solutions',
    menuText: 'Get software that fits when standard packages leave a gap.',
    photo: 'phoneInUse',
    problem:
      'A standard package covers most of the work, but the missing part is what customers notice. Staff fill the gap with spreadsheets, emails and extra calls.',
    approach:
      'We design the screens with the people who will use them and build the smallest useful version first. You try working software early and decide what should follow.',
    points: ['Customer portals and self-service', 'Mobile apps for customers and field staff', 'Clickable designs before development', 'Documented code and support after launch'],
    example:
      'Field technicians record photos, materials and a signature on their phone. The office sees the finished job at once and can prepare the invoice the same day.',
    services: [
      { label: 'Custom software', to: '/services/software-development#custom-software-development' },
      { label: 'Mobile apps', to: '/services/software-development#mobile-application-development' },
    ],
  },
  {
    id: 'secure-digital-infrastructure',
    title: 'Secure Digital Infrastructure',
    menuText: 'Know who can reach your data, and recover if something fails.',
    photo: 'datacenterEngineer',
    problem:
      'Accounts, devices and cloud services have grown over the years. It is unclear who has access to what, which updates are missing and how long a recovery would take.',
    approach:
      'We review the current state, close the most serious gaps first and set up a standard for access, updates and backup. Findings are explained in business terms, so you can decide what to fund.',
    points: ['Access by role and multi-factor sign-in', 'Separated networks and secure remote access', 'Regular updates and vulnerability checks', 'Tested backups and an incident plan'],
    example:
      'Before opening a second office, a company removes unused accounts, introduces multi-factor sign-in and practises restoring its main system from backup.',
    services: [
      { label: 'Vulnerability assessment', to: '/services/cybersecurity#vulnerability-assessment' },
      { label: 'Data protection', to: '/services/cybersecurity#data-protection-and-access-management' },
    ],
  },
  {
    id: 'system-integration',
    title: 'System Integration Solutions',
    menuText: 'Connect the tools you have, so data is entered only once.',
    photo: 'serverCabling',
    problem:
      'The shop, the accounting software and the customer database each do their job, but they do not exchange information. People act as the connection between them.',
    approach:
      'We define which system is responsible for each type of data and connect them through APIs or scheduled transfers. Errors are logged and reported, so nothing disappears unnoticed.',
    points: ['Connections through documented APIs', 'Payment, accounting and shipping links', 'One agreed source for each type of data', 'Error reports with the option to repeat'],
    example:
      'A paid online order appears in accounting, updates the stock level and informs the warehouse, with no export files and no second entry.',
    services: [
      { label: 'API development', to: '/services/software-development#api-development-and-integration' },
      { label: 'Technology integration', to: '/services/it-consulting-digital-transformation#technology-integration' },
    ],
  },
];

export const SOLUTION_ICONS: Record<string, LucideIcon> = {
  'ai-powered-business-solutions': BrainCircuit,
  'cloud-transformation': CloudCog,
  'enterprise-technology': Layers3,
  'digital-transformation': ChartNoAxesCombined,
  'business-process-automation': Workflow,
  'custom-application-solutions': Smartphone,
  'secure-digital-infrastructure': ServerCog,
  'system-integration': Puzzle,
};

/** Address of the solution's own page. Its long content is in solutionDetails/, under the same id. */
export const solutionPath = (id: string) => `/solutions/${id}`;

/** Sections of /solutions that had another name before each solution received its own page. */
export const RENAMED_SOLUTIONS: Record<string, string> = {
  'ai-powered-business': 'ai-powered-business-solutions',
  'process-automation': 'business-process-automation',
  'custom-applications': 'custom-application-solutions',
  'secure-infrastructure': 'secure-digital-infrastructure',
};
