import { useState } from 'react';
import { TeamMember } from '../data/teamData';
import { DotPortrait } from './DotPortrait';

/**
 * A row of people shown as data. Point at, focus or tap one and the portrait
 * widens and resolves into the photograph.
 */
export function TeamLineup({ members, initial = 0 }: { members: TeamMember[]; initial?: number }) {
  const [active, setActive] = useState(Math.min(initial, members.length - 1));

  return (
    <ul className="lineup">
      {members.map((member, i) => {
        const on = i === active;
        return (
          <li key={`${member.role}-${i}`} data-active={on}>
            <button
              type="button"
              aria-expanded={on}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              className="flex h-full w-full flex-col overflow-hidden rounded-lg bg-surface text-left focus-visible:relative focus-visible:z-10"
            >
              <span className="relative block min-h-0 w-full flex-1 overflow-hidden">
                {/* Fixed-size stage: the slat reveals more of it, nothing is re-laid out. */}
                <span
                  className={`absolute inset-x-0 top-0 block h-[400px] transition-transform duration-500 md:left-1/2 md:right-auto md:h-full md:w-[640px] md:-translate-x-1/2 md:translate-y-0 ${
                    on ? '' : '-translate-y-[110px]'
                  }`}
                >
                  <DotPortrait src={member.photo} resolved={on} />
                </span>
              </span>
              <span
                className={`relative block w-full shrink-0 px-5 py-4 transition-colors duration-300 md:h-[148px] md:py-5 ${
                  on ? 'bg-primary text-white' : 'bg-surface text-ink'
                }`}
              >
                <span className="type-heading block break-words" translate="no">
                  {member.name}
                </span>
                <span className={`mt-1 block text-base leading-snug ${on ? 'text-white' : 'text-ink-muted'}`}>
                  {member.role}
                </span>
                {on && (
                  <span className="swap-in mt-2 block text-[15px] leading-snug text-white/85 md:min-w-[300px]">
                    {member.focus}
                  </span>
                )}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
