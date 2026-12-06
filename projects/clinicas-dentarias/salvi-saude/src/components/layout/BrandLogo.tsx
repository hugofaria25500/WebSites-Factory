import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import logo from '@/assets/logo.png';
import { site } from '@/config/site';

type BrandLogoProps = {
  onClick?: () => void;
};

/** Logo mark + clinic name, linking home. */
export function BrandLogo({ onClick }: BrandLogoProps) {
  const { t } = useTranslation();
  return (
    <Link to="/" onClick={onClick} className="flex items-center gap-3">
      <img src={logo} alt="" width={165} height={157} className="size-10 object-contain" />
      <span className="flex flex-col leading-tight">
        <span className="text-lg font-semibold tracking-tight">{site.name}</span>
        <span className="hidden text-xs text-muted-foreground sm:block">{t('brand.tagline')}</span>
      </span>
    </Link>
  );
}
