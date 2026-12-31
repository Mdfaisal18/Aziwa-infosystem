import {
  BookOpenText, Cable, CircleAlert, CreditCard, DatabaseZap, FileSpreadsheet, FileX2, GitCompareArrows, Landmark, ListRestart,
  PackageCheck, Plug, RadioTower, RefreshCcw, ShoppingCart, Unplug, Users, Webhook,
} from 'lucide-react';
import type { SolutionDetail } from './types';

export const integration: SolutionDetail = {
  metaTitle: 'System Integration Solutions',
  metaDescription:
    'Connect shop, CRM, accounting, payment and logistics systems through APIs and reliable transfers, with one agreed source for every type of data.',
  headline: 'Enter it once. Use\u00a0it\u00a0everywhere.',
  lead: 'We connect the systems you already have, so orders, customers and payments reach every department without export files or a second entry.',
  photos: { hero: 'solIntegrationHero', side: 'solIntegrationPipes', band: 'solIntegrationRails', work: 'solIntegrationPlug' },
  change: { before: 'An export file every Friday afternoon', after: 'Data that arrives while it is still current' },
  introTitle: 'Good systems, poor connections',
  intro: [
    'Your shop sells, your accounting calculates and your customer database remembers. Each program may be the right one for its job. The trouble lies between them, where people export files, correct columns and type numbers a second time.',
    'Integration removes this manual work without replacing the systems. First we decide which program is responsible for each type of data: the CRM for addresses, for example, and the ERP for prices. Then we build the connections that carry changes to everyone who needs them.',
    'The difference between a quick connection and a dependable one shows on a bad day. When a system is offline or a value is missing, our connections keep the message, report the problem and try again.',
  ],
  fits: ['Files are exported, edited and imported by hand', 'Customers receive messages with outdated data', 'Your online shop does not know the real stock', 'Every new tool needs another special solution', 'A connection fails and nobody notices for days'],
  challengesTitle: 'What happens between the systems',
  challenges: [
    { icon: FileSpreadsheet, title: 'People as an interface', text: 'A colleague spends hours each week moving data and is the only one who knows the correct order of columns.' },
    { icon: GitCompareArrows, title: 'Two versions of the truth', text: 'The address differs between CRM and accounting, and both departments are convinced that theirs is right.' },
    { icon: Unplug, title: 'Fragile direct links', text: 'Every program is connected to every other. An update in one place breaks something in another.' },
    { icon: FileX2, title: 'Silent failures', text: 'A transfer stopped last Tuesday. The first person to notice was a customer.' },
  ],
  mapTitle: 'A central path between your systems',
  mapLead: 'Systems are not linked with each other one by one. They pass their data to one layer that checks, translates and delivers it.',
  map: {
    have: [
      { icon: ShoppingCart, label: 'Online shop and website' },
      { icon: Users, label: 'CRM and customer service' },
      { icon: Landmark, label: 'ERP, accounting and warehouse' },
    ],
    add: [
      { icon: BookOpenText, label: 'Agreed source for each type of data' },
      { icon: Webhook, label: 'APIs, events and translation' },
      { icon: ListRestart, label: 'Queue, log and repeat function' },
    ],
    get: [
      { icon: RefreshCcw, label: 'Current data in every program' },
      { icon: PackageCheck, label: 'Orders without a second entry' },
      { icon: CircleAlert, label: 'Errors reported with their cause' },
    ],
  },
  capabilitiesTitle: 'Ways to connect systems',
  capabilitiesLead: 'Modern cloud services offer clean interfaces, while older programs sometimes offer only a file. We have a suitable method for both.',
  capabilities: [
    { icon: Plug, title: 'API development', text: 'Documented interfaces for your own systems, with versions, so later changes do not surprise anyone.' },
    { icon: Webhook, title: 'Event-based exchange', text: 'A system announces that something has happened, and the others react within moments.' },
    { icon: CreditCard, title: 'Payment and shipping services', text: 'Payment providers, parcel services and label printing connected to the order, including refunds and returns.' },
    { icon: DatabaseZap, title: 'Data synchronisation', text: 'Scheduled or continuous comparison of records, with rules for conflicts and deleted entries.' },
    { icon: Cable, title: 'Connections for older systems', text: 'File exchange, database access or a small adapter for programs that never had an interface.' },
    { icon: RadioTower, title: 'Integration monitoring', text: 'One overview shows all connections, their last transfer and any message that needs attention.' },
  ],
  featuresTitle: 'Features, and what they change',
  features: [
    { title: 'One responsible system', text: 'For each type of data, one program has the final word.', benefit: 'Disputes about the correct address or price come to an end.' },
    { title: 'Queue for messages', text: 'Data waits when a receiving system is unavailable.', benefit: 'Maintenance or an outage does not lead to lost orders.' },
    { title: 'Protection against duplicates', text: 'A repeated message is recognised.', benefit: 'A customer is not invoiced twice because a connection failed.' },
    { title: 'Clear error messages', text: 'The report names the record, the cause and the next step.', benefit: 'The department can correct the data without calling a developer.' },
    { title: 'Limited access', text: 'Each connection has its own key and only the rights it needs.', benefit: 'A leaked key does not open all systems.' },
    { title: 'Documentation', text: 'Fields, rules and responsibilities are described in one place.', benefit: 'The next program can be connected faster, or an old one replaced.' },
  ],
  useCasesTitle: 'Where it helps in practice',
  useCases: [
    { industry: 'retail-ecommerce', title: 'One stock for shop and store', text: 'A sale at the till reduces the quantity in the online shop. Paid online orders reach the warehouse and accounting, and the customer receives the tracking number automatically.' },
    { industry: 'non-profit', title: 'Donations straight to the records', text: 'A donation on the website is confirmed by the payment provider, assigned to the supporter and passed to accounting. The thank-you message uses the correct name and purpose.' },
    { industry: 'financial-services', title: 'Payments matched to invoices', text: 'Incoming payments are compared with open invoices. Clear matches are booked, and partial or unknown amounts are shown to a member of staff with a suggestion.' },
  ],
  approachTitle: 'Clarify the data, then connect',
  approachLead: 'The technical connection is seldom the difficult part. Agreeing what “customer” means in each department takes more care.',
  approach: [
    { title: 'Draw the landscape', text: 'We record systems, transfers, files and the manual work between them.', result: 'Map of all data flows' },
    { title: 'Assign responsibility', text: 'For every type of data we decide on the source, the recipients and the rules for conflicts.', result: 'Agreed data responsibilities' },
    { title: 'Connect one flow', text: 'We start with a transfer that causes a lot of manual work and test normal and faulty cases.', result: 'First automatic transfer in parallel operation' },
    { title: 'Compare and switch', text: 'For a time, automatic and manual results are compared. When they agree, the manual step ends.', result: 'Live connection with monitoring' },
    { title: 'Add further systems', text: 'More flows follow on the same foundation, and old direct links are removed.', result: 'Extended and documented integration' },
  ],
  servicesTitle: 'Services behind this solution',
  mainService: 'software-development',
  services: [
    { object: 'software', slug: 'software-development', capability: 'API development and integration', text: 'Interfaces and adapters that connect standard software with your own.' },
    { object: 'cloud', slug: 'cloud-computing', capability: 'Cloud consulting and strategy', text: 'The right place for an integration layer between office and cloud.' },
    { object: 'security', slug: 'cybersecurity', capability: 'Data protection and access management', text: 'Separate keys, minimal rights and encrypted transfer for each connection.' },
    { object: 'ai', slug: 'artificial-intelligence', capability: 'AI integration with existing business systems', text: 'AI functions supplied with current data and able to return their results.' },
  ],
  experience: 'For DonorFit we integrated a payment gateway into the donation checkout, together with the campaign and donation workflows around it.',
  faqs: [
    { q: 'Can you connect software that has no API?', a: 'Often there is another way, such as file exchange, a database view or a small adapter. We check what the manufacturer permits. If no dependable method exists, we say so before you invest.' },
    { q: 'Is a ready-made integration tool enough for us?', a: 'For simple transfers between popular cloud services it may well be. Individual development is worthwhile with complicated rules, large volumes, older systems or strict data protection. A combination is also possible.' },
    { q: 'Does data have to be exchanged in real time?', a: 'Only where it makes a difference. Stock and payments should be current within moments, while a nightly transfer is enough for many reports, and it is simpler and cheaper.' },
    { q: 'What happens when one of the systems is updated?', a: 'We monitor the connections and test them against announced changes where the provider offers a test environment. Because systems are joined through one layer, usually only a single adapter has to be changed.' },
    { q: 'How is personal data protected during transfer?', a: 'Connections are encrypted, use their own keys and transfer only the fields that are needed. Logs are kept for a limited time and do not contain more personal data than necessary.' },
  ],
  cta: { title: 'Which data do you type twice?', text: 'Name the two systems and what travels between them. We will tell you how they can be connected.' },
};
