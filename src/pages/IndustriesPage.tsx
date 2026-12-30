import { ContactCTA } from '../components/ContactCTA';
import { PageHero } from '../components/PageHero';
import { PageMeta } from '../components/PageMeta';
import { Photo } from '../components/Photo';
import { TopicSections } from '../components/TopicSections';
import { INDUSTRIES, industryPath } from '../data/industries';

export function IndustriesPage() {
  return (
    <>
      <PageMeta
        title="Industries We Can Support"
        description="How AI, cloud, security, software and automation can support healthcare, education, finance, retail, manufacturing, non-profits, logistics and professional firms."
        path="/industries"
      />
      <PageHero
        title="Technology that fits the way your sector works"
        lead="A clinic, a warehouse and a law firm have different days. The right technology begins with those differences."
        visual={
          <div className="hero-framed">
            <Photo name="officeAtrium" eager />
          </div>
        }
      />
      <section className="bg-white">
        <div className="wrap grid gap-x-16 gap-y-6 pt-16 lg:grid-cols-12 lg:pt-28">
          <h2 className="type-title lg:col-span-5">Your knowledge of the sector, our technology</h2>
          <div className="space-y-4 text-[1.0625rem] leading-relaxed text-ink-muted lg:col-span-7">
            <p>
              You know the rules, deadlines and habits of your industry. We bring the knowledge of software, cloud,
              security and automation, and we ask questions until the process is clear to both sides.
            </p>
            <p>
              The sections below introduce eight sectors, and each has a page with more detail. They describe typical
              applications and are not client references. If your sector is not listed, the same approach still applies.
            </p>
          </div>
        </div>
      </section>
      <TopicSections topics={INDUSTRIES} label="Industries on this page" pointsTitle="Useful applications" pageLink={(topic) => ({ label: `More about ${topic.title}`, to: industryPath(topic.id) })} />
      <ContactCTA title="Tell us how your sector works" description="Describe one process that costs you time. We will tell you which technology could help, and which would not." primaryLabel="Get a consultation" />
    </>
  );
}
