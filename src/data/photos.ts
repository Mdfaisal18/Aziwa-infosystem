/**
 * Site photography. Files live in /public/images as <file>-800.webp and <file>-1600.webp.
 * All photos are from Unsplash (free commercial licence, https://unsplash.com/license);
 * `source` is the Unsplash image id, kept as a licence record.
 * People shown are models, not AZIWA INFOSYSTEMS staff. To use your own photo, replace both files.
 */
export interface Photo {
  file: string;
  ratio: [number, number];
  alt: string;
  source: string;
}

const photos = {
  developersAtDesk: { file: 'developers-at-desk', ratio: [4, 3], alt: 'Two developers writing code at a bright shared desk', source: 'photo-1551434678-e076c223a692' },
  codeLaptop: { file: 'code-laptop', ratio: [1, 1], alt: 'Laptop on a desk with source code open in two columns', source: 'photo-1587620962725-abab7fe55159' },
  teamAtOffice: { file: 'team-at-office', ratio: [4, 3], alt: 'Colleagues talking at a long desk in an open office', source: 'photo-1556761175-b413da4baf72' },
  erpStockroom: { file: 'erp-stockroom', ratio: [4, 3], alt: 'Man scanning a product beside a tablet in a stockroom', source: 'photo-1794941437452-4abd10d9d58a' },
  crmMeeting: { file: 'crm-meeting', ratio: [4, 3], alt: 'Two colleagues discussing a customer over a laptop', source: 'photo-1729371568794-fb9c66ab09cf' },
  billingCounter: { file: 'billing-counter', ratio: [4, 3], alt: 'Customer at a clothing store counter while staff use a touch billing screen', source: 'photo-1787209516537-a8e66a1b4360' },
  customCode: { file: 'custom-code', ratio: [4, 3], alt: 'Two developers working on code at facing monitors', source: 'photo-1629904853893-c2c8981a1dc5' },
  webWireframes: { file: 'web-wireframes', ratio: [4, 3], alt: 'Desk from above with interface sketches, a monitor and a laptop', source: 'photo-1541462608143-67571c6738dd' },
  mobileDashboard: { file: 'mobile-dashboard', ratio: [4, 3], alt: 'Hand holding a phone that shows a dashboard app', source: 'photo-1551650975-87deedd944c3' },
  cloudNetwork: { file: 'cloud-network', ratio: [4, 3], alt: 'Network switches with connected fibre cables', source: 'photo-1682559736721-c2e77ff4c650' },
  whyTeam: { file: 'why-team', ratio: [4, 3], alt: 'Four colleagues gathered around a laptop, smiling', source: 'photo-1572021335469-31706a17aaef' },
  processWhiteboard: { file: 'process-whiteboard', ratio: [4, 3], alt: 'Two people sketching a system on a whiteboard', source: 'photo-1532619675605-1ede6c2ed2b0' },
  serverRack: { file: 'server-rack', ratio: [16, 9], alt: '', source: 'photo-1580106815433-a5b1d1d53d85' },
  contactTalk: { file: 'contact-talk', ratio: [4, 3], alt: 'Two people talking through a project over a laptop', source: 'photo-1611095790444-1dfa35e37b52' },
  contactMeeting: { file: 'contact-meeting', ratio: [4, 3], alt: 'Group with laptops in conversation around a meeting table', source: 'photo-1622675363311-3e1904dc1885' },
  wireframeWall: { file: 'wireframe-wall', ratio: [4, 3], alt: 'Designer arranging app wireframes on a wall', source: 'photo-1574556132185-5f4a6ffa80c6' },
  pairReview: { file: 'pair-review', ratio: [4, 3], alt: 'Two colleagues reviewing code together on a laptop', source: 'photo-1573165265437-f5e267bb3db6' },
  erpFactory: { file: 'erp-factory', ratio: [4, 3], alt: 'Engineer using a laptop between machines on a production floor', source: 'photo-1581091226825-a6a2a5aee158' },
  phoneInUse: { file: 'phone-in-use', ratio: [4, 3], alt: 'Person tapping through an app on a phone', source: 'photo-1782729433780-064c78ba2af3' },
  processNotes: { file: 'process-notes', ratio: [4, 3], alt: 'Man arranging a process in sticky notes on a glass wall', source: 'photo-1590402494610-2c378a9114c6' },
  serverLights: { file: 'server-lights', ratio: [4, 3], alt: 'Server rack with rows of green status lights', source: 'photo-1762163516269-3c143e04175c' },
  analyticsLaptop: { file: 'analytics-laptop', ratio: [4, 3], alt: 'Person reading charts on a laptop dashboard', source: 'photo-1763038311036-6d18805537e5' },
  touchBilling: { file: 'touch-billing', ratio: [4, 3], alt: 'Hands entering a sale on a touch billing screen', source: 'photo-1647427017067-8f33ccbae493' },
  storePayment: { file: 'store-payment', ratio: [4, 3], alt: 'Customer paying at a shop counter while the cashier looks on', source: 'photo-1778790508237-3c6cb00f152a' },
  reportLaptop: { file: 'report-laptop', ratio: [4, 3], alt: 'Man reading a report with charts on a laptop', source: 'photo-1542744173-05336fcc7ad4' },
  stickyFlow: { file: 'sticky-flow', ratio: [4, 3], alt: 'Sticky notes in columns showing work moving through stages', source: 'photo-1677506048148-0c914dd8197b' },
  storeTablet: { file: 'store-tablet', ratio: [4, 3], alt: 'Two store workers checking stock on a tablet', source: 'photo-1648824572347-517357c9c44e' },
  aboutDesks: { file: 'about-desks', ratio: [4, 3], alt: 'Three colleagues working at shared desks by a large window', source: 'photo-1560264418-c4445382edbc' },
  aiRobotHand: { file: 'ai-robot-hand', ratio: [4, 3], alt: 'Robotic hands playing a keyboard', source: 'photo-1516110833967-0b5716ca1387' },
  aiChip: { file: 'ai-chip', ratio: [4, 3], alt: 'Close view of processors on a circuit board', source: 'photo-1518770660439-4636190af475' },
  cyberLock: { file: 'cyber-lock', ratio: [4, 3], alt: 'Padlock resting on a laptop keyboard under red and green light', source: 'photo-1614064641938-3bbee52942c7' },
  cyberSignin: { file: 'cyber-signin', ratio: [4, 3], alt: 'Person checking a phone while working on a laptop', source: 'photo-1563986768609-322da13575f3' },
  datacenterEngineer: { file: 'datacenter-engineer', ratio: [4, 3], alt: 'Engineer with a laptop beside server cabinets in a data centre', source: 'photo-1573164713988-8665fc963095' },
  controlRoom: { file: 'control-room', ratio: [4, 3], alt: 'Operations team watching a wall of monitoring screens', source: 'photo-1581092795360-fd1ca04f0952' },
  analyticsScreen: { file: 'analytics-screen', ratio: [4, 3], alt: 'Laptop showing performance charts on a dark dashboard', source: 'photo-1551288049-bebda4e38f71' },
  automationRobots: { file: 'automation-robots', ratio: [4, 3], alt: 'Orange robotic arms working along a production line', source: 'photo-1647427060118-4911c9821b82' },
  serverCabling: { file: 'server-cabling', ratio: [4, 3], alt: 'Network cables connected to rack-mounted equipment', source: 'photo-1520869562399-e772f042f422' },
  consultingNotes: { file: 'consulting-notes', ratio: [4, 3], alt: 'Two people reviewing notes between their laptops', source: 'photo-1454165804606-c3d57bc86b40' },
  engineersLaptop: { file: 'engineers-laptop', ratio: [4, 3], alt: 'Three engineers looking at a laptop beside a machine they are testing', source: 'photo-1581091226033-d5c48150dbaa' },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;
export const PHOTOS: Record<PhotoKey, Photo> = photos as Record<PhotoKey, Photo>;
