import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ContactCTA } from '../components/ContactCTA';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';
import { Photo } from '../components/Photo';
import { TopicSections } from '../components/TopicSections';
import { OLD_SOLUTION_ANCHORS } from '../data/services';
import { RENAMED_SOLUTIONS, SOLUTIONS, solutionPath } from '../data/solutions';

export function SolutionsPage() {
  const { hash } = useLocation();
  const navigate = useNavigate();

  // Older links to sections of this page go to the matching service or solution.
  useEffect(() => {
    const id = hash.slice(1);
    const service = OLD_SOLUTION_ANCHORS[id];
    const solution = RENAMED_SOLUTIONS[id];
    if (service) navigate(`/services/${service}`, { replace: true });
    else if (solution) navigate(solutionPath(solution), { replace: true });
  }, [hash, navigate]);

  return (
    <>
      <PageMeta
        title="Business Technology Solutions"
        description="Solutions for common business needs: AI, cloud transformation, enterprise systems, automation, custom applications, secure infrastructure and integration."
        path="/solutions"
      />
      <PageHero
        title="Solutions that start with a business need"
        lead="You do not have to know which technology you need. Find the situation that sounds familiar and see how we would approach it."
        visual={
          <div className="hero-framed">
            <Photo name="tabletReview" eager />
          </div>
        }
      />
      <section className="bg-white">
        <div className="wrap grid gap-x-16 gap-y-6 pt-16 lg:grid-cols-12 lg:pt-28">
          <h2 className="type-title lg:col-span-5">One need, several services</h2>
          <div className="space-y-4 text-[1.0625rem] leading-relaxed text-ink-muted lg:col-span-7">
            <p>
              Our services describe what we do. A solution describes what should be different afterwards: fewer manual
              steps, a system that keeps up with growth or data that is properly protected.
            </p>
            <p>
              Most needs involve more than one discipline. Each section below explains the problem, our approach and a
              practical example, and leads to a page with more detail. The examples are illustrations, not client references.
            </p>
          </div>
        </div>
      </section>
      <TopicSections topics={SOLUTIONS} label="Solutions on this page" pointsTitle="What the solution can include" pageLink={(topic) => ({ label: `More about ${topic.title}`, to: solutionPath(topic.id) })} />
      <ContactCTA title="Does one of these sound familiar?" description="Describe your situation in a few sentences. We will suggest a sensible first step." primaryLabel="Get a consultation" />
    </>
  );
}
