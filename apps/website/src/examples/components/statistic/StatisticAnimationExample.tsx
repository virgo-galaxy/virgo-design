import { Button, Statistic } from '@virgo-design/ui';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useAppLocale } from '@/i18n';

import styles from './StatisticAnimationExample.module.scss';

export default function App() {
  const { t } = useTranslation();
  const locale = useAppLocale();
  const [value, setValue] = useState(256);
  const [version, setVersion] = useState(0);
  const format = useMemo(
    () => new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }),
    [locale],
  );
  return (
    <div className={styles.root}>
      <Statistic
        key={version}
        label={t('components.statistic.animatedValue')}
        value={value}
        animation
        formatter={format.format}
      />
      <Button.Group layout="custom" className={styles.actions}>
        <Button variant="outline" onClick={() => setValue((current) => current - 10)}>
          −10
        </Button>
        <Button variant="outline" onClick={() => setValue((current) => current + 10)}>
          +10
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            setValue(256);
            setVersion((current) => current + 1);
          }}
        >
          {t('components.statistic.replay')}
        </Button>
      </Button.Group>
    </div>
  );
}
