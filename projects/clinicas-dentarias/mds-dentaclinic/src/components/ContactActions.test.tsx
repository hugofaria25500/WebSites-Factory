import { screen } from '@testing-library/react';
import { renderWithRouter } from '@/test/render';
import { ContactActions } from './ContactActions';

describe('ContactActions', () => {
  it('offers phone, WhatsApp and email with working links', () => {
    renderWithRouter(<ContactActions />);

    expect(screen.getByRole('link', { name: 'Call' })).toHaveAttribute('href', 'tel:+351210000000');
    expect(screen.getByRole('link', { name: 'WhatsApp' })).toHaveAttribute(
      'href',
      expect.stringMatching(/^https:\/\/wa\.me\/351910000000\?text=/),
    );
    expect(screen.getByRole('link', { name: 'Email' })).toHaveAttribute(
      'href',
      expect.stringMatching(/^mailto:geral@example\.pt\?subject=/),
    );
  });

  it('opens WhatsApp in a new tab without leaking the opener', () => {
    renderWithRouter(<ContactActions />);

    const whatsapp = screen.getByRole('link', { name: 'WhatsApp' });
    expect(whatsapp).toHaveAttribute('target', '_blank');
    expect(whatsapp).toHaveAttribute('rel', 'noopener noreferrer');
  });
});
