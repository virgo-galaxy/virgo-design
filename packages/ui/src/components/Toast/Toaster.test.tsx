import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Dialog } from '../Dialog';
import { createToastManager, Toaster } from './index';

afterEach(() => {
  vi.useRealTimers();
});

describe('Toaster', () => {
  it('keeps portalled feedback usable across nested modals without exposing the background', async () => {
    const user = userEvent.setup();
    const toast = createToastManager();
    render(
      <>
        <button>Outside</button>
        <div aria-live="polite">Unrelated live region</div>
        <Toaster manager={toast} placement="top-center" />
        <Dialog defaultOpen>
          <Dialog.Portal>
            <Dialog.Content aria-label="Settings">
              <Dialog>
                <Dialog.Trigger>Open child</Dialog.Trigger>
                <Dialog.Portal>
                  <Dialog.Content aria-label="Child">
                    <button>Inside</button>
                  </Dialog.Content>
                </Dialog.Portal>
              </Dialog>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog>
      </>,
    );
    await user.click(screen.getByText('Open child'));
    act(() => {
      toast.error('Conflict', { duration: 0 });
    });
    const inside = screen.getByText('Inside');
    const message = screen.getByRole('status');
    expect(message.closest('[inert]')).toBeNull();
    for (const text of ['Open child', 'Outside', 'Unrelated live region']) {
      expect(screen.getByText(text).closest('[inert]')).not.toBeNull();
    }
    await user.keyboard('{F8}');
    expect(message).toContainElement(document.activeElement as HTMLElement);
    await user.keyboard('{Escape}');
    expect(inside).toHaveFocus();
    await user.keyboard('{F8}');
    await user.tab();
    expect(inside).toHaveFocus();
    await user.click(message.querySelector('button')!);
    expect(screen.queryByRole('status')).toBeNull();
    expect(inside).toHaveFocus();
    await user.keyboard('{F8}');
    expect(inside).toHaveFocus();
    act(() => {
      toast.info('Second', { duration: 0 });
    });
    // WebKit may focus the notification region when a button is clicked.
    screen.getByRole('region').focus();
    act(() => toast.dismiss());
    await vi.waitFor(() => expect(inside).toHaveFocus());
    expect(screen.getByRole('dialog', { name: 'Child' })).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(screen.getByRole('button', { name: 'Open child' })).toHaveFocus();
    expect(screen.getByText('Outside').closest('[inert]')).not.toBeNull();
    await user.keyboard('{Escape}');
    expect(screen.getByText('Outside').closest('[inert]')).toBeNull();
  });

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
