import type { ServiceDetail } from './types';

export const security: ServiceDetail = {
  metaTitle: 'Cybersecurity Services & Consulting',
  metaDescription:
    'Security assessments, vulnerability management, network and application security, data protection and risk management, explained in business terms.',
  introTitle: 'Security that fits the way your company works',
  intro: [
    'Most security incidents do not begin with a brilliant attack. They begin with a reused password, a missed update or an account that should have been closed months ago. Our cybersecurity services focus on finding and closing these everyday gaps before they become expensive.',
    'Security is also a business decision. No company can protect everything equally, so we help you identify the systems and data that matter most, understand the real risks and spend your budget where it reduces those risks. Findings are written so that management can act on them, with the technical detail attached for your IT team.',
  ],
  challengesTitle: 'Business security challenges we help with',
  challengesLead:
    'You do not need a large IT department to be a target. These are common situations in small and medium-sized companies as well as larger ones.',
  challenges: [
    { title: 'No clear picture of the risks', text: 'There is antivirus software and a firewall, but no one can say which weakness would hurt the business most.' },
    { title: 'Too many people with too much access', text: 'Permissions are added when someone changes role but are rarely taken away again.' },
    { title: 'Updates that are always postponed', text: 'Systems stay unpatched because an update might interrupt work, and the backlog grows every month.' },
    { title: 'Phishing and false payment requests', text: 'Convincing emails ask staff to share a password or change a supplier’s bank details.' },
    { title: 'Questions from customers and partners', text: 'A new contract depends on a security questionnaire, and the answers and documents are missing.' },
    { title: 'No plan for an incident', text: 'If systems were encrypted tonight, nobody would know who should call whom or what to switch off first.' },
  ],
  capabilitiesTitle: 'Cybersecurity services in detail',
  capabilities: [
    {
      title: 'Security consulting and assessments',
      text: 'We review systems, settings, processes and responsibilities, and compare them with recognised good practice. The result is a list of findings ranked by business risk, each with a practical recommendation.',
      points: ['Review of systems, cloud and processes', 'Findings ranked by likelihood and impact', 'Action plan with clear responsibilities'],
    },
    {
      title: 'Vulnerability assessment',
      text: 'Scanning tools find known weaknesses in servers, applications and network devices. We check the results by hand, remove false alarms and explain which ones need attention first.',
      points: ['Scans of agreed systems, with your written consent', 'Manual review of important findings', 'Repeat check after the fixes'],
    },
    {
      title: 'Network security',
      text: 'We look at how your network is divided, which services can be reached from outside and how staff connect from other locations. Unnecessary openings are closed and sensitive systems are separated.',
      points: ['Firewall, VPN and Wi-Fi review', 'Separation of sensitive systems', 'Secure configuration of servers and services'],
    },
    {
      title: 'Application security',
      text: 'Websites, portals and APIs are open to the outside by design. We check how they handle sign-in, input, sessions and permissions, and correct weaknesses in the application itself.',
      points: ['Security review of web applications and APIs', 'Checks of sign-in and permissions', 'Updates for outdated components'],
    },
    {
      title: 'Data protection and access management',
      text: 'People should reach the information they need for their work and nothing more. We design roles, introduce multi-factor sign-in and protect sensitive data in storage and in transit.',
      points: ['Role-based access and regular reviews', 'Multi-factor authentication and single sign-on', 'Encryption, backup and secure deletion'],
    },
    {
      title: 'Security monitoring and risk management',
      text: 'Logs are only useful if someone looks at them. We define which events matter, set up alerts and keep a risk register, so that open issues are tracked and not forgotten.',
      points: ['Central logs and meaningful alerts', 'Risk register with owners and dates', 'Regular review meetings'],
    },
    {
      title: 'Security practices and awareness',
      text: 'Technology cannot replace careful habits. We write short, clear rules for passwords, devices, remote work and suppliers, and help staff recognise suspicious messages.',
      points: ['Policies people can read and follow', 'Awareness sessions with realistic examples', 'Joiner, mover and leaver process'],
    },
    {
      title: 'Incident response planning',
      text: 'We prepare a simple plan for the first hours of an incident: who decides, which systems are isolated, how evidence is kept and how service is restored.',
      points: ['Contact list and decision paths', 'Steps for common types of incident', 'Practice exercise with your team'],
    },
  ],
  approachTitle: 'How we improve your security',
  approachLead:
    'A long list of technical findings helps nobody. We work in short cycles, so the most serious gaps are closed while the assessment is still fresh.',
  approach: [
    { title: 'Agree the scope', text: 'We decide together which systems are examined, when and by which methods, and record your permission.' },
    { title: 'Identify what matters', text: 'We list critical systems and sensitive data, and what an outage or leak would mean.' },
    { title: 'Assess', text: 'Settings, access, networks and applications are reviewed and scanned.' },
    { title: 'Prioritise', text: 'You receive a ranked plan that separates urgent fixes from longer projects.' },
    { title: 'Fix', text: 'We carry out the changes ourselves or support your IT team and suppliers.' },
    { title: 'Check and repeat', text: 'Fixes are verified, and the review is repeated when your systems change.' },
  ],
  technologyLead:
    'Good security depends more on configuration than on the number of tools. We begin with what you already own and add only what closes a real gap. Areas we typically work with:',
  technologies: [
    { area: 'Identity', items: ['Multi-factor authentication', 'Single sign-on', 'Role-based access', 'Password managers'] },
    { area: 'Network', items: ['Firewalls', 'VPN and secure remote access', 'Network segmentation', 'TLS encryption'] },
    { area: 'Applications', items: ['Vulnerability scanners', 'Dependency checks', 'OWASP guidance', 'Secure code review'] },
    { area: 'Operations', items: ['Central logging', 'Endpoint protection', 'Patch management', 'Backup and recovery'] },
  ],
  benefitsTitle: 'What better security gives your business',
  benefits: [
    { title: 'Informed decisions', text: 'Management knows the main risks, what it costs to reduce them and which ones are accepted for now.' },
    { title: 'Less damage when something happens', text: 'Limited access, separate networks and tested backups keep a problem small.' },
    { title: 'Easier conversations with customers', text: 'Questions about data protection and security can be answered with documents instead of assumptions.' },
    { title: 'Safer growth', text: 'New staff, branches and applications follow a standard that already exists.' },
  ],
  useCasesTitle: 'Situations where we can help',
  useCases: [
    { title: 'Before a launch', text: 'A new customer portal is reviewed for weak sign-in, exposed data and insecure settings before it goes live.' },
    { title: 'After fast growth', text: 'Accounts and permissions from several years are listed, checked with department heads and reduced to what is needed.' },
    { title: 'Ahead of a customer audit', text: 'Existing measures are documented, gaps are closed and the questionnaire is answered accurately.' },
    { title: 'After a suspicious email', text: 'We help find out which accounts were affected, reset access and close the route that was used.' },
  ],
  whyTitle: 'Why choose Aziwa Infosystems for cybersecurity?',
  why: [
    { title: 'Plain language', text: 'Every finding explains what could happen, how likely it is and what to do next.' },
    { title: 'From advice to repair', text: 'We also develop software and manage cloud environments, so we can help carry out the recommendations.' },
    { title: 'Proportionate measures', text: 'We suggest controls that suit your size and risk, and do not recommend tools for their own sake.' },
    { title: 'Careful handling of findings', text: 'Weaknesses are confidential. Reports are shared only with the people you name.' },
  ],
  faqs: [
    { q: 'What is the difference between a security assessment and a vulnerability scan?', a: 'A vulnerability scan is an automated search for known technical weaknesses. A security assessment is broader: it also looks at access rights, processes, backups and responsibilities, and places the findings in a business context.' },
    { q: 'Will the assessment disturb our daily work?', a: 'Most of the work is reviewing settings and talking with your team. Scans are agreed in advance and can run outside business hours if a system is sensitive.' },
    { q: 'We are a small company. Do we need cybersecurity services?', a: 'Many attacks are automated and do not select victims by size. For a small company, a few basics such as multi-factor sign-in, regular updates and tested backups already remove a large part of the risk.' },
    { q: 'Can you guarantee that we will not be attacked?', a: 'No, and nobody honestly can. We can reduce the likelihood, limit the damage and make sure you are able to recover.' },
    { q: 'Do you provide security certification?', a: 'We do not issue certificates. We can help you prepare policies, evidence and technical measures before an independent auditor carries out an assessment.' },
  ],
};
