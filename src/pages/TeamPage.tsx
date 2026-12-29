import { PageMeta } from '../components/PageMeta';
import { ContactCTA } from '../components/ContactCTA';
import { TeamLineup } from '../components/TeamLineup';
import { TEAM_GROUPS } from '../data/teamData';

export function TeamPage() {
  return (
    <>
      <PageMeta
        title="Team"
        description="Meet the people at AZIWA INFOSYSTEMS who plan, design, build and support our software products."
        path="/team"
      />

      <section className="bg-white">
        <div className="wrap grid gap-x-12 gap-y-6 pb-12 pt-14 lg:grid-cols-12 lg:items-end lg:pb-16 lg:pt-20">
          <h1 className="type-hero lg:col-span-8">The people behind the data</h1>
          <p className="type-lead max-w-[42ch] text-ink-muted lg:col-span-4">
            Choose anyone below to bring them into focus.
          </p>
        </div>

        {TEAM_GROUPS.map((group, i) => (
          <section key={group.title} className="wrap pb-20 lg:pb-28" aria-labelledby={`team-${i}`}>
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2">
              <h2 id={`team-${i}`} className="type-title">
                {group.title}
              </h2>
              <p className="max-w-[44ch] text-ink-muted">{group.description}</p>
            </div>
            <TeamLineup members={group.members} initial={i % 2 ? 2 : 0} />
          </section>
        ))}
      </section>

      <ContactCTA
        title="Bring us your next project"
        description="Tell us what you are planning and we will set up a first conversation."
      />
    </>
  );
}
