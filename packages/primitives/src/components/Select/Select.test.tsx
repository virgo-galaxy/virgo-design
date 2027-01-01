import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { Dialog } from '../Dialog';
import { Select } from './index';

function PrimitiveSelectExample({ onValueChange }: { onValueChange?: (value: string) => void }) {
  return (
    <Select defaultValue="design" onValueChange={onValueChange}>
      <Select.Trigger aria-label="Item">Choose item</Select.Trigger>
      <Select.Content>
        <Select.Option value="design">Item A</Select.Option>
        <Select.Option value="docs">Item B</Select.Option>
        <Select.Option disabled value="retro">
          Item C
        </Select.Option>
      </Select.Content>
    </Select>
  );
}

describe('Select primitive', () => {
  it('matches closed prefixes across fragments and groups, skipping disabled options and IME input', async () => {
    const user = userEvent.setup();
    const change = vi.fn();
    render(
      <Select typeaheadOnTrigger defaultValue="tw" onValueChange={change}>
        <Select.Trigger>Language</Select.Trigger>
        <Select.Content>
          <Select.Group>
            <Select.Option value="tw">繁體中文</Select.Option>
            <Select.Option value="es" disabled>
              Español
            </Select.Option>
          </Select.Group>
          <Select.Separator />
          <>
            <Select.Option value="en">
              <strong>English</strong> (US)
            </Select.Option>
            <Select.Option value="ee" textValue="Estonian">
              <span>ET</span>
            </Select.Option>
          </>
        </Select.Content>
      </Select>,
    );
    const trigger = screen.getByRole('button');
    trigger.focus();
    fireEvent.keyDown(trigger, { key: 'e', isComposing: true });
    fireEvent.keyDown(trigger, { key: 'e', ctrlKey: true });
    expect(change).not.toHaveBeenCalled();
    await user.keyboard('ee');
    expect(change.mock.calls).toEqual([['en'], ['ee']]);
    await user.keyboard('s');
    expect(change).toHaveBeenCalledTimes(2);
    expect(trigger).toHaveFocus();
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('listbox')).toBeNull();
  });

  it('keeps the existing closed shortcuts and edge focus unless opted in', async () => {
    const user = userEvent.setup();
    const change = vi.fn();
    render(<PrimitiveSelectExample onValueChange={change} />);
    screen.getByRole('button').focus();
    await user.keyboard('i');
    expect(change).not.toHaveBeenCalled();
    await user.keyboard('{ArrowUp}');
    expect(screen.getByRole('option', { name: 'Item B' })).toHaveFocus();
  });

  it.each([true, false])(
    'preserves the CSS height limit without a selection (aligned: %s)',
    async (aligned) => {
      const user = userEvent.setup();
      render(
        <Select>
          <Select.Trigger>Options</Select.Trigger>
          <Select.Content alignItemWithTrigger={aligned} style={{ maxHeight: 172 }}>
            <Select.Option value="en">English</Select.Option>
          </Select.Content>
        </Select>,
      );
      await user.click(screen.getByRole('button'));
      expect(screen.getByRole('listbox').style.maxHeight).toBe('172px');
    },
  );

  it('keeps focus on the aligned selection and consumes only the top Escape', async () => {
    const user = userEvent.setup();
    render(
      <Dialog defaultOpen>
        <Dialog.Portal>
          <Dialog.Content aria-label="Settings">
            <Select defaultValue="tw">
              <Select.Trigger>Language</Select.Trigger>
              <Select.Content alignItemWithTrigger>
                <Select.Option value="en">English</Select.Option>
                <Select.Option value="tw">繁體中文</Select.Option>
                <Select.Option value="ja">日本語</Select.Option>
              </Select.Content>
            </Select>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog>,
    );
    const trigger = screen.getByRole('button');
    const escaped = vi.fn();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') escaped();
    };
    window.addEventListener('keydown', handleKeyDown);
    try {
      for (const key of ['ArrowDown', 'ArrowUp']) {
        trigger.focus();
        await user.keyboard('{' + key + '}');
        const selected = screen.getByRole('option', { name: '繁體中文' });
        expect(selected).toHaveFocus();
        fireEvent.keyDown(selected, { key: 'Enter', isComposing: true });
        expect(fireEvent.keyDown(selected, { key: 'Escape', isComposing: true })).toBe(true);
        expect(fireEvent.keyDown(selected, { key: 'Escape', keyCode: 229 })).toBe(true);
        expect(selected).toHaveFocus();
        expect(escaped).not.toHaveBeenCalled();
        await user.keyboard('{Escape}');
        expect(escaped).not.toHaveBeenCalled();
        expect(trigger).toHaveFocus();
        expect(screen.getByRole('dialog')).toBeInTheDocument();
      }
    } finally {
      window.removeEventListener('keydown', handleKeyDown);
    }
  });

  it('focuses the selection only after positioning and dismisses one layer at a time', async () => {
    const user = userEvent.setup();
    const visibility: string[] = [];
    render(
      <Dialog defaultOpen>
        <Dialog.Portal>
          <Dialog.Content>
            <Dialog.Title>Settings</Dialog.Title>
            <Select defaultValue="ja">
              <Select.Trigger>Language</Select.Trigger>
              <Select.Content
                onFocus={(event) => visibility.push(event.currentTarget.style.visibility)}
              >
                <Select.Option value="en">English</Select.Option>
                <Select.Option value="ja">Japanese</Select.Option>
              </Select.Content>
            </Select>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog>,
    );
    const trigger = screen.getByRole('button', { name: 'Language' });
    trigger.focus();
    await user.keyboard('{Enter}');
    expect(visibility).toEqual(['visible']);
    expect(screen.getByRole('option', { name: 'Japanese' })).toHaveFocus();
    await user.keyboard('{ArrowUp}');
    expect(screen.getByRole('option', { name: 'English' })).toHaveFocus();
    await user.keyboard('{Escape}');
    expect(trigger).toHaveFocus();
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('keeps Escape available if no enabled option can take focus', async () => {
    const user = userEvent.setup();
    render(
      <Select>
        <Select.Trigger>Language</Select.Trigger>
        <Select.Content>
          <Select.Option value="en" disabled>
            English
          </Select.Option>
        </Select.Content>
      </Select>,
    );
    const trigger = screen.getByRole('button');
    await user.click(trigger);
    expect(screen.getByRole('listbox')).toHaveFocus();
    await user.keyboard('{Escape}');
    expect(trigger).toHaveFocus();
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('toggles multiple options with the keyboard, keeps the list open and submits repeated form values', async () => {
    const user = userEvent.setup();
    const change = vi.fn();
    render(
      <form aria-label="Filters">
        <Select.Multiple name="status" onValueChange={change}>
          <Select.Trigger aria-label="Status">All</Select.Trigger>
          <Select.Content>
            <Select.Option value="todo">Todo</Select.Option>
            <Select.Option value="done">Done</Select.Option>
            <Select.Option disabled value="hidden">
              Hidden
            </Select.Option>
          </Select.Content>
        </Select.Multiple>
      </form>,
    );
    const trigger = screen.getByRole('button', { name: 'Status' });
    trigger.focus();
    await user.keyboard('{ArrowDown} {ArrowDown}{Enter}');
    expect(screen.getByRole('listbox')).toHaveAttribute('aria-multiselectable', 'true');
    expect(change).toHaveBeenLastCalledWith(['todo', 'done']);
    expect(screen.getByRole('option', { name: 'Done' })).toHaveFocus();
    expect(new FormData(screen.getByRole('form') as HTMLFormElement).getAll('status')).toEqual([
      'todo',
      'done',
    ]);
    await user.keyboard(' ');
    expect(change).toHaveBeenLastCalledWith(['todo']);
    await user.keyboard('{Escape}');
    expect(trigger).toHaveFocus();
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });
  it('opens a listbox from the native button trigger and selects an option', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    render(<PrimitiveSelectExample onValueChange={onValueChange} />);

    const trigger = screen.getByRole('button', { name: 'Item' });

    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    await user.click(trigger);

    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Item A' })).toHaveAttribute('aria-selected', 'true');

    await user.click(screen.getByRole('option', { name: 'Item B' }));

    expect(onValueChange).toHaveBeenCalledWith('docs');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('supports ArrowDown, ArrowUp, Home, End, Enter, and Escape navigation', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    render(<PrimitiveSelectExample onValueChange={onValueChange} />);

    const trigger = screen.getByRole('button', { name: 'Item' });
    trigger.focus();

    await user.keyboard('{ArrowDown}');

    const design = screen.getByRole('option', { name: 'Item A' });
    const docs = screen.getByRole('option', { name: 'Item B' });

    expect(design).toHaveFocus();

    await user.keyboard('{ArrowDown}');
    expect(docs).toHaveFocus();

    await user.keyboard('{Home}');
    expect(design).toHaveFocus();

    await user.keyboard('{End}');
    expect(docs).toHaveFocus();

    await user.keyboard('{Enter}');
    expect(onValueChange).toHaveBeenCalledWith('docs');
    expect(trigger).toHaveFocus();

    await user.keyboard('{ArrowUp}');
    expect(screen.getByRole('option', { name: 'Item B' })).toHaveFocus();

    await user.keyboard('{Escape}');
    expect(trigger).toHaveFocus();
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('supports character typeahead across enabled options', async () => {
    const user = userEvent.setup();

    render(<PrimitiveSelectExample />);

    const trigger = screen.getByRole('button', { name: 'Item' });
    trigger.focus();

    await user.keyboard('{ArrowDown}');
    await user.keyboard('i');

    expect(screen.getByRole('option', { name: 'Item B' })).toHaveFocus();
  });

  it('does not select disabled options', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    render(<PrimitiveSelectExample onValueChange={onValueChange} />);

    await user.click(screen.getByRole('button', { name: 'Item' }));

    const disabledOption = screen.getByRole('option', { name: 'Item C' });
    expect(disabledOption).toHaveAttribute('aria-disabled', 'true');

    await user.click(disabledOption);

    expect(onValueChange).not.toHaveBeenCalled();
    expect(screen.getByRole('listbox')).toBeInTheDocument();
  });

  it('supports controlled value and open state', async () => {
    const user = userEvent.setup();

    function ControlledSelect() {
      const [value, setValue] = useState('design');
      const [open, setOpen] = useState(false);

      return (
        <Select value={value} onValueChange={setValue} open={open} onOpenChange={setOpen}>
          <Select.Trigger aria-label="Controlled item">{value}</Select.Trigger>
          <Select.Content>
            <Select.Option value="design">Item A</Select.Option>
            <Select.Option value="docs">Item B</Select.Option>
          </Select.Content>
        </Select>
      );
    }

    render(<ControlledSelect />);

    const trigger = screen.getByRole('button', { name: 'Controlled item' });
    expect(trigger).toHaveTextContent('design');

    await user.click(trigger);
    await user.click(screen.getByRole('option', { name: 'Item B' }));

    expect(trigger).toHaveTextContent('docs');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('disables the trigger and can submit the selected value through a hidden input', () => {
    const { container } = render(
      <Select disabled defaultValue="design" name="item">
        <Select.Trigger aria-label="Disabled item">Choose item</Select.Trigger>
        <Select.Content>
          <Select.Option value="design">Item A</Select.Option>
        </Select.Content>
      </Select>,
    );

    expect(screen.getByRole('button', { name: 'Disabled item' })).toBeDisabled();
    expect(container.querySelector('input[name="item"]')).toHaveValue('design');
  });
});

it('portals, inherits theme and flips near the bottom viewport boundary', async () => {
  const original = HTMLElement.prototype.getBoundingClientRect;
  const rect = vi
    .spyOn(HTMLElement.prototype, 'getBoundingClientRect')
    .mockImplementation(function (this: HTMLElement) {
      if (this.getAttribute('role') === 'listbox')
        return {
          x: 0,
          y: 0,
          top: 0,
          left: 0,
          right: 200,
          bottom: 160,
          width: 200,
          height: 160,
          toJSON: () => {},
        };
      if (this.tagName === 'BUTTON')
        return {
          x: 30,
          y: 740,
          top: 740,
          left: 30,
          right: 230,
          bottom: 768,
          width: 200,
          height: 28,
          toJSON: () => {},
        };
      return original.call(this);
    });
  try {
    const { container } = render(
      <div data-theme="dark">
        <PrimitiveSelectExample />
      </div>,
    );
    await userEvent.setup().click(screen.getByRole('button', { name: 'Item' }));
    const content = screen.getByRole('listbox');
    expect(container).not.toContainElement(content);
    expect(content).toHaveAttribute('data-theme', 'dark');
    expect(content).toHaveAttribute('data-side', 'top');
    expect(content.style.position).toBe('fixed');
  } finally {
    rect.mockRestore();
  }
});
