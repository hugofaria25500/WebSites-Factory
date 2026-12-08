import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { OpeningHoursList } from '@/components/OpeningHoursList';
import { site } from '@/config/site';

const configuredHours = site.openingHours;

describe('OpeningHoursList', () => {
  afterEach(() => {
    site.openingHours = configuredHours;
  });

  it('shows morning and afternoon of the same days on one line', () => {
    site.openingHours = [
      { days: ['Monday'], opens: '09:00', closes: '13:00' },
      { days: ['Monday'], opens: '14:00', closes: '19:00' },
      { days: ['Saturday'], opens: '09:00', closes: '13:00' },
    ];

    render(<OpeningHoursList />);

    expect(screen.getByText('09:00 – 13:00, 14:00 – 19:00')).toBeInTheDocument();
    expect(screen.getAllByRole('term')).toHaveLength(2);
  });

  it('says the hours are to be confirmed when none are configured', () => {
    site.openingHours = [];

    render(<OpeningHoursList />);

    expect(screen.getByText(/hoursPending|to be confirmed/)).toBeInTheDocument();
  });
});
