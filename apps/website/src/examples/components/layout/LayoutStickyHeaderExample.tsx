import { Layout } from '@virgo-design/ui';
import { useTranslation } from 'react-i18next';

import styles from './LayoutStickyHeaderExample.module.scss';

export default function App() {
  const { t } = useTranslation();

  return (
    <div
      className={styles.root!}
      role="region"
      aria-label={t('examples.layout.copy.stickyHeader')}
      tabIndex={0}
    >
      <Layout className={styles.layout!}>
        <Layout.Header
          contentAlign="center"
          position="sticky"
          top={0}
          height={64}
          surface={{
            background: { type: 'color', value: 'var(--vd-surface-secondary)' },
            border: 'none',
          }}
          className={styles.header!}
        >
          {t('examples.layout.copy.header')}
        </Layout.Header>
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
    </div>
  );
}
