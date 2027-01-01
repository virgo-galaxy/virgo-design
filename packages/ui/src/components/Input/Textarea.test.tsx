import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { Textarea } from './Textarea';
import type { TextareaSize } from './Textarea.types';

describe('Textarea', () => {
  it('grows from rows, caps the height and restores native sizing on opt-out', () => {
    const props = {
      autoSize: true,
      rows: 2,
      maxRows: 3,
      style: {
        lineHeight: '20px',
        padding: '4px',
        border: '1px solid',
        boxSizing: 'border-box' as const,
      },
    };
    const { rerender } = render(<Textarea {...props} />);
    const field = screen.getByRole('textbox');
    const height = () => field.style.getPropertyValue('--textarea-auto-height');
    expect(height()).toBe('50px');
    Object.defineProperty(field, 'scrollHeight', {
      configurable: true,
      get: () => (field.textContent || (field as HTMLTextAreaElement).value ? 108 : 28),
    });
    fireEvent.input(field, { target: { value: 'long' } });
    expect(height()).toBe('70px');
    expect(field.style.getPropertyValue('--textarea-auto-overflow')).toBe('auto');
    fireEvent.input(field, { target: { value: '' } });
    expect(height()).toBe('50px');
    rerender(<Textarea />);
    expect(height()).toBe('');
    expect(field).not.toHaveAttribute('data-auto-size');
  });

  it('reports visible row metrics only on auto-size changes, including controlled updates', () => {
    const change = vi.fn();
    const props = { style: { lineHeight: '20px', padding: 0 }, maxRows: 3, onHeightChange: change };
    const { rerender } = render(<Textarea {...props} />);
    expect(change).not.toHaveBeenCalled();
    const field = screen.getByRole('textbox');
    Object.defineProperty(field, 'scrollHeight', {
      configurable: true,
      get: () => (field as HTMLTextAreaElement).value.length * 20,
    });
    rerender(<Textarea {...props} autoSize />);
    expect(change).toHaveBeenLastCalledWith(20, { rowHeight: 20, rows: 1 });
    fireEvent.input(field, { target: { value: 'abcd' } });
    fireEvent.input(field, { target: { value: 'abcde' } });
    expect(change).toHaveBeenCalledTimes(2);
    expect(change).toHaveBeenLastCalledWith(60, { rowHeight: 20, rows: 3 });
    rerender(<Textarea {...props} autoSize maxRows={2} />);
    expect(change).toHaveBeenLastCalledWith(40, { rowHeight: 20, rows: 2 });
    rerender(
      <Textarea {...props} autoSize maxRows={2} onHeightChange={(...args) => change(...args)} />,
    );
    expect(change).toHaveBeenCalledTimes(3);
  });

  it('uses the default medium size', () => {
    render(<Textarea aria-label="Description" />);

    expect(screen.getByRole('textbox', { name: 'Description' })).toHaveAttribute(
      'data-size',
      'medium',
    );
  });

  it.each<TextareaSize>(['mini', 'small', 'medium', 'large'])('supports the %s size', (size) => {
    render(<Textarea aria-label={`${size} textarea`} size={size} />);

    expect(screen.getByRole('textbox', { name: `${size} textarea` })).toHaveAttribute(
      'data-size',
      size,
    );
  });

  it('preserves native disabled and read-only states', () => {
    const { rerender } = render(<Textarea disabled aria-label="Description" />);

    let textarea = screen.getByRole('textbox', { name: 'Description' });
    expect(textarea).toBeDisabled();
    expect(textarea).toHaveAttribute('data-disabled', 'true');

    rerender(<Textarea readOnly aria-label="Description" />);

    textarea = screen.getByRole('textbox', { name: 'Description' });
    expect(textarea).toHaveAttribute('readonly');
    expect(textarea).toHaveAttribute('data-readonly', 'true');
  });

  it('maps the invalid prop to visual state and aria-invalid', () => {
    render(<Textarea invalid aria-label="Description" />);

    const textarea = screen.getByRole('textbox', { name: 'Description' });

    expect(textarea).toHaveAttribute('aria-invalid', 'true');
    expect(textarea).toHaveAttribute('data-invalid', 'true');
  });

  it('honors an explicit aria-invalid value for the visual state', () => {
    render(<Textarea aria-invalid="grammar" aria-label="Description" />);

    const textarea = screen.getByRole('textbox', { name: 'Description' });

    expect(textarea).toHaveAttribute('aria-invalid', 'grammar');
    expect(textarea).toHaveAttribute('data-invalid', 'true');
  });

  it('forwards native props, className, events, and refs through the primitive', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const ref = createRef<HTMLTextAreaElement>();

    render(
      <Textarea
        ref={ref}
        aria-label="Description"
        className="consumer-textarea"
        name="description"
        onChange={onChange}
        placeholder="Describe the item"
        rows={4}
      />,
    );

    const textarea = screen.getByRole('textbox', { name: 'Description' });

    expect(textarea).toHaveClass('consumer-textarea');
    expect(textarea).toHaveAttribute('name', 'description');
    expect(textarea).toHaveAttribute('placeholder', 'Describe the item');
    expect(textarea).toHaveAttribute('rows', '4');
    expect(ref.current).toBe(textarea);

    await user.type(textarea, 'Example');

    expect(onChange).toHaveBeenCalled();
  });
});
