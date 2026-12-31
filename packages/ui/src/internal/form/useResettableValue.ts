import { type RefObject, useEffect, useState } from 'react';

// Styled native controls own one value for both the input and its visual affordances.
export function useResettableValue<T>(
  ref: RefObject<HTMLInputElement | null>,
  formId: string | undefined,
  value: T | undefined,
  initial: T,
) {
  const [local, setLocal] = useState(initial);
  useEffect(() => {
    const form = ref.current?.form;
    if (!form || value !== undefined) return;
    const reset = (event: Event) => {
      queueMicrotask(() => {
        if (!event.defaultPrevented && ref.current?.form === form) setLocal(initial);
      });
    };
    form.addEventListener('reset', reset);
    return () => form.removeEventListener('reset', reset);
  }, [ref, formId, value, initial]);
  return [value ?? local, setLocal] as const;
}
