import { screen } from '@testing-library/react';
import { site } from '@/config/site';
import { renderWithRouter } from '@/test/render';
import { ContactActions } from './ContactActions';

describe('ContactActions', () => {
  it('offers phone and WhatsApp, and email only when there is an address', () => {
    renderWithRouter(<ContactActions />);

    expect(screen.getByRole('link', { name: 'Call' })).toHaveAttribute(
      'href',
      `tel:${site.contact.phone.replaceAll(' ', '')}`,
    );
    expect(screen.getByRole('link', { name: 'WhatsApp' })).toHaveAttribute(
      'href',
      expect.stringContaining(`https://wa.me/${site.contact.whatsapp}?text=`),
    );
    expect(screen.queryByRole('link', { name: 'Email' }) !== null).toBe(
      Boolean(site.contact.email),
    );
  });

  it('opens WhatsApp in a new tab without leaking the opener', () => {
    renderWithRouter(<ContactActions />);

    const whatsapp = screen.getByRole('link', { name: 'WhatsApp' });
    expect(whatsapp).toHaveAttribute('target', '_blank');
    expect(whatsapp).toHaveAttribute('rel', 'noopener noreferrer');
  });
});
