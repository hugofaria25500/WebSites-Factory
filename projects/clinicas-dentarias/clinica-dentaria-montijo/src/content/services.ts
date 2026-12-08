import {
  AnchorIcon,
  PuzzleIcon,
  ActivityIcon,
  SproutIcon,
  ScissorsIcon,
  BabyIcon,
  MoveHorizontalIcon,
  SparklesIcon,
  type LucideIcon,
} from 'lucide-react';
import type { ServiceId } from '@/config/services';

// Icons of the services (ids, slugs and categories: config/services.ts). Text lives in i18n:
// services:items.<id>. To add a service: config/services.ts, here, and services.json (both languages).
export const serviceIcons: Record<ServiceId, LucideIcon> = {
  implantology: AnchorIcon,
  prosthodontics: PuzzleIcon,
  endodontics: ActivityIcon,
  periodontology: SproutIcon,
  oralSurgery: ScissorsIcon,
  paediatricDentistry: BabyIcon,
  orthodontics: MoveHorizontalIcon,
  aestheticDentistry: SparklesIcon,
};
