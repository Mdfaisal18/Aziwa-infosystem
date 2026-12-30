import { FocusEvent, KeyboardEvent, PointerEvent, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { MegaPanel } from './MegaPanel';
import { MobileMenu } from './MobileMenu';
import { MEGA_MENUS, type MegaMenu } from '../data/menu';
import { NAV_LINKS } from '../data/siteData';

type MenuId = MegaMenu['id'];

/** Short pauses, so passing over a menu does not open it and a small slip does not close it. */
const OPEN_DELAY = 110;
const CLOSE_DELAY = 260;

/** Contact is the button at the end of the menu. */
const MENU_LINKS = NAV_LINKS.filter((link) => link.to !== '/contact');

export function Header() {
  const { pathname, key } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [open, setOpen] = useState<MenuId | null>(null);
  /** Opened by click or keyboard: stays open until it is closed on purpose. */
  const [pinned, setPinned] = useState(false);
  const timer = useRef(0);
  const triggers = useRef<Partial<Record<MenuId, HTMLButtonElement | null>>>({});
  const menuToggle = useRef<HTMLButtonElement>(null);

  const show = (id: MenuId | null, pin = false) => {
    window.clearTimeout(timer.current);
    setOpen(id);
    setPinned(Boolean(id) && pin);
  };
  const later = (id: MenuId | null, delay: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => show(id), delay);
  };
  const keep = () => window.clearTimeout(timer.current);
  const closeSoon = () => {
    keep();
    if (!pinned) later(null, CLOSE_DELAY);
  };
  const mouseOnly = (action: () => void) => (e: PointerEvent) => {
    if (e.pointerType === 'mouse') action();
  };

  // Every navigation closes the menus, including a jump within the same page.
  useEffect(() => {
    setMobileOpen(false);
    show(null);
  }, [key]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    if (!mobileOpen && !open) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      // Closing hides the focused link, so hand focus back to the button that opened it.
      const focused = document.activeElement;
      if (open && focused?.closest(`#menu-${open}`)) triggers.current[open]?.focus();
      if (focused?.closest('#mobile-navigation')) menuToggle.current?.focus();
      setMobileOpen(false);
      show(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen, open]);

  // The page behind the full-screen menu must not scroll.
  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isCurrent = (path: string) => (path === '/' ? pathname === '/' : pathname.startsWith(path));

  const closeWhenLeaving = (e: FocusEvent<HTMLLIElement>) => {
    if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) show(null);
  };

  const enterPanel = (e: KeyboardEvent, id: MenuId) => {
    if (e.key !== 'ArrowDown') return;
    e.preventDefault();
    show(id, true);
    requestAnimationFrame(() => document.querySelector<HTMLElement>(`#menu-${id} a`)?.focus());
  };

  return (
    <header className="sticky top-0 z-50 h-[76px] w-full border-b border-line bg-white">
      {/* Dims the page behind an open menu; a click on it closes the menu. */}
      <div aria-hidden="true" data-open={Boolean(open)} className="mega-backdrop" onClick={() => show(null)} />

      <div className="wrap relative z-20 flex h-full items-center justify-between gap-6 bg-white max-lg:bg-transparent">
        <Link to="/" className="shrink-0" aria-label="AZIWA INFOSYSTEMS home">
          <BrandMark />
        </Link>

        <nav aria-label="Primary" className="hidden h-full lg:block">
          <ul className="flex h-full items-center gap-5 xl:gap-8">
            {MENU_LINKS.map((item) => {
              const menu = MEGA_MENUS.find((entry) => entry.to === item.to);
              if (!menu) {
                return (
                  <li key={item.to} className="flex">
                    <Link
                      to={item.to}
                      aria-current={isCurrent(item.to) ? 'page' : undefined}
                      className="nav-link text-base font-medium text-ink aria-[current=page]:text-primary"
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              }
              const isOpen = open === menu.id;
              return (
                <li key={item.to} className="flex h-full items-center" onBlur={closeWhenLeaving}>
                  <button
                    ref={(el) => {
                      triggers.current[menu.id] = el;
                    }}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`menu-${menu.id}`}
                    data-current={isCurrent(item.to)}
                    onPointerEnter={mouseOnly(() => (isOpen ? keep() : later(menu.id, OPEN_DELAY)))}
                    onPointerLeave={mouseOnly(closeSoon)}
                    onClick={() => (isOpen && pinned ? show(null) : show(menu.id, true))}
                    onKeyDown={(e) => enterPanel(e, menu.id)}
                    className="mega-trigger flex h-full items-center gap-1.5 text-base font-medium"
                  >
                    <span className="nav-link">{menu.label}</span>
                    <ChevronDown aria-hidden="true" className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <MegaPanel
                    menu={menu}
                    open={isOpen}
                    onPointerEnter={mouseOnly(keep)}
                    onPointerLeave={mouseOnly(closeSoon)}
                    onClose={() => {
                      triggers.current[menu.id]?.focus();
                      show(null);
                    }}
                  />
                </li>
              );
            })}
          </ul>
        </nav>

        <Link to="/contact" aria-current={isCurrent('/contact') ? 'page' : undefined} className="btn btn-primary !hidden lg:!inline-flex">
          Contact
        </Link>

        <button
          ref={menuToggle}
          type="button"
          onClick={() => setMobileOpen((value) => !value)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-surface text-ink transition-colors hover:bg-surface-alt lg:hidden"
        >
          {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      {mobileOpen && <MobileMenu links={MENU_LINKS} isCurrent={isCurrent} />}
    </header>
  );
}
