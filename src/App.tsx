import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { REDIRECTS } from './data/services';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { IndustryDetailPage } from './pages/IndustryDetailPage';
import { OldPageRedirect, ServicesPage } from './pages/ServicesPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { SolutionDetailPage } from './pages/SolutionDetailPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
// import { TeamPage } from './pages/TeamPage'; // hidden for now, see NAV_LINKS in siteData.ts
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { ImprintPage } from './pages/ImprintPage';

/** The site without a router, so the build can render it with StaticRouter. */
export function AppRoutes() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/products/*" element={<OldPageRedirect />} />
        <Route path="/services" element={<ServicesPage />} />
        {Object.keys(REDIRECTS)
          .filter((path) => path.startsWith('/services/'))
          .map((path) => (
            <Route key={path} path={path} element={<OldPageRedirect />} />
          ))}
        <Route path="/services/:slug" element={<ServiceDetailPage />} />
        <Route path="/solutions" element={<SolutionsPage />} />
        <Route path="/solutions/:slug" element={<SolutionDetailPage />} />
        <Route path="/industries" element={<IndustriesPage />} />
        <Route path="/industries/:slug" element={<IndustryDetailPage />} />
        {/* Hidden for now: <Route path="/team" element={<TeamPage />} /> */}
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms-and-conditions" element={<TermsPage />} />
        <Route path="/imprint" element={<ImprintPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
