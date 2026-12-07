import { ArrowRightIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { pathOf } from '@/config/pages';
import {
  type ServiceCategory,
  type ServiceId,
  serviceConfigs,
  servicePath,
} from '@/config/services';
import { serviceIcons } from '@/content/services';
import { cn } from '@/lib/utils';

type ServicesGridProps = {
  /** Only the services of one category. Default: all. */
  category?: ServiceCategory;
  /**
   * Short tiles (icon + name) for overviews: they link to the matching card on the services
   * page. Full cards also show the description and link to the service's own page.
   */
  isCompact?: boolean;
  /** Heading level of each card title, to keep the page outline in order. */
  headingAs?: 'h3' | 'h4';
};

/** Grid of service cards, each linking to its own page. Used on the home and services pages. */
export function ServicesGrid({ category, isCompact = false, headingAs = 'h3' }: ServicesGridProps) {
  const ids = serviceConfigs
    .filter((service) => !category || service.category === category)
    .map((service) => service.id);
  return (
    <ul
      className={cn(
        isCompact
          ? 'flex flex-wrap justify-center gap-4'
          : 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3',
      )}
    >
      {ids.map((id) => (
        <li
          key={id}
          id={slugOf(id)}
          className={cn(
            isCompact && 'w-full sm:w-48',
            'scroll-mt-28 rounded-xl transition-shadow duration-500 data-highlight:ring-4 data-highlight:ring-primary/40',
          )}
        >
          <ServiceCard id={id} isCompact={isCompact} headingAs={headingAs} />
        </li>
      ))}
    </ul>
  );
}

function slugOf(id: ServiceId): string {
  return serviceConfigs.find((service) => service.id === id)?.slug ?? id;
}

function ServiceCard({
  id,
  isCompact,
  headingAs: Heading,
}: {
  id: ServiceId;
  isCompact: boolean;
  headingAs: 'h3' | 'h4';
}) {
  const { t } = useTranslation('services');
  const Icon = serviceIcons[id];
  return (
    <Link
      to={isCompact ? `${pathOf('services')}#${slugOf(id)}` : servicePath(id)}
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-xl border bg-card',
        'transition-all duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground',
        'hover:shadow-xl motion-safe:hover:-translate-y-1',
        isCompact ? 'gap-3 p-5' : 'gap-4 p-6',
      )}
    >
      <span
        aria-hidden
        className="absolute -top-10 -right-10 size-32 rounded-full bg-accent transition-all duration-500 group-hover:bg-primary-foreground/10 motion-safe:group-hover:scale-150"
      />
      <span
        className={cn(
          'relative flex items-center justify-center rounded-lg bg-accent text-primary transition-all duration-300',
          'group-hover:bg-primary-foreground group-hover:text-primary motion-safe:group-hover:scale-110 motion-safe:group-hover:-rotate-6',
          isCompact ? 'size-11' : 'size-14',
        )}
      >
        <Icon className={isCompact ? 'size-5' : 'size-7'} aria-hidden />
      </span>
      <Heading className={cn('relative font-medium', isCompact ? 'text-base' : 'text-xl')}>
        {t(`items.${id}.title`)}
      </Heading>
      {!isCompact && (
        <p className="relative text-base text-muted-foreground transition-colors group-hover:text-primary-foreground/85">
          {t(`items.${id}.description`)}
        </p>
      )}
      <span className="relative mt-auto inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors group-hover:text-primary-foreground">
        {t('learnMore')}
        <ArrowRightIcon
          className="size-4 transition-transform motion-safe:group-hover:translate-x-1"
          aria-hidden
        />
      </span>
    </Link>
  );
}
