import { ExternalLinkIcon, QuoteIcon, StarIcon, UserIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Reveal } from '@/components/Reveal';
import { Section } from '@/components/Section';
import { Button } from '@/components/ui/button';
import { site } from '@/config/site';
import { reviews } from '@/content/reviews';
import { cn } from '@/lib/utils';

const STAR_COUNT = 5;
const DELAYS = ['', 'motion-safe:delay-150', 'motion-safe:delay-300'];

function Stars({ rating }: { rating: number }) {
  const { t } = useTranslation('home');
  return (
    <span role="img" aria-label={t('reviews.rating', { rating })} className="flex gap-1">
      {Array.from({ length: STAR_COUNT }, (_, index) => (
        <StarIcon
          key={index}
          aria-hidden
          className={cn('size-5', index < rating ? 'fill-star text-star' : 'text-border')}
        />
      ))}
    </span>
  );
}

/** Google reviews as cards, with the overall rating on top when the site config has it. */
export function ReviewsSection() {
  const { t } = useTranslation('home');
  const google = site.googleReviews;
  if (reviews.length === 0) return null;
  return (
    <Section id="reviews" title={t('reviews.title')} subtitle={t('reviews.subtitle')} isTinted>
      {google && (
        <div className="flex flex-wrap items-center justify-center gap-4 text-center">
          <p className="text-5xl font-semibold tracking-tight text-primary tabular-nums">
            {google.rating.toLocaleString('pt-PT')}
          </p>
          <div className="space-y-1">
            <Stars rating={Math.round(google.rating)} />
            <p className="text-sm text-muted-foreground">
              {t('reviews.count', { count: google.count })}
            </p>
          </div>
          <Button asChild variant="outline">
            <a href={google.url} target="_blank" rel="noopener noreferrer">
              {t('reviews.seeAll')}
              <ExternalLinkIcon aria-hidden />
            </a>
          </Button>
        </div>
      )}
      <ul className="grid gap-6 md:grid-cols-3">
        {reviews.map(({ id, rating }, index) => (
          <li key={id}>
            <Reveal className={DELAYS[index % DELAYS.length]}>
              <figure className="group relative flex h-full flex-col gap-5 overflow-hidden rounded-2xl border bg-card p-7 shadow-sm transition-all duration-300 hover:border-primary hover:shadow-xl motion-safe:hover:-translate-y-2">
                <QuoteIcon
                  aria-hidden
                  className="absolute top-5 right-5 size-12 text-accent transition-colors duration-300 group-hover:text-primary/15"
                />
                <Stars rating={rating} />
                <blockquote className="relative text-base text-pretty">
                  {t(`reviews.items.${id}.quote`)}
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-3 border-t pt-5">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <UserIcon className="size-5" aria-hidden />
                  </span>
                  <span className="flex flex-col">
                    <span className="font-medium">{t(`reviews.items.${id}.author`)}</span>
                    <span className="text-sm text-muted-foreground">
                      {t(`reviews.items.${id}.when`)}
                    </span>
                  </span>
                  <span className="ml-auto rounded-full bg-accent px-3 py-1 text-xs font-medium text-primary">
                    {t('reviews.source')}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
