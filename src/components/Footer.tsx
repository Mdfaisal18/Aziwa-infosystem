import { ReactNode, SVGProps, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SOLUTIONS, solutionPath } from '../data/solutions';
import { COMPANY, FOOTER_SERVICES, LEGAL_LINKS, NAV_LINKS, SOCIAL_LINKS } from '../data/siteData';

/** The X logo, which the icon library does not include. Drawn a little smaller, because it is solid. */
function XLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="-2 -2 28 28" fill="currentColor" {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const SOLUTION_LINKS = SOLUTIONS.map(({ id, title }) => ({ label: title, to: solutionPath(id) }));

const SOCIAL = [
  { name: 'LinkedIn', icon: Linkedin, url: SOCIAL_LINKS.linkedin },
  { name: 'Instagram', icon: Instagram, url: SOCIAL_LINKS.instagram },
  { name: 'Facebook', icon: Facebook, url: SOCIAL_LINKS.facebook },
  { name: 'X', icon: XLogo, url: SOCIAL_LINKS.x },
].filter((profile) => profile.url);

const linkClass =
  'inline-block py-1.5 text-[#ecdfe1] pointer-coarse:py-2.5 decoration-primary-bright decoration-2 underline-offset-4 transition-colors hover:text-white hover:underline';

const BUILD_YEAR = __BUILD_YEAR__;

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
  // The page carries the year of its last build until the visitor's own clock corrects it.
  const [year, setYear] = useState(BUILD_YEAR);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="on-dark footer-ground border-t-4 border-primary text-white">
      {/* Logo at the left with the link columns beside it. Below 1280px it moves above them. Social Media sits under Legal & Information. */}
      <div className="wrap grid gap-x-8 gap-y-12 py-16 min-[480px]:grid-cols-2 lg:grid-cols-[1fr_1.1fr_0.6fr_200px] lg:py-20 xl:grid-cols-[1.15fr_1.2fr_1.15fr_0.5fr_200px]">
        <div className="space-y-6 min-[480px]:col-span-2 lg:col-span-4 xl:col-span-1">
          <Link to="/" className="inline-flex" aria-label="AZIWA INFOSYSTEMS home">
            <BrandMark inverted />
          </Link>
          <p className="max-w-[40ch] text-[#ecdfe1]">
            End-to-end IT services that help businesses build, modernise,
            secure and automate their digital operations.
          </p>
        </div>
        <Column title="Services"><PageLinks links={FOOTER_SERVICES} /></Column>
        <Column title="Solutions"><PageLinks links={SOLUTION_LINKS} /></Column>
        <Column title="Company"><PageLinks links={NAV_LINKS} /></Column>
        <div className="space-y-10">
          <Column title="Legal & Information"><PageLinks links={LEGAL_LINKS} /></Column>
          <Column title="Social Media">
            <ul className="mt-5 flex flex-wrap gap-2">
              {SOCIAL.map(({ name, icon: Icon, url }) => {
                return (
                  <li key={name}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${name} (opens in a new tab)`}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/20 bg-white/[0.07] text-white transition-[background-color,color,transform] duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-primary"
                    >
                      <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} />
                    </a>
                  </li>
                );
              })}
            </ul>
          </Column>
        </div>
      </div>
      <div className="wrap">
        <p className="border-t border-white/15 py-7 text-[15px] text-[#cdb9bd]">
          © {year} {COMPANY.legalName}
        </p>
      </div>
    </footer>
  );
}
