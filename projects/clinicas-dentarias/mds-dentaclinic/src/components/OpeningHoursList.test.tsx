import { render, screen } from '@testing-library/react';
import { OpeningHoursList } from './OpeningHoursList';

describe('OpeningHoursList', () => {
  it('shows morning and afternoon of the same days on one line', () => {
    render(<OpeningHoursList />);

    expect(screen.getByText('09:00 – 13:00, 14:00 – 19:00')).toBeInTheDocument();
    expect(screen.getAllByRole('term')).toHaveLength(2);
  });
});
