import {
  ChartColumn, Contact, Copy, Database, FileSpreadsheet, Handshake, History, KeyRound, Landmark, Layers, PackageSearch, Receipt,
  ShoppingBasket, Table2, UserCog, UsersRound, Warehouse,
} from 'lucide-react';
import type { SolutionDetail } from './types';

export const enterprise: SolutionDetail = {
  metaTitle: 'Enterprise Technology Solutions: ERP & CRM',
  metaDescription:
    'ERP, CRM, billing and reporting on one shared set of records, developed in modules around the way your departments actually work together.',
  headline: 'One set of records for the whole company',
  lead: 'We develop enterprise systems in which sales, purchasing, stock, finance and service work with the same customers, products and orders.',
  photos: { hero: 'solEnterpriseHero', side: 'solEnterpriseTablet', band: 'solEnterpriseFacade', work: 'solEnterpriseMeeting' },
  change: { before: 'Three lists, three different totals', after: 'One order that every department sees' },
  introTitle: 'Departments are connected. Their software should be too.',
  intro: [
    'An order touches almost every part of a company. Sales accepts it, purchasing checks material, the warehouse ships it and finance sends the invoice. When each department keeps its own list, the order is entered four times and is slightly different in each place.',
    'Our enterprise technology solutions put shared records at the centre: one customer, one product, one order. Around them we develop the modules you need, such as customer management, stock, approvals or billing. Each department sees its own screens, but works on the same facts.',
    'You do not have to replace everything. A good accounting package can stay and be connected, while the parts that make your company different are developed around it.',
  ],
  fits: ['Several departments maintain the same customer list', 'Stock on screen and stock on the shelf disagree', 'Month-end reports are assembled in spreadsheets', 'A standard ERP is too large or too rigid for you', 'New locations or companies have to be included'],
  challengesTitle: 'Signs that growth has outrun the systems',
  challenges: [
    { icon: Copy, title: 'The same entry, several times', text: 'A new address is changed in one system, and the next delivery still goes to the old one.' },
    { icon: FileSpreadsheet, title: 'Spreadsheets as a second system', text: 'Important steps live in files with formulas that only their author understands.' },
    { icon: UserCog, title: 'Access that grew by accident', text: 'People have changed roles, but their permissions have only ever increased.' },
    { icon: History, title: 'Figures from last month', text: 'Management discusses results that have already changed, because collecting them takes weeks.' },
  ],
  mapTitle: 'How the parts of an enterprise system connect',
  mapLead: 'Modules come and go as the company changes. The shared records underneath stay, which is why we design them first.',
  map: {
    have: [
      { icon: Contact, label: 'Customer and supplier lists' },
      { icon: Table2, label: 'Product, price and stock files' },
      { icon: Landmark, label: 'Existing accounting software' },
    ],
    add: [
      { icon: Database, label: 'Shared records with one owner each' },
      { icon: Layers, label: 'Modules for each department' },
      { icon: KeyRound, label: 'Access and approvals by role' },
    ],
    get: [
      { icon: PackageSearch, label: 'Order status without a phone call' },
      { icon: Receipt, label: 'Invoices created from deliveries' },
      { icon: ChartColumn, label: 'Reports from current data' },
    ],
  },
  capabilitiesTitle: 'Modules we can develop',
  capabilitiesLead: 'Begin with the department where shared data helps most. The other modules use the same foundation when their turn comes.',
  capabilities: [
    { icon: Handshake, title: 'Customer relationship management', text: 'Contacts, conversations, offers and open tasks in one customer file, visible to sales and service.' },
    { icon: ShoppingBasket, title: 'Orders and purchasing', text: 'From quotation to delivery, with purchase requests, supplier prices and expected dates.' },
    { icon: Warehouse, title: 'Stock and warehouse', text: 'Goods in, storage, picking and stocktaking with barcodes, across one or several locations.' },
    { icon: Receipt, title: 'Billing', text: 'One-off and recurring invoices, credit notes and reminders, with transfer to your accounting.' },
    { icon: UsersRound, title: 'Staff and approvals', text: 'Absence, expenses and requests with clear responsibility, substitutes and limits.' },
    { icon: ChartColumn, title: 'Management reporting', text: 'Dashboards with agreed definitions, from the total down to the single order behind it.' },
  ],
  featuresTitle: 'Features, and what they change',
  features: [
    { title: 'One record per customer', text: 'Duplicates are found and merged during the transfer.', benefit: 'Sales, delivery and finance speak to the customer with the same information.' },
    { title: 'Roles instead of individual rights', text: 'Permissions belong to a function, not to a person.', benefit: 'A new colleague is ready on the first day, and a change of role removes old access.' },
    { title: 'Approval limits', text: 'Amounts and discounts have rules that the system applies.', benefit: 'Managers decide on exceptions and are spared the routine.' },
    { title: 'Complete history', text: 'Changes are stored with time, user and previous value.', benefit: 'Questions from auditors or customers can be answered from the record.' },
    { title: 'Several companies or sites', text: 'Units share products and customers, but keep separate books.', benefit: 'A new branch joins an existing structure and does not start from zero.' },
    { title: 'Your own fields and terms', text: 'Screens use the vocabulary of your business.', benefit: 'Training is shorter, because people recognise their work.' },
  ],
  useCasesTitle: 'Where it helps in practice',
  useCases: [
    { industry: 'manufacturing', title: 'From quotation to production', text: 'An accepted quotation becomes a production order with its parts list. Missing material is reported to purchasing, and sales sees the expected date without asking the planning office.' },
    { industry: 'transportation-logistics', title: 'Freight orders and invoices', text: 'Dispatchers, drivers and accounting use the same order. When the delivery is confirmed, the invoice is prepared with the agreed rate and any extra waiting time.' },
    { industry: 'healthcare', title: 'Supplies for several practices', text: 'A group of practices orders supplies through one catalogue with limits by location. Invoices are checked against deliveries, and management compares consumption.' },
  ],
  approachTitle: 'Introduced module by module',
  approachLead: 'Large systems rarely fail because of technology. They fail when everything changes on one Monday. We avoid that Monday.',
  approach: [
    { title: 'Follow the orders', text: 'We trace real cases through all departments and record where data is created, changed and repeated.', result: 'Process map and list of shared records' },
    { title: 'Design the foundation', text: 'Customers, products, orders, roles and definitions are agreed across departments.', result: 'Data model and role definitions' },
    { title: 'Build the first module', text: 'You see working screens at short intervals and correct them before they become expensive.', result: 'Tested module with your sample data' },
    { title: 'Transfer the data', text: 'Records are cleaned, moved in a trial run and checked by the people who know them.', result: 'Verified data and a date for the start' },
    { title: 'Introduce and extend', text: 'One department starts with our support. Further modules follow in the order that you decide.', result: 'Module in use, next one planned' },
  ],
  servicesTitle: 'Services behind this solution',
  mainService: 'software-development',
  services: [
    { object: 'software', slug: 'software-development', capability: 'Enterprise application development', text: 'ERP, CRM and billing modules developed around your departments.' },
    { object: 'cloud', slug: 'cloud-computing', capability: 'Cloud infrastructure management', text: 'Reliable operation for a system that the entire company depends on.' },
    { object: 'security', slug: 'cybersecurity', capability: 'Application security', text: 'Protected sign-in, tested permissions and secure interfaces.' },
    { object: 'ai', slug: 'artificial-intelligence', capability: 'AI-powered applications', text: 'Forecasts and suggestions inside the screens where orders are handled.' },
  ],
  faqs: [
    { q: 'Should we buy a standard ERP or have one developed?', a: 'If your processes are common, a standard product is often the better choice. Development is worthwhile where the package would force you to give up something customers value, or where you would use only a small part of it. We help you compare both.' },
    { q: 'Can we keep our accounting software?', a: 'In most cases, yes. Orders and invoices are transferred through an interface or an agreed file format, and your accountant continues to work in the familiar program.' },
    { q: 'What happens to our existing data?', a: 'We review it, remove duplicates with your help and transfer it in at least one trial run. Data that you must keep but no longer use can go into a searchable archive.' },
    { q: 'How do we avoid disruption when the system starts?', a: 'By introducing one module or one department at a time, training people on their own cases and being available during the first weeks. The old system stays readable until you are certain.' },
    { q: 'Can the system grow with us?', a: 'Yes. Additional users, locations and modules are considered in the data model from the beginning, even if you do not need them yet.' },
  ],
  cta: { title: 'Where do your departments disagree about the numbers?', text: 'Tell us which records are kept twice today. We will propose a first module that puts an end to it.' },
};
