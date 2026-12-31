import { useSyncExternalStore } from 'react';

import { Toast } from './Toast';
import type { ToasterProps } from './Toast.types';

const empty: readonly never[] = [];
const serverSnapshot = () => empty;

export function Toaster({ manager, hotkey, ...viewport }: ToasterProps) {
  const messages = useSyncExternalStore(manager.subscribe, manager.getSnapshot, serverSnapshot);
  return (
    <Toast.Provider {...(hotkey ? { hotkey } : {})}>
      {messages.map(({ id, title, description, revision, ...props }) => (
        <Toast.Root
          {...props}
          key={id}
          timerKey={revision}
          onOpenChange={(open) => {
            if (!open) manager.dismiss(id);
          }}
        >
          <Toast.Title>{title}</Toast.Title>
          {description != null && <Toast.Description>{description}</Toast.Description>}
          <Toast.Close />
        </Toast.Root>
      ))}
      <Toast.Viewport {...viewport} />
    </Toast.Provider>
  );
}
