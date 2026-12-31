import type { LucideIcon } from 'lucide-react';
import type { PhotoKey } from '../photos';
import type { BandPhoto, ObjectName } from '../serviceVisuals';

interface IconText {
  icon: LucideIcon;
  title: string;
  text: string;
}

/** Long-form content of one solution page, in the order it appears. */
export interface SolutionDetail {
  metaTitle: string;
  metaDescription: string;
  headline: string;
  lead: string;
  photos: { hero: PhotoKey; side: PhotoKey; band: BandPhoto; work: PhotoKey };
  /** The difference in one line each, shown on the card in the hero. No figures. */
  change: { before: string; after: string };
  introTitle: string;
  intro: string[];
  /** Signs that the solution suits the reader. */
  fits: string[];
  challengesTitle: string;
  challenges: IconText[];
  /** The parts of the solution, from what exists today to what people receive. */
  mapTitle: string;
  mapLead: string;
  map: Record<'have' | 'add' | 'get', { icon: LucideIcon; label: string }[]>;
  capabilitiesTitle: string;
  capabilitiesLead: string;
  capabilities: IconText[];
  featuresTitle: string;
  features: { title: string; text: string; benefit: string }[];
  useCasesTitle: string;
  /** `industry` is the id of a sector in industries.ts. */
  useCases: { industry: string; title: string; text: string }[];
  approachTitle: string;
  approachLead: string;
  approach: { title: string; text: string; result: string }[];
  servicesTitle: string;
  /** The service that carries most of the work. */
  mainService: string;
  /** `capability` is the exact title of a capability on that service page; the link jumps to it. */
  services: { object: ObjectName; slug: string; capability: string; text: string }[];
  /** Only delivered work listed in projects.ts. */
  experience?: string;
  faqs: { q: string; a: string }[];
  cta: { title: string; text: string };
}
