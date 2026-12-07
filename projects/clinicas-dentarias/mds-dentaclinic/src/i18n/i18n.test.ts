import i18n from '@/i18n';
import { SUPPORTED_LANGUAGES, resources } from './resources';

/** Every key path of a translation object: { a: { b: 'x' } } → ['a.b']. */
function keyPaths(value: unknown, prefix = ''): string[] {
  if (typeof value !== 'object' || value === null) return [prefix];
  return Object.entries(value).flatMap(([key, child]) =>
    keyPaths(child, prefix ? `${prefix}.${key}` : key),
  );
}

describe('i18n', () => {
  it('has the same keys in every language', () => {
    const [reference, ...others] = SUPPORTED_LANGUAGES.map((language) =>
      keyPaths(resources[language]).sort(),
    );

    for (const keys of others) {
      expect(keys).toEqual(reference);
    }
  });

  it('shows Portuguese by default, whatever the browser language', async () => {
    localStorage.clear();
    await i18n.changeLanguage(undefined);

    expect(i18n.t('common:nav.contact')).toBe('Contactos');
  });

  it('keeps the language the visitor chose', async () => {
    await i18n.changeLanguage('en');

    expect(i18n.t('common:nav.contact')).toBe('Contact');
    expect(localStorage.getItem('language')).toBe('en');
  });
});
