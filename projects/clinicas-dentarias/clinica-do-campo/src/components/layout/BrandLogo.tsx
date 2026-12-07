import { Link } from 'react-router';
import logoDark from '@/assets/logo.png';
import { site } from '@/config/site';

type BrandLogoProps = {
  onClick?: () => void;
};

/** The clinic's logo (symbol and name), linking home. */
export function BrandLogo({ onClick }: BrandLogoProps) {
  return (
    <Link to="/" onClick={onClick} className="flex shrink-0 items-center">
      <img
        src={logoDark}
        alt={site.name}
        width={1167}
        height={160}
        className="h-6 w-auto sm:h-8 lg:h-11"
      />
    </Link>
  );
}
