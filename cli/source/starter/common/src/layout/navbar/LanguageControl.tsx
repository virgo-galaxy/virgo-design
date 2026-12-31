import { LanguageIcon } from '@virgo-design/icons';
import { Dropdown } from '@virgo-design/ui';
import { useTranslation } from 'react-i18next';

import { MenuControl } from '@/components/MenuControl';
import { useAppLocalePreference } from '@/i18n/locale';
import { localeOptions } from '@/i18n/model/locale';

export function LanguageControl() {
  const { t } = useTranslation();
  const [preference, setAppLocalePreference] = useAppLocalePreference();

  return (
    <MenuControl label={t('languageControl.label')} icon={<LanguageIcon />}>
      <Dropdown.Content placement="bottomRight">
        <Dropdown.Item
          checked={preference === 'auto'}
          onSelect={() => setAppLocalePreference('auto')}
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
