import {
  ActivityIcon,
  AppleIcon,
  AudioLinesIcon,
  BabyIcon,
  BrainIcon,
  Flower2Icon,
  FlaskConicalIcon,
  FootprintsIcon,
  GemIcon,
  HandIcon,
  HeartHandshakeIcon,
  HeartIcon,
  MessagesSquareIcon,
  SmileIcon,
  SmilePlusIcon,
  SparklesIcon,
  StethoscopeIcon,
  type LucideIcon,
} from 'lucide-react';
import type { ServiceId } from '@/config/services';

// Icons of the services (ids, slugs and categories: config/services.ts). Text lives in i18n:
// services:items.<id>. To add a service: config/services.ts, here, and services.json (both languages).
export const serviceIcons: Record<ServiceId, LucideIcon> = {
  generalPractice: StethoscopeIcon,
  internalMedicine: ActivityIcon,
  geriatrics: HeartHandshakeIcon,
  pediatrics: BabyIcon,
  gynecology: Flower2Icon,
  dermatology: SparklesIcon,
  psychiatry: BrainIcon,
  dentalMedicine: SmileIcon,
  orthodontics: SmilePlusIcon,
  implantology: GemIcon,
  psychology: MessagesSquareIcon,
  childbirthPrep: HeartIcon,
  speechTherapy: AudioLinesIcon,
  podiatry: FootprintsIcon,
  dietetics: AppleIcon,
  massage: HandIcon,
  clinicalAnalyses: FlaskConicalIcon,
};
