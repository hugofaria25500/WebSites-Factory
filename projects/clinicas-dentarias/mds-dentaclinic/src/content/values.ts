import { HandshakeIcon, ShieldCheckIcon, SparklesIcon, type LucideIcon } from 'lucide-react';

// "How we work" on the About page. Text lives in i18n: about:values.items.<id>.
export const values = [
  { id: 'care', icon: HandshakeIcon },
  { id: 'quality', icon: SparklesIcon },
  { id: 'trust', icon: ShieldCheckIcon },
] as const satisfies readonly { id: string; icon: LucideIcon }[];
