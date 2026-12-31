import { BrowserRouter, useLocation } from 'react-router-dom';

import { AppRouter } from '@/app/routes/AppRouter';
import { DocumentHead } from '@/app/routes/DocumentHead';
import { pathLocale } from '@/i18n/locale';
import { LocaleProvider } from '@/i18n/react';
import { AppLayout } from '@/layout/AppLayout';

function RoutedApp() {
  const { pathname } = useLocation();
  const standalonePage = pathname.startsWith('/examples/') || pathname === '/';

  return standalonePage ? (
    <AppRouter />
  ) : (
    <AppLayout>
      <AppRouter />
    </AppLayout>
  );
}

export function App() {
  const locale = pathLocale(window.location.pathname);
  return (
    <LocaleProvider>
      <BrowserRouter basename={locale ? '/' + locale : '/'}>
        <DocumentHead />
        <RoutedApp />
      </BrowserRouter>
    </LocaleProvider>
  );
}
