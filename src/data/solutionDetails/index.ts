import { ai } from './ai';
import { automation } from './automation';
import { cloud } from './cloud';
import { custom } from './custom';
import { digital } from './digital';
import { enterprise } from './enterprise';
import { integration } from './integration';
import { secure } from './secure';
import type { SolutionDetail } from './types';

export type { SolutionDetail } from './types';

/** One entry per solution in solutions.ts, by id. The id is also the last part of the address. */
export const SOLUTION_DETAILS: Record<string, SolutionDetail> = {
  'ai-powered-business-solutions': ai,
  'cloud-transformation': cloud,
  'enterprise-technology': enterprise,
  'digital-transformation': digital,
  'business-process-automation': automation,
  'custom-application-solutions': custom,
  'secure-digital-infrastructure': secure,
  'system-integration': integration,
};
