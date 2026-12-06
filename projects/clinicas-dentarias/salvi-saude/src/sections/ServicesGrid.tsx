import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { services } from '@/content/services';

/** Grid of service cards. Used on the home page (preview) and the services page. */
export function ServicesGrid() {
  const { t } = useTranslation('services');
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {services.map(({ id, icon: Icon }) => (
        <li key={id}>
          <Card className="h-full">
            <CardHeader>
              <Icon className="size-8 text-primary" aria-hidden />
              <CardTitle className="pt-2 text-lg">
                <h3>{t(`items.${id}.title`)}</h3>
              </CardTitle>
            </CardHeader>
            <CardContent className="text-base text-muted-foreground">
              {t(`items.${id}.description`)}
            </CardContent>
          </Card>
        </li>
      ))}
    </ul>
  );
}
