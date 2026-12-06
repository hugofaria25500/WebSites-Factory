import type { ReactNode } from 'react';
import { createBrowserRouter, type RouteObject } from 'react-router';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { type PageId, pages } from '@/config/pages';
import { serviceConfigs, servicePath } from '@/config/services';
import { AboutPage } from '@/pages/AboutPage';
import { ContactPage } from '@/pages/ContactPage';
import { HomePage } from '@/pages/HomePage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { PrivacyPage } from '@/pages/PrivacyPage';
import { ServicePage } from '@/pages/ServicePage';
import { ServicesPage } from '@/pages/ServicesPage';
import { RouteErrorBoundary } from './RouteErrorBoundary';

// Pages are not lazy-loaded: a small site is faster as one bundle than with a loading
// flash between pages.
/** The component of each page in src/config/pages.ts. TypeScript fails if one is missing. */
const pageElements: Record<PageId, ReactNode> = {
  home: <HomePage />,
  services: <ServicesPage />,
  about: <AboutPage />,
  contact: <ContactPage />,
  privacy: <PrivacyPage />,
};

export const routes: RouteObject[] = [
  {
    element: <SiteLayout />,
    errorElement: <RouteErrorBoundary />,
    children: [
      ...pages.map((page) => ({ path: page.path, element: pageElements[page.id] })),
      ...serviceConfigs.map((service) => ({
        path: servicePath(service.id),
        element: <ServicePage id={service.id} />,
      })),
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];

export const router = createBrowserRouter(routes);
