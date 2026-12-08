import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import i18n from '@/i18n';

// Browser APIs that jsdom doesn't implement.
window.scrollTo = () => undefined;

// Tests read English text. Every test starts clean, in English.
beforeEach(async () => {
  await i18n.changeLanguage('en');
});

afterEach(() => {
  cleanup();
  localStorage.clear();
});
