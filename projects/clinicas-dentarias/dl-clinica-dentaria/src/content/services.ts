import { GemIcon, ScissorsIcon, SmilePlusIcon, PuzzleIcon, type LucideIcon } from 'lucide-react';
import type { ServiceId } from '@/config/services';

// Icons of the services (ids, slugs and categories: config/services.ts). Text lives in i18n:
// services:items.<id>. To add a service: config/services.ts, here, and services.json (both languages).
export const serviceIcons: Record<ServiceId, LucideIcon> = {
  implantology: GemIcon,
  oralSurgery: ScissorsIcon,
  orthodontics: SmilePlusIcon,
  dentalProsthesis: PuzzleIcon,
};
