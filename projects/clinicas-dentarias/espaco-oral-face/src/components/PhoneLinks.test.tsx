import { screen } from '@testing-library/react';
import { afterEach } from 'vitest';
import { site } from '@/config/site';
import { renderWithRouter } from '@/test/render';
import { PhoneLinks } from './PhoneLinks';

const configuredContact = site.contact;

describe('PhoneLinks', () => {
  afterEach(() => {
    site.contact = configuredContact;
  });

  it('links both the landline and the mobile number', () => {
    site.contact = { ...configuredContact, mobile: '+351 900 000 000' };

    renderWithRouter(<PhoneLinks />);

    const landline = screen.getByRole('link', { name: site.contact.phone });
    const mobile = screen.getByRole('link', { name: '+351 900 000 000' });
    expect(landline).toHaveAttribute('href', `tel:${site.contact.phone.replaceAll(' ', '')}`);
    expect(mobile).toHaveAttribute('href', 'tel:+351900000000');
  });
});
