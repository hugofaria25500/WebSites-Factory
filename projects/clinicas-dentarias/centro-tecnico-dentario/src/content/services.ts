import {
  StethoscopeIcon,
  SparklesIcon,
  SmileIcon,
  ActivityIcon,
  SproutIcon,
  ScissorsIcon,
  PuzzleIcon,
  TestTubeIcon,
  HeartPulseIcon,
  PersonStandingIcon,
  BrainIcon,
  type LucideIcon,
} from 'lucide-react';
import type { ServiceId } from '@/config/services';

// Icons of the services (ids, slugs and categories: config/services.ts). Text lives in i18n:
// services:items.<id>. To add a service: config/services.ts, here, and services.json (both languages).
export const serviceIcons: Record<ServiceId, LucideIcon> = {
  generalDentistry: StethoscopeIcon,
  hygiene: SparklesIcon,
  operativeDentistry: SmileIcon,
  endodontics: ActivityIcon,
  periodontology: SproutIcon,
  oralSurgery: ScissorsIcon,
  dentalProsthesis: PuzzleIcon,
  clinicalTests: TestTubeIcon,
  electrocardiogram: HeartPulseIcon,
  physiotherapy: PersonStandingIcon,
  psychology: BrainIcon,
};
