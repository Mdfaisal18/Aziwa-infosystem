/**
 * TEAM: replace the sample entries below with your real team.
 *
 * 1. Save each photo in /public/assets/team/ (portrait, about 900 x 1100 px,
 *    face centred in the upper half, plain light background works best).
 * 2. Set `photo` to '/assets/team/<file>.jpg' and fill in `name` and `role`.
 * 3. `focus` is one short line about what they look after.
 *
 * Add or remove people freely; 3 to 5 per group looks best.
 */
export interface TeamMember {
  name: string;
  role: string;
  focus: string;
  photo: string;
}

export interface TeamGroup {
  title: string;
  description: string;
  members: TeamMember[];
}

const sample = (n: number) => `/assets/team/placeholder-${n}.svg`;

export const TEAM_GROUPS: TeamGroup[] = [
  {
    title: 'Leadership',
    description: 'Sets direction and stays accountable for every engagement.',
    members: [
      { name: 'Full Name', role: 'Managing Director', focus: 'Company direction and client partnerships.', photo: sample(1) },
      { name: 'Full Name', role: 'Head of Technology', focus: 'Architecture, engineering standards and security.', photo: sample(2) },
      { name: 'Full Name', role: 'Head of Products', focus: 'Product roadmap, from first release to long-term support.', photo: sample(3) },
      { name: 'Full Name', role: 'Head of Delivery', focus: 'Planning, scope and on-time rollout.', photo: sample(4) },
    ],
  },
  {
    title: 'Product and engineering',
    description: 'Designs, builds and maintains the software you use.',
    members: [
      { name: 'Full Name', role: 'Lead Software Engineer', focus: 'Enterprise web applications and APIs.', photo: sample(5) },
      { name: 'Full Name', role: 'Mobile Developer', focus: 'Android and cross-platform field apps.', photo: sample(6) },
      { name: 'Full Name', role: 'Database Engineer', focus: 'Data modelling, migration and performance.', photo: sample(7) },
      { name: 'Full Name', role: 'UI/UX Designer', focus: 'Screens people understand the first time.', photo: sample(8) },
    ],
  },
];
