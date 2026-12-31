import { Button, createToastManager, Toaster } from '@virgo-design/ui';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import styles from './ToastStackExample.module.scss';

export default function App() {
  const { t } = useTranslation();
  const [toast] = useState(createToastManager);
  const nextId = useRef(1);

  return (
    <div className={styles.root!}>
      <Button
        onClick={() => {
          const label = t('examples.toast.copy.notification');
          const description = t('examples.toast.copy.hoverOrFocusToPauseItsTimer');
          toast.info(label + ' ' + nextId.current++, { description });
          toast.warning(label + ' ' + nextId.current++, { description });
        }}
      >
        {t('examples.toast.copy.addTwoToasts')}
      </Button>
      <Toaster
        manager={toast}
        hotkey={[]}
        portal={false}
        aria-label={t('examples.toast.copy.stackedNotifications')}
        className={styles.viewport!}
      />
    </div>
  );
}
