export interface TextItem {
  title: string;
  text: string;
}

/** Long-form content of one service page, in the order it appears. */
export interface ServiceDetail {
  /** Browser title and search description. The company name is added to the title automatically. */
  metaTitle: string;
  metaDescription: string;
  introTitle: string;
  intro: string[];
  challengesTitle: string;
  challengesLead: string;
  challenges: TextItem[];
  capabilitiesTitle: string;
  capabilities: (TextItem & { points: string[] })[];
  approachTitle: string;
  approachLead: string;
  /** Six steps fill the three-column grid evenly. */
  approach: TextItem[];
  /** Platforms commonly used for this kind of work. This is not a list of partnerships or certifications. */
  technologyLead: string;
  technologies: { area: string; items: string[] }[];
  benefitsTitle: string;
  benefits: TextItem[];
  useCasesTitle: string;
  useCases: TextItem[];
  whyTitle: string;
  why: TextItem[];
  /** Only for services with delivered work listed in projects.ts. */
  experience?: string;
  faqs: { q: string; a: string }[];
}
