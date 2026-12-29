import { FocusEvent, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SERVICES } from '../data/services';
import { NAV_LINKS } from '../data/siteData';

/** Contact is the button at the end of the menu. */
const MENU_LINKS = NAV_LINKS.filter((link) => link.to !== '/contact');

export function Header() {
  const { pathname, search } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesToggle = useRef<HTMLButtonElement>(null);
  const menuToggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname, search]);

  useEffect(() => {
    if (!mobileOpen && !servicesOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      // Closing removes the focused link, so hand focus back to the button that opened it.
      if (document.activeElement?.closest('#services-menu')) servicesToggle.current?.focus();
      if (document.activeElement?.closest('#mobile-navigation')) menuToggle.current?.focus();
      setMobileOpen(false);
      setServicesOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen, servicesOpen]);

  // The page behind the full-screen menu must not scroll.
  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const current = (path: string) =>
    (path === '/' ? pathname === '/' : pathname.startsWith(path)) ? 'page' : undefined;

  const closeWhenLeaving = (e: FocusEvent<HTMLLIElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget)) setServicesOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 h-[76px] w-full border-b border-line bg-white">
      <div className="wrap flex h-full items-center justify-between gap-6">
        <Link to="/" className="shrink-0" aria-label="AZIWA INFOSYSTEMS home">
          <BrandMark />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-8 xl:gap-10">
            {MENU_LINKS.map((item) => {
              const link = (
                <Link
                  to={item.to}
                  aria-current={current(item.to)}
                  className="nav-link text-base font-medium text-ink aria-[current=page]:text-primary"
                >
                  {item.label}
                </Link>
              );
              if (item.to !== '/services') return <li key={item.to} className="flex">{link}</li>;
              return (
                <li
                  key={item.to}
                  className="relative flex items-center"
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setServicesOpen(true)}
                  onPointerLeave={(e) => e.pointerType === 'mouse' && setServicesOpen(false)}
                  onBlur={closeWhenLeaving}
                >
                  {link}
                  <button
                    ref={servicesToggle}
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-controls="services-menu"
                    aria-label="Show all services"
                    onClick={() => setServicesOpen((open) => !open)}
                    className="-mr-3 inline-flex h-11 w-8 items-center justify-center rounded-md"
                  >
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {servicesOpen && (
                    <div id="services-menu" className="absolute left-1/2 top-full w-[620px] -translate-x-1/2 pt-3">
                      <ul className="grid grid-cols-2 gap-1 rounded-lg border border-line bg-white p-3 shadow-[0_24px_48px_-24px_rgb(35_31_32/0.4)]">
                        {SERVICES.map((service) => (
                          <li key={service.slug}>
                            <Link
                              to={`/services/${service.slug}`}
                              aria-current={pathname === `/services/${service.slug}` ? 'page' : undefined}
                              className="block rounded-md px-3.5 py-2.5 font-medium transition-colors hover:bg-primary-soft hover:text-primary aria-[current=page]:text-primary"
                            >
                              {service.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <Link to="/contact" aria-current={current('/contact')} className="btn btn-primary !hidden lg:!inline-flex">
          Contact
        </Link>

        <button
          ref={menuToggle}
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
            {MENU_LINKS.map((item) => {
              const isServices = item.to === '/services';
              return (
                <div key={item.to}>
                  <div className="flex items-center justify-between">
                    <Link
                      to={item.to}
                      aria-current={current(item.to)}
                      className="flex-1 py-3 text-[1.7rem] font-semibold tracking-[-0.02em] text-ink aria-[current=page]:text-primary"
                    >
                      {item.label}
                    </Link>
                    {isServices && (
                      <button
                        type="button"
                        aria-expanded={servicesOpen}
                        aria-controls="mobile-services"
                        aria-label="Show all services"
                        onClick={() => setServicesOpen((open) => !open)}
                        className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-surface"
                      >
                        <ChevronDown
                          aria-hidden="true"
                          className={`transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`}
                        />
                      </button>
                    )}
                  </div>
                  {isServices && servicesOpen && (
                    <ul id="mobile-services" className="mb-3 border-l-2 border-primary pl-4">
                      {SERVICES.map((service) => (
                        <li key={service.slug}>
                          <Link to={`/services/${service.slug}`} className="block py-2.5 text-lg text-ink-muted">
                            {service.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
            <Link to="/contact" className="btn btn-primary mt-8 w-full">
              Contact
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
