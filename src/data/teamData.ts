import type { PhotoKey } from './photos';

/**
 * PEOPLE: add the real team here and their profile cards appear on the Team page.
 *
 * 1. Save each photo in /public/images/team/, for example priya.webp. Portrait format,
 *    800 x 1000 px (4:5), with the face in the upper half and clear of the bottom third.
 * 2. Add one entry per person, in the order they should appear:
 *
 *    { name: '...', role: '...', photo: '/images/team/....webp', focus: '...', linkedin: 'https://...' },
 *
 * `focus` (one short line about their work) and `linkedin` are optional.
 * Publish names and photos only with each person's agreement.
 */
export interface TeamMember {
  name: string;
  role: string;
  photo: string;
  focus?: string;
  linkedin?: string;
}

export const TEAM_MEMBERS: TeamMember[] = [];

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
