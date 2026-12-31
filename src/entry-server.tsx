import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from './App';
import { takeRenderedMeta } from './components/PageMeta';
import { INDUSTRY_LINKS } from './data/industries';
import { REDIRECTS, SERVICES } from './data/services';
import { SOLUTIONS, solutionPath } from './data/solutions';
import { COMPANY, LEGAL_LINKS, NAV_LINKS } from './data/siteData';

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
      <AppRoutes />
    </StaticRouter>
  );
  return { html, meta: takeRenderedMeta() };
}
