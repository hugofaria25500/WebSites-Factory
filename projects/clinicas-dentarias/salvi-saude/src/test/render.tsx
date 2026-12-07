import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ReactElement } from 'react';
import { RouterProvider, createMemoryRouter } from 'react-router';
import { routes } from '@/app/router';

/** Renders the whole site (real routes and layout) starting at `path`. */
export function renderSite(path = '/') {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  const user = userEvent.setup();
  render(<RouterProvider router={router} />);
  return { user, router };
}

/** Renders a single component inside a router (for components that use links). */
export function renderWithRouter(ui: ReactElement) {
  const router = createMemoryRouter([{ path: '*', element: ui }]);
  const user = userEvent.setup();
  render(<RouterProvider router={router} />);
  return { user, router };
}
