import { Layout } from '@virgo-design/ui';
import { useTranslation } from 'react-i18next';

import styles from './LayoutRailSidebarExample.module.scss';

export default function App() {
  const { t } = useTranslation();

  return (
    <Layout className={styles.root!}>
      <Layout.Header
        contentAlign="center"
        surface={{
          background: { type: 'color', value: 'var(--vd-surface-secondary)' },
          border: 'none',
        }}
        className={styles.header!}
      >
        {t('examples.layout.copy.header')}
      </Layout.Header>
      <Layout direction="horizontal">
        <Layout.Sidebar
          width={64}
          surface={{
            background: { type: 'color', value: 'var(--vd-fill-selected)' },
            border: 'none',
          }}
          className={styles.sidebar!}
        >
          <span className={styles.label!}>{t('examples.layout.copy.rail')}</span>
        </Layout.Sidebar>
        <Layout.Sidebar
          width="min(160px, 32%)"
          surface={{
            background: { type: 'color', value: 'var(--vd-fill-selected)' },
            border: 'none',
          }}
        >
          <span className={styles.label!}>{t('examples.layout.copy.sidebar')}</span>
        </Layout.Sidebar>
        <Layout.Content
          as="div"
          surface={{
            background: { type: 'color', value: 'var(--vd-surface-default)' },
            border: 'none',
          }}
          className={styles.content!}
        >
          {t('examples.layout.copy.content')}
        </Layout.Content>
      </Layout>
      <Layout.Footer
        surface={{
          background: { type: 'color', value: 'var(--vd-surface-secondary)' },
          border: 'none',
        }}
        className={styles.footer!}
      >
        {t('examples.layout.copy.footer')}
      </Layout.Footer>
    </Layout>
  );
}
