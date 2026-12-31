/**
 * Selected projects, shown under "Our experience" on the homepage.
 * List only work that has actually been delivered, never planned features.
 * Neither project is an Aziwa product: names and logos belong to their owners.
 *
 * Images live in /public/images/projects as <file>-desktop-800.webp, <file>-desktop-1600.webp (16:10)
 * <file>-phone.webp (1:2) and <file>-detail.webp (a section further down the page). They are screenshots of the live websites, taken on 2026-12-30.
 */
export interface Project {
  file: string;
  name: string;
  field: string;
  overview: string;
  /** Which kinds of need this work is comparable to. No results or figures unless confirmed. */
  relevance: string;
  delivered: string[];
  url: string;
  urlLabel: string;
  /** Shown in front of the main screenshot. Figures in it are the website's own sample data. */
  detail: { width: number; height: number; alt: string };
  logo: { width: number; height: number; /** Light logos need a dark plate. */ onDark?: boolean };
}

export const PROJECTS: Project[] = [
  {
    file: 'myfundbox',
    name: 'MyFundBox',
    field: 'Web development and digital solutions',
    overview:
      'MyFundBox is a billing and revenue management platform for businesses. Our work covers its web presence: building and maintaining the website, improving how it looks and performs, and supporting it with search and social content. A product aimed at finance and IT teams has to be explained clearly, so design, content and technology are treated as one task.',
    relevance:
      'Comparable to your situation if you need a company website that is looked after continuously: technically maintained, easy to use on any device and easier to find in search engines.',
    delivered: [
      'Website development and maintenance',
      'WordPress and Webflow development',
      'Responsive design and implementation',
      'UI/UX design and website improvements',
      'Search engine optimisation (SEO)',
      'Social media and digital content',
      'Performance and content improvements',
    ],
    url: 'https://myfundbox.com/',
    urlLabel: 'myfundbox.com',
    detail: { width: 960, height: 330, alt: 'Section of the MyFundBox website showing an order from quote to accounting' },
    logo: { width: 189, height: 103, onDark: true },
  },
  {
    file: 'donorfit',
    name: 'DonorFit',
    field: 'Fundraising technology and web development',
    overview:
      'DonorFit is a donation and fundraising platform for non-profit organisations. Our work includes redesigning its website, moving it from WordPress to custom code and developing the steps that take a supporter from a campaign to a completed donation. Each of these steps has to be simple for the donor and dependable for the organisation behind it.',
    relevance:
      'Comparable to your situation if you want to replace a website that has reached its limits, or need a clear online process that ends with a payment.',
    delivered: [
      'Fundraising CRM website development',
      'Redesign and move from WordPress to custom code',
      'Responsive frontend development',
      'Donation and campaign workflows',
      'Donation checkout and payment gateway integration',
      'UI/UX improvements and feature development',
      'SEO and website optimisation',
    ],
    url: 'https://donorfit.com/',
    urlLabel: 'donorfit.com',
    detail: { width: 960, height: 748, alt: 'Section of the DonorFit website showing a sample donation dashboard' },
    logo: { width: 400, height: 114 },
  },
];
