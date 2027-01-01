import { Skeleton } from '@virgo-design/ui';
import { type ComponentType, lazy, type ReactNode, Suspense } from 'react';
import { useTranslation } from 'react-i18next';
import { Navigate } from 'react-router';

import { useCurrentUser } from '@/features/auth';

import { routePath } from '../definitions/paths';
import { proRouteConfig } from '../definitions/routes.config';
import { canAccessRoute } from '../matching/access';
import { proRouting, type ResolvedProRoute } from '../matching/match';

const pageModules = import.meta.glob<{ default: ComponentType }>('/src/pages/**/index.tsx');

function createPage(key: string) {
  const load = pageModules[`/src/pages/${key.replaceAll('.', '/')}/index.tsx`];

  if (!load) throw new Error(`No page entry for route "${key}".`);

  return lazy(load);
}

const pages = new Map(proRouting.routes.map((route) => [route.key, createPage(route.key)]));
const LoginPage = createPage(proRouteConfig.login);
const ForbiddenPage = pages.get('exception.403')!;

export function RouteLoading() {
  const { t } = useTranslation();

  return (
    <div
      data-pro-loading=""
      role="status"
      aria-label={t('app.loadingPage')}
      style={{ padding: 'var(--vd-spacing-24)', display: 'grid', gap: 'var(--vd-spacing-16)' }}
    >
      <Skeleton variant="text" style={{ width: '40%' }} />
      <Skeleton style={{ height: 'var(--vd-sizing-80)' }} />
      <Skeleton style={{ height: 'var(--vd-sizing-80)' }} />
    </div>
  );
}

export function PageRoute({ route }: { route: ResolvedProRoute }) {
  const user = useCurrentUser();
  const Page = pages.get(route.key)!;

  return (
    <Suspense fallback={<RouteLoading />}>
      {!canAccessRoute(user, route) ? (
        route.deniedDestination === 'home' ? (
          <Navigate to={routePath(proRouteConfig.home)} replace />
        ) : (
          <ForbiddenPage />
        )
      ) : (
        <Page key={route.key} />
      )}
    </Suspense>
  );
}

export function LoginRoute({ children }: { children?: ReactNode }) {
  return <Suspense fallback={<RouteLoading />}>{children ?? <LoginPage />}</Suspense>;
}
