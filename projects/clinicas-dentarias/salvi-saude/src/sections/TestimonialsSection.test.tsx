import { render, screen } from '@testing-library/react';

describe('TestimonialsSection', () => {
  afterEach(() => {
    vi.doUnmock('@/content/testimonials');
    vi.resetModules();
  });

  it('is hidden when the site has no testimonials', async () => {
    vi.resetModules();
    vi.doMock('@/content/testimonials', () => ({ testimonialIds: [] }));
    const { TestimonialsSection } = await import('./TestimonialsSection');

    const { container } = render(<TestimonialsSection />);

    expect(container).toBeEmptyDOMElement();
  });

  it('lists the testimonials when there are some', async () => {
    vi.resetModules();
    vi.doMock('@/content/testimonials', () => ({ testimonialIds: ['first', 'second'] }));
    const { TestimonialsSection } = await import('./TestimonialsSection');

    render(<TestimonialsSection />);

    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });
});
