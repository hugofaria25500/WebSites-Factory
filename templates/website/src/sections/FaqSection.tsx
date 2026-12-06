import { ChevronDownIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Section } from '@/components/Section';
import { faqIds } from '@/content/faq';

/** Frequently asked questions. Native <details>: accessible and works without JavaScript. */
export function FaqSection() {
  const { t } = useTranslation('home');
  return (
    <Section id="faq" title={t('faq.title')} isTinted>
      <div className="mx-auto max-w-3xl divide-y rounded-lg border bg-card">
        {faqIds.map((id) => (
          <details key={id} className="group p-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
              {t(`faq.items.${id}.question`)}
              <ChevronDownIcon
                className="size-5 shrink-0 transition-transform group-open:rotate-180"
                aria-hidden
              />
            </summary>
            <p className="pt-3 text-muted-foreground">{t(`faq.items.${id}.answer`)}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
