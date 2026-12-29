import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { NAV_LINKS } from '../data/siteData';

export function Header() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header
      className={`sticky top-0 z-50 h-[72px] w-full bg-white transition-colors duration-200 ${
        scrolled ? 'border-b border-line' : 'border-b border-line/70'
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Brand mark (single line, no tagline or pill clutter) */}
        <Link
          to="/"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:rounded-sm"
          aria-label="AZIWA INFOSYSTEMS Home"
        >
          <BrandMark />
        </Link>

        {/* Zone 2: Clean single-line typography navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              data-active={isActive(item.to) ? 'true' : 'false'}
              className={`nav-link-underline text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                isActive(item.to)
                  ? 'text-charcoal'
                  : 'text-charcoal-muted hover:text-charcoal'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden lg:inline-flex items-center justify-center rounded-[4px] bg-burgundy px-5 py-2.5 text-[14px] font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-burgundy-deep"
          >
            Contact Us
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-[4px] border border-line text-charcoal hover:bg-surface transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden absolute left-0 right-0 top-[72px] border-b border-line bg-white shadow-sm"
        >
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-[1280px] flex-col px-6 py-4"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`py-3 text-[15px] font-medium border-b border-line/60 last:border-b-0 transition-colors ${
                  isActive(item.to)
                    ? 'text-burgundy'
                    : 'text-charcoal hover:text-burgundy'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-4 pb-2">
              <Link
                to="/contact"
                className="flex w-full items-center justify-center rounded-[4px] bg-burgundy px-5 py-3 text-[15px] font-medium text-white transition-colors hover:bg-burgundy-deep"
              >
                Contact Us
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
