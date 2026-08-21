import type { LocalLevel } from '../../types';
import { PROVINCE_1_LOCAL_LEVELS } from './province-1';
import { PROVINCE_2_LOCAL_LEVELS } from './province-2';
import { PROVINCE_3_LOCAL_LEVELS } from './province-3';
import { PROVINCE_4_LOCAL_LEVELS } from './province-4';
import { PROVINCE_5_LOCAL_LEVELS } from './province-5';
import { PROVINCE_6_LOCAL_LEVELS } from './province-6';
import { PROVINCE_7_LOCAL_LEVELS } from './province-7';

export const LOCAL_LEVELS: LocalLevel[] = [
  ...PROVINCE_1_LOCAL_LEVELS,
  ...PROVINCE_2_LOCAL_LEVELS,
  ...PROVINCE_3_LOCAL_LEVELS,
  ...PROVINCE_4_LOCAL_LEVELS,
  ...PROVINCE_5_LOCAL_LEVELS,
  ...PROVINCE_6_LOCAL_LEVELS,
  ...PROVINCE_7_LOCAL_LEVELS,
];

export {
  PROVINCE_1_LOCAL_LEVELS,
  PROVINCE_2_LOCAL_LEVELS,
  PROVINCE_3_LOCAL_LEVELS,
  PROVINCE_4_LOCAL_LEVELS,
  PROVINCE_5_LOCAL_LEVELS,
  PROVINCE_6_LOCAL_LEVELS,
  PROVINCE_7_LOCAL_LEVELS,
};
