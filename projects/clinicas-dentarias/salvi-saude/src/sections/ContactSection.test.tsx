import { screen } from '@testing-library/react';
import { site } from '@/config/site';
import { renderWithRouter } from '@/test/render';
import { ContactSection } from './ContactSection';

describe('ContactSection', () => {
  it('links to the clinic on Google to read the reviews', () => {
    renderWithRouter(<ContactSection />);

    const link = screen.getByRole('link', { name: /see reviews on google/i });

    expect(link).toHaveAttribute('href', site.address.mapsUrl);
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'));
  });
});
