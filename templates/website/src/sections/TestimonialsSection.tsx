import { useTranslation } from 'react-i18next';
import { Section } from '@/components/Section';
import { testimonialIds } from '@/content/testimonials';

export function TestimonialsSection() {
  const { t } = useTranslation('home');
  if (testimonialIds.length === 0) return null;
  return (
    <Section id="testimonials" title={t('testimonials.title')}>
      <ul className="grid gap-6 md:grid-cols-3">
        {testimonialIds.map((id) => (
          <li key={id}>
            <figure className="h-full space-y-4 rounded-lg border bg-card p-6">
              <blockquote className="text-base">“{t(`testimonials.items.${id}.quote`)}”</blockquote>
              <figcaption className="text-sm font-medium text-muted-foreground">
                {t(`testimonials.items.${id}.author`)}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}
