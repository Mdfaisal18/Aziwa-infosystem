import type { ReactNode } from 'react';
import { Linkedin } from 'lucide-react';
import type { TeamMember } from '../data/teamData';

/**
 * The team as cut-out portraits, all on the same full-size backdrop. The page intro takes the
 * first one or two places, whichever fills the rows evenly. Pointing at a photo shows the role.
 */
export function TeamCards({ members, intro }: { members: TeamMember[]; intro: ReactNode }) {
  return (
    <div
      className={`team-wall ${members.length % 2 ? 'team-wall-odd' : ''} ${members.length % 4 === 3 ? 'team-wall-narrow-intro' : ''}`}
    >
      <div className="team-intro">{intro}</div>
      <ul className="contents" role="list" aria-label="Team members">
        {members.map((member, i) => (
          <li key={member.photo} className="team-person">
            <div className="team-photo" tabIndex={member.role ? 0 : undefined}>
              <div className="team-figure">
                <img
                  src={member.photo}
                  alt={member.name ? `Portrait of ${member.name}` : 'Aziwa Infosystems team member'}
                  width={800}
                  height={1000}
                  loading={i < 3 ? 'eager' : 'lazy'}
                  decoding="async"
                />
              </div>
              {member.role && (
                <p className="team-role">
                  <span>{member.role}</span>
                </p>
              )}
            </div>
            {member.name && (
              <div className="flex items-start justify-between gap-3 pr-3 pt-4">
                <div className="min-w-0">
                  <h2 className="type-heading break-words" translate="no">
                    {member.name}
                  </h2>
                  {member.focus && <p className="mt-2 text-[15px] leading-snug text-ink-muted">{member.focus}</p>}
                </div>
                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on LinkedIn (opens in a new tab)`}
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-surface text-primary transition-colors hover:bg-primary hover:text-white"
                  >
                    <Linkedin aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} />
                  </a>
                )}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
