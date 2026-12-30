import type { PhotoKey } from './photos';

/**
 * PEOPLE: add the real team here and their profile cards appear on the Team page.
 *
 * 1. Save each photo in /public/images/team/, for example priya.webp: background removed
 *    (transparent), 800 x 1000 px (4:5), hair starting about a quarter of the way down and
 *    the body reaching the bottom edge.
 * 2. Add one entry per person, in the order they should appear:
 *
 *    { name: '...', role: '...', photo: '/images/team/....webp', focus: '...', linkedin: 'https://...' },
 *
 * `focus` (one short line about their work) and `linkedin` are optional.
 * Publish names and photos only with each person's agreement.
 */
export interface TeamMember {
  /** Shown under the photo. Leave out until confirmed. */
  name?: string;
  /** Shown on the photo when pointing at it, and always under it on touch screens. */
  role?: string;
  photo: string;
  focus?: string;
  linkedin?: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  // To complete a card: { photo: '...', name: 'Full name', role: 'Job title' }
  { photo: '/images/team/member-2.webp', role: 'Associate Software Developer' }, // black denim jacket
  { photo: '/images/team/member-3.webp', role: 'Associate Software Developer' }, // navy suit and tie
  { photo: '/images/team/member-8.webp', role: 'Associate Software Developer' }, // dark shirt, smiling
  { photo: '/images/team/member-10.webp', role: 'UI/UX Designer' }, // cream striped shirt
  { photo: '/images/team/member-6.webp', role: 'Cloud and DevOps Engineer' }, // glasses, speaking at a lectern
  { photo: '/images/team/member-7.webp', role: 'Associate Software Developer' }, // patterned shirt
  { photo: '/images/team/member-1.webp', role: 'Associate Software Developer' }, // maroon shirt (keep last)
];

/** WORK AREAS: what each team does, illustrated with stock photos of the work, not of staff. */
export interface TeamPanel {
  title: string;
  role: string;
  focus: string;
  photo: PhotoKey;
}

export interface TeamGroup {
  title: string;
  description: string;
  members: TeamPanel[];
}

export const TEAM_GROUPS: TeamGroup[] = [
  {
    title: 'Plan and design',
    description: 'Understands the problem and agrees the solution before it is built.',
    members: [
      { title: 'Consulting', role: 'Strategy and scope', focus: 'Compares the options and writes the plan you approve.', photo: 'consultingNotes' },
      { title: 'Process', role: 'Analysis and automation', focus: 'Maps how work moves today and what should change.', photo: 'processNotes' },
      { title: 'Design', role: 'Interfaces and usability', focus: 'Shapes screens people understand the first time.', photo: 'wireframeWall' },
      { title: 'Delivery', role: 'Planning and rollout', focus: 'Keeps scope, schedule and communication on track.', photo: 'processWhiteboard' },
    ],
  },
  {
    title: 'Build and operate',
    description: 'Develops the software, then keeps it secure and running.',
    members: [
      { title: 'Software', role: 'Web, mobile and APIs', focus: 'Builds and tests applications in reviewable stages.', photo: 'customCode' },
      { title: 'AI and data', role: 'Models, databases, reports', focus: 'Prepares the data, trains models and builds dashboards.', photo: 'analyticsScreen' },
      { title: 'Cloud', role: 'Hosting and releases', focus: 'Sets up environments, backups and release pipelines.', photo: 'datacenterEngineer' },
      { title: 'Security', role: 'Access and protection', focus: 'Reviews risks, permissions and incident plans.', photo: 'cyberLock' },
    ],
  },
];

export const TEAMWORK = [
  {
    title: 'One shared plan',
    text: 'Goals, screens, data and infrastructure are described in one place. Designers know what is technically possible, and developers know why a feature matters.',
  },
  {
    title: 'Early questions',
    text: 'Security, hosting and integration are discussed during planning and not in the week before launch, when changes are difficult.',
  },
  {
    title: 'Knowledge that stays',
    text: 'Decisions and technical details are documented, so support does not depend on the memory of one person.',
  },
];
