import { createContext, forwardRef, useContext } from 'react';

import type { KbdGroupProps, KbdProps } from './Kbd.types';

import styles from './Kbd.module.scss';

const KeySize = createContext<KbdProps['size']>('medium');

const Key = forwardRef<HTMLElement, KbdProps>(function Kbd({ className, size, ...props }, ref) {
  const inherited = useContext(KeySize);
  return (
    <kbd
      {...props}
      ref={ref}
      data-size={size ?? inherited}
      className={[styles.key, className].filter(Boolean).join(' ')}
    />
  );
});

const Group = forwardRef<HTMLSpanElement, KbdGroupProps>(function KbdGroup(
  { className, size = 'medium', children, ...props },
  ref,
) {
  return (
    <KeySize.Provider value={size}>
      <span
        role="group"
        {...props}
        ref={ref}
        data-size={size}
        className={[styles.group, className].filter(Boolean).join(' ')}
      >
        {children}
      </span>
    </KeySize.Provider>
  );
});

export const Kbd = Object.assign(Key, { Group });
