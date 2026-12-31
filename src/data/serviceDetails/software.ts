import type { ServiceDetail } from './types';

export const software: ServiceDetail = {
  metaTitle: 'Custom Software Development Services',
  metaDescription:
    'Custom software, web and mobile applications, enterprise systems, APIs and databases, with structured testing, maintenance and modernisation.',
  introTitle: 'Software for the part of your business that is different',
  intro: [
    'Standard software is the right choice for many tasks. Custom software development makes sense when your process gives you an advantage, when several tools have to work as one, or when staff keep a spreadsheet beside the official system because it does not do what they need.',
    'We design, build and maintain web applications, mobile apps, enterprise systems and the interfaces between them. You see working software early and often, so questions are settled on a real screen and not in a long document. When the system is live, we stay available to maintain and extend it.',
  ],
  challengesTitle: 'Signs that your software is holding you back',
  challengesLead:
    'People adapt to poor software so well that the cost becomes invisible. These signs suggest it is time to look more closely.',
  challenges: [
    { title: 'A critical spreadsheet', text: 'An important process depends on one file that few people understand and that is easy to break.' },
    { title: 'The same data entered twice', text: 'Orders, customers or invoices are typed into one system and then again into another.' },
    { title: 'An application nobody dares to change', text: 'The original developer has left, there is no documentation and each change causes a new problem.' },
    { title: 'Software that does not fit', text: 'A standard package covers most of the work, but the missing part is exactly what your customers notice.' },
    { title: 'A poor experience on phones', text: 'Customers and field staff use mobile devices, while the system was designed for an office monitor.' },
    { title: 'Reports that take days', text: 'Figures have to be collected from several systems before anyone can discuss them.' },
  ],
  capabilitiesTitle: 'Software development capabilities',
  capabilities: [
    {
      title: 'Custom software development',
      text: 'We turn your process into an application with the screens, rules and permissions your teams need. We begin with the smallest version that is useful and build on it.',
      points: ['Requirements workshops with real users', 'Clickable designs before development', 'Delivery in short, reviewable stages'],
    },
    {
      title: 'Web application development',
      text: 'From customer portals and booking systems to company websites, we build for the browser with attention to loading time, accessibility and search visibility.',
      points: ['Portals, dashboards and self-service', 'Responsive layouts for every screen size', 'Accessible, search-friendly structure'],
    },
    {
      title: 'Mobile application development',
      text: 'We develop Android and cross-platform apps for customers, sales teams and field staff. Where the connection is unreliable, data can be saved on the device and sent later.',
      points: ['Android and cross-platform apps', 'Offline use and synchronisation', 'Help with app store publishing'],
    },
    {
      title: 'Enterprise application development',
      text: 'Larger organisations need systems that serve several departments with different rights and rules. We develop custom ERP, CRM and billing functions and connect them to the software you keep.',
      points: ['Modules for sales, stock, finance and service', 'Approvals and role-based access', 'Data migration from older systems'],
    },
    {
      title: 'API development and integration',
      text: 'An API is an agreed way for two systems to exchange data. We build documented APIs for your own software and connect it to payment, accounting, shipping and marketing services.',
      points: ['REST APIs with clear documentation', 'Payment and accounting integrations', 'Error handling and logging'],
    },
    {
      title: 'Database design and development',
      text: 'A good data structure keeps records consistent and reports fast. We design new databases, improve slow ones and plan migrations so that history is not lost.',
      points: ['Data modelling and database design', 'Query and performance tuning', 'Migration with validation checks'],
    },
    {
      title: 'Application maintenance and modernisation',
      text: 'We take care of updates, fixes and small improvements, including for software built by others. Older applications can be renewed part by part while they stay in use.',
      points: ['Security updates and bug fixes', 'Code review and documentation', 'Gradual replacement of old parts'],
    },
    {
      title: 'Quality assurance and testing',
      text: 'Testing runs through the whole project. We combine automated tests with manual checks on real devices, and your own team tries each stage before it is released.',
      points: ['Automated and manual testing', 'Performance and security checks', 'User acceptance testing'],
    },
  ],
  approachTitle: 'Our development methodology',
  approachLead:
    'We work in short iterations. After each one you can try the software, change priorities and decide what comes next, within an agreed scope and budget.',
  approach: [
    { title: 'Discover', text: 'We talk with the people who do the work and describe the goals, users and limits of the project.' },
    { title: 'Design', text: 'Wireframes, data model and architecture are agreed before development begins.' },
    { title: 'Develop', text: 'Features are built in order of value, with code reviews along the way.' },
    { title: 'Test', text: 'Functions, permissions, devices and data are checked in a separate test environment.' },
    { title: 'Release', text: 'We plan the launch, move existing data and guide the first users.' },
    { title: 'Maintain', text: 'Updates, monitoring and further development follow under an agreed scope.' },
  ],
  technologyLead:
    'We prefer widely used, well-supported technology, because it is easier to maintain and does not tie you to one supplier. The final choice depends on your project and your existing systems. Common options are:',
  technologies: [
    { area: 'Web', items: ['HTML, CSS and TypeScript', 'React', 'WordPress', 'Webflow'] },
    { area: 'Mobile', items: ['Android', 'Cross-platform frameworks', 'Progressive web apps', 'Push notifications'] },
    { area: 'Backend and data', items: ['Node.js, Java and .NET', 'REST APIs', 'PostgreSQL and MySQL', 'Microsoft SQL Server'] },
    { area: 'Quality and delivery', items: ['Git version control', 'Automated tests', 'CI/CD pipelines', 'Cloud hosting'] },
  ],
  benefitsTitle: 'What good custom software changes',
  benefits: [
    { title: 'Work that flows', text: 'Information is entered once and is available to everyone who needs it.' },
    { title: 'Fewer workarounds', text: 'The system reflects how you really work, so side files and reminders disappear.' },
    { title: 'Room to grow', text: 'New users, locations and functions can be added without starting again.' },
    { title: 'Independence', text: 'Documented code and common technology reduce your dependence on any one person.' },
  ],
  useCasesTitle: 'Examples of what we can build',
  useCases: [
    { title: 'Customer portal', text: 'Customers see their orders, documents and requests online and no longer need to call for an update.' },
    { title: 'Field service app', text: 'Technicians receive their jobs on a phone and add photos and signatures, and the office sees the result immediately.' },
    { title: 'Website redesign and migration', text: 'An existing site moves from a content system to a faster, custom-coded version while its important addresses are kept.' },
    { title: 'Order and billing system', text: 'Quotes, orders, deliveries and invoices are linked, and the accounting software receives the final figures.' },
  ],
  whyTitle: 'Why choose Aziwa Infosystems for software development?',
  why: [
    { title: 'You see progress early', text: 'Working versions replace long status reports, so changes are made while they are still inexpensive.' },
    { title: 'Design and engineering together', text: 'Interface, data and code are planned together, so the screens and the system behind them match.' },
    { title: 'Maintainable by others', text: 'We document the system and use common tools, so you stay free to choose who maintains it.' },
    { title: 'Support after launch', text: 'The people who built the software are available to look after it.' },
  ],
  experience:
    'Our team has worked on the websites of two live platforms. For MyFundBox this includes website development, WordPress and Webflow work and UI/UX improvements. For DonorFit it includes a redesign, the move from WordPress to custom code, and the development of donation and checkout steps.',
  faqs: [
    { q: 'Should we buy standard software or have it developed?', a: 'If a standard product covers your needs well, buying is usually quicker and cheaper. Development is worth considering when the gaps affect customers, cause regular manual work or concern the part of the business that sets you apart.' },
    { q: 'How much does custom software cost?', a: 'It depends on the number of users, screens, integrations and the amount of data to be moved. After a first conversation and a short discovery phase, we give you a written scope and an estimate, often with a smaller first version as an option.' },
    { q: 'Who owns the source code?', a: 'Ownership and usage rights are set out in the project agreement before work begins, so there are no surprises later. Please tell us early if full ownership is a requirement.' },
    { q: 'Can you take over an existing application?', a: 'Yes. We first review the code, the hosting and the documentation. You then receive an honest view of its condition and a recommendation to maintain, renew or replace it.' },
    { q: 'How are we involved during the project?', a: 'We need one person who can make decisions, and some time from the people who will use the software. You review each stage and can adjust priorities between stages.' },
  ],
};
