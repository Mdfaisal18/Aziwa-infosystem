import { Linkedin, UserRound } from 'lucide-react';
import type { TeamMember } from '../data/teamData';
import { Reveal } from './Reveal';

/**
 * Profile cards, all with the same 4:5 portrait. Pointing at a card brings its photo to full
 * colour and opens the panel; on touch screens the details are always visible.
 */
export function TeamCards({ members }: { members: TeamMember[] }) {
  return (
    <ul className="team-cards">
      {members.map((member, i) => (
        <li key={`${member.name}-${i}`}>
          <Reveal delay={(i % 4) * 90}>
            <article className="team-card">
              <img src={member.photo} alt={`Portrait of ${member.name}`} width={800} height={1000} loading="lazy" decoding="async" />
              <div className="team-panel">
                <h3 className="type-heading break-words" translate="no">
                  {member.name}
                </h3>
                <p className="mt-1 leading-snug">{member.role}</p>
                {(member.focus || member.linkedin) && (
                  <div className="team-more">
                    <div className="flex min-h-0 items-end justify-between gap-3 overflow-hidden">
                      {member.focus && <p className="min-w-0 pt-2.5 text-[15px] leading-snug">{member.focus}</p>}
                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${member.name} on LinkedIn (opens in a new tab)`}
                          className="mt-2.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-white text-primary transition-colors hover:bg-primary-soft focus-visible:-outline-offset-4 focus-visible:!outline-primary"
                        >
                          <Linkedin aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} />
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </article>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

/** Empty cards that show the layout during development. They are never part of the published site. */
export function TeamCardsPreview() {
  return (
    <>
      <p className="mb-8 rounded-md bg-primary-soft px-5 py-4 text-primary-deep">
        Local preview only. Add your people in src/data/teamData.ts and these empty cards are replaced.
        Visitors to the published site do not see this section until then.
      </p>
      <ul className="team-cards" aria-label="Empty profile cards">
        {[1, 2, 3, 4].map((n) => (
          <li key={n}>
            <div className="team-card">
              <div className="flex h-full items-center justify-center pb-20 text-ink-subtle">
                <UserRound aria-hidden="true" className="h-20 w-20" strokeWidth={1} />
              </div>
              <div className="team-panel">
                <p className="type-heading">Name</p>
                <p className="mt-1 leading-snug">Job title</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
