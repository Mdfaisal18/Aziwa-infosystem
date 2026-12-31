import type { ComponentType } from 'react';

export type PageName =
  | 'HomePage'
  | 'AboutPage'
  | 'ServicesPage'
  | 'ServiceDetailPage'
  | 'SolutionsPage'
  | 'SolutionDetailPage'
  | 'IndustriesPage'
  | 'IndustryDetailPage'
  | 'ContactPage'
  | 'PrivacyPolicyPage'
  | 'TermsPage'
  | 'ImprintPage'
  | 'NotFoundPage';

export type Pages = Record<PageName, ComponentType>;

/** The page file behind an address. Keep in step with the routes in App.tsx. */
export function pageFor(pathname: string): PageName {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/') return 'HomePage';
  if (path === '/about') return 'AboutPage';
  if (path === '/services') return 'ServicesPage';
  if (path === '/solutions') return 'SolutionsPage';
  if (path === '/industries') return 'IndustriesPage';
  if (path === '/contact') return 'ContactPage';
  if (path === '/privacy-policy') return 'PrivacyPolicyPage';
  if (path === '/terms-and-conditions') return 'TermsPage';
  if (path === '/imprint') return 'ImprintPage';
  if (/^\/services\/[^/]+$/.test(path)) return 'ServiceDetailPage';
  if (/^\/solutions\/[^/]+$/.test(path)) return 'SolutionDetailPage';
  if (/^\/industries\/[^/]+$/.test(path)) return 'IndustryDetailPage';
  return 'NotFoundPage';
}
