import {
  Blocks, ClipboardPenLine, Compass, FileStack, Footprints, GraduationCap, Hammer, HeartHandshake, Lightbulb, Map, MonitorSmartphone,
  Route, Shuffle, Signpost, Target, UserRoundX, Workflow,
} from 'lucide-react';
import type { SolutionDetail } from './types';

export const digital: SolutionDetail = {
  metaTitle: 'Digital Transformation Solutions',
  metaDescription:
    'A clear target, a roadmap in phases and practical support for replacing paper and disconnected tools, with a useful result after every phase.',
  headline: 'Change that people can see after each phase',
  lead: 'We help you replace paper and disconnected tools in a sensible order. Every phase delivers something your teams use, and you decide on the next one with evidence.',
  photos: { hero: 'solDigitalHero', side: 'solDigitalCabinet', band: 'solDigitalRoad', work: 'solDigitalTeam' },
  change: { before: 'Many projects and no common goal', after: 'One roadmap with a next step' },
  introTitle: 'Technology is the easier half',
  intro: [
    'Many companies have bought good software and still print forms. The tools were introduced one by one, each solving a local problem, and nobody had the task of connecting them. The result is digital in places, but the work has not become simpler.',
    'Digital transformation deals with the entire picture: which services you want to offer, which processes support them and which systems are really needed. We work this out together with the people who do the work, because they know why the workaround exists.',
    'The outcome is not a long strategy paper. It is a short description of the target, a roadmap in phases with budget ranges and a first phase that starts while the plan is still fresh.',
  ],
  fits: ['Forms are still printed, signed and scanned', 'Several digital projects compete for the same people', 'An important application is no longer supported', 'Customers expect online services you cannot offer yet', 'Management wants a plan with costs and priorities'],
  challengesTitle: 'Why digital projects lose momentum',
  challenges: [
    { icon: Shuffle, title: 'Activity without an order', text: 'Everything is important, so everything has started, and the same three people are needed everywhere.' },
    { icon: FileStack, title: 'Paper processes on a screen', text: 'A form has become a PDF, but it still travels through the same seven hands.' },
    { icon: Blocks, title: 'Old systems in the way', text: 'New ideas end at an application that cannot be changed and cannot be switched off.' },
    { icon: UserRoundX, title: 'Teams that were informed too late', text: 'Employees meet the new tool on the day it starts and return to the old way within a week.' },
  ],
  mapTitle: 'From today’s situation to a working routine',
  mapLead: 'A transformation needs direction, delivery and people at the same time. If one of the three is missing, the others lose their effect.',
  map: {
    have: [
      { icon: ClipboardPenLine, label: 'Paper forms and scanned files' },
      { icon: Blocks, label: 'Separate tools and older systems' },
      { icon: Lightbulb, label: 'Ideas and running projects' },
    ],
    add: [
      { icon: Compass, label: 'A target agreed by all departments' },
      { icon: Route, label: 'Phases with budget and owner' },
      { icon: GraduationCap, label: 'Training and support in daily work' },
    ],
    get: [
      { icon: MonitorSmartphone, label: 'Online services for customers' },
      { icon: Workflow, label: 'Processes with fewer handovers' },
      { icon: Signpost, label: 'Decisions based on results' },
    ],
  },
  capabilitiesTitle: 'What we bring to the transformation',
  capabilitiesLead: 'Advice and implementation come from one source. The people who draw the roadmap also know what it takes to build it.',
  capabilities: [
    { icon: Footprints, title: 'Process review on site', text: 'We watch how work is really done, count the handovers and note where information is lost.' },
    { icon: Target, title: 'Target picture and measures', text: 'A few measurable goals, such as the time from application to answer, guide every later choice.' },
    { icon: Map, title: 'Roadmap and budget', text: 'Projects are ordered by benefit, effort and dependency, with ranges that become firmer in each phase.' },
    { icon: Hammer, title: 'Renewal of older applications', text: 'Outdated software is replaced in parts. The old and the new version run side by side while functions move across.' },
    { icon: MonitorSmartphone, title: 'Digital services', text: 'Portals, online applications and mobile access that are easy to use without instructions.' },
    { icon: HeartHandshake, title: 'Support for the change', text: 'Key users, short training sessions and a contact person during the first weeks of each change.' },
  ],
  featuresTitle: 'Features, and what they change',
  features: [
    { title: 'A result in each phase', text: 'No phase consists only of preparation.', benefit: 'Teams experience progress, and support for the project grows.' },
    { title: 'Decision points', text: 'After each phase you may continue, change direction or stop.', benefit: 'You commit to one phase at a time and not to a plan for five years.' },
    { title: 'Simplify before digitising', text: 'Unnecessary steps are removed first.', benefit: 'You do not pay to automate something nobody needs.' },
    { title: 'One project list', text: 'Current and planned work is visible in one place.', benefit: 'Overlaps are found before two teams buy two tools.' },
    { title: 'Existing tools first', text: 'Existing licences and standard products are considered first.', benefit: 'Development money goes into what sets you apart.' },
    { title: 'Knowledge transfer', text: 'Your staff take part in design, testing and training.', benefit: 'The organisation can continue without outside help.' },
  ],
  useCasesTitle: 'Where it helps in practice',
  useCases: [
    { industry: 'education', title: 'From paper application to online admission', text: 'Applicants submit documents online and see their status. Administration checks complete files only, and in the next phase the data moves directly into the student system.' },
    { industry: 'professional-services', title: 'A firm without paper files', text: 'New client matters are kept digitally from a fixed date, while old folders are scanned only when they are needed. A client portal follows once the new routine is stable.' },
    { industry: 'non-profit', title: 'One view of members', text: 'An association first merges its member lists, then offers online registration and finally replaces manual reporting. Each phase is planned to fit the available funding.' },
  ],
  approachTitle: 'Phases that end with a decision',
  approachLead: 'The first two steps are short. Their purpose is to find out enough to begin, not to describe everything.',
  approach: [
    { title: 'Listen and look', text: 'Conversations with management and staff, visits to the workplace and a review of systems and contracts.', result: 'Honest description of the present state' },
    { title: 'Agree the target', text: 'In workshops we define goals, principles and the few measures that show progress.', result: 'Target picture on a few pages' },
    { title: 'Build the roadmap', text: 'Projects are sorted, combined or dropped. Each phase receives an owner and a budget range.', result: 'Roadmap and proposal for phase one' },
    { title: 'Deliver the first phase', text: 'We implement one visible improvement with the department concerned, including training.', result: 'Improvement in daily use' },
    { title: 'Review and continue', text: 'We compare the result with the goal, adjust the roadmap and prepare the next phase.', result: 'Decision on the next phase' },
  ],
  servicesTitle: 'Services behind this solution',
  mainService: 'it-consulting-digital-transformation',
  services: [
    { object: 'software', slug: 'software-development', capability: 'Web application development', text: 'Portals and online forms that replace paper for customers and staff.' },
    { object: 'cloud', slug: 'cloud-computing', capability: 'Cloud modernisation', text: 'Older applications adapted for an environment that is easier to change.' },
    { object: 'ai', slug: 'artificial-intelligence', capability: 'AI consulting and implementation', text: 'A realistic view of where AI belongs on the roadmap and where it does not.' },
    { object: 'security', slug: 'cybersecurity', capability: 'Security practices and awareness', text: 'Clear rules and training, so new ways of working are also safe ones.' },
  ],
  faqs: [
    { q: 'Where should a digital transformation begin?', a: 'With a process that many people use, that causes visible effort and that can be improved within a few months. An early success builds the confidence that harder topics require.' },
    { q: 'How is this different from a normal IT project?', a: 'An IT project introduces a system. A transformation also decides which systems are needed, changes the process around them and prepares the people. It consists of several projects with one goal.' },
    { q: 'What does the first phase cost?', a: 'We name a price for the review and roadmap in advance. For later phases you receive a range first and a firm offer once the scope is clear, so you never have to approve the entire programme at once.' },
    { q: 'Do we have to replace our existing software?', a: 'No. We examine what works well and keep it. Replacement is proposed only if a system blocks an important goal or is no longer secure.' },
    { q: 'How do you involve employees who are sceptical?', a: 'We ask them early, because their objections often point to a real weakness. People who helped to design a solution usually explain it to others better than any presentation does.' },
  ],
  cta: { title: 'What should be simpler a year from now?', text: 'Tell us in your own words, without technical terms. We will work backwards to a realistic first phase.' },
};
