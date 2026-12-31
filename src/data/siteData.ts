export const COMPANY = {
  brandName: 'AZIWA INFOSYSTEMS',
  legalName: 'Aziwa Infosystems Private Limited',
  domain: 'https://aziwainfosys.com',
  domainLabel: 'aziwainfosys.com',
  tagline: 'Delivering Actionable Information',
  industry: 'Information Technology (IT)',
  businessModel: 'IT Services and Consulting',
  incorporationDate: 'January 27, 2011',
  registrationAuthority: 'Registrar of Companies, Chennai',
  registeredAddress: {
    line1: 'Flat No. G6, Sathya Apartment',
    line2: 'No. 1, Dr. Thomas Road, 2nd Street, T.\u00a0Nagar',
    cityStatePin: 'Chennai, Tamil Nadu – 600017',
    country: 'India',
    full: 'Flat No. G6, Sathya Apartment, No. 1, Dr. Thomas Road, 2nd Street, T. Nagar, Chennai, Tamil Nadu – 600017, India',
  },
  /** Shown on the contact and legal pages once filled in. Leave '' to hide. */
  contact: { email: 'support@aziwainfosys.com', phone: '', hours: '' },
} as const;

/**
 * Access key of the contact form (https://web3forms.com), created for support@aziwainfosys.com.
 * The key is public by design: it can only send mail to that address. It is not a password.
 * While it is '', the form reports an error and offers the visitor a prepared email instead.
 */
export const WEB3FORMS_ACCESS_KEY: string = 'f8374dd6-8725-463d-a293-d940d30b8505';

/** Main menu, repeated in the footer. The header shows Contact as its button. */
export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Industries', to: '/industries' },
  // Team page is hidden. To show it again, restore this line, its route in App.tsx and the button in AboutPage.tsx.
  // { label: 'Team', to: '/team' },
  { label: 'Contact', to: '/contact' },
] as const;

export const FOOTER_SERVICES = [
  { label: 'AI & Machine Learning', to: '/services/artificial-intelligence' },
  { label: 'Cloud Computing', to: '/services/cloud-computing' },
  { label: 'Cybersecurity', to: '/services/cybersecurity' },
  { label: 'Software Development', to: '/services/software-development' },
  { label: 'Automation', to: '/services/business-process-automation' },
  { label: 'IT Consulting & Digital Transformation', to: '/services/it-consulting-digital-transformation' },
] as const;

/** Official profiles only. While a value is '' the footer leaves that icon out. */
export const SOCIAL_LINKS: Record<'linkedin' | 'facebook' | 'instagram' | 'x', string> = {
  linkedin: 'https://www.linkedin.com/company/aziwa-infosystems-pvt-ltd',
  facebook: 'https://www.facebook.com/profile.php?id=61579415404118',
  instagram: 'https://www.instagram.com/aziwa_infosystems/',
  x: 'https://x.com/AziwaInfosystem',
};

export const LEGAL_LINKS = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms & Conditions', to: '/terms-and-conditions' },
  { label: 'Imprint', to: '/imprint' },
] as const;

export const CORE_VALUES = [
  {
    title: 'Clarity over complexity',
    description: 'We organise data cleanly and present it so that people can understand it and act on it straight away.',
  },
  {
    title: 'Process before technology',
    description: 'Tools are chosen after we understand the work. Every screen, model and integration must serve a purpose you can name.',
  },
  {
    title: 'Security from the start',
    description: 'Access rights, data protection and recovery are part of the first design, not an addition before launch.',
  },
  {
    title: 'Direct accountability',
    description: 'We scope realistically, document what we build and tell you early when something needs to change.',
  },
];

/** What clients can expect during a project, shown on the About page. */
export const EXPECTATIONS = [
  {
    title: 'A written scope',
    description: 'Goals, deliverables, responsibilities and assumptions are recorded before work begins, in language both sides understand.',
  },
  {
    title: 'Regular demonstrations',
    description: 'You see real progress at agreed intervals and can raise concerns before they become expensive.',
  },
  {
    title: 'Careful handling of data',
    description: 'Access is limited to the people who need it, and test systems are kept apart from live ones.',
  },
  {
    title: 'A proper handover',
    description: 'You receive documentation and guidance, so your team can use, manage and extend the result.',
  },
];

/** Ways to work with us, shown on the About page. */
export const ENGAGEMENTS = [
  {
    title: 'A defined project',
    description: 'You have a system to build, move or replace. We agree the scope and deliver it in stages you can review.',
  },
  {
    title: 'A step-by-step modernisation',
    description: 'You run systems that are hard to change or support. We renew them part by part while your teams keep working.',
  },
  {
    title: 'Advice before a decision',
    description: 'You need an outside view on architecture, security or suppliers. You receive a written recommendation.',
  },
  {
    title: 'Ongoing support',
    description: 'Your applications need monitoring, maintenance and small improvements under an agreed service scope.',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Business problem first',
    description: 'We ask what should become faster, safer or easier before we discuss tools. The goal is written down, so everyone can check the result against it.',
  },
  {
    title: 'Information you can act on',
    description: 'Each application, dashboard and AI model is judged by one question: does it help someone make a better decision or finish a task sooner?',
  },
  {
    title: 'Support beyond the launch',
    description: 'We maintain and improve what we deliver, so your systems keep pace as the business and its technology change.',
  },
  {
    title: 'Clear scope and communication',
    description: 'You receive a written scope, regular demonstrations and an early warning when something affects time or cost. No technical dictionary required.',
  },
  {
    title: 'One team across the stack',
    description: 'Application, data, cloud and security work is planned together. You have one point of contact, and no gaps between separate suppliers.',
  },
  {
    title: 'Grounded in your industry',
    description: 'Our experience spans supply chain, retail, telecom and hospitality, where systems have to work during the busiest hour.',
  },
];

/** Opens the contact form with the topic already chosen. */
export const enquiryLink = (topic: string) => `/contact?subject=${encodeURIComponent(topic)}`;
