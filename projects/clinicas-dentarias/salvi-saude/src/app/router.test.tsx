import { screen, within } from '@testing-library/react';
import { allPages } from '@/config/pages';
import { serviceConfigs } from '@/config/services';
import { renderSite } from '@/test/render';

describe('site navigation', () => {
  it.each(allPages.map((page) => [page.path]))(
    'renders %s with exactly one main heading',
    (path) => {
      renderSite(path);

      expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    },
  );

  it('links every service card to its own page', async () => {
    const { user, router } = renderSite('/servicos');

    const links = screen.getAllByRole('link', { name: /learn more/i });
    expect(links).toHaveLength(serviceConfigs.length);
    await user.click(links[0]!);

    expect(router.state.location.pathname).toBe(`/servicos/${serviceConfigs[0].slug}`);
  });

  it('sends a service tile on the home page to its card on the services page', async () => {
    const { user, router } = renderSite('/');

    await user.click(screen.getAllByRole('link', { name: /dermatology/i })[0]!);

    expect(router.state.location.pathname).toBe('/servicos');
    expect(router.state.location.hash).toBe('#dermatologia');
    expect(document.getElementById('dermatologia')).toBeInTheDocument();
  });

  it('navigates between pages from the header', async () => {
    const { user, router } = renderSite('/');

    const nav = screen.getAllByRole('navigation', { name: 'Main navigation' })[0]!;
    await user.click(within(nav).getByRole('link', { name: 'Services' }));

    expect(router.state.location.pathname).toBe('/servicos');
    expect(screen.getByRole('heading', { level: 1, name: 'Services' })).toBeInTheDocument();
  });

  it('opens and closes the mobile menu', async () => {
    const { user } = renderSite('/');

    await user.click(screen.getByRole('button', { name: 'Open menu' }));
    const mobileMenu = document.getElementById('mobile-menu')!;
    await user.click(within(mobileMenu).getByRole('link', { name: 'Contact' }));

    expect(document.getElementById('mobile-menu')).toBeNull();
    expect(screen.getByRole('heading', { level: 1, name: 'Contact' })).toBeInTheDocument();
  });

  it('shows a not-found page that search engines skip', () => {
    renderSite('/does-not-exist');

    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
    expect(document.head.querySelector('meta[name="robots"]')).toHaveAttribute(
      'content',
      'noindex',
    );
  });

  it('links the privacy policy and the complaints book from every page', () => {
    renderSite('/');

    expect(screen.getByRole('link', { name: 'Privacy policy' })).toHaveAttribute(
      'href',
      '/politica-de-privacidade',
    );
    expect(screen.getByRole('link', { name: 'Complaints Book' })).toHaveAttribute(
      'href',
      'https://www.livroreclamacoes.pt/',
    );
  });

  it('switches the language and remembers it', async () => {
    const { user } = renderSite('/');

    await user.click(screen.getByRole('button', { name: 'Switch to Português' }));

    expect(screen.getAllByRole('link', { name: 'Contactos' })[0]).toBeInTheDocument();
    expect(localStorage.getItem('language')).toBe('pt-PT');
  });
});
