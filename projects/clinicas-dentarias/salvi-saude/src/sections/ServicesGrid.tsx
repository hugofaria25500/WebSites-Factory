import { ArrowRightIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { servicePath } from '@/config/services';
import { services } from '@/content/services';

/** Grid of service cards, each linking to its own page. Used on the home and services pages. */
export function ServicesGrid() {
  const { t } = useTranslation('services');
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {services.map(({ id, icon: Icon }) => (
        <li key={id}>
          <Link to={servicePath(id)} className="group block h-full rounded-lg">
            <Card className="h-full transition-shadow group-hover:shadow-lg">
              <CardHeader>
                <span className="flex size-12 items-center justify-center rounded-md bg-accent text-primary">
                  <Icon className="size-6" aria-hidden />
                </span>
                <CardTitle className="pt-2 text-lg">
                  <h3>{t(`items.${id}.title`)}</h3>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-base text-muted-foreground">
                <p>{t(`items.${id}.description`)}</p>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-primary">
                  {t('learnMore')}
                  <ArrowRightIcon
                    className="size-4 transition-transform group-hover:translate-x-1"
                    aria-hidden
                  />
                </span>
              </CardContent>
            </Card>
          </Link>
        </li>
      ))}
    </ul>
  );
}
