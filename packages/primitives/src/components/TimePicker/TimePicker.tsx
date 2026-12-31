import { forwardRef, useMemo, useRef } from 'react';

import { useFieldControl } from '../../internal/form/field-context';
import { useFormReset } from '../../internal/form/useFormReset';
import { useControllableState } from '../../internal/hooks/useControllableState';
import { composeRefs } from '../../internal/utils/composeRefs';
import type { TimePickerProps } from './TimePicker.types';
export const TimePicker = forwardRef<HTMLInputElement, TimePickerProps>(function TimePicker(
  { value: controlled, defaultValue = '', onValueChange, onChange, ...props },
  ref,
) {
  const field = useFieldControl(props);
  const inputRef = useRef<HTMLInputElement>(null);
  const composedRef = useMemo(() => composeRefs(ref, inputRef), [ref]);
  const initial = defaultValue;
  const [value, setValue, resetValue] = useControllableState(controlled, initial, onValueChange);
  useFormReset(inputRef, controlled !== undefined, initial, resetValue, props.form);
  return (
    <input
      {...field}
      ref={composedRef}
      type="time"
      value={value}
      onChange={(event) => {
        if (field.readOnly) return;
        onChange?.(event);
        if (!event.defaultPrevented) setValue(event.currentTarget.value);
      }}
    />
  );
});
