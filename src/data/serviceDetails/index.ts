import { ai } from './ai';
import { automation } from './automation';
import { cloud } from './cloud';
import { consulting } from './consulting';
import { security } from './security';
import { software } from './software';
import type { ServiceDetail } from './types';

export type { ServiceDetail } from './types';

/** One entry per service in services.ts, by slug. */
export const SERVICE_DETAILS: Record<string, ServiceDetail> = {
  'artificial-intelligence': ai,
  'cloud-computing': cloud,
  cybersecurity: security,
  'software-development': software,
  'business-process-automation': automation,
  'it-consulting-digital-transformation': consulting,
};
