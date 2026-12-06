import {
  BabyIcon,
  FlaskConicalIcon,
  HeartPulseIcon,
  SmileIcon,
  StethoscopeIcon,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { ContactActions } from '@/components/ContactActions';
import { servicePath } from '@/config/services';
import logo from '@/assets/logo.png';

/** First screen of the home page: who you are, what you offer and how to get in touch. */
export function HeroSection() {
  const { t } = useTranslation('home');
  const { t: tServices } = useTranslation('services');
  const floating = [
    {
      id: 'generalPractice',
      icon: StethoscopeIcon,
      position: 'top-0 left-0 motion-safe:animate-float',
    },
    {
      id: 'dentalMedicine',
      icon: SmileIcon,
      position: 'top-24 right-0 motion-safe:animate-float-slow',
    },
    {
      id: 'pediatrics',
      icon: BabyIcon,
      position: 'bottom-24 left-2 motion-safe:animate-float-slow',
    },
    {
      id: 'clinicalAnalyses',
      icon: FlaskConicalIcon,
      position: 'right-6 bottom-4 motion-safe:animate-float',
    },
  ] as const;
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-accent via-background to-accent">
      <div
        aria-hidden
        className="absolute -top-32 -right-24 size-96 rounded-full bg-primary/15 blur-3xl motion-safe:animate-drift"
      />
      <div
        aria-hidden
        className="absolute -bottom-40 -left-24 size-80 rounded-full bg-highlight/10 blur-3xl motion-safe:animate-drift"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 md:grid-cols-2 md:px-6 md:py-28">
        <div className="space-y-6">
          <p className="inline-flex items-center gap-2 rounded-full border bg-card/80 px-4 py-1.5 text-sm font-medium text-primary shadow-sm backdrop-blur">
            <HeartPulseIcon className="size-4 text-highlight" aria-hidden />
            {t('hero.eyebrow')}
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-balance md:text-6xl">
            {t('hero.title')}
          </h1>
          <p className="max-w-xl text-lg text-muted-foreground md:text-xl">{t('hero.subtitle')}</p>
          <ContactActions />
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-md">
          <div className="absolute inset-8 rounded-full border border-primary/20" aria-hidden />
          <div className="absolute inset-16 rounded-full border border-primary/10" aria-hidden />
          <div className="absolute inset-1/4 flex items-center justify-center rounded-2xl bg-card p-6 shadow-xl ring-1 ring-border">
            <img src={logo} alt="" width={165} height={157} className="size-full object-contain" />
          </div>
          {floating.map(({ id, icon: Icon, position }) => (
            <Link
              key={id}
              to={servicePath(id)}
              className={`absolute flex items-center gap-2 rounded-full bg-card/90 px-4 py-2 text-sm font-medium shadow-lg ring-1 ring-border backdrop-blur transition-colors hover:bg-primary hover:text-primary-foreground ${position}`}
            >
              <Icon className="size-4 text-primary" aria-hidden />
              {tServices(`items.${id}.title`)}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
