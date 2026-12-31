import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { expect, it } from 'vitest';

import { Kbd } from './index';

it('renders semantic keycaps, inherits size and names a non-interactive shortcut', () => {
  const key = createRef<HTMLElement>();
  const group = createRef<HTMLSpanElement>();
  render(
    <Kbd.Group ref={group} aria-label="Command K" size="small">
      <Kbd ref={key}>⌘</Kbd>
      <Kbd size="medium">K</Kbd>
    </Kbd.Group>,
  );
  expect(screen.getByRole('group', { name: 'Command K' })).toBe(group.current);
  expect(key.current?.tagName).toBe('KBD');
  expect(key.current).toHaveAttribute('data-size', 'small');
  expect(screen.getByText('K')).toHaveAttribute('data-size', 'medium');
  expect(screen.queryByRole('button')).toBeNull();
});
