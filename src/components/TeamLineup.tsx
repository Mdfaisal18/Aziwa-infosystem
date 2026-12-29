import { useState } from 'react';
import { PHOTOS } from '../data/photos';
import { TeamPanel } from '../data/teamData';

/** A row of teams. Point at, focus or tap one and its panel widens to show what it does. */
export function TeamLineup({ members, initial = 0 }: { members: TeamPanel[]; initial?: number }) {
  const [active, setActive] = useState(Math.min(initial, members.length - 1));

  return (
    <ul className="lineup">
      {members.map((member, i) => {
        const on = i === active;
        const { file } = PHOTOS[member.photo];
        return (
          <li key={member.title} data-active={on}>
            <button
              type="button"
              aria-expanded={on}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              className="flex h-full w-full flex-col overflow-hidden rounded-lg bg-surface text-left focus-visible:relative focus-visible:z-10"
            >
              <span className="relative block min-h-0 w-full flex-1 overflow-hidden">
                {/* Fixed-size photo: the panel reveals more of it, nothing is re-laid out. */}
                <img
                  src={`/images/${file}-800.webp`}
                  alt=""
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className={`absolute left-1/2 top-1/2 h-[340px] w-full max-w-none -translate-x-1/2 -translate-y-1/2 object-cover transition-[filter] duration-500 md:h-full md:w-[640px] ${
                    on ? '' : 'brightness-75 saturate-50'
                  }`}
                />
              </span>
              <span
                className={`relative block w-full shrink-0 px-5 py-4 transition-colors duration-300 md:h-[148px] md:py-5 ${
                  on ? 'bg-primary text-white' : 'bg-surface text-ink'
                }`}
              >
                <span className="type-heading block break-words">{member.title}</span>
                <span className={`mt-1 block text-base leading-snug ${on ? 'text-white' : 'text-ink-muted'}`}>
                  {member.role}
                </span>
                {on && (
                  <span className="swap-in mt-2 block text-[15px] leading-snug text-white/85 lg:min-w-[300px]">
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
