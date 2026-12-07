import { screen } from '@testing-library/react';
import { site } from '@/config/site';
import { renderWithRouter } from '@/test/render';
import { SiteHeader } from './SiteHeader';

describe('SiteHeader', () => {
  it('offers a one-tap call button for small screens', () => {
    renderWithRouter(<SiteHeader />);

    const call = screen.getByRole('link', { name: 'Call' });

    expect(call).toHaveAttribute('href', `tel:${site.contact.phone.replaceAll(' ', '')}`);
  });
});
