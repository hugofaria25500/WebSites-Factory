import { formatDays, formatWeekday } from './format';

describe('format', () => {
  it('names weekdays in the given language', () => {
    expect(formatWeekday('Monday', 'pt-PT')).toBe('segunda-feira');
    expect(formatWeekday('Sunday', 'en')).toBe('Sunday');
  });

  it('shows three or more consecutive days as a range', () => {
    expect(formatDays(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], 'en')).toBe(
      'Monday – Friday',
    );
  });

  it('lists days that are not a range', () => {
    expect(formatDays(['Monday', 'Wednesday'], 'en')).toBe('Monday and Wednesday');
    expect(formatDays(['Saturday'], 'pt-PT')).toBe('sábado');
  });

  it('returns an empty string for no days', () => {
    expect(formatDays([], 'en')).toBe('');
  });
});
