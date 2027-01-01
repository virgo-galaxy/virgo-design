import { Textarea as PrimitiveTextarea } from '@virgo-design/primitives';
import { forwardRef, useRef } from 'react';

import { useComposedRefs } from '../../internal/utils/composeRefs';
import type { TextareaProps } from './Textarea.types';
import { useTextareaSize } from './useTextareaSize';

import styles from './Textarea.module.scss';

function joinClassNames(...classNames: Array<string | false | null | undefined>) {
  return classNames.filter(Boolean).join(' ');
}

function hasAriaInvalidValue(value: TextareaProps['aria-invalid']) {
  return value !== undefined && value !== false && value !== 'false';
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  {
    size = 'medium',
    invalid = false,
    autoSize = false,
    minRows,
    maxRows,
    onHeightChange,
    disabled,
    readOnly,
    className,
    'aria-invalid': ariaInvalid,
    ...props
  },
  forwardedRef,
) {
  const localRef = useRef<HTMLTextAreaElement>(null);
  const ref = useComposedRefs(forwardedRef, localRef);
  useTextareaSize(localRef, autoSize, minRows ?? props.rows ?? 1, maxRows, onHeightChange);
  const isInvalid = invalid || hasAriaInvalidValue(ariaInvalid);

  return (
    <PrimitiveTextarea
      {...props}
      ref={ref}
      data-auto-size={autoSize || undefined}
      aria-invalid={invalid ? true : ariaInvalid}
      className={joinClassNames(styles.root, className)}
      data-disabled={disabled || undefined}
      data-invalid={isInvalid || undefined}
      data-readonly={readOnly || undefined}
      data-size={size}
      data-slot="control"
      disabled={disabled}
      readOnly={readOnly}
    />
  );
});

Textarea.displayName = 'Textarea';
