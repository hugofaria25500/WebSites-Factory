import { MessageCircleIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { site } from '@/config/site';
import { whatsappUrl } from '@/lib/contact-links';

/** Floating WhatsApp button, always within reach on mobile. Hidden if there is no WhatsApp. */
export function WhatsAppButton() {
  const { t } = useTranslation();
  if (!site.contact.whatsapp) return null;
  return (
    <a
      href={whatsappUrl(site.contact.whatsapp, t('contact.whatsappMessage'))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('contact.whatsappFloating')}
      className="fixed right-4 bottom-4 z-40 inline-flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none motion-safe:hover:scale-105"
    >
      <MessageCircleIcon className="size-6" aria-hidden />
    </a>
  );
}
