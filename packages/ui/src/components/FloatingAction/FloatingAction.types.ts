import type {
  PopoverContentProps,
  PopoverProps,
  PopoverTriggerProps,
} from '@virgo-design/primitives';

import type { ButtonSize, ButtonVariant, IconOnlyButtonProps } from '../Button';

export type FloatingActionProps = Omit<IconOnlyButtonProps, 'iconOnly' | 'shape'>;
export type FloatingActionGroupProps = PopoverProps;
export interface FloatingActionTriggerProps extends PopoverTriggerProps {
  /** Required accessible name for the icon-only control. */
  'aria-label': string;
  /** Visual style of the built-in button. */
  variant?: ButtonVariant;
  /** Control density for the built-in presentation. */
  size?: ButtonSize;
}

export type FloatingActionContentProps = PopoverContentProps;
