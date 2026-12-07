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

  it('shows the map open, centred on the clinic, without a click', () => {
    renderWithRouter(<ContactSection />);

    const map = screen.getByTitle('Where we are');

    expect(map).toHaveAttribute('src', expect.stringContaining(String(site.address.latitude)));
    expect(map).toHaveAttribute('src', expect.stringContaining(String(site.address.longitude)));
    expect(screen.queryByRole('button', { name: /map/i })).not.toBeInTheDocument();
  });
});
