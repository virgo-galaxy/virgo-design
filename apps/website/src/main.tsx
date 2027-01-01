import '@virgo-design/fonts/default.css';
import '@virgo-design/tokens/styles.css';
import '@virgo-design/themes/styles.css';
import './styles.scss';

import { initializeTheme } from '@virgo-design/themes';
import { fontFamily } from '@virgo-design/tokens';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { AppearanceProvider } from '@/app/theme/AppearanceProvider';
import { pathLocale } from '@/i18n/locale';
import { localeReady } from '@/i18n/runtime';

import { App } from './App';

document.documentElement.style.setProperty('--app-font-family-mono', fontFamily.mono);

initializeTheme();

// Start the landing route alongside the locale. Mount its first frame without a
// second Suspense pass, but keep its demos out of direct visits to the docs.
const { pathname } = window.location;
const locale = pathLocale(pathname);
const home =
  pathname.replace(/\/+$/, '') === (locale ? '/' + locale : '')
    ? import('./pages/home/HomePage')
    : undefined;

void Promise.all([localeReady, home]).then(([, landing]) => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <AppearanceProvider>
        <App initialHome={landing && <landing.HomePage />} />
      </AppearanceProvider>
    </StrictMode>,
  );
});
