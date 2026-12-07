import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import mark from '@/assets/mark.png';
import markLight from '@/assets/mark-light.png';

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
        width={600}
        height={374}
        className="h-9 w-auto sm:h-11"
      />
      <span className="flex flex-col leading-tight">
        <span className="text-lg font-semibold tracking-tight">{t('brand.name')}</span>
        <span className="hidden text-xs sm:block">{t('brand.tagline')}</span>
      </span>
    </Link>
  );
}
