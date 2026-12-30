/** "DevOps and CI/CD implementation" becomes "devops-and-ci-cd-implementation". */
export const anchor = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
