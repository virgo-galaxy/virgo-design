import '@/i18n/runtime';

import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import {
  ComponentExample,
  ComponentExampleRuntimeControl,
  ComponentExampleRuntimeProvider,
} from '@/components/docs/ComponentExample';
import CheckboxCheckAllExample from '@/examples/components/checkbox/CheckboxCheckAllExample';
import CommandDialogExample from '@/examples/components/command/CommandDialogExample';
import { dialogExamples } from '@/examples/components/dialog/examples';
import DockControlledExample from '@/examples/components/dock/DockControlledExample';
import DockHandlePositionExample from '@/examples/components/dock/DockHandlePositionExample';
import DockLockPinExample from '@/examples/components/dock/DockLockPinExample';
import { drawerExamples } from '@/examples/components/drawer/examples';
import LayoutControlledSidebarExample from '@/examples/components/layout/LayoutControlledSidebarExample';
import MenuActionsExample from '@/examples/components/menu/MenuActionsExample';
import { popoverExamples } from '@/examples/components/popover/examples';
import RadioBasicExample from '@/examples/components/radio/RadioBasicExample';
import TabsEditableExample from '@/examples/components/tabs/TabsEditableExample';
import { tagExamples } from '@/examples/components/tag/examples';
import ToastIntentsExample from '@/examples/components/toast/ToastIntentsExample';
import ToastPlacementExample from '@/examples/components/toast/ToastPlacementExample';
import ToastStackExample from '@/examples/components/toast/ToastStackExample';
import ToastUndoExample from '@/examples/components/toast/ToastUndoExample';

describe('Independent component examples', () => {
  it('keeps controlled Dock placement and segment selection synchronized after keyboard movement', async () => {
    const user = userEvent.setup();
    render(<DockControlledExample />);
    const group = screen.getByRole('radiogroup', { name: 'Dock placement controls' });
    const top = within(group).getByRole('radio', { name: 'Top' });
    expect(top).toBeChecked();
    top.focus();
    await user.keyboard('{ArrowRight}');
    expect(within(group).getByRole('radio', { name: 'Right' })).toBeChecked();
    const handle = screen.getByRole('button', { name: 'Move inspector' });
    const dock = handle.closest('[data-vd-dock-root]');
    expect(dock).toHaveAttribute('data-edge', 'right');
    fireEvent.keyDown(handle, { key: 'End' });
    expect(dock).toHaveAttribute('data-position', '1');
    await user.click(within(group).getByRole('radio', { name: 'Bottom' }));
    expect(dock).toHaveAttribute('data-position', '1');
    expect(dock).toHaveAttribute('data-edge', 'bottom');
  });

  it('lets arrow keys choose the Dock handle end while retaining the move handle', async () => {
    const user = userEvent.setup();
    render(<DockHandlePositionExample />);
    const group = screen.getByRole('radiogroup', { name: 'Handle position controls' });
    within(group).getByRole('radio', { name: 'Start' }).focus();
    await user.keyboard('{ArrowRight}');
    expect(within(group).getByRole('radio', { name: 'End' })).toBeChecked();
    expect(screen.getByRole('button', { name: 'Handle position example' })).toHaveAttribute(
      'data-position',
      'end',
    );
  });

  it('lets the Dock example pin independently from locking and unlock while pinned', () => {
    render(<DockLockPinExample />);
    const handle = screen.getByRole('button', { name: 'Move inspector dock' });
    const dock = handle.closest('[data-vd-dock-root]');
    fireEvent.click(screen.getByRole('button', { name: 'Pin dock' }));
    expect(dock).toHaveAttribute('data-pinned');
    expect(handle).toBeEnabled();
    fireEvent.click(screen.getByRole('button', { name: 'Lock dock' }));
    expect(handle).toBeDisabled();
    expect(dock).toHaveAttribute('data-pinned');
    fireEvent.click(screen.getByRole('button', { name: 'Unlock dock' }));
    expect(handle).toBeEnabled();
    fireEvent.keyDown(handle, { key: 'End' });
    expect(dock).toHaveAttribute('data-position', '1');
    fireEvent.click(screen.getByRole('button', { name: 'Unpin dock' }));
    expect(dock).not.toHaveAttribute('data-pinned');
    expect(handle).toBeEnabled();
  });
  it('keeps check-all state local to each mounted use case', () => {
    render(
      <>
        <section aria-label="First options">
          <CheckboxCheckAllExample />
        </section>
        <section aria-label="Second options">
          <CheckboxCheckAllExample />
        </section>
      </>,
    );
    const first = within(screen.getByRole('region', { name: 'First options' }));
    const second = within(screen.getByRole('region', { name: 'Second options' }));
    expect(first.getByRole('checkbox', { name: 'Check all' })).toBePartiallyChecked();
    fireEvent.click(first.getByRole('checkbox', { name: 'Check all' }));
    expect(first.getByRole('checkbox', { name: 'Option B' })).toBeChecked();
    expect(second.getByRole('checkbox', { name: 'Option B' })).not.toBeChecked();
    expect(second.getByRole('checkbox', { name: 'Check all' })).toBePartiallyChecked();
  });

  it('uses distinct native radio group names when the same example is rendered twice', () => {
    render(
      <>
        <section aria-label="First radio">
          <RadioBasicExample />
        </section>
        <section aria-label="Second radio">
          <RadioBasicExample />
        </section>
      </>,
    );
    const first = within(screen.getByRole('region', { name: 'First radio' }));
    const second = within(screen.getByRole('region', { name: 'Second radio' }));
    expect(first.getByRole('radio', { name: 'Option B' }).getAttribute('name')).not.toBe(
      second.getByRole('radio', { name: 'Option B' }).getAttribute('name'),
    );
    fireEvent.click(first.getByRole('radio', { name: 'Option A' }));
    expect(first.getByRole('radio', { name: 'Option A' })).toBeChecked();
    expect(second.getByRole('radio', { name: 'Option B' })).toBeChecked();
  });

  it('retains a closable collection through bulk source disclosure without changing its sibling', () => {
    render(
      <ComponentExampleRuntimeProvider>
        <ComponentExampleRuntimeControl />
        <section aria-label="First tags">
          <ComponentExample example={tagExamples.tagClosable} />
        </section>
        <section aria-label="Second tags">
          <ComponentExample example={tagExamples.tagClosable} />
        </section>
      </ComponentExampleRuntimeProvider>,
    );
    const first = within(screen.getByRole('region', { name: 'First tags' }));
    const second = within(screen.getByRole('region', { name: 'Second tags' }));
    fireEvent.click(first.getByRole('button', { name: 'Remove React' }));
    fireEvent.click(screen.getByRole('button', { name: 'Expand all' }));
    fireEvent.click(screen.getByRole('button', { name: 'Collapse all' }));
    expect(first.queryByRole('button', { name: 'Remove React' })).not.toBeInTheDocument();
    expect(second.getByRole('button', { name: 'Remove React' })).toBeInTheDocument();
    fireEvent.click(first.getByRole('button', { name: 'Reset tags' }));
    expect(first.getByRole('button', { name: 'Remove React' })).toBeInTheDocument();
  });

  it('adds and closes editable tabs with active-tab fallback', () => {
    render(<TabsEditableExample />);
    fireEvent.click(screen.getByRole('button', { name: 'Add document tab' }));
    expect(screen.getByRole('tab', { name: 'Tab 4' })).toHaveAttribute('aria-selected', 'true');
    fireEvent.click(screen.getByRole('button', { name: 'Close Tab 4' }));
    expect(screen.queryByRole('tab', { name: 'Tab 4' })).not.toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Tab 3' })).toHaveAttribute('aria-selected', 'true');
  });

  it.each([
    ['dialog', dialogExamples.form],
    ['drawer', drawerExamples.drawerForm],
    ['popover', popoverExamples.popoverForm],
  ] as const)('preserves the %s form through source disclosure', async (_name, example) => {
    const user = userEvent.setup();
    render(<ComponentExample example={example} />);
    await user.click(screen.getByRole('button', { name: 'Edit example' }));
    const input = screen.getByRole('textbox', { name: 'Example name' });
    expect(input).toHaveAttribute('name', 'workspaceName');
    expect(input.closest('form')).toHaveAttribute('data-layout', 'vertical');
    const save = screen.getByRole('button', { name: 'Save changes' });
    expect((save as HTMLButtonElement).form).toBe(input.closest('form'));
    await user.clear(input);
    await user.type(input, 'Independent example');
    await user.click(screen.getByRole('button', { name: 'Save changes' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await user.click(screen.getByRole('button', { name: `View source for ${example.title}` }));
    await user.click(screen.getByRole('button', { name: `Hide source for ${example.title}` }));
    await user.click(screen.getByRole('button', { name: 'Edit example' }));
    expect(screen.getByRole('textbox', { name: 'Example name' })).toHaveValue(
      'Independent example',
    );
  });

  it('scopes command shortcuts to the focused example instead of the document', async () => {
    render(
      <>
        <button>Outside command example</button>
        <CommandDialogExample />
        <CommandDialogExample />
      </>,
    );
    fireEvent.keyDown(screen.getByRole('button', { name: 'Outside command example' }), {
      key: 'k',
      ctrlKey: true,
    });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    const triggers = screen.getAllByRole('button', { name: 'Open command palette' });
    fireEvent.keyDown(triggers[0]!, { key: 'k', ctrlKey: true });
    expect(await screen.findAllByRole('dialog')).toHaveLength(1);
    fireEvent.change(screen.getByRole('combobox', { name: 'Search command palette' }), {
      target: { value: 'home' },
    });
    fireEvent.click(await screen.findByRole('option', { name: 'Open view A' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(screen.getByText('Selected: action-a')).toBeInTheDocument();
    expect(screen.getByText('Selected: No command selected.')).toBeInTheDocument();
  });

  it('keeps toast providers, viewports, and undo feedback separate', async () => {
    const user = userEvent.setup();
    render(
      <>
        <ToastIntentsExample />
        <ToastUndoExample />
      </>,
    );
    await user.click(screen.getByRole('button', { name: 'Show success' }));
    const statusViewport = screen.getByRole('region', { name: 'Status messages' });
    const archiveViewport = screen.getByRole('region', { name: 'Archive messages' });
    expect(statusViewport.querySelectorAll('[data-toast-root]')).toHaveLength(1);
    expect(archiveViewport.querySelectorAll('[data-toast-root]')).toHaveLength(0);
    await user.click(screen.getByRole('button', { name: 'Archive with Undo' }));
    expect(archiveViewport.querySelectorAll('[data-toast-root]')).toHaveLength(1);
    await user.click(within(archiveViewport).getByRole('button', { name: 'Undo' }));
    expect(screen.getByText('Document is in your example.')).toBeInTheDocument();
    expect(statusViewport.querySelectorAll('[data-toast-root]')).toHaveLength(1);
  });

  it.each([
    [ToastIntentsExample, 'Status messages'],
    [ToastUndoExample, 'Archive messages'],
    [ToastStackExample, 'Stacked messages'],
    [ToastPlacementExample, 'Positioned messages'],
  ] as const)('keeps the %s viewport inside its preview canvas (%s)', (Example, name) => {
    const { container } = render(<Example />);
    expect(container).toContainElement(screen.getByRole('region', { name }));
  });

  it('stacks local toasts and dismisses only the selected message', async () => {
    const user = userEvent.setup();
    render(<ToastStackExample />);
    const viewport = screen.getByRole('region', { name: 'Stacked messages' });
    await user.click(screen.getByRole('button', { name: 'Add two toasts' }));
    expect(within(viewport).getAllByRole('status')).toHaveLength(2);
    await user.click(within(viewport).getAllByRole('button', { name: 'Dismiss notification' })[0]!);
    expect(within(viewport).getAllByRole('status')).toHaveLength(1);
    expect(within(viewport).getByRole('status')).toHaveAccessibleName('Message # 2');
    await user.click(screen.getByRole('button', { name: 'Add two toasts' }));
    expect(within(viewport).getAllByRole('status')).toHaveLength(3);
  });

  it('reopens the positioned toast after dismissal and switches placement', async () => {
    const user = userEvent.setup();
    render(<ToastPlacementExample />);
    const viewport = screen.getByRole('region', { name: 'Positioned messages' });
    for (const placement of ['top-start', 'bottom-center', 'top-start']) {
      await user.click(screen.getByRole('button', { name: placement }));
      expect(viewport).toHaveAttribute('data-placement', placement);
      expect(within(viewport).getByRole('status', { name: placement })).toBeInTheDocument();
      await user.click(within(viewport).getByRole('button', { name: 'Dismiss message' }));
      expect(within(viewport).queryByRole('status')).not.toBeInTheDocument();
    }
  });

  it('starts action menus closed and reports local selection', async () => {
    const user = userEvent.setup();
    render(<MenuActionsExample />);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Actions' }));
    await user.click(screen.getByRole('menuitem', { name: 'Rename' }));
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
    expect(screen.getByRole('status')).toHaveTextContent('Rename');
  });

  it('retains the external sidebar toggle and its controls relationship', () => {
    render(<LayoutControlledSidebarExample />);
    const toggle = screen.getByRole('button', { name: 'Collapse sidebar' });
    const sidebar = document.getElementById(toggle.getAttribute('aria-controls')!);
    expect(sidebar).toHaveAttribute('data-state', 'expanded');
    fireEvent.click(toggle);
    expect(sidebar).toHaveAttribute('data-state', 'collapsed');
    expect(screen.getByRole('button', { name: 'Expand sidebar' })).toBe(toggle);
    fireEvent.click(toggle);
    expect(sidebar).toHaveAttribute('data-state', 'expanded');
  });
});
