import { screen } from '@testing-library/react';
import { site } from '@/config/site';
import { renderWithRouter } from '@/test/render';
import { PhoneLinks } from './PhoneLinks';

describe('PhoneLinks', () => {
  it('links both the landline and the mobile number', () => {
    renderWithRouter(<PhoneLinks />);

    const landline = screen.getByRole('link', { name: site.contact.phone });
    const mobile = screen.getByRole('link', { name: site.contact.mobile });

    expect(landline).toHaveAttribute('href', `tel:${site.contact.phone.replaceAll(' ', '')}`);
    expect(mobile).toHaveAttribute('href', `tel:${site.contact.mobile?.replaceAll(' ', '')}`);
  });
});
