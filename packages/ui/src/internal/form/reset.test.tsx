import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { expect, it, vi } from 'vitest';

import { Slider, TimePicker } from '../../index';

it('resets the native values, fill and selected hour together unless React cancels reset', async () => {
  const change = vi.fn();
  const cancel = vi.fn().mockImplementationOnce((event) => event.preventDefault());
  render(
    <form aria-label="Settings" onReset={cancel}>
      <Slider name="level" defaultValue={20} onValueChange={change} />
      <TimePicker name="time" aria-label="Time" defaultValue="12:00" onValueChange={change} />
    </form>,
  );
  const form = screen.getByRole('form') as HTMLFormElement;
  const slider = screen.getByRole('slider');
  const time = screen.getByLabelText('Time');
  fireEvent.change(slider, { target: { value: '40' } });
  fireEvent.change(time, { target: { value: '14:00' } });
  await act(async () => {
    form.reset();
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
  expect([...new FormData(form)]).toEqual([
    ['level', '40'],
    ['time', '14:00'],
  ]);
  expect(slider).toHaveStyle({ '--slider-progress': '40%' });
  await act(async () => {
    form.reset();
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
  expect([...new FormData(form)]).toEqual([
    ['level', '20'],
    ['time', '12:00'],
  ]);
  expect(slider).toHaveStyle({ '--slider-progress': '20%' });
  fireEvent.click(time);
  expect(
    within(await screen.findByRole('listbox', { name: 'Hours' })).getByRole('option', {
      name: '12',
    }),
  ).toHaveAttribute('aria-selected', 'true');
  expect(change).toHaveBeenCalledTimes(2);
});
