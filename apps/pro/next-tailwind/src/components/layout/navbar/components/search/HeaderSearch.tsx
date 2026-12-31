import { SearchIcon } from '@virgo-design/icons';
import { Button, Command } from '@virgo-design/ui';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { routeIcons } from '@/routes';
import { useAppNavigation } from '@/routes/navigation';

import { registerSearchShortcut, searchPages } from './page-search';

export function HeaderSearch({ canVisit }: { canVisit: (key: string) => boolean }) {
  const { t, i18n } = useTranslation();
  const english = i18n.getFixedT('en-US');
  const navigate = useAppNavigation();
  const [open, setOpen] = useState(false);
  const label = t('app.searchPlaceholder');

  useEffect(() => registerSearchShortcut(() => setOpen(true)), []);

  function select(path: string) {
    setOpen(false);
    void navigate(path);
  }

  return (
    <>
      <Button
        className={
          '[width:var(--pro-search-width,_280px)] ms-auto min-w-0 data-[size=medium]:justify-between [&_[data-slot=label]]:truncate viewport-max-900:[width:230px] viewport-max-640:[width:var(--vd-sizing-36)] viewport-max-640:data-[size=medium]:justify-center viewport-max-640:data-[size=medium]:px-0 viewport-max-640:[&_[data-slot=label]]:hidden'
        }
        variant="secondary"
        trailingIcon={<SearchIcon />}
        aria-label={label}
        aria-haspopup="dialog"
        aria-keyshortcuts="Meta+K Control+K"
        onClick={() => setOpen(true)}
      >
        {label}
      </Button>
      <Command.Dialog open={open} onOpenChange={setOpen} aria-label={label}>
        <Command.Input autoFocus aria-label={label} placeholder={label} />
        <Command.List aria-label={label}>
          <Command.Empty>{t('app.searchEmpty')}</Command.Empty>
          {open &&
            searchPages(canVisit).map((page) => {
              const group = page.group!;
              const Icon = routeIcons[page.icon ?? group.icon];
              const key = page.key === 'work.task-cards' ? 'app.taskCards' : page.labelKey;

              return (
                <Command.Item
                  key={page.key}
                  value={page.path}
                  keywords={[t(group.labelKey), english(key), english(group.labelKey)]}
                  icon={<Icon />}
                  onSelect={select}
                >
                  {t(key)}
                </Command.Item>
              );
            })}
        </Command.List>
      </Command.Dialog>
    </>
  );
}
