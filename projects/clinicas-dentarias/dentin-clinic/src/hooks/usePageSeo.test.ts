import { renderHook } from '@testing-library/react';
import { site } from '@/config/site';
import { usePageSeo } from './usePageSeo';

const head = (selector: string, attribute: string) =>
  document.head.querySelector(selector)?.getAttribute(attribute);

describe('usePageSeo', () => {
  beforeEach(() => {
    document.head.innerHTML = '<meta name="description" content="default" />';
  });

  it('sets the title, description, canonical URL and Open Graph tags', () => {
    renderHook(() => {
      usePageSeo({ title: 'Serviços', description: 'Os nossos serviços.', path: '/servicos' });
    });

    expect(document.title).toBe(`Serviços | ${site.name}`);
    expect(head('meta[name="description"]', 'content')).toBe('Os nossos serviços.');
    expect(head('link[rel="canonical"]', 'href')).toBe('https://www.example.pt/servicos');
    expect(head('meta[property="og:title"]', 'content')).toBe(`Serviços | ${site.name}`);
    expect(head('meta[property="og:url"]', 'content')).toBe('https://www.example.pt/servicos');
  });

  it('updates the existing tags instead of adding duplicates', () => {
    renderHook(() => {
      usePageSeo({ description: 'Nova descrição.', path: '/' });
    });

    expect(document.head.querySelectorAll('meta[name="description"]')).toHaveLength(1);
    expect(document.title).toBe(site.name);
  });

  it('adds noindex only to pages that ask for it, and removes it when leaving them', () => {
    const { rerender } = renderHook(
      (props: { isNoIndex: boolean }) => {
        usePageSeo({ description: 'x', path: '/', isNoIndex: props.isNoIndex });
      },
      { initialProps: { isNoIndex: true } },
    );

    expect(head('meta[name="robots"]', 'content')).toBe('noindex');

    rerender({ isNoIndex: false });

    expect(document.head.querySelector('meta[name="robots"]')).toBeNull();
  });
});
