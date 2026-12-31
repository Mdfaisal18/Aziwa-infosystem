import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { MEGA_MENUS } from '../data/menu';

/** Shown for every address that does not exist. */
export function NotFoundPage() {
  return (
    <>
      <PageMeta title="Page not found" description="This page does not exist or has moved." path="/404" noindex />
      <section className="ground">
        <div className="wrap py-20 lg:py-28">
          <h1 className="type-hero max-w-[16ch] !text-[clamp(2.2rem,3.9vw,3.6rem)]">We could not find that page</h1>
          <p className="type-lead mt-6 max-w-[52ch] text-ink-muted">
            The address may be mistyped, or the page may have moved. One of these pages may have what you are looking for.
          </p>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {MEGA_MENUS.map((menu) => (
              <li key={menu.id} className="card-lift flex flex-col items-start rounded-lg bg-white p-6 lg:p-7">
                <h2 className="type-heading">{menu.label}</h2>
                <p className="mb-4 mt-2.5 text-ink-muted">{menu.intro}</p>
                <Link to={menu.to} className="text-link mt-auto">
                  {menu.overviewLabel}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/" className="btn btn-primary">
              Go to the homepage
            </Link>
            <Link to="/contact" className="btn btn-outline">
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
