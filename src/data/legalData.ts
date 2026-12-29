/**
 * Legal details that are not yet confirmed. While a value is '' the legal pages
 * show a highlighted "[To be added: ...]" marker in its place.
 * Email and phone come from COMPANY.contact in siteData.ts.
 */
export const LEGAL: Record<
  | 'cin'
  | 'gstin'
  | 'directors'
  | 'privacyContact'
  | 'privacyEmail'
  | 'contentResponsible'
  | 'hostingProvider'
  | 'retentionPeriod',
  string
> = {
  cin: '',
  gstin: '',
  /** Name(s) of the director(s) who represent the company. */
  directors: '',
  /** Person who handles privacy requests and grievances. */
  privacyContact: '',
  privacyEmail: '',
  contentResponsible: '',
  /** Name and country of the hosting company. */
  hostingProvider: '',
  /** For example '24 months'. */
  retentionPeriod: '',
};

export const LEGAL_UPDATED = '2026-12-29';
