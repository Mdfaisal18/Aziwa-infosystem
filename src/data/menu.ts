import {
  BrainCircuit, ChartNoAxesCombined, CloudCog, Layers3, type LucideIcon, Puzzle, ServerCog, ShieldCheck, Smartphone,
  Workflow, Code2, Cloud,
} from 'lucide-react';
import { INDUSTRIES, INDUSTRY_ICONS, industryPath } from './industries';
import type { BandPhoto } from './serviceVisuals';
import { SOLUTIONS } from './solutions';

export interface MenuLink {
  label: string;
  to: string;
  text?: string;
  icon?: LucideIcon;
}

export interface MegaMenu {
  id: 'services' | 'solutions' | 'industries';
  label: string;
  /** Overview page. */
  to: string;
  overviewLabel: string;
  intro: string;
  photo: BandPhoto;
  /** Grouped links in columns, or one group of links with descriptions. */
  groups: { title?: string; icon?: LucideIcon; links: MenuLink[] }[];
}

const S = '/services';
const AI = `${S}/artificial-intelligence`;
const CLOUD = `${S}/cloud-computing`;
const SECURITY = `${S}/cybersecurity`;
const SOFTWARE = `${S}/software-development`;
const AUTOMATION = `${S}/business-process-automation`;
const CONSULTING = `${S}/it-consulting-digital-transformation`;

const SOLUTION_ICONS = [BrainCircuit, CloudCog, Layers3, ChartNoAxesCombined, Workflow, Smartphone, ServerCog, Puzzle];

/**
 * The three large menus of the header. Service links with a # open the matching
 * capability on the service page; the anchor is made from its title (see utils/anchor.ts).
 */
export const MEGA_MENUS: MegaMenu[] = [
  {
    id: 'services',
    label: 'Services',
    to: S,
    overviewLabel: 'All services',
    intro: 'Six service areas, from the first idea to daily support. Use one on its own or combine several.',
    photo: 'serverRack',
    groups: [
      {
        title: 'AI & Intelligent Technologies',
        icon: BrainCircuit,
        links: [
          { label: 'AI & Machine Learning', to: AI },
          { label: 'Generative AI Solutions', to: `${AI}#generative-ai-solutions` },
          { label: 'AI Integration', to: `${AI}#ai-integration-with-existing-business-systems` },
          { label: 'AI Chatbots & Virtual Assistants', to: `${AI}#ai-chatbots-and-virtual-assistants` },
          { label: 'Intelligent Automation', to: `${AI}#intelligent-workflow-automation` },
        ],
      },
      {
        title: 'Cloud & Infrastructure',
        icon: Cloud,
        links: [
          { label: 'Cloud Computing', to: CLOUD },
          { label: 'Cloud Migration', to: `${CLOUD}#cloud-migration-and-deployment` },
          { label: 'AWS, Microsoft Azure & Google Cloud', to: `${CLOUD}#aws-microsoft-azure-and-google-cloud` },
          { label: 'DevOps & Infrastructure Management', to: `${CLOUD}#cloud-infrastructure-management` },
        ],
      },
      {
        title: 'Security Services',
        icon: ShieldCheck,
        links: [
          { label: 'Cybersecurity', to: SECURITY },
          { label: 'Network Security', to: `${SECURITY}#network-security` },
          { label: 'Application Security', to: `${SECURITY}#application-security` },
          { label: 'Vulnerability Assessment', to: `${SECURITY}#vulnerability-assessment` },
          { label: 'Data Protection', to: `${SECURITY}#data-protection-and-access-management` },
        ],
      },
      {
        title: 'Software & Development',
        icon: Code2,
        links: [
          { label: 'Custom Software Development', to: `${SOFTWARE}#custom-software-development` },
          { label: 'Web Application Development', to: `${SOFTWARE}#web-application-development` },
          { label: 'Mobile App Development', to: `${SOFTWARE}#mobile-application-development` },
          { label: 'Enterprise Application Development', to: `${SOFTWARE}#enterprise-application-development` },
          { label: 'API Development & Integration', to: `${SOFTWARE}#api-development-and-integration` },
        ],
      },
      {
        title: 'Automation & Consulting',
        icon: Workflow,
        links: [
          { label: 'Business Process Automation', to: AUTOMATION },
          { label: 'Workflow Automation', to: `${AUTOMATION}#workflow-automation` },
          { label: 'IT Consulting', to: CONSULTING },
          { label: 'Digital Transformation', to: `${CONSULTING}#digital-transformation-planning` },
        ],
      },
    ],
  },
  {
    id: 'solutions',
    label: 'Solutions',
    to: '/solutions',
    overviewLabel: 'All solutions',
    intro: 'Start from the business need. Each solution combines the services required to meet it.',
    photo: 'glassTower',
    groups: [
      {
        links: SOLUTIONS.map((topic, i) => ({ label: topic.title, to: `/solutions#${topic.id}`, text: topic.menuText, icon: SOLUTION_ICONS[i] })),
      },
    ],
  },
  {
    id: 'industries',
    label: 'Industries',
    to: '/industries',
    overviewLabel: 'All industries',
    intro: 'How the same technology can be applied to the daily work of different sectors.',
    photo: 'cloudCityGrid',
    groups: [
      {
        links: INDUSTRIES.map(({ id, title, menuText }) => ({ label: title, to: industryPath(id), text: menuText, icon: INDUSTRY_ICONS[id] })),
      },
    ],
  },
];
