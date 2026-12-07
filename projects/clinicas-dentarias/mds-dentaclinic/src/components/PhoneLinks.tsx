import { PhoneIcon } from 'lucide-react';
import { site } from '@/config/site';
import { telUrl } from '@/lib/contact-links';
import { cn } from '@/lib/utils';

type PhoneLinksProps = {
  /** Show one phone icon, centred beside the numbers. */
  hasIcon?: boolean;
  className?: string;
  linkClassName?: string;
};

/** The landline and, when there is one, the mobile number, one under the other. */
export function PhoneLinks({ hasIcon = false, className, linkClassName }: PhoneLinksProps) {
  const { phone, mobile } = site.contact;
  const numbers = mobile ? [phone, mobile] : [phone];
  return (
    <span className={cn('flex items-center gap-2', className)}>
      {hasIcon && <PhoneIcon className="size-4 shrink-0" aria-hidden />}
      <span className="flex flex-col tabular-nums">
        {numbers.map((number) => (
          <a key={number} href={telUrl(number)} className={linkClassName}>
            {number}
          </a>
        ))}
      </span>
    </span>
  );
}
