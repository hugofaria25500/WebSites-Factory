import { render, screen } from '@testing-library/react';
import type { GoogleReviewsSnapshot } from '@/lib/google-reviews';

const review = { id: 'review-1', rating: 5, text: 'Excelente.', author: 'Ana', when: 'há 2 meses' };

/** Renders the section with the given saved snapshot, as if `pnpm reviews:fetch` had written it. */
async function renderWith(snapshot: Partial<GoogleReviewsSnapshot>) {
  vi.resetModules();
  vi.doMock('@/content/google-reviews', () => ({
    googleReviews: {
      fetchedAt: null,
      rating: null,
      count: null,
      url: '',
      reviews: [],
      ...snapshot,
    },
  }));
  const { ReviewsSection } = await import('./ReviewsSection');
  return render(<ReviewsSection />);
}

describe('ReviewsSection', () => {
  afterEach(() => {
    vi.doUnmock('@/content/google-reviews');
    vi.resetModules();
  });

  it('is hidden until the reviews have been fetched', async () => {
    const { container } = await renderWith({});

    expect(container).toBeEmptyDOMElement();
  });

  it('shows one card per review with its author and star rating', async () => {
    await renderWith({
      reviews: [review, { ...review, id: 'review-2', rating: 4, author: 'Rui', text: 'Bom.' }],
    });

    expect(screen.getAllByRole('figure')).toHaveLength(2);
    expect(screen.getByText('Rui')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Rating: 4 out of 5' })).toBeInTheDocument();
  });

  it('shows the overall rating and a link to Google when they are known', async () => {
    await renderWith({
      reviews: [review],
      rating: 4.8,
      count: 120,
      url: 'https://maps.google.com/?cid=1',
    });

    expect(screen.getByText('4,8')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /google/i })).toHaveAttribute(
      'href',
      'https://maps.google.com/?cid=1',
    );
  });
});
