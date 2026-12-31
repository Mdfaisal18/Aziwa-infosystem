import type { ServiceDetail } from './types';

export const cloud: ServiceDetail = {
  metaTitle: 'Cloud Computing & Migration Services',
  metaDescription:
    'Cloud strategy, migration, DevOps and infrastructure management on AWS, Microsoft Azure and Google Cloud, with backup, security and cost control.',
  introTitle: 'A cloud set up for your workload, not for a brochure',
  intro: [
    'Moving to the cloud changes how a company pays for, protects and updates its systems. Done well, it gives you capacity when you need it and a tested way to recover when something fails. Done in a hurry, it moves old problems to a new address and adds a monthly bill that nobody can explain.',
    'Our cloud computing services cover the whole path: deciding what should move, choosing between AWS, Microsoft Azure and Google Cloud, carrying out the migration, and managing the environment afterwards. Some applications are better left where they are for now, and a good plan says which ones.',
  ],
  challengesTitle: 'Problems a good cloud plan can solve',
  challengesLead:
    'Most cloud projects begin with one of these situations. Each needs a slightly different answer, which is why we assess before we recommend.',
  challenges: [
    { title: 'Ageing servers', text: 'Hardware is near the end of its life, spare parts are hard to find and replacing it means a large one-off purchase.' },
    { title: 'Slow systems at busy times', text: 'Applications work well on a normal day but struggle during a campaign, a month end or a seasonal peak.' },
    { title: 'Backups nobody has tested', text: 'Copies are made every night, but no one has recently tried to restore a full system from them.' },
    { title: 'Cloud bills that keep rising', text: 'Test systems run around the clock, resources are larger than needed and costs cannot be linked to a team or project.' },
    { title: 'Risky, manual releases', text: 'New versions are installed by hand in the evening, and only one person knows all the steps.' },
    { title: 'Access that grew without a plan', text: 'Former suppliers still have accounts, passwords are shared and the test system can reach live data.' },
  ],
  capabilitiesTitle: 'Cloud services from strategy to daily operation',
  capabilities: [
    {
      title: 'Cloud consulting and strategy',
      text: 'We make an inventory of your applications, their dependencies and their costs. From this we recommend what to move, what to replace and what to keep, with an order that limits disruption.',
      points: ['Application and dependency inventory', 'Provider and hosting comparison', 'Roadmap with cost estimates'],
    },
    {
      title: 'Cloud migration and deployment',
      text: 'Applications, files and databases are moved in planned stages. Each stage has a rehearsal, an agreed time window and a way to return to the old system if something unexpected happens.',
      points: ['Application, file and database migration', 'Test runs before the final switch', 'Rollback plan for every stage'],
    },
    {
      title: 'AWS, Microsoft Azure and Google Cloud',
      text: 'The three major providers cover similar ground but differ in pricing, regions and fit with other software. We compare them against your requirements, including where your data must be stored.',
      points: ['Separate test and live environments', 'Network, identity and access setup', 'Region and data location choices'],
    },
    {
      title: 'Cloud infrastructure management',
      text: 'A cloud environment needs regular care. We monitor servers, databases and services, apply updates, investigate alerts and keep the documentation current.',
      points: ['Monitoring and alerting', 'Updates and routine maintenance', 'Up-to-date environment documentation'],
    },
    {
      title: 'DevOps and CI/CD implementation',
      text: 'Continuous integration and delivery (CI/CD) means every change is built, tested and released in the same automated way. Releases become smaller, more frequent and easier to reverse.',
      points: ['Automated build, test and release pipelines', 'Infrastructure described as code', 'Containers where they add real value'],
    },
    {
      title: 'Cloud security and data backup',
      text: 'We set up access by role, encryption and network rules from the first day. Backups follow a schedule that matches the value of the data, and restores are rehearsed.',
      points: ['Role-based access and multi-factor sign-in', 'Encryption in transit and at rest', 'Backup schedules and restore tests'],
    },
    {
      title: 'Scalability, performance and cost optimisation',
      text: 'We measure how systems are really used, then adjust their size. Capacity can grow automatically at peak times and shrink afterwards, and idle resources are switched off.',
      points: ['Right-sizing and automatic scaling', 'Performance and database tuning', 'Cost reports by system or team'],
    },
    {
      title: 'Cloud modernisation',
      text: 'Some applications gain little from simply being moved. We can redesign them step by step to use managed databases, containers or serverless functions, which reduces the maintenance they need.',
      points: ['Move to managed services', 'Splitting large applications into parts', 'Replacement of unsupported components'],
    },
  ],
  approachTitle: 'How a cloud project runs',
  approachLead:
    'We move the simple systems first. Your team gains experience with low risk, and the lessons are applied before the critical applications follow.',
  approach: [
    { title: 'Assess', text: 'We record systems, dependencies, data volumes, licences and current costs.' },
    { title: 'Plan', text: 'You receive a target architecture, a migration order and a cost estimate to approve.' },
    { title: 'Prepare', text: 'Accounts, networks, access rights, backup and monitoring are set up before anything moves.' },
    { title: 'Migrate', text: 'Systems move in groups, each with a test run, a checklist and a way back.' },
    { title: 'Verify', text: 'Performance, security and restores are checked with the people who use the system.' },
    { title: 'Operate and optimise', text: 'We monitor the environment, review costs and suggest improvements.' },
  ],
  technologyLead:
    'We work with the major cloud platforms and common open tools, so you are not tied to a single supplier without a good reason. Typical components include:',
  technologies: [
    { area: 'Cloud platforms', items: ['Amazon Web Services (AWS)', 'Microsoft Azure', 'Google Cloud', 'Hybrid environments'] },
    { area: 'DevOps', items: ['Git-based pipelines', 'Docker', 'Kubernetes', 'Terraform'] },
    { area: 'Data and storage', items: ['Managed SQL databases', 'Object storage', 'Automated backups', 'Content delivery networks'] },
    { area: 'Operations', items: ['Monitoring and alerts', 'Central logging', 'Identity and access management', 'Cost dashboards'] },
  ],
  benefitsTitle: 'What changes for your business',
  benefits: [
    { title: 'Costs that follow usage', text: 'You pay for the capacity you run and can see what each system costs.' },
    { title: 'Faster recovery', text: 'Tested backups and documented steps shorten the time it takes to get back to work after a failure.' },
    { title: 'Safer, more frequent updates', text: 'Automated releases replace long evenings and reduce the chance of a forgotten step.' },
    { title: 'Access from any location', text: 'Branches, home offices and partners reach the same systems under the same security rules.' },
  ],
  useCasesTitle: 'Examples of cloud projects',
  useCases: [
    { title: 'Leaving an office server room', text: 'File storage, a line-of-business application and its database move to the cloud in three steps, and the old server is retired after a period of parallel running.' },
    { title: 'A website with sharp peaks', text: 'A site that slows down during campaigns gets automatic scaling and content delivery, and returns to a smaller size afterwards.' },
    { title: 'A cloud cost review', text: 'An existing account is examined for oversized servers, forgotten test systems and storage that could be cheaper.' },
    { title: 'A release pipeline for a development team', text: 'Manual installation is replaced by an automated process with tests, approvals and a one-step return to the previous version.' },
  ],
  whyTitle: 'Why choose Aziwa Infosystems for cloud services?',
  why: [
    { title: 'Advice before migration', text: 'We are ready to recommend that a system stays where it is when moving it would cost more than it returns.' },
    { title: 'We understand the application too', text: 'Because we also develop software, we can fix the cause of a problem instead of just adding a larger server.' },
    { title: 'Your accounts remain yours', text: 'Environments are set up in your name and documented, so you can change supplier or take over yourself.' },
    { title: 'Security is part of the setup', text: 'Access, encryption and backup belong to the first phase and are not sold as an extra at the end.' },
  ],
  faqs: [
    { q: 'Which is better: AWS, Azure or Google Cloud?', a: 'All three are capable. The right choice depends on your existing software and licences, the skills in your team, the required data location and the pricing for your type of workload. We compare these points before recommending one.' },
    { q: 'How long does a cloud migration take?', a: 'A single simple application can move quickly, while a group of connected systems takes longer because the parts must be tested together. The assessment phase gives you a realistic schedule.' },
    { q: 'Will our systems be unavailable during the move?', a: 'Some downtime is often needed for the final switch. We rehearse it first, agree the time window with you and choose a quiet period such as an evening or weekend.' },
    { q: 'Is the cloud cheaper than our own servers?', a: 'Not automatically. It can be when capacity is adjusted to real usage and unused systems are switched off. We compare both options over several years, including maintenance and replacement.' },
    { q: 'Can you manage a cloud environment that someone else built?', a: 'Yes. We begin with a review of access, security, backups and costs, document what we find and agree which points to address first.' },
  ],
};
