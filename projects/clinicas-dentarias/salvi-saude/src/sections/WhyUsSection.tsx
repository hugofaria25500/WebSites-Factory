import { useTranslation } from 'react-i18next';
import { Section } from '@/components/Section';

const reasons = ['first', 'second', 'third'] as const;

/** Numbered reasons to choose the clinic. Facts only: the text comes from the brief. */
export function WhyUsSection() {
  const { t } = useTranslation('home');
  return (
    <Section id="why-us" title={t('why.title')} subtitle={t('why.subtitle')} isTinted>
      <ol className="grid gap-8 md:grid-cols-3">
        {reasons.map((id, index) => (
          <li key={id} className="space-y-3">
            <span className="text-5xl font-semibold text-primary tabular-nums" aria-hidden>
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="text-xl font-medium">{t(`why.items.${id}.title`)}</h3>
            <p className="text-base text-muted-foreground">{t(`why.items.${id}.text`)}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
