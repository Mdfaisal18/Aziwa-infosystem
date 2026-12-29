import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from './App';
import { takeRenderedMeta } from './components/PageMeta';
import { SERVICES } from './data/services';
import { COMPANY, LEGAL_LINKS, NAV_LINKS, PRODUCTS } from './data/siteData';

// Used by scripts/prerender.mjs to build the static site.
export const SITE_URL = COMPANY.domain;

export const PATHS: string[] = [
  ...NAV_LINKS.map((link) => link.to),
  ...SERVICES.map((service) => `/services/${service.slug}`),
  ...PRODUCTS.map((product) => `/products/${product.slug}`),
  ...LEGAL_LINKS.map((link) => link.to),
];

export function render(url: string) {
  const html = renderToString(
    <StaticRouter location={url}>
      <AppRoutes />
    </StaticRouter>
  );
  return { html, meta: takeRenderedMeta() };
}
