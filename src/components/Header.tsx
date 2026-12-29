import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { NAV_LINKS } from '../data/siteData';

export function Header() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => setMobileOpen(false), [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMobileOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const current = (path: string) =>
    (path === '/' ? pathname === '/' : pathname.startsWith(path)) ? 'page' : undefined;

  return (
    <header className="sticky top-0 z-50 h-[76px] w-full border-b border-line bg-white">
      <div className="wrap flex h-full items-center justify-between gap-6">
        <Link to="/" className="shrink-0" aria-label="AZIWA INFOSYSTEMS home">
          <BrandMark />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex xl:gap-8">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              aria-current={current(item.to)}
              className="nav-link text-base font-medium text-ink aria-[current=page]:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link to="/contact" className="btn btn-primary !hidden lg:!inline-flex">
          Contact Us
        </Link>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-surface text-ink transition-colors hover:bg-surface-alt lg:hidden"
        >
          {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="absolute inset-x-0 top-full h-[calc(100dvh-74px)] overflow-y-auto overscroll-contain bg-white lg:hidden"
        >
          <div className="wrap flex min-h-full flex-col py-6">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                aria-current={current(item.to)}
                className="py-3 text-[1.7rem] font-semibold tracking-[-0.02em] text-ink aria-[current=page]:text-primary"
              >
                {item.label}
              </Link>
            ))}
            <Link to="/contact" className="btn btn-primary mt-8 w-full">
              Contact Us
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
