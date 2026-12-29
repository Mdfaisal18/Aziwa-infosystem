import { PageMeta } from '../components/PageMeta';
import { ContactCTA } from '../components/ContactCTA';
import { TeamCards, TeamCardsPreview } from '../components/TeamCards';
import { TeamLineup } from '../components/TeamLineup';
import { TEAM_GROUPS, TEAM_MEMBERS } from '../data/teamData';

const hasPeople = TEAM_MEMBERS.length > 0;

export function TeamPage() {
  return (
    <>
      <PageMeta
        title={hasPeople ? 'Our Team' : 'Our Teams'}
        description="How the teams at AZIWA INFOSYSTEMS plan, design, build, secure and support software for your business."
        path="/team"
      />

      <section className="bg-white">
        <div className="wrap grid gap-x-12 gap-y-6 pb-12 pt-14 lg:grid-cols-12 lg:items-end lg:pb-16 lg:pt-20">
          <h1 className="type-hero lg:col-span-8">
            {hasPeople ? 'The people behind your project' : 'The teams behind your project'}
          </h1>
          <p className="type-lead max-w-[42ch] text-ink-muted lg:col-span-4">
            {hasPeople
              ? 'Meet the people you will work with, and see what each team takes care of.'
              : 'A project moves between eight areas of work. Choose one to see what it takes care of.'}
          </p>
        </div>

        {(hasPeople || import.meta.env.DEV) && (
          <section className="wrap pb-20 lg:pb-32" aria-labelledby="people">
            <h2 id="people" className="type-title mb-8">
              Meet the team
            </h2>
            {hasPeople && <TeamCards members={TEAM_MEMBERS} />}
            {import.meta.env.DEV && !hasPeople && <TeamCardsPreview />}
          </section>
        )}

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
