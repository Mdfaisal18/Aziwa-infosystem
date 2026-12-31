import {
  BadgeCheck, BookOpenCheck, ChartSpline, Database, FileQuestion, FileSearch, FileText, Hourglass, Inbox, MessageSquareReply,
  MessagesSquare, Scale, ScanText, ShieldQuestion, Tags, UserCheck,
} from 'lucide-react';
import type { SolutionDetail } from './types';

export const ai: SolutionDetail = {
  metaTitle: 'AI-Powered Business Solutions',
  metaDescription:
    'AI assistants, document processing and forecasting built around one measurable task, connected to your software and kept under human review.',
  headline: 'Put the knowledge in your files to work',
  lead: 'We build AI solutions that read, sort, draft and forecast inside the software you already use, with a person in charge of the decisions that matter.',
  photos: { hero: 'solAiHero', side: 'solAiPapers', band: 'solAiMesh', work: 'solAiTablet' },
  change: { before: 'Someone searches three folders for the answer', after: 'The answer appears with a link to its source' },
  introTitle: 'Start with a task, not with a model',
  intro: [
    'Most companies already own the information they need. It is stored in manuals, contracts, emails and years of transactions, but reading all of it takes more time than anyone has. This is where artificial intelligence is useful: it handles volume, while people handle judgement.',
    'Our AI solutions begin with one task that has a clear result, such as reading supplier invoices or answering product questions. We test on your own examples, measure how often the result is right and show you the cases where it is not. Only then does the solution become part of daily work.',
    'Some tasks do not need AI at all. If a simple rule or a better search does the job, we will recommend that, because it costs less and is easier to maintain.',
  ],
  fits: ['People answer the same questions again and again', 'Documents are read only to copy data out of them', 'Planning relies on last year plus a gut feeling', 'You have tried AI tools but nothing reached daily use', 'Confidential data rules out public chat services'],
  challengesTitle: 'Problems this solution addresses',
  challenges: [
    { icon: FileQuestion, title: 'Answers exist, but nobody finds them', text: 'Knowledge is spread across drives, mailboxes and a few experienced colleagues who are asked all day.' },
    { icon: Inbox, title: 'Incoming documents pile up', text: 'Invoices, forms and applications wait until someone has time to open them and type the content into a system.' },
    { icon: Hourglass, title: 'Reports arrive after the decision', text: 'By the time figures are collected, the order has been placed or the shift has been planned.' },
    { icon: ShieldQuestion, title: 'AI is used without rules', text: 'Employees paste company text into free tools, and it is unclear where that text is stored.' },
  ],
  mapTitle: 'How an AI solution fits into your company',
  mapLead: 'The model is only one part. Good sources in front of it and a clear check behind it decide whether people can rely on the result.',
  map: {
    have: [
      { icon: FileText, label: 'Manuals, contracts and policies' },
      { icon: Inbox, label: 'Emails, forms and invoices' },
      { icon: Database, label: 'Sales, stock and service records' },
    ],
    add: [
      { icon: FileSearch, label: 'Search limited to approved sources' },
      { icon: ScanText, label: 'Models that read, sort and draft' },
      { icon: UserCheck, label: 'Review step for uncertain cases' },
    ],
    get: [
      { icon: MessageSquareReply, label: 'Drafts and answers with a source' },
      { icon: BadgeCheck, label: 'Checked data in the right fields' },
      { icon: ChartSpline, label: 'Forecasts with a stated uncertainty' },
    ],
  },
  capabilitiesTitle: 'Technology we combine',
  capabilitiesLead: 'Each capability can be used alone. Many projects begin with one and add a second once the first has proved itself.',
  capabilities: [
    { icon: MessagesSquare, title: 'Assistants for staff and customers', text: 'A chat window that answers from your approved documents, says when it does not know and passes the conversation to a person.' },
    { icon: ScanText, title: 'Document understanding', text: 'Text recognition and language models extract names, amounts, dates and line items, even when each sender uses a different layout.' },
    { icon: Tags, title: 'Sorting and routing', text: 'Requests are recognised by topic, language and urgency, and sent to the team that can deal with them.' },
    { icon: ChartSpline, title: 'Forecasting', text: 'Statistical and machine learning models estimate demand, workload or late payments from your own history.' },
    { icon: BookOpenCheck, title: 'Semantic search', text: 'Employees search by meaning instead of exact words and see only the documents they are allowed to open.' },
    { icon: Scale, title: 'Testing and evaluation', text: 'A fixed set of real examples is run after every change, so quality is measured and does not depend on impressions.' },
  ],
  featuresTitle: 'Features, and what they change',
  features: [
    { title: 'Source shown with each answer', text: 'The passage used is linked beside the text.', benefit: 'Staff can verify an answer in seconds and trust it for the right reasons.' },
    { title: 'Confidence limits', text: 'Below an agreed level, the case goes to a person.', benefit: 'Unusual documents are not pushed through with a wrong value.' },
    { title: 'Permissions carried over', text: 'The assistant respects the access rights of the person asking.', benefit: 'Personnel or contract details stay with those entitled to see them.' },
    { title: 'Corrections are collected', text: 'Changes made by reviewers are stored with the case.', benefit: 'The next version is improved with your own examples.' },
    { title: 'Interchangeable models', text: 'The model sits behind a defined interface.', benefit: 'You can move to a better or cheaper model without rebuilding the application.' },
    { title: 'Usage and cost overview', text: 'Requests are counted by function and department.', benefit: 'Running costs are visible before they become a surprise.' },
  ],
  useCasesTitle: 'Where it helps in practice',
  useCases: [
    { industry: 'professional-services', title: 'Finding earlier work', text: 'A consultant describes a client problem in one sentence. The internal search lists comparable reports from past projects, limited to files that person may open, and summarises why each one is relevant.' },
    { industry: 'retail-ecommerce', title: 'Answering product questions', text: 'A shop assistant replies to questions about sizes, delivery and returns from the current product data. Complaints and special requests are handed to the service team together with the conversation.' },
    { industry: 'financial-services', title: 'Reading supporting documents', text: 'Payslips and statements that arrive with an application are read automatically. The case handler sees the extracted values beside the original and confirms them before the decision.' },
  ],
  approachTitle: 'From first idea to daily use',
  approachLead: 'AI projects fail when the test looks good and nobody planned the rest. We plan the rest from the first week.',
  approach: [
    { title: 'Choose the task', text: 'We compare several ideas by benefit, available data and risk, and agree how success will be measured.', result: 'One task with a target value' },
    { title: 'Check the data', text: 'Samples are reviewed for quality, gaps and personal information. Missing permissions are settled now.', result: 'Test set and data rules' },
    { title: 'Build a test version', text: 'The solution runs on real examples outside daily operations, and we discuss the mistakes openly.', result: 'Measured quality and a decision to continue or stop' },
    { title: 'Connect and pilot', text: 'It moves into your existing software and a small group uses it, with full human review.', result: 'Working pilot with feedback' },
    { title: 'Extend and observe', text: 'Review is reduced where results are reliable. Quality and cost are monitored continuously.', result: 'Solution in operation with monitoring' },
  ],
  servicesTitle: 'Services behind this solution',
  mainService: 'artificial-intelligence',
  services: [
    { object: 'ai', slug: 'artificial-intelligence', capability: 'Generative AI solutions', text: 'Language models that draft, summarise and answer from your own content.' },
    { object: 'cloud', slug: 'cloud-computing', capability: 'AWS, Microsoft Azure and Google Cloud', text: 'Model services in a region and under contract terms that match your data rules.' },
    { object: 'security', slug: 'cybersecurity', capability: 'Data protection and access management', text: 'Rules for what may be processed, by whom and for how long it is kept.' },
    { object: 'software', slug: 'software-development', capability: 'API development and integration', text: 'Connections that place the result in the CRM, ERP or mailbox where people work.' },
  ],
  faqs: [
    { q: 'Will our data be used to train public AI models?', a: 'Not in the solutions we recommend for company data. We select services whose terms exclude training on customer content, or run a model in your own environment. The choice is documented before any real data is used.' },
    { q: 'What happens when the AI is wrong?', a: 'It will be wrong sometimes, so the process has to expect it. We set limits for automatic handling, show the source of each result and keep a person responsible for decisions with consequences.' },
    { q: 'How much data do we need?', a: 'Assistants and document reading can often start with existing documents and a few hundred examples for testing. Forecasts need a history that covers normal variation, for instance the seasons of your business.' },
    { q: 'Can we start small?', a: 'Yes, and we advise it. A test with one document type or one group of questions shows whether the idea works before you invest in integration.' },
    { q: 'Do we need our own AI specialists afterwards?', a: 'No. You need someone who knows the task and keeps the source documents current. We can look after monitoring, updates and changes to the model.' },
  ],
  cta: { title: 'Which task should nobody have to do by hand?', text: 'Describe it and tell us what a good result looks like. We will say whether AI is the right tool for it.' },
};
