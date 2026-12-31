import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { createToastManager, Toaster } from './index';

afterEach(() => {
  vi.useRealTimers();
});

describe('Toaster', () => {
  it('queues before mounting, updates IDs in place, scopes stacks and dismisses messages', () => {
    const toast = createToastManager();
    const other = createToastManager();
    const id = toast.info('Saving', { id: 'save', duration: 0 });
    other.success('Elsewhere');
    const { unmount } = render(<Toaster placement="top-center" manager={toast} />);
    expect(screen.getByRole('region')).toHaveAttribute('data-placement', 'top-center');
    expect(screen.queryByText('Elsewhere')).toBeNull();
    const node = screen.getByRole('status');
    act(() => {
      toast.success('Saved', { id, description: 'All done' });
    });
    expect(screen.getByRole('status')).toBe(node);
    expect(node).toHaveAttribute('data-intent', 'success');
    expect(node).toHaveAccessibleDescription('All done');
    act(() => {
      toast.update(id, { title: 'Done', priority: 'assertive' });
    });
    expect(screen.getByRole('alert')).toHaveTextContent('Done');
    fireEvent.click(screen.getByRole('button'));
    expect(screen.queryByRole('alert')).toBeNull();
    act(() => {
      toast.update(id, { title: 'Missing' });
      toast.error('First');
      toast.warning('Second');
    });
    expect(screen.getAllByRole('status')).toHaveLength(2);
    act(() => toast.dismiss());
    expect(screen.queryByRole('status')).toBeNull();
    unmount();
    expect(other.getSnapshot()).toHaveLength(1);
  });
  it('restarts a replaced notification without losing focus or bypassing pause', () => {
    vi.useFakeTimers();
    const toast = createToastManager();
    render(<Toaster manager={toast} />);
    act(() => {
      toast.info('Saving', { id: 'a', duration: 500 });
    });
    act(() => vi.advanceTimersByTime(400));
    const close = screen.getByRole('button');
    act(() => close.focus());
    act(() => {
      toast.update('a', { title: 'Updated' });
    });
    act(() => vi.advanceTimersByTime(800));
    expect(close).toHaveFocus();
    act(() => close.blur());
    act(() => vi.advanceTimersByTime(499));
    expect(screen.getByText('Updated')).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(1));
    expect(screen.queryByText('Updated')).toBeNull();
  });
});
