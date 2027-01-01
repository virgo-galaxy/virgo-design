import type { TextareaProps as PrimitiveTextareaProps } from '@virgo-design/primitives';

import type { InputSize } from './Input.types';

export type TextareaSize = InputSize;

export interface TextareaProps extends Omit<PrimitiveTextareaProps, 'size'> {
  /**
   * Visual density and minimum height of the textarea.
   *
   * @default 'medium'
   */
  size?: TextareaSize;

  /**
   * Applies the invalid visual treatment and sets aria-invalid when true.
   *
   * @default false
   */
  invalid?: boolean;
  /** Expand and shrink with content. Manual resizing stays enabled when omitted. */
  autoSize?: boolean;
  /** Minimum visible rows with autoSize. Defaults to rows or one. */
  minRows?: number;
  /** Maximum visible rows before scrolling with autoSize. Defaults to no limit. */
  maxRows?: number;
  /** Reports the initial autoSize height and changes to the height or visible row metrics in pixels. */
  onHeightChange?: (height: number, details: { rowHeight: number; rows: number }) => void;
}
