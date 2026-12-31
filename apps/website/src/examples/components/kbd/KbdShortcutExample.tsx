import { Kbd } from '@virgo-design/ui';
import { useTranslation } from 'react-i18next';

import styles from './KbdShortcutExample.module.scss';

export default function App() {
  const { t } = useTranslation();
  return (
    <div className={styles.root!}>
      <span>{t('components.kbd.search')}</span>
      <Kbd.Group size="small" aria-label={t('components.kbd.control')}>
        <Kbd>Ctrl</Kbd>
        <Kbd>K</Kbd>
      </Kbd.Group>
      <span>{t('components.kbd.dismiss')}</span>
      <Kbd>Esc</Kbd>
    </div>
  );
}
