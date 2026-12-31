import type { HTMLAttributes } from 'react';

export interface KbdProps extends HTMLAttributes<HTMLElement> {
  /** Keycap density. @default 'medium' */
  size?: 'small' | 'medium';
}

export interface KbdGroupProps extends HTMLAttributes<HTMLSpanElement> {
  /** Default size of the keys in this shortcut. @default 'medium' */
  size?: KbdProps['size'];
}
