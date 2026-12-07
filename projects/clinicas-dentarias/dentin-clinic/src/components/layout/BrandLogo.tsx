import { Link } from 'react-router';
import logoDark from '@/assets/logo-dark.png';
import logoLight from '@/assets/logo-light.png';
import { site } from '@/config/site';

type BrandLogoProps = {
  onClick?: () => void;
  /** Use the white logo on dark backgrounds. */
  tone?: 'default' | 'onDark';
};

/** The clinic's logo (symbol and name), linking home. */
export function BrandLogo({ onClick, tone = 'default' }: BrandLogoProps) {
  return (
    <Link to="/" onClick={onClick} className="flex shrink-0 items-center">
      <img
        src={tone === 'onDark' ? logoLight : logoDark}
        alt={site.name}
        width={690}
        height={175}
        className="h-8 w-auto sm:h-11"
      />
    </Link>
  );
}
