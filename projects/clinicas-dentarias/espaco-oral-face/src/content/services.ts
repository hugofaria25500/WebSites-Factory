import {
  SmileIcon,
  SparklesIcon,
  AnchorIcon,
  MoveHorizontalIcon,
  ActivityIcon,
  BabyIcon,
  PuzzleIcon,
  ScanFaceIcon,
  ScanIcon,
  Rotate3dIcon,
  type LucideIcon,
} from 'lucide-react';
import type { ServiceId } from '@/config/services';

// Icons of the services (ids, slugs and categories: config/services.ts). Text lives in i18n:
// services:items.<id>. To add a service: config/services.ts, here, and services.json (both languages).
export const serviceIcons: Record<ServiceId, LucideIcon> = {
  operativeDentistry: SmileIcon,
  cosmeticDentistry: SparklesIcon,
  implantology: AnchorIcon,
  orthodontics: MoveHorizontalIcon,
  endodontics: ActivityIcon,
  paediatricDentistry: BabyIcon,
  prosthodontics: PuzzleIcon,
  facialHarmonization: ScanFaceIcon,
  imaging: ScanIcon,
  intraoralScan: Rotate3dIcon,
};
