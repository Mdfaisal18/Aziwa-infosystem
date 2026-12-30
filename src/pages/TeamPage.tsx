import { PageMeta } from '../components/PageMeta';
import { ContactCTA } from '../components/ContactCTA';
import { Photo } from '../components/Photo';
import { TeamCards } from '../components/TeamCards';
import { TeamLineup } from '../components/TeamLineup';
import { TEAM_GROUPS, TEAM_MEMBERS, TEAMWORK } from '../data/teamData';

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
        {hasPeople && (
          <div className="wrap pb-20 pt-14 lg:pb-32 lg:pt-16">
            <TeamCards
              members={TEAM_MEMBERS}
              intro={
                <>
                  <h1 className="type-hero">The people behind your project</h1>
                  <p className="type-lead mt-6 max-w-[42ch] text-ink-muted">
                    Meet the people you will work with, and see what each team takes care of.
                  </p>
                </>
              }
            />
          </div>
        )}
        {!hasPeople && (
          <div className="wrap grid gap-x-12 gap-y-6 pb-12 pt-14 lg:grid-cols-12 lg:items-end lg:pb-16 lg:pt-20">
            <h1 className="type-hero lg:col-span-8">The teams behind your project</h1>
            <p className="type-lead max-w-[42ch] text-ink-muted lg:col-span-4">
              A project moves between eight areas of work. Choose one to see what it takes care of.
            </p>
          </div>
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

        <section className="wrap pb-20 lg:pb-28" aria-labelledby="team-together">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <h2 id="team-together" className="type-title">
              How the teams work together
            </h2>
            <p className="type-lead mt-5 text-ink-muted">
              A project is not passed from one department to the next. The people who plan, design, build and operate
              it are in contact from the beginning, so practical questions come up early.
            </p>
          </div>
          <div className="framed lg:col-span-6">
            <Photo name="teamTable" className="!aspect-[16/9]" />
          </div>
          </div>
          <ul className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-3">
            {TEAMWORK.map((item) => (
              <li key={item.title} className="border-t-2 border-line pt-6">
                <h3 className="type-heading">{item.title}</h3>
                <p className="mt-3 text-ink-muted">{item.text}</p>
              </li>
            ))}
          </ul>
        </section>
      </section>

      <ContactCTA
        title="Bring us your next project"
        description="Tell us what you are planning and we will set up a first conversation."
      />
    </>
  );
}
