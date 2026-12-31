import { type RefObject, useEffect } from 'react';

export function useFormReset<T>(
  ref: RefObject<HTMLElement | null>,
  controlled: boolean,
  initial: T,
  reset: (value: T) => void,
  formId?: string,
) {
  useEffect(() => {
    const element = ref.current;
    if (!element || controlled) return;
    const form = 'form' in element ? (element as HTMLInputElement).form : element.closest('form');
    if (!form) return;

    const onReset = (event: Event) => {
      // React's delegated onReset can still cancel the native reset as it bubbles.
      queueMicrotask(() => {
        if (!event.defaultPrevented && ref.current === element) reset(initial);
      });
    };
    form.addEventListener('reset', onReset);
    return () => form.removeEventListener('reset', onReset);
  }, [ref, controlled, initial, reset, formId]);
}
