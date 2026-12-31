import { type ComponentType, lazy } from 'react';
import { pageFor, type PageName, type Pages } from './pageNames';

/** Every page is its own file, so a visitor downloads only the page they open. */
const LOADERS: Record<PageName, () => Promise<ComponentType>> = {
  HomePage: () => import('./pages/HomePage').then((m) => m.HomePage),
  AboutPage: () => import('./pages/AboutPage').then((m) => m.AboutPage),
  ServicesPage: () => import('./pages/ServicesPage').then((m) => m.ServicesPage),
  ServiceDetailPage: () => import('./pages/ServiceDetailPage').then((m) => m.ServiceDetailPage),
  SolutionsPage: () => import('./pages/SolutionsPage').then((m) => m.SolutionsPage),
  SolutionDetailPage: () => import('./pages/SolutionDetailPage').then((m) => m.SolutionDetailPage),
  IndustriesPage: () => import('./pages/IndustriesPage').then((m) => m.IndustriesPage),
  IndustryDetailPage: () => import('./pages/IndustryDetailPage').then((m) => m.IndustryDetailPage),
  ContactPage: () => import('./pages/ContactPage').then((m) => m.ContactPage),
  PrivacyPolicyPage: () => import('./pages/PrivacyPolicyPage').then((m) => m.PrivacyPolicyPage),
  TermsPage: () => import('./pages/TermsPage').then((m) => m.TermsPage),
  ImprintPage: () => import('./pages/ImprintPage').then((m) => m.ImprintPage),
  NotFoundPage: () => import('./pages/NotFoundPage').then((m) => m.NotFoundPage),
};

/** Loads the first page before the app starts; the others load when they are needed. */
export async function loadPages(pathname: string): Promise<Pages> {
  const names = Object.keys(LOADERS) as PageName[];
  const pages = Object.fromEntries(
    names.map((name) => [name, lazy(async () => ({ default: await LOADERS[name]() }))])
  ) as unknown as Pages;
  const first = pageFor(pathname);
  pages[first] = await LOADERS[first]();
  return pages;
}

/** Fetches a page's file ahead of the click. The browser keeps it, so repeated calls cost nothing. */
export const preloadPage = (pathname: string) => {
  LOADERS[pageFor(pathname)]().catch(() => undefined);
};
