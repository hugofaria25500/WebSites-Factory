import { HeartHandshakeIcon, RefreshCwIcon, StethoscopeIcon, type LucideIcon } from 'lucide-react';

// Structure of the services (order, icon). Their text lives in i18n: services:items.<id>.
// To add a service: add it here and add `items.<id>` to services.json in every language.
export const services = [
  { id: 'consultation', icon: StethoscopeIcon },
  { id: 'treatment', icon: HeartHandshakeIcon },
  { id: 'followUp', icon: RefreshCwIcon },
] as const satisfies readonly { id: string; icon: LucideIcon }[];
