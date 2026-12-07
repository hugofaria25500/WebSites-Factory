import {
  ActivityIcon,
  ArrowDownUpIcon,
  BabyIcon,
  DumbbellIcon,
  GemIcon,
  PuzzleIcon,
  ShieldCheckIcon,
  SmileIcon,
  SmilePlusIcon,
  SparklesIcon,
  SproutIcon,
  type LucideIcon,
} from 'lucide-react';
import type { ServiceId } from '@/config/services';

// Icons of the services (ids, slugs and categories: config/services.ts). Text lives in i18n:
// services:items.<id>. To add a service: config/services.ts, here, and services.json (both languages).
export const serviceIcons: Record<ServiceId, LucideIcon> = {
  preventiveDentistry: ShieldCheckIcon,
  pediatricDentistry: BabyIcon,
  sportsDentistry: DumbbellIcon,
  operativeDentistry: SmileIcon,
  endodontics: ActivityIcon,
  periodontology: SproutIcon,
  occlusion: ArrowDownUpIcon,
  implantology: GemIcon,
  oralRehabilitation: PuzzleIcon,
  aesthetics: SparklesIcon,
  orthodontics: SmilePlusIcon,
};
