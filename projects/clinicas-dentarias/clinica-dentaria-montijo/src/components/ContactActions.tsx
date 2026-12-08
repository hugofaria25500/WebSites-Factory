import { MailIcon, MessageCircleIcon, PhoneIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { site } from '@/config/site';
import { mailtoUrl, telUrl, whatsappUrl } from '@/lib/contact-links';
import { cn } from '@/lib/utils';

type ContactActionsProps = {
  /** `onBrand` for use on a `bg-primary` background. */
  tone?: 'default' | 'onBrand';
  className?: string;
};

/** The site's calls to action: call, WhatsApp and email (no forms, see ADR 0007). */
export function ContactActions({ tone = 'default', className }: ContactActionsProps) {
  const { t } = useTranslation();
  const mainVariant = tone === 'onBrand' ? 'secondary' : 'default';
  const otherVariant = tone === 'onBrand' ? 'secondary' : 'outline';
  return (
    <div className={cn('flex flex-wrap gap-3', className)}>
      <Button asChild size="lg" variant={mainVariant}>
        <a href={telUrl(site.contact.phone)}>
          <PhoneIcon aria-hidden />
          {t('contact.call')}
        </a>
      </Button>
      {site.contact.whatsapp && (
        <Button asChild size="lg" variant={otherVariant}>
          <a
            href={whatsappUrl(site.contact.whatsapp, t('contact.whatsappMessage'))}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircleIcon aria-hidden />
            {t('contact.whatsapp')}
          </a>
        </Button>
      )}
      {site.contact.email && (
        <Button asChild size="lg" variant={otherVariant}>
          <a href={mailtoUrl(site.contact.email, t('contact.emailSubject'))}>
            <MailIcon aria-hidden />
            {t('contact.email')}
          </a>
        </Button>
      )}
    </div>
  );
}
