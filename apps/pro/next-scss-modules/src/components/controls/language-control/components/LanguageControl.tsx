import { LanguageIcon } from '@virgo-design/icons';
import { Dropdown } from '@virgo-design/ui';
import { useTranslation } from 'react-i18next';

import { MenuControl } from '@/components/controls/menu-control';
import { localeOptions, setAppLocalePreference, useAppLocalePreference } from '@/i18n';

export function LanguageControl() {
  const { t } = useTranslation();
  const preference = useAppLocalePreference();

  return (
    <MenuControl label={t('languageControl.label')} icon={<LanguageIcon />}>
      <Dropdown.Content placement="bottomRight">
        <Dropdown.Item
          checked={preference === 'auto'}
          onSelect={() => void setAppLocalePreference('auto')}
        >
          {t('languageControl.auto')}
        </Dropdown.Item>
        <Dropdown.Separator />
        {localeOptions.map(({ value, label }) => (
          <Dropdown.Item
            key={value}
            checked={preference === value}
            lang={value}
            onSelect={() => void setAppLocalePreference(value)}
          >
            {label}
          </Dropdown.Item>
        ))}
      </Dropdown.Content>
    </MenuControl>
  );
}
