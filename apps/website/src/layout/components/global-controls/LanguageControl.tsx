import { LanguageIcon } from '@virgo-design/icons';
import { Dropdown } from '@virgo-design/ui';
import { useTranslation } from 'react-i18next';

import { setAppLocale, useAppLocale } from '@/i18n';
import { localeOptions } from '@/i18n/locale';

import styles from './global-controls.module.scss';

export function LanguageControl({ className = styles.button }: { className?: string | undefined }) {
  const { t } = useTranslation();
  const locale = useAppLocale();
  const label = t('home.header.language');

  return (
    <Dropdown size="small" trigger="click">
      <Dropdown.Trigger iconOnly variant="text" className={className} aria-label={label}>
        <LanguageIcon aria-hidden="true" />
      </Dropdown.Trigger>
      <Dropdown.Content arrow={false} placement="bottomRight" aria-label={label}>
        {localeOptions.map(({ value, label: name }) => (
          <Dropdown.Item
            key={value}
            lang={value}
            checked={locale === value}
            onSelect={() => void setAppLocale(value)}
          >
            {name}
          </Dropdown.Item>
        ))}
      </Dropdown.Content>
    </Dropdown>
  );
}
