import { Layout } from '@virgo-design/ui';
import { useTranslation } from 'react-i18next';

import styles from './LayoutLaneExample.module.scss';

export default function App() {
  const { t } = useTranslation();

  return (
    <Layout className={styles.root!}>
      <Layout.Header
        contentAlign="center"
        height={64}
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
          width="min(224px, 32%)"
          surface={{
            background: { type: 'color', value: 'var(--vd-fill-selected)' },
            border: 'none',
          }}
        >
          <span className={styles.label!}>{t('examples.layout.copy.sidebar')}</span>
        </Layout.Sidebar>

        <Layout.Lane
          inset={24}
          surface={{
            background: { type: 'color', value: 'var(--vd-surface-background)' },
            border: 'none',
          }}
          className={styles.lane!}
        >
          <Layout.Content as="div" className={styles.content!}>
            <div className={styles.stage!}>{t('examples.layout.copy.content')}</div>
          </Layout.Content>
        </Layout.Lane>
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
