import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from './App';
import { takeRenderedMeta } from './components/PageMeta';
import { INDUSTRY_LINKS } from './data/industries';
import { REDIRECTS, SERVICES } from './data/services';
import { SOLUTIONS, solutionPath } from './data/solutions';
import { COMPANY, LEGAL_LINKS, NAV_LINKS } from './data/siteData';
import { pageFor, type Pages } from './pageNames';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ImprintPage } from './pages/ImprintPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { IndustryDetailPage } from './pages/IndustryDetailPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { SolutionDetailPage } from './pages/SolutionDetailPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { TermsPage } from './pages/TermsPage';

const PAGES: Pages = {
  AboutPage,
  ContactPage,
  HomePage,
  ImprintPage,
  IndustriesPage,
  IndustryDetailPage,
  NotFoundPage,
  PrivacyPolicyPage,
  ServiceDetailPage,
  ServicesPage,
  SolutionDetailPage,
  SolutionsPage,
  TermsPage,
};

/** Source file of a page, as named in the build manifest. */
export const pageFile = (url: string) => `src/pages/${pageFor(url)}.tsx`;

// Used by scripts/prerender.mjs to build the static site.
export const SITE_URL = COMPANY.domain;

export const PATHS: string[] = [
  ...NAV_LINKS.map((link) => link.to),
  ...SERVICES.map((service) => `/services/${service.slug}`),
  ...SOLUTIONS.map((solution) => solutionPath(solution.id)),
  ...INDUSTRY_LINKS.map((link) => link.to),
  ...LEGAL_LINKS.map((link) => link.to),
];

/** Former addresses: each gets a small page that forwards to its replacement. */
export const OLD_PATHS: Record<string, string> = REDIRECTS;

export function render(url: string) {
  const html = renderToString(
    <StaticRouter location={url}>
      <AppRoutes pages={PAGES} />
    </StaticRouter>
  );
  return { html, meta: takeRenderedMeta() };
}
