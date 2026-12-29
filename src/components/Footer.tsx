import { Link } from 'react-router-dom';
import { BrandMark } from './BrandMark';
import { COMPANY, LEGAL_LINKS, NAV_LINKS } from '../data/siteData';

export function Footer() {
  const { registeredAddress: address, contact } = COMPANY;

  return (
    <footer className="on-dark border-t-4 border-primary bg-coal text-white">
      <div className="wrap grid gap-12 py-16 md:grid-cols-12 lg:py-20">
        <div className="space-y-6 md:col-span-5">
          <Link to="/" className="inline-flex" aria-label="AZIWA INFOSYSTEMS home">
            <BrandMark inverted />
          </Link>
          <p className="max-w-[40ch] text-white/80">
            Software products, custom applications and reporting systems for teams that run on
            accurate information.
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-4">
          <ul className="grid grid-cols-2 gap-x-6">
            {[...NAV_LINKS, { label: 'Contact', to: '/contact' }].map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="inline-block py-2 text-white/85 decoration-primary-bright decoration-2 underline-offset-4 transition-colors hover:text-white hover:underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <h2 className="font-semibold">Registered office</h2>
          <address className="mt-3 leading-relaxed not-italic text-white/80">
            {address.line1}
            <br />
            {address.line2}
            <br />
            {address.cityStatePin}
            <br />
            {address.country}
          </address>
          {contact.email && (
            <a href={`mailto:${contact.email}`} className="mt-3 inline-block underline underline-offset-4">
              {contact.email}
            </a>
          )}
        </div>
      </div>
      <div className="wrap">
        <div className="flex flex-col gap-x-8 gap-y-3 border-t border-white/15 py-6 text-[15px] md:flex-row md:items-center md:justify-between">
          <p className="text-white/70">
            © {new Date().getFullYear()} {COMPANY.legalName}
          </p>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap gap-x-7">
              {LEGAL_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-block py-2 text-white/85 decoration-primary-bright decoration-2 underline-offset-4 transition-colors hover:text-white hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
