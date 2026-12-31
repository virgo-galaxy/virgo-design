import './styles/global.css';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router';

import { routes } from './app/routes';
import { ComponentLocaleProvider } from './i18n/ComponentLocaleProvider';
import { initializeLocale } from './i18n/locale';

void initializeLocale().then(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <ComponentLocaleProvider>
        <RouterProvider router={createBrowserRouter(routes)} />
      </ComponentLocaleProvider>
    </StrictMode>,
  );
});
