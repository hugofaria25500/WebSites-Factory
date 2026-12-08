import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import mark from '@/assets/mark.png';
import { cn } from '@/lib/utils';

type BrandLogoProps = {
  onClick?: () => void;
  /** On dark backgrounds the black disc gets a light ring. */
  tone?: 'default' | 'onDark';
};

/** The clinic's symbol and name, linking home. */
export function BrandLogo({ onClick, tone = 'default' }: BrandLogoProps) {
  const { t } = useTranslation();
  return (
    <Link to="/" onClick={onClick} className="flex min-w-0 items-center gap-2 sm:shrink-0 sm:gap-3">
      <img
        src={mark}
        alt=""
        width={400}
        height={400}
        className={cn(
          'size-10 rounded-full sm:size-12',
          tone === 'onDark' && 'ring-2 ring-highlight',
        )}
      />
      <span className="flex flex-col leading-tight">
        <span className="text-xs tracking-tighter whitespace-nowrap sm:tracking-normal">
          {t('brand.tagline')}
        </span>
        <span className="text-sm font-semibold tracking-tight sm:text-lg">{t('brand.name')}</span>
      </span>
    </Link>
  );
}
