import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import mark from '@/assets/mark.svg';
import markLight from '@/assets/mark-light.svg';

type BrandLogoProps = {
  onClick?: () => void;
  /** Use the white symbol on dark backgrounds. */
  tone?: 'default' | 'onDark';
};

/** The clinic's symbol and name, linking home. */
export function BrandLogo({ onClick, tone = 'default' }: BrandLogoProps) {
  const { t } = useTranslation();
  return (
    <Link to="/" onClick={onClick} className="flex shrink-0 items-center gap-3">
      <img
        src={tone === 'onDark' ? markLight : mark}
        alt=""
        width={200}
        height={200}
        className="h-8 w-auto sm:h-11"
      />
      <span className="flex flex-col leading-tight">
        <span className="text-sm font-semibold tracking-tight sm:text-lg">{t('brand.name')}</span>
        <span className="hidden text-xs sm:block">{t('brand.tagline')}</span>
      </span>
    </Link>
  );
}
