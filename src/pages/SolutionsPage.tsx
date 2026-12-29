import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { ContactCTA } from '../components/ContactCTA';
import { PageHero } from '../components/PageHero';
import { Photo } from '../components/Photo';
import { SOLUTIONS, solutionAnchor as anchor } from '../data/siteData';

export function SolutionsPage() {
  return (
    <>
      <PageMeta
        title="Solutions"
        description="ERP, CRM, custom enterprise applications, mobile development, business process engineering, database services, analytics and retail software from AZIWA INFOSYSTEMS."
        path="/solutions"
      />
      <PageHero
        title="Solutions shaped by how your team works"
        lead="We design, build, connect and maintain business software. Bring us one bottleneck or the whole process."
        visual={<Photo name="wireframeWall" eager />}
      />

      <div className="bg-white">
        <div className="wrap grid gap-12 py-16 lg:grid-cols-12 lg:gap-16 lg:py-28">
          <nav aria-label="Solutions on this page" className="hidden lg:col-span-4 lg:block">
            <ul className="sticky top-32 space-y-1">
              {SOLUTIONS.map((s) => (
                <li key={s.title}>
                  <a href={`#${anchor(s.category)}`} className="inline-block py-2 text-lg font-medium underline-offset-4 hover:text-primary hover:underline">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-20 lg:col-span-8 lg:space-y-28">
            {SOLUTIONS.map((s) => (
              <article key={s.title} id={anchor(s.category)}>
                <Photo name={s.photo} sizes="(min-width: 1024px) 60vw, 92vw" className="mb-8 !aspect-[16/8]" />
                <h2 className="type-title no-mark !text-[clamp(1.75rem,2.9vw,2.6rem)]">{s.title}</h2>
                <p className="type-lead mt-5 max-w-[62ch] text-ink-muted">{s.description}</p>
                <ul className="mt-8 grid gap-1.5 sm:grid-cols-2">
                  {s.capabilities.map((item) => (
                    <li key={item} className="rounded-md bg-surface p-5 font-medium">
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/contact?subject=${encodeURIComponent(`Solution enquiry: ${s.title}`)}`}
                  className="text-link mt-6"
                >
                  Discuss {s.title}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>

      <ContactCTA title="Not sure which of these you need?" description="Describe the problem in your own words. We will suggest where to start." />
    </>
  );
}
