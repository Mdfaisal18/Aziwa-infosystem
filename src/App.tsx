import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { REDIRECTS } from './data/services';
import { Layout } from './components/Layout';
import { OldPageRedirect } from './components/OldPageRedirect';
import type { Pages } from './pageNames';

/** The site without a router, so the build can render it with StaticRouter. The addresses are repeated in pageNames.ts. */
export function AppRoutes({ pages }: { pages: Pages }) {
  const page = (name: keyof Pages) => {
    const Page = pages[name];
    return <Page />;
  };

  return (
    <Layout>
      <Routes>
        <Route path="/" element={page('HomePage')} />
        <Route path="/about" element={page('AboutPage')} />
        <Route path="/products/*" element={<OldPageRedirect />} />
        <Route path="/services" element={page('ServicesPage')} />
        {Object.keys(REDIRECTS)
          .filter((path) => path.startsWith('/services/'))
          .map((path) => (
            <Route key={path} path={path} element={<OldPageRedirect />} />
          ))}
        <Route path="/services/:slug" element={page('ServiceDetailPage')} />
        <Route path="/solutions" element={page('SolutionsPage')} />
        <Route path="/solutions/:slug" element={page('SolutionDetailPage')} />
        <Route path="/industries" element={page('IndustriesPage')} />
        <Route path="/industries/:slug" element={page('IndustryDetailPage')} />
        {/* Hidden for now: the Team page. To show it, add TeamPage to pageNames.ts, pageLoader.ts and entry-server.tsx, then <Route path="/team" element={page('TeamPage')} />. See also NAV_LINKS in siteData.ts. */}
        <Route path="/contact" element={page('ContactPage')} />
        <Route path="/privacy-policy" element={page('PrivacyPolicyPage')} />
        <Route path="/terms-and-conditions" element={page('TermsPage')} />
        <Route path="/imprint" element={page('ImprintPage')} />
        <Route path="*" element={page('NotFoundPage')} />
      </Routes>
    </Layout>
  );
}

export default function App({ pages }: { pages: Pages }) {
  return (
    <BrowserRouter>
      <AppRoutes pages={pages} />
    </BrowserRouter>
  );
}
