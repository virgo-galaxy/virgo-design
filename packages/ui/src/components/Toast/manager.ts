import type { ReactNode } from 'react';

import type { ToastIntent, ToastOptions } from './Toast.types';

type Message = ToastOptions & { id: string; title: ReactNode; revision: number };

/** An isolated notification store. Keep the same instance for the lifetime of its Toaster. */
export function createToastManager() {
  let messages: readonly Message[] = [];
  let sequence = 0;
  const listeners = new Set<() => void>();
  function publish(next: Message[]) {
    messages = next;
    listeners.forEach((notify) => notify());
  }

  function show(title: ReactNode, options: ToastOptions = {}) {
    let id = options.id;
    if (id === undefined) {
      do {
        id = 'toast-' + ++sequence;
      } while (messages.some((entry) => entry.id === id));
    }
    const previous = messages.find((entry) => entry.id === id);
    const next = { ...options, id, title, revision: (previous?.revision ?? 0) + 1 };
    publish(
      previous ? messages.map((entry) => (entry === previous ? next : entry)) : [...messages, next],
    );
    return id;
  }

  const withIntent =
    (intent: ToastIntent) => (title: ReactNode, options?: Omit<ToastOptions, 'intent'>) =>
      show(title, { ...options, intent });

  return {
    show,
    success: withIntent('success'),
    error: withIntent('error'),
    info: withIntent('info'),
    warning: withIntent('warning'),
    update(id: string, patch: Partial<Omit<Message, 'revision' | 'id'>>) {
      const previous = messages.find((entry) => entry.id === id);
      if (!previous) return;
      publish(
        messages.map((entry) =>
          entry === previous ? { ...entry, ...patch, revision: entry.revision + 1 } : entry,
        ),
      );
    },
    dismiss(id?: string) {
      const next = id === undefined ? [] : messages.filter((entry) => entry.id !== id);
      if (next.length !== messages.length) publish(next);
    },
    getSnapshot: () => messages,
    subscribe(notify: () => void) {
      listeners.add(notify);
      return () => {
        listeners.delete(notify);
      };
    },
  };
}

export type ToastManager = ReturnType<typeof createToastManager>;
