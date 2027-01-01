import type { ReactNode } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';

import { AppRouter } from '@/app/routes/AppRouter';
import { DocumentHead } from '@/app/routes/DocumentHead';
import { pathLocale } from '@/i18n/locale';
import { LocaleProvider } from '@/i18n/react';
import { AppLayout } from '@/layout/AppLayout';

interface AppProps {
  initialHome?: ReactNode;
}

function RoutedApp({ initialHome }: AppProps) {
  const { pathname } = useLocation();
  const standalonePage = pathname.startsWith('/examples/') || pathname === '/';

  return standalonePage ? (
    <AppRouter initialHome={initialHome} />
  ) : (
    <AppLayout>
      <AppRouter />
    </AppLayout>
  );
}

export function App({ initialHome }: AppProps) {
  const locale = pathLocale(window.location.pathname);
  return (
    <LocaleProvider>
      <BrowserRouter basename={locale ? '/' + locale : '/'}>
        <DocumentHead />
        <RoutedApp initialHome={initialHome} />
      </BrowserRouter>
    </LocaleProvider>
  );
}
