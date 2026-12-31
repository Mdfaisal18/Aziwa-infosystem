import {
  BrickWall, CloudCog, DatabaseBackup, FileWarning, Fingerprint, KeyRound, Laptop, LifeBuoy, ListChecks, MailWarning, Network, Radar,
  RefreshCw, ScanEye, ServerCog, UserRoundX, UsersRound,
} from 'lucide-react';
import type { SolutionDetail } from './types';

export const secure: SolutionDetail = {
  metaTitle: 'Secure Digital Infrastructure Solutions',
  metaDescription:
    'Access control, separated networks, updates, monitoring and tested backups that work together, introduced in order of risk and explained in plain language.',
  headline: 'Know who has access, and how you would recover',
  lead: 'We bring order to accounts, devices, networks and backups, close the most serious gaps first and prepare your company for the day something goes wrong.',
  photos: { hero: 'solSecureHero', side: 'solSecureReader', band: 'solSecureRack', work: 'solSecureCameras' },
  change: { before: 'Old accounts that nobody has checked', after: 'Access that ends when the role does' },
  introTitle: 'Security is a routine, not a product',
  intro: [
    'Most incidents do not begin with a brilliant attack. They begin with a reused password, an update that was postponed or an account that belonged to a former employee. These gaps are ordinary, and that is good news, because they can be closed with order and persistence.',
    'We look at your infrastructure as a whole: who may sign in, which devices are used, how networks are divided, what is monitored and whether a backup can be restored. Then we sort the findings by risk to your business. The first measures are usually simple and take effect quickly.',
    'No infrastructure is completely secure, and we do not promise that. The aim is to make an attack difficult, notice it early and be working again soon.',
  ],
  fits: ['You cannot list all accounts with access to your data', 'Remote work was set up in a hurry and never reviewed', 'A customer or insurer asks for proof of security', 'A second site or cloud service is being added', 'Nobody has tested a complete restore'],
  challengesTitle: 'Gaps that open over the years',
  challenges: [
    { icon: UserRoundX, title: 'Accounts without an owner', text: 'Former staff, old suppliers and shared logins still work, some of them with administrator rights.' },
    { icon: RefreshCw, title: 'Updates that wait', text: 'Systems are left alone because an update once caused trouble. Known weaknesses stay open for months.' },
    { icon: MailWarning, title: 'One click is enough', text: 'A convincing email reaches a colleague under time pressure, and a single password opens everything.' },
    { icon: FileWarning, title: 'A plan that exists only in theory', text: 'If the main system were encrypted tonight, it would be unclear whom to call and what to restore first.' },
  ],
  mapTitle: 'Layers that support each other',
  mapLead: 'Each layer may fail on its own. Together they make sure that one mistake does not become a standstill.',
  map: {
    have: [
      { icon: UsersRound, label: 'Employees, partners and suppliers' },
      { icon: Laptop, label: 'Computers, phones and offices' },
      { icon: CloudCog, label: 'Servers and cloud services' },
    ],
    add: [
      { icon: Fingerprint, label: 'Verified sign-in and access by role' },
      { icon: BrickWall, label: 'Separated networks and updates' },
      { icon: Radar, label: 'Monitoring with clear responsibility' },
    ],
    get: [
      { icon: ListChecks, label: 'An overview you can show others' },
      { icon: ScanEye, label: 'Early warning of unusual activity' },
      { icon: LifeBuoy, label: 'A recovery that has been practised' },
    ],
  },
  capabilitiesTitle: 'What a secure infrastructure includes',
  capabilitiesLead: 'Not every company needs every measure at once. The review shows which ones reduce your risk the most.',
  capabilities: [
    { icon: KeyRound, title: 'Identity and access management', text: 'Central accounts, multi-factor sign-in, roles and an orderly process for joining, changing and leaving.' },
    { icon: Network, title: 'Network design', text: 'Office, servers, guests and machines are separated, and remote access is limited to what is needed.' },
    { icon: Laptop, title: 'Device management', text: 'Computers and phones are encrypted, updated and, if lost, blocked from a central place.' },
    { icon: ServerCog, title: 'Update and vulnerability management', text: 'Regular scans, a schedule for updates and quick action on weaknesses that are already being exploited.' },
    { icon: Radar, title: 'Logging and monitoring', text: 'Important events are collected in one place, and unusual sign-ins or data transfers raise an alert.' },
    { icon: DatabaseBackup, title: 'Backup that resists attacks', text: 'Copies are kept separately and protected against deletion, with restores practised at fixed intervals.' },
  ],
  featuresTitle: 'Features, and what they change',
  features: [
    { title: 'Findings ranked by risk', text: 'Each point states the possible damage and the effort to fix it.', benefit: 'You can decide on a budget without a technical background.' },
    { title: 'Quick measures first', text: 'Unused accounts and missing sign-in protection come before large projects.', benefit: 'Your risk falls within the first weeks.' },
    { title: 'Joiners and leavers', text: 'Accounts are created and removed through one process.', benefit: 'Nobody keeps access because it was forgotten.' },
    { title: 'Clear alert routes', text: 'Every warning has a recipient and a deadline.', benefit: 'Important messages do not disappear among hundreds of others.' },
    { title: 'Emergency handbook', text: 'Contacts, decisions and order of recovery, also on paper.', benefit: 'People can act even when no computer works.' },
    { title: 'Evidence for third parties', text: 'Measures and tests are documented as they happen.', benefit: 'Questionnaires from customers and insurers are easier to answer.' },
  ],
  useCasesTitle: 'Where it helps in practice',
  useCases: [
    { industry: 'professional-services', title: 'Confidential files on the move', text: 'Advisers work from trains, homes and client offices. Devices are encrypted, files open only after a second confirmation, and a lost laptop is blocked with one call.' },
    { industry: 'manufacturing', title: 'Protecting the machine network', text: 'Machines and office computers used to share one network. After separation, suppliers receive maintenance access to a single machine for a limited time.' },
    { industry: 'healthcare', title: 'Working through an outage', text: 'A clinic practises the loss of its main system. The exercise shows which lists are needed on paper, how long a restore takes and which system has to return first.' },
  ],
  approachTitle: 'The most serious gaps first',
  approachLead: 'Improvement starts during the review. If we find an open door, we tell you the same day and not in the final report.',
  approach: [
    { title: 'Record the present state', text: 'Accounts, devices, networks, services and backups are listed and checked, with written permission for all tests.', result: 'Inventory and list of findings' },
    { title: 'Assess the risk', text: 'We discuss what an outage or leak would mean for each area and rank the measures.', result: 'Plan of measures with effort and priority' },
    { title: 'Close urgent gaps', text: 'Multi-factor sign-in, old accounts, critical updates and an offline copy come first.', result: 'Reduced risk, documented changes' },
    { title: 'Build the standard', text: 'Roles, network zones, device rules and monitoring are introduced step by step.', result: 'Defined standard for all sites' },
    { title: 'Practise and repeat', text: 'Restores and emergency procedures are exercised, and the review is repeated regularly.', result: 'Record of the exercise and next steps' },
  ],
  servicesTitle: 'Services behind this solution',
  mainService: 'cybersecurity',
  services: [
    { object: 'security', slug: 'cybersecurity', capability: 'Security consulting and assessments', text: 'An independent look at your present state, with priorities.' },
    { object: 'cloud', slug: 'cloud-computing', capability: 'Cloud security and data backup', text: 'Secure settings and protected copies for the services you use in the cloud.' },
    { object: 'software', slug: 'software-development', capability: 'Quality assurance and testing', text: 'Applications that are checked for weaknesses before each release.' },
    { object: 'ai', slug: 'artificial-intelligence', capability: 'Machine learning and predictive analytics', text: 'Recognition of unusual patterns in large volumes of events.' },
  ],
  faqs: [
    { q: 'We are a small company. Are we really a target?', a: 'Many attacks are automatic and look for open doors, not for well-known names. Smaller companies are affected because basic measures are often missing. Fortunately, those measures are affordable.' },
    { q: 'Where should we start?', a: 'With multi-factor sign-in, a list of accounts and a tested backup that cannot be deleted from your network. These three steps prevent or limit a large share of common incidents.' },
    { q: 'Will security make daily work harder?', a: 'It should not. A single secure sign-in often replaces many passwords. We test measures with a small group and look for solutions that people do not feel tempted to avoid.' },
    { q: 'Can you help us meet legal or customer requirements?', a: 'We implement technical and organisational measures and prepare the documentation for them. Legal assessment and formal certification are the responsibility of qualified lawyers and auditors, with whom we are happy to work.' },
    { q: 'What do we do if an incident is happening now?', a: 'Disconnect affected devices from the network, but do not delete anything or switch off servers without advice. Inform your management and data protection contact, and call in specialist support immediately.' },
  ],
  cta: { title: 'How long would you need to be working again?', text: 'If the answer is a guess, that is a good place to begin. Tell us which system you could least do without.' },
};
