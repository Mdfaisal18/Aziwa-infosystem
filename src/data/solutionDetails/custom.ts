import {
  AppWindow, Camera, FileSpreadsheet, FlaskConical, LayoutDashboard, LogIn, MailQuestion, PackageX, PencilRuler, Puzzle, ScrollText,
  Smartphone, Sparkles, UserRoundPen, WifiOff,
} from 'lucide-react';
import type { SolutionDetail } from './types';

export const custom: SolutionDetail = {
  metaTitle: 'Custom Web & Mobile Application Solutions',
  metaDescription:
    'Customer portals, internal tools and mobile apps for the work that standard software does not cover, designed with users and delivered in small versions.',
  headline: 'Software for the part that makes you different',
  lead: 'We design and develop portals, internal tools and mobile apps for the work that no standard package covers, beginning with the smallest version that is truly useful.',
  photos: { hero: 'solCustomHero', side: 'solCustomField', band: 'solCustomPhone', work: 'solCustomReview' },
  change: { before: 'A spreadsheet fills the gap in the software', after: 'An application made for exactly that step' },
  introTitle: 'Buy what is common. Build what is yours.',
  intro: [
    'Email, accounting and payroll are the same in most companies, and good products exist for them. But every business also has something it does in its own way: how it advises, plans, inspects or delivers. That is often the reason customers stay, and it is exactly the part a standard package cannot represent.',
    'We develop applications for this part. It may be a portal where customers follow their order, a tool that calculates a complicated offer or an app that works in a basement without reception. The application is connected to the software you keep, so it does not become another island.',
    'You see clickable designs before development begins and working software soon after. That makes it possible to change your mind while it is still inexpensive.',
  ],
  fits: ['A spreadsheet has become an important application', 'You pay for a package and use only a small part', 'Customers call for information they could look up', 'Field staff write on paper and type in the evening', 'You have an idea for a digital product or service'],
  challengesTitle: 'When standard software is not enough',
  challenges: [
    { icon: PackageX, title: 'Workarounds everywhere', text: 'The package has a field for everything except the one thing you need, so staff use the comment box.' },
    { icon: FileSpreadsheet, title: 'A spreadsheet that must not break', text: 'Prices or plans depend on a file with hidden formulas. Two people cannot work in it at the same time.' },
    { icon: MailQuestion, title: 'Customers have to ask', text: 'Status, documents and appointments are only available by phone or email during office hours.' },
    { icon: PencilRuler, title: 'Earlier projects missed the point', text: 'Software was delivered according to the specification, and nobody wanted to use it.' },
  ],
  mapTitle: 'How a custom application fits in',
  mapLead: 'It takes over the step that was missing, and leaves the rest to the systems that already do it well.',
  map: {
    have: [
      { icon: Puzzle, label: 'Standard software with a gap' },
      { icon: FileSpreadsheet, label: 'Spreadsheets and paper notes' },
      { icon: UserRoundPen, label: 'People who know the process' },
    ],
    add: [
      { icon: PencilRuler, label: 'Designs tested with real users' },
      { icon: AppWindow, label: 'A web or mobile application' },
      { icon: ScrollText, label: 'Connections, tests and documentation' },
    ],
    get: [
      { icon: LogIn, label: 'Self-service for customers' },
      { icon: Camera, label: 'Data recorded where it arises' },
      { icon: Sparkles, label: 'New functions when you need them' },
    ],
  },
  capabilitiesTitle: 'What we can build for you',
  capabilitiesLead: 'Web, mobile or both: the choice follows from where people are when they use the application, and what they hold in their hands.',
  capabilities: [
    { icon: LayoutDashboard, title: 'Customer and partner portals', text: 'Orders, documents, appointments and messages behind a secure sign-in, in your own design.' },
    { icon: AppWindow, title: 'Internal applications', text: 'Planning boards, calculators and case management that replace critical spreadsheets.' },
    { icon: Smartphone, title: 'Mobile apps', text: 'Apps for iOS and Android with camera, location, signature and notifications.' },
    { icon: WifiOff, title: 'Offline use', text: 'Entries are saved on the device and transferred when the connection returns, with rules for conflicts.' },
    { icon: PencilRuler, title: 'UX and interface design', text: 'Interviews, sketches and clickable designs that users try out before anything is programmed.' },
    { icon: FlaskConical, title: 'Testing and quality', text: 'Automated tests for important functions, and trials on the devices your users really own.' },
  ],
  featuresTitle: 'Features, and what they change',
  features: [
    { title: 'Useful first version', text: 'It covers one task completely and leaves out the rest.', benefit: 'You learn from real use before spending the entire budget.' },
    { title: 'Short feedback cycles', text: 'You receive a new version to try at regular intervals.', benefit: 'Misunderstandings cost days and not months.' },
    { title: 'Accessible on any device', text: 'Contrast, keyboard use and text size are considered in the design.', benefit: 'More people can use it, including those with limited vision or an older phone.' },
    { title: 'Open, common technology', text: 'We use widely known languages and frameworks.', benefit: 'Other developers can continue the work if you ever wish to change.' },
    { title: 'Documented code', text: 'Structure, interfaces and operation are described.', benefit: 'Knowledge stays with your company and not in one person’s head.' },
    { title: 'Maintenance plan', text: 'Updates and small improvements are agreed in advance.', benefit: 'The application stays secure and does not age in silence.' },
  ],
  useCasesTitle: 'Where it helps in practice',
  useCases: [
    { industry: 'transportation-logistics', title: 'An app for the last mile', text: 'Drivers see their stops, scan parcels and collect a signature. Without reception the app stores everything locally, and the office receives it as soon as the van is back in range.' },
    { industry: 'retail-ecommerce', title: 'A configurator for made-to-measure goods', text: 'Customers enter dimensions and materials, see a drawing and receive a price. Impossible combinations are excluded, and the order reaches the workshop with all its details.' },
    { industry: 'healthcare', title: 'A patient portal', text: 'Patients choose an appointment, fill in the questionnaire at home and find their documents afterwards. The practice confirms and corrects, but no longer has to type.' },
  ],
  approachTitle: 'From conversation to working software',
  approachLead: 'The most important questions are answered with sketches and prototypes, because these are easier to discuss than a specification.',
  approach: [
    { title: 'Understand the use', text: 'We speak with future users, watch the present routine and define what the first version must achieve.', result: 'Short description with priorities' },
    { title: 'Design and try out', text: 'Clickable screens are tested with several users and corrected until the path is clear.', result: 'Approved design and firm estimate' },
    { title: 'Develop in versions', text: 'Functions are finished one after another. You try them in a test environment and comment.', result: 'Working version at regular intervals' },
    { title: 'Check and launch', text: 'We test security, load and devices, train the first users and publish the application.', result: 'Release with a checklist' },
    { title: 'Learn and develop further', text: 'Feedback and usage show what is missing and what nobody needs.', result: 'Prioritised list for the next version' },
  ],
  servicesTitle: 'Services behind this solution',
  mainService: 'software-development',
  services: [
    { object: 'software', slug: 'software-development', capability: 'Mobile application development', text: 'Apps for customers and field staff, connected to your office systems.' },
    { object: 'cloud', slug: 'cloud-computing', capability: 'DevOps and CI/CD implementation', text: 'Automated tests and releases, so new versions reach users safely.' },
    { object: 'security', slug: 'cybersecurity', capability: 'Application security', text: 'Protection of sign-in, data and interfaces from the first design onwards.' },
    { object: 'ai', slug: 'artificial-intelligence', capability: 'AI chatbots and virtual assistants', text: 'Help inside the application, answered from your own content.' },
  ],
  experience: 'For DonorFit we moved a website from WordPress to custom code and developed the steps from a campaign to a completed donation.',
  faqs: [
    { q: 'What does a custom application cost?', a: 'That depends on the number of functions, users and connections. After a short design phase you receive a firm estimate for the first version. We also tell you which functions drive the cost, so you can decide what is worth it.' },
    { q: 'Who owns the software?', a: 'Rights of use, source code and documentation are set out in the contract before we begin. If you want the source code handed over, tell us at the start and we will include it.' },
    { q: 'Web application or mobile app?', a: 'A web application runs on every device and is easier to update. An app is worthwhile for offline use, camera and notifications, or if people use it many times a day. Sometimes a web application that can be installed on the phone is enough.' },
    { q: 'Can you take over an existing application?', a: 'Often, yes. We first review code, tests and dependencies, and then tell you honestly whether further development or a gradual replacement is more sensible.' },
    { q: 'How soon can users try something?', a: 'Clickable designs are available early, usually before the detailed planning is finished. The first working version follows when one task can be completed from start to finish.' },
  ],
  cta: { title: 'What does your current software not let you do?', text: 'Show us the spreadsheet or the workaround. It is usually the best specification for the first version.' },
};
