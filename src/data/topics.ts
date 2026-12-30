import type { PhotoKey } from './photos';

/** One section of the Solutions or Industries page. */
export interface Topic {
  /** Anchor on the page, used by the main menu. */
  id: string;
  title: string;
  /** One line for the main menu. */
  menuText: string;
  photo: PhotoKey;
  /** The business situation. */
  problem: string;
  /** What we do about it. */
  approach: string;
  points: string[];
  example: string;
  /** Related parts of the service pages. */
  services: { label: string; to: string }[];
}
