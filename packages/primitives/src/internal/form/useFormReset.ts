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
      // A trusted click can flush microtasks between native event listeners.
      // Wait until the delegated React onReset has had a chance to cancel.
      setTimeout(() => {
        if (!event.defaultPrevented && ref.current === element) reset(initial);
      }, 0);
    };
    form.addEventListener('reset', onReset);
    return () => form.removeEventListener('reset', onReset);
  }, [ref, controlled, initial, reset, formId]);
}
