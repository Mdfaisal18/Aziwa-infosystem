import { Link } from 'react-router-dom';
import { BrandMark } from './BrandMark';
import { COMPANY, NAV_LINKS } from '../data/siteData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-charcoal text-white">
      <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <Link to="/" className="inline-flex">
              <BrandMark inverted showTagline />
            </Link>
            <p className="max-w-sm text-[14px] leading-relaxed text-white/70">
              {COMPANY.legalName} develops enterprise software applications, business process
              engineering workflows, database systems, and operational analytics designed to
              deliver actionable information.
            </p>
            <p className="text-[12px] text-white/50">
              Registered under {COMPANY.registrationAuthority} · Incorporated{' '}
              <span className="tabular-nums">{COMPANY.incorporationDate}</span>
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-4">
            <h2 className="font-display text-[13px] font-semibold tracking-[0.04em] text-white/90">
              Company
            </h2>
            <ul className="space-y-2.5 text-[14px] text-white/70">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/contact"
                  className="transition-colors hover:text-white"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Corporate Information Column */}
          <div className="md:col-span-4 space-y-4">
            <h2 className="font-display text-[13px] font-semibold tracking-[0.04em] text-white/90">
              Registered Office
            </h2>
            <address className="not-italic text-[14px] leading-relaxed text-white/70 space-y-1">
              <p>{COMPANY.registeredAddress.line1}</p>
              <p>{COMPANY.registeredAddress.line2}</p>
              <p>{COMPANY.registeredAddress.cityStatePin}</p>
              <p>{COMPANY.registeredAddress.country}</p>
            </address>
            <div className="pt-2 space-y-1 text-[13px] text-white/60">
              <p>
                Website:{' '}
                <a
                  href={COMPANY.domain}
                  className="text-white/85 underline underline-offset-4 hover:text-white"
                >
                  {COMPANY.domainLabel}
                </a>
              </p>
              <p>Direct contact details to be confirmed prior to launch.</p>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-[13px] text-white/55">
          <p>
            © <span className="tabular-nums">{year}</span> {COMPANY.legalName}. All rights reserved.
          </p>
          <p>
            {COMPANY.brandName} · {COMPANY.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
