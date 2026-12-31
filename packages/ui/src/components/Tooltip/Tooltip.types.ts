import type {
  TooltipContentProps as PrimitiveContentProps,
  TooltipProps as PrimitiveProps,
  TooltipTriggerProps as PrimitiveTriggerProps,
} from '@virgo-design/primitives';
import type { ReactNode } from 'react';

import type { ButtonSize, ButtonVariant } from '../Button';

export type { TooltipPlacement } from '@virgo-design/primitives';

export type TooltipProps = PrimitiveProps;
export type TooltipSize = 'small' | 'medium';
export type TooltipTone = 'default' | 'brand' | 'success' | 'warning' | 'danger' | 'info';
export interface TooltipProviderProps {
  /** Tooltips sharing these presentation defaults. */
  children: ReactNode;
  /** Default hover delay in milliseconds. Keyboard focus opens immediately. */
  openDelay?: number;
  /** Default content density for descendant tooltips, including built-in control hints. */
  size?: TooltipSize;
  /** Default arrow visibility for descendant tooltips. */
  arrow?: boolean;
}

export interface TooltipTriggerProps extends PrimitiveTriggerProps {
  /** Visual style of the built-in button. */
  variant?: ButtonVariant;
  /** Control density for the built-in presentation. */
  size?: ButtonSize;
}

export interface TooltipContentProps extends PrimitiveContentProps {
  /** Content density, independent of Tooltip.Trigger's button size. @default 'medium' */
  size?: TooltipSize;
  /** Shows a decorative arrow pointing to the trigger. @default true */
  arrow?: boolean;
  /** Theme-aware semantic color. @default 'default' */
  tone?: TooltipTone;
}
