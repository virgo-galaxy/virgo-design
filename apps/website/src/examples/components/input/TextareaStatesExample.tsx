import { Textarea } from '@virgo-design/ui';
import { useTranslation } from 'react-i18next';

import styles from './TextareaStatesExample.module.scss';

export default function App() {
  const { t } = useTranslation();

  return (
    <div className={styles.root!}>
      <Textarea
        aria-label={t('examples.input.copy.defaultTextarea')}
        placeholder={t('examples.input.copy.describeTheContent')}
        autoSize
        minRows={2}
        maxRows={6}
      />
      <Textarea
        disabled
        aria-label={t('examples.input.copy.disabledTextarea')}
        defaultValue={t('examples.input.copy.unavailableContent')}
        rows={4}
      />
      <Textarea
        readOnly
        aria-label={t('examples.input.copy.readOnlyTextarea')}
        defaultValue={t('examples.input.copy.multilineExample')}
        rows={4}
      />
      <Textarea
        invalid
        aria-label={t('examples.input.copy.invalidTextarea')}
        defaultValue={t('examples.input.copy.needsRevision')}
        rows={4}
      />
    </div>
  );
}
