import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { MEGA_MENUS } from '../data/menu';

const rowClass = 'flex min-h-14 w-full items-center justify-between py-2.5 text-left text-[1.45rem] font-semibold tracking-[-0.02em]';
const linkClass = 'flex min-h-11 items-center gap-3 py-2 text-[17px] text-ink-muted aria-[current=page]:text-primary';

/** Full-screen menu for phones and tablets. The three large menus open in place, one at a time. */
export function MobileMenu({ links, isCurrent }: { links: readonly { label: string; to: string }[]; isCurrent: (path: string) => boolean }) {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <nav
      id="mobile-navigation"
      aria-label="Mobile"
      className="absolute inset-x-0 top-full h-[calc(100dvh-75px)] overflow-y-auto overscroll-contain bg-white lg:hidden"
    >
      <div className="wrap flex min-h-full flex-col pb-10 pt-3">
        <ul>
          {links.map((item) => {
            const menu = MEGA_MENUS.find((entry) => entry.to === item.to);
            const active = isCurrent(item.to);
            if (!menu) {
              return (
                <li key={item.to} className="border-b border-line">
                  <Link to={item.to} aria-current={active ? 'page' : undefined} className={`${rowClass} aria-[current=page]:text-primary`}>
                    {item.label}
                  </Link>
                </li>
              );
            }
            const isOpen = open === menu.id;
            return (
              <li key={item.to} className="border-b border-line">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`mobile-${menu.id}`}
                  onClick={() => setOpen(isOpen ? null : menu.id)}
                  className={`${rowClass} ${active || isOpen ? 'text-primary' : ''}`}
                >
                  {menu.label}
                  <ChevronDown aria-hidden="true" className={`h-6 w-6 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                <div id={`mobile-${menu.id}`} hidden={!isOpen} className="mobile-panel pb-5">
                  <Link to={menu.to} className="mb-2 inline-flex min-h-11 items-center gap-2 font-semibold text-primary">
                    {menu.overviewLabel}
                    <ArrowRight aria-hidden="true" className="h-[18px] w-[18px]" />
                  </Link>
                  {menu.groups.map(({ title, icon: GroupIcon, links: groupLinks }) => (
                    <div key={title ?? menu.id} className={title ? 'mt-3 first-of-type:mt-0' : ''}>
                      {title && (
                        <p className="flex items-center gap-2.5 py-1.5 font-semibold">
                          {GroupIcon && <GroupIcon aria-hidden="true" className="h-5 w-5 text-primary" strokeWidth={1.8} />}
                          {title}
                        </p>
                      )}
                      <ul className={title ? 'border-l-2 border-line pl-4' : ''}>
                        {groupLinks.map(({ icon: Icon, label, to }) => (
                          <li key={to}>
                            <Link to={to} className={linkClass}>
                              {Icon && <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" strokeWidth={1.7} />}
                              {label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </li>
            );
          })}
        </ul>
        <Link to="/contact" className="btn btn-primary mt-8 w-full">
          Contact
        </Link>
      </div>
    </nav>
  );
}
