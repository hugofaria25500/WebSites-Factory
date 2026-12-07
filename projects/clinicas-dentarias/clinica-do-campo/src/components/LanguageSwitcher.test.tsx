import { render, screen } from '@testing-library/react';

describe('LanguageSwitcher', () => {
  afterEach(() => {
    vi.doUnmock('@/i18n/resources');
    vi.resetModules();
  });

  it('is hidden on a single-language site', async () => {
    vi.resetModules();
    vi.doMock('@/i18n/resources', async (importOriginal) => ({
      ...(await importOriginal<Record<string, unknown>>()),
      SUPPORTED_LANGUAGES: ['pt-PT'],
    }));
    const { LanguageSwitcher } = await import('./LanguageSwitcher');

    const { container } = render(<LanguageSwitcher />);

    expect(container).toBeEmptyDOMElement();
  });

  it('offers the other language on a two-language site', async () => {
    const { LanguageSwitcher } = await import('./LanguageSwitcher');

    render(<LanguageSwitcher />);

    expect(screen.getByRole('button')).toBeInTheDocument();
  });
});
