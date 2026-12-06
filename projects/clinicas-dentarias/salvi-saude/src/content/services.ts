import { HeartHandshakeIcon, RefreshCwIcon, StethoscopeIcon, type LucideIcon } from 'lucide-react';
import type { ServiceId } from '@/config/services';

// Icons of the services (ids and slugs: config/services.ts). Text lives in i18n: services:items.<id>.
// To add a service: add it to config/services.ts, here, and `items.<id>` in services.json (both languages).
export const services: readonly { id: ServiceId; icon: LucideIcon }[] = [
  { id: 'consultation', icon: StethoscopeIcon },
  { id: 'treatment', icon: HeartHandshakeIcon },
  { id: 'followUp', icon: RefreshCwIcon },
];
