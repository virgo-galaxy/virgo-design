import { forwardRef, useMemo, useRef } from 'react';

import { useFieldControl } from '../../internal/form/field-context';
import { useFormReset } from '../../internal/form/useFormReset';
import { useControllableState } from '../../internal/hooks/useControllableState';
import { composeRefs } from '../../internal/utils/composeRefs';
import type { SliderProps } from './Slider.types';
export const Slider = forwardRef<HTMLInputElement, SliderProps>(function Slider(
  {
    value: controlled,
    defaultValue,
    min = 0,
    max = 100,
    step = 1,
    onValueChange,
    onChange,
    onKeyDown,
    onPointerDown,
    ...props
  },
  ref,
) {
  const field = useFieldControl(props);
  const inputRef = useRef<HTMLInputElement>(null);
  const composedRef = useMemo(() => composeRefs(ref, inputRef), [ref]);
  const initial = defaultValue ?? (Number(min) + Number(max)) / 2;
  const [value, setValue, resetValue] = useControllableState(controlled, initial, onValueChange);
  useFormReset(inputRef, controlled !== undefined, initial, resetValue, props.form);
  return (
    <input
      {...field}
      ref={composedRef}
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      aria-readonly={field.readOnly || undefined}
      onPointerDown={(event) => {
        onPointerDown?.(event);
        if (field.readOnly) event.preventDefault();
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (
          field.readOnly &&
          [
            'ArrowLeft',
            'ArrowRight',
            'ArrowUp',
            'ArrowDown',
            'Home',
            'End',
            'PageUp',
            'PageDown',
          ].includes(event.key)
        )
          event.preventDefault();
      }}
      onChange={(event) => {
        if (field.readOnly) {
          event.currentTarget.value = String(value);
          return;
        }
        onChange?.(event);
        if (!event.defaultPrevented) setValue(event.currentTarget.valueAsNumber);
      }}
    />
  );
});
