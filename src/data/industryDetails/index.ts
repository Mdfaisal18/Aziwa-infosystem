import { education } from './education';
import { financial } from './financial';
import { healthcare } from './healthcare';
import { manufacturing } from './manufacturing';
import { nonprofit } from './nonprofit';
import { professional } from './professional';
import { retail } from './retail';
import { transportation } from './transportation';
import type { IndustryDetail } from './types';

export type { IndustryDetail } from './types';

/** One entry per sector in industries.ts, by id. The id is also the last part of the address. */
export const INDUSTRY_DETAILS: Record<string, IndustryDetail> = {
  healthcare,
  education,
  'transportation-logistics': transportation,
  manufacturing,
  'financial-services': financial,
  'retail-ecommerce': retail,
  'non-profit': nonprofit,
  'professional-services': professional,
};
