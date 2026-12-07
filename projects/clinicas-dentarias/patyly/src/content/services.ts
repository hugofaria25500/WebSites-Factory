import {
  StethoscopeIcon,
  SmileIcon,
  ActivityIcon,
  BabyIcon,
  GemIcon,
  PuzzleIcon,
  SmilePlusIcon,
  type LucideIcon,
} from 'lucide-react';
import type { ServiceId } from '@/config/services';

// Icons of the services (ids, slugs and categories: config/services.ts). Text lives in i18n:
// services:items.<id>. To add a service: config/services.ts, here, and services.json (both languages).
export const serviceIcons: Record<ServiceId, LucideIcon> = {
  generalDentistry: StethoscopeIcon,
  operativeDentistry: SmileIcon,
  endodontics: ActivityIcon,
  pediatricDentistry: BabyIcon,
  implantology: GemIcon,
  dentalProsthesis: PuzzleIcon,
  orthodontics: SmilePlusIcon,
};
