import { render, screen } from '@testing-library/react';

describe('ReviewsSection', () => {
  afterEach(() => {
    vi.doUnmock('@/content/reviews');
    vi.doUnmock('@/config/site');
    vi.resetModules();
  });

  it('is hidden when there are no reviews', async () => {
    vi.resetModules();
    vi.doMock('@/content/reviews', () => ({ reviews: [] }));
    const { ReviewsSection } = await import('./ReviewsSection');

    const { container } = render(<ReviewsSection />);

    expect(container).toBeEmptyDOMElement();
  });

  it('shows one card per review with its star rating', async () => {
    vi.resetModules();
    vi.doMock('@/content/reviews', () => ({
      reviews: [
        { id: 'first', rating: 5 },
        { id: 'second', rating: 4 },
      ],
    }));
    const { ReviewsSection } = await import('./ReviewsSection');

    render(<ReviewsSection />);

    expect(screen.getAllByRole('figure')).toHaveLength(2);
    expect(screen.getByRole('img', { name: 'Rating: 4 out of 5' })).toBeInTheDocument();
  });

  it('shows the overall rating and a link to Google when the site has them', async () => {
    vi.resetModules();
    vi.doMock('@/config/site', async (importOriginal) => {
      const original = await importOriginal<{ site: Record<string, unknown> }>();
      return {
        site: {
          ...original.site,
          googleReviews: { rating: 4.8, count: 120, url: 'https://g.page/example' },
        },
      };
    });
    const { ReviewsSection } = await import('./ReviewsSection');

    render(<ReviewsSection />);

    expect(screen.getByText('4,8')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /google/i })).toHaveAttribute(
      'href',
      'https://g.page/example',
    );
  });
});
