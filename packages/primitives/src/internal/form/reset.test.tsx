import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';

import { Select, Slider, TimePicker } from '../../index';

it('restores single and multiple selections only after an uncancelled reset', async () => {
  const user = userEvent.setup();
  const change = vi.fn();
  const { container } = render(
    <form>
      <Select name="single" defaultValue="a" onValueChange={change}>
        <Select.Trigger>A</Select.Trigger>
        <Select.Content>
          <Select.Option value="a">One</Select.Option>
          <Select.Option value="b">Two</Select.Option>
        </Select.Content>
      </Select>
      <Select.Multiple name="many" onValueChange={change}>
        <Select.Trigger>B</Select.Trigger>
        <Select.Content>
          <Select.Option value="c">Three</Select.Option>
        </Select.Content>
      </Select.Multiple>
    </form>,
  );
  const form = container.querySelector('form')!;
  await user.click(screen.getByRole('button', { name: 'A' }));
  await user.click(screen.getByRole('option', { name: 'Two' }));
  await user.click(screen.getByRole('button', { name: 'B' }));
  await user.click(screen.getByRole('option', { name: 'Three' }));
  change.mockClear();
  form.addEventListener('reset', (event) => event.preventDefault(), { once: true });
  await act(async () => {
    form.reset();
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
  expect([...new FormData(form)]).toEqual([
    ['single', 'b'],
    ['many', 'c'],
  ]);
  await act(async () => {
    form.reset();
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
  expect([...new FormData(form)]).toEqual([['single', 'a']]);
  expect(change).not.toHaveBeenCalled();
});

it('resets inputs associated by form id, leaving controlled values and callbacks alone', async () => {
  const change = vi.fn();
  render(
    <>
      <form id="settings" aria-label="Settings" />
      <Slider form="settings" name="level" defaultValue={20} onValueChange={change} />
      <TimePicker
        form="settings"
        name="start"
        aria-label="Start"
        defaultValue="12:00"
        onValueChange={change}
      />
      <TimePicker form="settings" name="end" value="16:00" onValueChange={change} />
    </>,
  );
  const form = screen.getByRole('form') as HTMLFormElement;
  fireEvent.change(screen.getByRole('slider'), { target: { value: '22' } });
  fireEvent.change(screen.getByLabelText('Start'), { target: { value: '14:00' } });
  expect(change).toHaveBeenCalledTimes(2);
  await act(async () => {
    form.reset();
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
  expect([...new FormData(form)]).toEqual([
    ['level', '20'],
    ['start', '12:00'],
    ['end', '16:00'],
  ]);
  expect(change).toHaveBeenCalledTimes(2);
});
