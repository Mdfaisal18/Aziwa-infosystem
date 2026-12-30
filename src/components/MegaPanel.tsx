import { PointerEvent, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import type { MegaMenu, MenuLink } from '../data/menu';
import { SectionPhoto } from './SectionPhoto';

interface MegaPanelProps {
  menu: MegaMenu;
  open: boolean;
  onPointerEnter: (e: PointerEvent) => void;
  onPointerLeave: (e: PointerEvent) => void;
  onClose: () => void;
}

/** Full-width panel below the header. Its links stay in the page, hidden, so search engines can follow them. */
export function MegaPanel({ menu, open, onPointerEnter, onPointerLeave, onClose }: MegaPanelProps) {
  const { pathname, hash } = useLocation();
  // The photo loads when the menu is first used, not with every page.
  const [used, setUsed] = useState(false);
  useEffect(() => {
    if (open) setUsed(true);
  }, [open]);

  const current = (link: MenuLink) => (pathname + hash === link.to ? 'page' : undefined);
  const grouped = menu.groups.length > 1;

  return (
    <div id={`menu-${menu.id}`} data-open={open} className="mega-panel" onPointerEnter={onPointerEnter} onPointerLeave={onPointerLeave}>
      <div className="mega-inner">
        <div className="mega-rail on-dark">
          {used && <SectionPhoto name={menu.photo} />}
          <p className="type-title !text-[1.75rem]">{menu.label}</p>
          <p className="mt-3 max-w-[30ch] text-white/85">{menu.intro}</p>
          <Link to={menu.to} className="mega-overview mt-6">
            {menu.overviewLabel}
            <ArrowRight aria-hidden="true" className="h-[18px] w-[18px]" />
          </Link>
        </div>

        <div className="mega-content">
          {grouped ? (
            <ul className="mega-columns">
              {menu.groups.map(({ title, icon: Icon, links }) => (
                <li key={title}>
                  <p id={`${menu.id}-${title!.split(' ')[0].toLowerCase()}`} className="mega-heading">
                    {Icon && <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" strokeWidth={1.8} />}
                    {title}
                  </p>
                  <ul aria-labelledby={`${menu.id}-${title!.split(' ')[0].toLowerCase()}`} className="mt-2.5">
                    {links.map((link) => (
                      <li key={link.to}>
                        <Link to={link.to} aria-current={current(link)} className="mega-link">
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="mega-cards">
              {menu.groups[0].links.map(({ icon: Icon, ...link }) => (
                <li key={link.to}>
                  <Link to={link.to} aria-current={current(link)} className="mega-card">
                    <span className="icon-chip">{Icon && <Icon aria-hidden="true" className="h-[22px] w-[22px]" strokeWidth={1.7} />}</span>
                    <span>
                      <span className="block font-semibold leading-snug">{link.label}</span>
                      <span className="mt-1 block text-[15px] leading-snug text-ink-muted">{link.text}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <p className="mega-foot">
            Not sure where to start?{' '}
            <Link to="/contact" className="text-link">
              Get a consultation
            </Link>
          </p>
        </div>

        <button type="button" onClick={onClose} aria-label={`Close ${menu.label} menu`} className="mega-close">
          <X aria-hidden="true" className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
