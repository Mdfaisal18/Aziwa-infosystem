import {
  Activity, AppWindow, ArchiveRestore, Boxes, CircleDollarSign, CloudUpload, DatabaseBackup, FileCode2, Gauge, GitBranch, HardDrive,
  KeyRound, LifeBuoy, MapPinned, Network, Rocket, Server, ServerCrash,
} from 'lucide-react';
import type { SolutionDetail } from './types';

export const cloud: SolutionDetail = {
  metaTitle: 'Cloud Transformation Solutions',
  metaDescription:
    'Move ageing servers and applications to the cloud in rehearsed stages, with backup, monitoring, access control and cost limits ready from the start.',
  headline: 'Move to the cloud without a leap of faith',
  lead: 'We bring your applications and data to the cloud in planned stages. Each move is rehearsed, has a way back and is finished before the next one starts.',
  photos: { hero: 'solCloudHero', side: 'solCloudPatch', band: 'solCloudSky', work: 'solCloudOffice' },
  change: { before: 'One old server that must not fail', after: 'Services that can be restored elsewhere' },
  introTitle: 'A change of operation, not just of location',
  intro: [
    'Copying a server to a data centre is quickly done. If nothing else changes, you own the same problems at a new address and receive a monthly invoice for them. A cloud transformation asks a better question: how should each application run from now on?',
    'For some systems the answer is a simple move. Others are worth adapting, replacing with a ready-made service or switching off. We make this choice for every application together with you, based on its value, its condition and its connections.',
    'What we set up around the applications matters just as much. Access rights, backups, monitoring and cost limits form the foundation, and they are in place before the first live system arrives.',
  ],
  fits: ['Server hardware or licences are due for renewal', 'Applications slow down when demand is high', 'Backups run, but a restore has never been tried', 'Releases happen at night because they are risky', 'Cloud services are in use, but costs keep rising'],
  challengesTitle: 'What usually holds companies back',
  challenges: [
    { icon: ServerCrash, title: 'Dependence on single machines', text: 'An essential application runs on hardware that is out of warranty, configured by someone who has left.' },
    { icon: Network, title: 'Unknown connections', text: 'Nobody can say with certainty which systems exchange data, so any change could stop something else.' },
    { icon: Gauge, title: 'Capacity bought for the busiest day', text: 'Servers are too large for most of the year and still too small in the one week that counts.' },
    { icon: CircleDollarSign, title: 'Fear of open-ended costs', text: 'Pay-per-use sounds attractive until a forgotten test system appears on the invoice for months.' },
  ],
  mapTitle: 'The parts of a cloud transformation',
  mapLead: 'Applications are only moved once the ground beneath them is prepared. That order is what makes the later steps calm.',
  map: {
    have: [
      { icon: Server, label: 'Local servers and virtual machines' },
      { icon: AppWindow, label: 'Business applications and websites' },
      { icon: HardDrive, label: 'Databases and file shares' },
    ],
    add: [
      { icon: KeyRound, label: 'Accounts, networks and access rules' },
      { icon: DatabaseBackup, label: 'Backup, monitoring and cost alerts' },
      { icon: CloudUpload, label: 'Rehearsed migration, system by system' },
    ],
    get: [
      { icon: Rocket, label: 'Releases during working hours' },
      { icon: Activity, label: 'Capacity that follows demand' },
      { icon: LifeBuoy, label: 'A recovery that has been practised' },
    ],
  },
  capabilitiesTitle: 'Technology for every stage of the move',
  capabilitiesLead: 'We work with AWS, Microsoft Azure and Google Cloud, and with combinations of cloud and local systems where that is the better answer.',
  capabilities: [
    { icon: MapPinned, title: 'Application and dependency review', text: 'An inventory of systems, data flows, licences and owners, with a recommendation for each application.' },
    { icon: FileCode2, title: 'Infrastructure as code', text: 'Networks, servers and permissions are described in files, so an environment can be reviewed and rebuilt.' },
    { icon: Boxes, title: 'Containers and managed services', text: 'Applications are packaged to run the same way everywhere. Databases and mail are handed to managed services where useful.' },
    { icon: GitBranch, title: 'Automated releases', text: 'A pipeline tests each change and installs it in small steps, with an immediate return to the last version.' },
    { icon: Activity, title: 'Monitoring and alerts', text: 'Availability, speed and errors are measured from the user’s point of view, and alerts reach a named person.' },
    { icon: ArchiveRestore, title: 'Backup and recovery', text: 'Copies are kept in a separate account or region, and restores are practised on a schedule.' },
  ],
  featuresTitle: 'Features, and what they change',
  features: [
    { title: 'Move in groups', text: 'Systems that depend on each other move together.', benefit: 'Daily work continues, because connections are not cut in the middle.' },
    { title: 'Rehearsal before the date', text: 'Each migration is practised with a copy of the data.', benefit: 'You know how long the switch takes before you announce it.' },
    { title: 'Written way back', text: 'Conditions and steps for a return are agreed in advance.', benefit: 'If something goes wrong during the move, there is a plan to follow.' },
    { title: 'Budgets and labels', text: 'Every resource belongs to a system and an owner.', benefit: 'You can see which application causes which cost.' },
    { title: 'Automatic scaling', text: 'Capacity is added under load and removed afterwards.', benefit: 'Busy days no longer define what you pay all year.' },
    { title: 'Orderly shutdown', text: 'Old servers are archived, wiped and removed from contracts.', benefit: 'You do not pay for two environments longer than necessary.' },
  ],
  useCasesTitle: 'Where it helps in practice',
  useCases: [
    { industry: 'education', title: 'Peaks at enrolment', text: 'An application portal is quiet for months and overloaded for two weeks. In the cloud it gains capacity while registration is open and returns to a small, inexpensive setup afterwards.' },
    { industry: 'manufacturing', title: 'Two plants, one environment', text: 'Reporting and document storage move to the cloud so both plants use the same system. Machine control stays on site and keeps working when the connection fails.' },
    { industry: 'non-profit', title: 'An office without a server room', text: 'An association replaces the server under the desk with managed file storage and sign-in. Volunteers work from home, and access ends when their role does.' },
  ],
  approachTitle: 'A migration in five manageable stages',
  approachLead: 'The first systems to move are useful but not critical. Your team gains experience before the important applications follow.',
  approach: [
    { title: 'Take stock', text: 'We record applications, data, dependencies and contracts, and ask users what must never be unavailable.', result: 'Inventory with a recommendation per system' },
    { title: 'Prepare the foundation', text: 'Accounts, networks, permissions, backup, monitoring and budgets are set up and tested.', result: 'Secure cloud environment, still empty' },
    { title: 'Move a first group', text: 'A less critical system is rehearsed, moved and observed for an agreed period.', result: 'First system live, plan refined' },
    { title: 'Continue in waves', text: 'Further groups follow in the agreed order. Some applications are adapted on the way.', result: 'Completed wave with a short review' },
    { title: 'Switch off and optimise', text: 'Old hardware is retired, sizes are corrected and your administrators take over with documentation.', result: 'Old environment closed, handover complete' },
  ],
  servicesTitle: 'Services behind this solution',
  mainService: 'cloud-computing',
  services: [
    { object: 'cloud', slug: 'cloud-computing', capability: 'Cloud migration and deployment', text: 'Planning, rehearsal and execution of each move, including the data.' },
    { object: 'security', slug: 'cybersecurity', capability: 'Network security', text: 'Separated networks and protected connections between office, cloud and home.' },
    { object: 'software', slug: 'software-development', capability: 'Application maintenance and modernisation', text: 'Changes to older applications so they benefit from the new environment.' },
    { object: 'ai', slug: 'artificial-intelligence', capability: 'Machine learning and predictive analytics', text: 'Use of the data that is finally available in one place after the move.' },
  ],
  faqs: [
    { q: 'How long does a cloud migration take?', a: 'It depends on the number of applications and how closely they are connected. A single website or file share can move within weeks, while a full set of connected applications is moved in waves over several months. You receive a schedule after the inventory.' },
    { q: 'Will our applications be unavailable during the move?', a: 'Usually there is a short, announced interruption for the final switch. The rehearsal tells us how long it takes, and we choose a time when few people are affected.' },
    { q: 'Is the cloud cheaper than our own servers?', a: 'Not automatically. It pays off when capacity varies, when hardware is due for replacement or when administration takes a lot of time. We compare both options with your figures before you decide.' },
    { q: 'Can some systems remain in our building?', a: 'Yes. Machine control, very large local files or special licences can be reasons to keep a system on site. We then connect both environments securely.' },
    { q: 'Do we become dependent on one provider?', a: 'Some dependence is normal, and it should be a deliberate choice. Containers, open databases and infrastructure described in code make a later change easier.' },
  ],
  cta: { title: 'Which system would you like to stop worrying about?', text: 'Tell us what runs on your servers today and when contracts or hardware expire. We will suggest a sensible first group to move.' },
};
