import {
  SmileIcon,
  ActivityIcon,
  BabyIcon,
  ScissorsIcon,
  GemIcon,
  SmilePlusIcon,
  ScanIcon,
  TestTubeIcon,
  SyringeIcon,
  SparklesIcon,
  type LucideIcon,
} from 'lucide-react';
import type { ServiceId } from '@/config/services';

// Icons of the services (ids, slugs and categories: config/services.ts). Text lives in i18n:
// services:items.<id>. To add a service: config/services.ts, here, and services.json (both languages).
export const serviceIcons: Record<ServiceId, LucideIcon> = {
  operativeDentistry: SmileIcon,
  endodontics: ActivityIcon,
  pediatricDentistry: BabyIcon,
  oralSurgery: ScissorsIcon,
  implantology: GemIcon,
  orthodontics: SmilePlusIcon,
  panoramicXray: ScanIcon,
  clinicalTests: TestTubeIcon,
  hyaluronicAcid: SyringeIcon,
  botulinumToxin: SparklesIcon,
};
