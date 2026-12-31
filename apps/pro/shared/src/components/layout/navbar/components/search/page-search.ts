import { proRouting } from '@/routes';

export function searchPages(canVisit: (key: string) => boolean) {
  return proRouting.routes.filter(
    (route) => route.group && !route.path.includes(':') && canVisit(route.key),
  );
}

export function registerSearchShortcut(open: () => void) {
  function handleShortcut(event: KeyboardEvent) {
    if (
      event.defaultPrevented ||
      event.isComposing ||
      event.repeat ||
      event.altKey ||
      event.shiftKey ||
      !(event.ctrlKey || event.metaKey) ||
      event.key.toLowerCase() !== 'k'
    )
      return;

    event.preventDefault();
    open();
  }

  window.addEventListener('keydown', handleShortcut);
  return () => window.removeEventListener('keydown', handleShortcut);
}
