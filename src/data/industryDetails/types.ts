import type { LucideIcon } from 'lucide-react';
import type { BandPhoto, ObjectName } from '../serviceVisuals';
import type { PhotoKey } from '../photos';

export interface IconText {
  icon: LucideIcon;
  title: string;
  text: string;
}

/** Long-form content of one industry page, in the order it appears. */
export interface IndustryDetail {
  metaTitle: string;
  metaDescription: string;
  headline: string;
  lead: string;
  photos: { hero: PhotoKey; inset: PhotoKey; side: PhotoKey; band: BandPhoto; work: PhotoKey };
  /** Small sample status list in the hero. An illustration: no figures, no client names. */
  sample: { title: string; rows: { icon: LucideIcon; label: string; state: string }[] };
  introTitle: string;
  intro: string[];
  glance: string[];
  challengesTitle: string;
  challengesLead: string;
  challenges: IconText[];
  /** The path of one typical case, step by step. Five steps fill the row. */
  journeyTitle: string;
  journeyLead: string;
  journey: IconText[];
  servicesTitle: string;
  /** `capability` is the exact title of a capability on that service page; the link jumps to it. */
  services: { object: ObjectName; slug: string; capability: string; title: string; text: string }[];
  solutionsTitle: string;
  solutionsLead: string;
  solutions: { title: string; text: string; points: string[] }[];
  outlookTitle: string;
  outlook: Record<'ai' | 'cloud' | 'automation', { text: string; points: string[] }>;
  securityTitle: string;
  securityLead: string;
  security: { title: string; text: string }[];
  useCasesTitle: string;
  useCases: { title: string; before: string; after: string }[];
  approachTitle: string;
  approachLead: string;
  approach: { title: string; text: string }[];
  /** Only delivered work listed in projects.ts, and only where it is relevant to the industry. */
  experience?: { title: string; text: string; projects: string[] };
  faqs: { q: string; a: string }[];
  cta: { title: string; text: string };
}
