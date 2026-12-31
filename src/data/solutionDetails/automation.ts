import {
  AlarmClock, BellRing, Bot, ChartNoAxesGantt, CircleCheckBig, ClipboardList, FileInput, Forward, GitFork, History, Keyboard, Mail,
  MailWarning, ScanLine, Split, UserRoundCheck, Waypoints,
} from 'lucide-react';
import type { SolutionDetail } from './types';

export const automation: SolutionDetail = {
  metaTitle: 'Process & Approval Automation Solutions',
  metaDescription:
    'Digital forms, approval paths, reminders and software robots that move routine cases forward automatically and send exceptions to the right person.',
  headline: 'Routine work that moves on by itself',
  lead: 'We automate requests, approvals and transfers between systems, so your people spend their time on the cases that need a decision.',
  photos: { hero: 'solProcessHero', side: 'solProcessFolders', band: 'solProcessGears', work: 'solProcessStamp' },
  change: { before: 'A request waits in someone’s inbox', after: 'It is approved, or its delay is visible' },
  introTitle: 'Most of the time, the work is waiting',
  intro: [
    'Take any request in your company and measure two things: how long people work on it and how long it lies still. The second number is almost always larger. Automation is less about working faster and more about removing the pauses in between.',
    'We take one process and follow it from the first form to the final entry. Steps without a purpose are removed. Rules that people apply in their heads are written down and checked by the system. What remains for a person is the exception, presented with all the information needed to decide.',
    'This works for purchasing, holiday requests, contracts, complaints, onboarding and many other routines. The technology is similar in each case. The rules are yours.',
  ],
  fits: ['Approvals depend on emails and reminders', 'The same data is typed into several systems', 'Nobody can say where a request is at the moment', 'Work stops when a certain person is absent', 'Growth would mean hiring for administration'],
  challengesTitle: 'Where routine processes get stuck',
  challenges: [
    { icon: MailWarning, title: 'Approvals by email', text: 'A message is forwarded, answered in part and forgotten. The requester asks again, and a second thread begins.' },
    { icon: Keyboard, title: 'Copy, paste, repeat', text: 'Staff transfer values from one window to the next. Errors are found weeks later by someone else.' },
    { icon: Split, title: 'Everyone has a method', text: 'Each branch or colleague handles the process a little differently, and quality depends on who is on duty.' },
    { icon: AlarmClock, title: 'Deadlines noticed too late', text: 'Contracts renew and discounts expire, because the date was in a file that nobody opened.' },
  ],
  mapTitle: 'What happens to a request',
  mapLead: 'The process runs through one place that knows the rules, the responsible people and the systems involved.',
  map: {
    have: [
      { icon: Mail, label: 'Emails, forms and phone notes' },
      { icon: ClipboardList, label: 'Rules known by experienced staff' },
      { icon: Keyboard, label: 'Systems that need manual entry' },
    ],
    add: [
      { icon: GitFork, label: 'A workflow with written rules' },
      { icon: BellRing, label: 'Reminders and substitutes' },
      { icon: Bot, label: 'Interfaces and software robots' },
    ],
    get: [
      { icon: CircleCheckBig, label: 'Simple cases completed directly' },
      { icon: UserRoundCheck, label: 'Exceptions with full details' },
      { icon: History, label: 'A record of every step' },
    ],
  },
  capabilitiesTitle: 'The building blocks of automation',
  capabilitiesLead: 'We choose the simplest block that does the job. A reminder at the right time sometimes achieves more than a robot.',
  capabilities: [
    { icon: FileInput, title: 'Digital forms', text: 'Fields adapt to earlier answers, check entries at once and accept attachments from a phone.' },
    { icon: Waypoints, title: 'Workflow engine', text: 'Paths, limits, parallel approvals and substitutes are configured and can be changed without new development.' },
    { icon: Bot, title: 'Robotic process automation', text: 'A software robot operates older programs through their screens when no API is available.' },
    { icon: ScanLine, title: 'Document capture', text: 'Incoming invoices and forms are read, compared with the order and filed with the case.' },
    { icon: Forward, title: 'Notifications', text: 'People are informed by email or chat, and approve from the message without searching for the case.' },
    { icon: ChartNoAxesGantt, title: 'Process analysis', text: 'Waiting times and loops become visible, which shows the next useful improvement.' },
  ],
  featuresTitle: 'Features, and what they change',
  features: [
    { title: 'Status for everyone involved', text: 'Requesters see where their case is and who has it.', benefit: 'Calls that only ask about progress disappear.' },
    { title: 'Rules with limits', text: 'Small amounts pass automatically, larger ones need a signature.', benefit: 'Managers look at fewer requests, and at the right ones.' },
    { title: 'Automatic substitutes', text: 'Absences are recognised and cases are passed on.', benefit: 'A holiday no longer stops a purchase.' },
    { title: 'Escalation', text: 'A case that waits too long reports itself.', benefit: 'Deadlines are met without anyone keeping a list.' },
    { title: 'Evidence', text: 'Every decision is stored with time, person and reason.', benefit: 'Audits become a search and not an investigation.' },
    { title: 'Robot supervision', text: 'Failed runs are reported with a picture of the screen.', benefit: 'Errors are corrected the same day and do not grow unnoticed.' },
  ],
  useCasesTitle: 'Where it helps in practice',
  useCases: [
    { industry: 'financial-services', title: 'Checking new customers', text: 'Documents are requested automatically, checked for completeness and placed before a case handler. The four-eyes principle is part of the workflow, and the reasons for a decision are stored.' },
    { industry: 'healthcare', title: 'Purchase requests in a clinic', text: 'A ward orders supplies through a form that knows its budget. Standard items are ordered directly, special equipment goes to the department head and then to purchasing.' },
    { industry: 'transportation-logistics', title: 'Delivery notes to invoices', text: 'A photo of the signed note arrives from the driver. The data is read, matched with the freight order and passed to invoicing. Only differences reach a member of staff.' },
  ],
  approachTitle: 'One process first, then the next',
  approachLead: 'We start with something frequent and annoying. The benefit is easy to measure, and people notice the difference.',
  approach: [
    { title: 'Select a process', text: 'We compare candidates by frequency, waiting time and number of exceptions.', result: 'Process chosen, present times measured' },
    { title: 'Draw it as it is', text: 'With those who do the work we record each step, including the unofficial ones.', result: 'Agreed map with the known exceptions' },
    { title: 'Simplify and define rules', text: 'Superfluous steps are deleted, and limits and responsibilities are written down.', result: 'New process, approved by its owner' },
    { title: 'Automate and test', text: 'Forms, rules and connections are built and tried with real cases from the past.', result: 'Tested workflow with a fallback' },
    { title: 'Start and measure', text: 'One department begins. After some weeks we compare the times and adjust the rules.', result: 'Comparison of before and after' },
  ],
  servicesTitle: 'Services behind this solution',
  mainService: 'business-process-automation',
  services: [
    { object: 'ai', slug: 'artificial-intelligence', capability: 'Intelligent workflow automation', text: 'Recognition of documents and requests that do not follow a fixed format.' },
    { object: 'software', slug: 'software-development', capability: 'Custom software development', text: 'Forms and screens for processes that no standard tool covers.' },
    { object: 'cloud', slug: 'cloud-computing', capability: 'Cloud infrastructure management', text: 'Dependable operation for workflows that run day and night.' },
    { object: 'security', slug: 'cybersecurity', capability: 'Security monitoring and risk management', text: 'Oversight of robot accounts and automated access to your systems.' },
  ],
  faqs: [
    { q: 'Which processes are suitable for automation?', a: 'Those that occur often, follow rules and use digital information or could easily do so. A process that is different each time, or that happens twice a year, is usually better served by a good checklist.' },
    { q: 'What is the difference between workflow automation and RPA?', a: 'A workflow guides a case from person to person and system to system. RPA imitates mouse and keyboard to operate a program that has no API. We prefer APIs and use robots where there is no alternative.' },
    { q: 'What happens with unusual cases?', a: 'They leave the automatic path and go to a named person, together with all the data collected so far. Afterwards we check whether the exception is common enough to deserve its own rule.' },
    { q: 'Can we change the rules ourselves?', a: 'Yes. Limits, responsible people, texts and deadlines can be edited by authorised staff. We take care of structural changes or train your administrators to make them.' },
    { q: 'Will automation replace jobs?', a: 'The usual aim is to relieve people of typing and chasing. What you do with the time gained is your decision. We recommend speaking about it openly before the project begins.' },
  ],
  cta: { title: 'Which request takes days and needs only minutes?', text: 'Describe its path from start to finish. We will show you which steps can run on their own.' },
};
