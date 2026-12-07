/** Locale-aware formatting. Never build date/number strings by hand (see frontend-styling.md). */
import type { Weekday } from '@/config/types';

// 2024-01-01 was a Monday: a fixed reference week to get localized weekday names from Intl.
const WEEKDAY_INDEX: Record<Weekday, number> = {
  Monday: 1,
  Tuesday: 2,
  Wednesday: 3,
  Thursday: 4,
  Friday: 5,
  Saturday: 6,
  Sunday: 7,
};

/** Localized weekday name: ("Monday", "pt-PT") → "segunda-feira". */
export function formatWeekday(day: Weekday, locale: string): string {
  const date = new Date(Date.UTC(2024, 0, WEEKDAY_INDEX[day]));
  return new Intl.DateTimeFormat(locale, { weekday: 'long', timeZone: 'UTC' }).format(date);
}

/**
 * A group of days as text: consecutive days become a range ("segunda-feira – sexta-feira"),
 * others a list ("segunda-feira, quarta-feira").
 */
export function formatDays(days: readonly Weekday[], locale: string): string {
  const first = days[0];
  const last = days.at(-1);
  if (!first || !last) return '';
  const isConsecutive = days.every(
    (day, index) => WEEKDAY_INDEX[day] === WEEKDAY_INDEX[first] + index,
  );
  if (isConsecutive && days.length > 2) {
    return `${formatWeekday(first, locale)} – ${formatWeekday(last, locale)}`;
  }
  return new Intl.ListFormat(locale, { style: 'long', type: 'conjunction' }).format(
    days.map((day) => formatWeekday(day, locale)),
  );
}
