import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { INDUSTRY_LINKS } from '../data/industries';
import { COMPANY, FOOTER_SERVICES, LEGAL_LINKS, NAV_LINKS, SOCIAL_LINKS } from '../data/siteData';

const SOCIAL = [
  { name: 'LinkedIn', icon: Linkedin, url: SOCIAL_LINKS.linkedin },
  { name: 'Instagram', icon: Instagram, url: SOCIAL_LINKS.instagram },
  { name: 'Facebook', icon: Facebook, url: SOCIAL_LINKS.facebook },
  { name: 'YouTube', icon: Youtube, url: SOCIAL_LINKS.youtube },
];

const iconClass = 'inline-flex h-11 w-11 items-center justify-center rounded-md bg-white/10 text-white/85';

const linkClass =
  'inline-block py-1.5 text-white/85 decoration-primary-bright decoration-2 underline-offset-4 transition-colors hover:text-white hover:underline';

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <nav aria-label={title}>
      <h2 className="text-lg font-semibold">{title}</h2>
      {children}
    </nav>
  );
}

function PageLinks({ links }: { links: readonly { label: string; to: string }[] }) {
  return (
    <ul className="mt-4 space-y-1">
      {links.map((link) => (
        <li key={link.to}>
          <Link to={link.to} className={linkClass}>
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Footer() {
  return (
    <footer className="on-dark border-t-4 border-primary bg-coal text-white">
      {/* Logo at the left; the link columns sit beside it, two by two until there is room for one row. */}
      <div className="wrap grid gap-x-10 gap-y-12 py-16 min-[480px]:grid-cols-2 md:grid-cols-3 lg:py-20 xl:grid-cols-[1.35fr_1.4fr_1.2fr_0.6fr_200px]">
        <div className="space-y-6 min-[480px]:col-span-2 md:col-span-1 md:row-span-2 xl:row-span-1">
          <Link to="/" className="inline-flex" aria-label="AZIWA INFOSYSTEMS home">
            <BrandMark inverted />
          </Link>
          <p className="max-w-[40ch] text-white/80">
            End-to-end IT services that help businesses build, modernise,
            secure and automate their digital operations.
          </p>
        </div>
        <Column title="Services"><PageLinks links={FOOTER_SERVICES} /></Column>
        <Column title="Industries"><PageLinks links={INDUSTRY_LINKS} /></Column>
        <Column title="Company"><PageLinks links={NAV_LINKS} /></Column>
        <div className="space-y-10">
          <Column title="Legal & Information"><PageLinks links={LEGAL_LINKS} /></Column>
        <Column title="Social Media">
          <ul className="mt-5 flex flex-wrap gap-2">
            {SOCIAL.map(({ name, icon: Icon, url }) => {
              const icon = <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} />;
              return (
                <li key={name}>
                  {url ? (
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${name} (opens in a new tab)`}
                      className={`${iconClass} transition-colors hover:bg-primary hover:text-white`}
                    >
                      {icon}
                    </a>
                  ) : (
                    // No official profile address yet: show the icon without a link.
                    <span role="img" aria-label={name} className={iconClass}>
                      {icon}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </Column>
        </div>
      </div>
      <div className="wrap">
        <p className="border-t border-white/15 py-7 text-[15px] text-white/70">
          © {new Date().getFullYear()} {COMPANY.legalName}
        </p>
      </div>
    </footer>
  );
}
