import { PhoneIcon, SmartphoneIcon } from 'lucide-react';
import { site } from '@/config/site';
import { telUrl } from '@/lib/contact-links';
import { cn } from '@/lib/utils';

type PhoneLinksProps = {
  /** Show a phone / mobile icon before each number. */
  hasIcons?: boolean;
  className?: string;
  linkClassName?: string;
};

/** The landline and, when there is one, the mobile number, one under the other. */
export function PhoneLinks({ hasIcons = false, className, linkClassName }: PhoneLinksProps) {
  const { phone, mobile } = site.contact;
  const numbers = [
    { number: phone, Icon: PhoneIcon },
    ...(mobile ? [{ number: mobile, Icon: SmartphoneIcon }] : []),
  ];
  return (
    <span className={cn('flex flex-col', className)}>
      {numbers.map(({ number, Icon }) => (
        <a
          key={number}
          href={telUrl(number)}
          className={cn('flex items-center gap-2', linkClassName)}
        >
          {hasIcons && <Icon className="size-4 shrink-0" aria-hidden />}
          {number}
        </a>
      ))}
    </span>
  );
}
