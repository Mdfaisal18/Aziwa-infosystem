import { ArrowUpRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../../data/projects';
import { enquiryLink } from '../../data/siteData';
import { Reveal } from '../Reveal';

/** Selected projects as case-study cards, with real screenshots of the live websites. */
export function Experience() {
  return (
    <section id="experience" className="bg-white">
      <div className="wrap py-20 lg:py-28">
        <Reveal className="grid gap-5 lg:grid-cols-12 lg:items-end">
          <h2 className="type-title lg:col-span-6">Our experience in live projects</h2>
          <p className="type-lead text-ink-muted lg:col-span-5 lg:col-start-8">
            Two live platforms whose websites our team has worked on. They show how web development, design, integration and
            search visibility come together in practice.
          </p>
        </Reveal>
        <ul className="mt-12 space-y-8 lg:mt-16 lg:space-y-10">
          {PROJECTS.map((project, i) => {
            const image = `/images/projects/${project.file}`;
            return (
              <li key={project.file}>
                <Reveal>
                  <article className="project-card">
                    <div className={`project-visual ${i % 2 ? 'lg:order-2' : ''}`}>
                      <div className="project-window">
                      <span aria-hidden="true" className="project-bar">
                        <i />
                        <i />
                        <i />
                        <b>{project.urlLabel}</b>
                      </span>
                      <img
                        src={`${image}-desktop-800.webp`}
                        srcSet={`${image}-desktop-800.webp 800w, ${image}-desktop-1600.webp 1600w`}
                        sizes="(min-width: 1024px) 560px, 80vw"
                        width={1600}
                        height={1000}
                        alt={`${project.name} website on a computer`}
                        loading="lazy"
                        decoding="async"
                        className="project-desktop"
                      />
                      </div>
                      <img
                        src={`${image}-detail.webp`}
                        width={project.detail.width}
                        height={project.detail.height}
                        alt={project.detail.alt}
                        loading="lazy"
                        decoding="async"
                        className="project-detail"
                      />
                      <img
                        src={`${image}-phone.webp`}
                        width={480}
                        height={960}
                        alt={`${project.name} website on a phone`}
                        loading="lazy"
                        decoding="async"
                        className="project-phone"
                      />
                    </div>
                    <div className="p-7 sm:p-9 lg:p-11">
                      <div className={`inline-flex h-14 items-center rounded-md ${project.logo.onDark ? 'bg-coal px-4' : ''}`}>
                        <img
                          src={`${image}-logo.webp`}
                          width={project.logo.width}
                          height={project.logo.height}
                          alt={`${project.name} logo`}
                          loading="lazy"
                          decoding="async"
                          className="h-10 w-auto"
                        />
                      </div>
                      <h3 className="type-heading mt-6 !text-[clamp(1.5rem,2.1vw,1.9rem)]" translate="no">
                        {project.name}
                      </h3>
                      <p className="mt-1 font-medium text-primary">{project.field}</p>
                      <p className="mt-4 text-ink-muted">{project.overview}</p>
                      <h4 className="mt-7 font-semibold">Services delivered</h4>
                      <ul className="mt-3 space-y-2">
                        {project.delivered.map((item) => (
                          <li key={item} className="flex gap-3">
                            <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-primary" strokeWidth={2.4} />
                            {item}
                          </li>
                        ))}
                      </ul>
                      <h4 className="mt-7 font-semibold">When this experience is relevant</h4>
                      <p className="mt-2 text-ink-muted">{project.relevance}</p>
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${project.urlLabel} (opens in a new tab)`}
                        className="btn btn-primary mt-8"
                      >
                        Visit {project.urlLabel}
                        <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
                      </a>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
        <p className="mt-8 max-w-[70ch] text-[15px] text-ink-muted">
          MyFundBox and DonorFit are not products of Aziwa Infosystems. Their names, logos and websites belong to
          their respective owners.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-10 gap-y-5 rounded-xl bg-surface p-7 lg:p-9">
          <p className="type-heading max-w-[46ch]">Planning a new website, a redesign or an online process of your own?</p>
          <Link to={enquiryLink('Software development services')} className="btn btn-primary">
            Discuss your project
          </Link>
        </div>
      </div>
    </section>
  );
}
