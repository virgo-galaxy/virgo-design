import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Table } from '../Table';
import { Tooltip } from './index';

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe('Tooltip UI', () => {
  it('inherits hover delay through nested providers and accepts a local zero delay', () => {
    vi.useFakeTimers();
    render(
      <Tooltip.Provider openDelay={350}>
        <Tooltip.Provider arrow={false}>
          <Tooltip>
            <Tooltip.Trigger>First</Tooltip.Trigger>
            <Tooltip.Content>Delayed</Tooltip.Content>
          </Tooltip>
          <Tooltip openDelay={0}>
            <Tooltip.Trigger>Next</Tooltip.Trigger>
            <Tooltip.Content>Immediate</Tooltip.Content>
          </Tooltip>
        </Tooltip.Provider>
      </Tooltip.Provider>,
    );
    fireEvent.pointerEnter(screen.getByRole('button', { name: 'First' }));
    act(() => vi.advanceTimersByTime(349));
    expect(screen.queryByText('Delayed')).toBeNull();
    act(() => vi.advanceTimersByTime(1));
    expect(screen.getByText('Delayed')).toBeInTheDocument();
    fireEvent.pointerEnter(screen.getByRole('button', { name: 'Next' }));
    expect(screen.getByText('Immediate')).toBeInTheDocument();
  });
  it('inherits presentation through portals and updates arrows without remounting content', () => {
    const example = (arrow: boolean) => (
      <Tooltip.Provider size="small" arrow={arrow}>
        <Tooltip defaultOpen>
          <Tooltip.Trigger>Help</Tooltip.Trigger>
          <Tooltip.Content>Description</Tooltip.Content>
        </Tooltip>
      </Tooltip.Provider>
    );
    const { rerender } = render(example(true));
    const panel = screen.getByRole('tooltip');
    expect(panel).toHaveAttribute('data-size', 'small');
    expect(panel.querySelector('[data-slot="arrow"]')).not.toBeNull();
    rerender(example(false));
    expect(screen.getByRole('tooltip')).toBe(panel);
    expect(panel.querySelector('[data-slot="arrow"]')).toBeNull();
  });

  it('merges nested presentation defaults and respects explicit content options', () => {
    const example = (explicit: boolean) => (
      <Tooltip.Provider size="small" arrow={false}>
        <Tooltip.Provider size="medium">
          <Tooltip defaultOpen>
            <Tooltip.Trigger>Help</Tooltip.Trigger>
            <Tooltip.Content {...(explicit ? ({ size: 'small', arrow: true } as const) : {})}>
              Description
            </Tooltip.Content>
          </Tooltip>
        </Tooltip.Provider>
      </Tooltip.Provider>
    );
    const { rerender } = render(example(false));
    const panel = screen.getByRole('tooltip');
    expect(panel).toHaveAttribute('data-size', 'medium');
    expect(panel.querySelector('[data-slot="arrow"]')).toBeNull();
    rerender(example(true));
    expect(panel).toHaveAttribute('data-size', 'small');
    expect(panel.querySelector('[data-slot="arrow"]')).not.toBeNull();
  });

  it('applies presentation defaults to built-in table sorting hints', () => {
    render(
      <Tooltip.Provider size="medium" arrow>
        <Table.SortButton>Column</Table.SortButton>
      </Tooltip.Provider>,
    );
    fireEvent.focus(screen.getByRole('button'));
    const panel = screen.getByRole('tooltip');
    expect(panel).toHaveAttribute('data-size', 'medium');
    expect(panel.querySelector('[data-slot="arrow"]')).not.toBeNull();
  });

  it('defaults content to medium independently of trigger size', () => {
    render(
      <Tooltip defaultOpen>
        <Tooltip.Trigger size="small">Help</Tooltip.Trigger>
        <Tooltip.Content>Default density</Tooltip.Content>
      </Tooltip>,
    );
    expect(screen.getByRole('button')).toHaveAttribute('data-size', 'small');
    expect(screen.getByRole('tooltip')).toHaveAttribute('data-size', 'medium');
  });

  it.each(['small', 'medium'] as const)(
    'supports the %s content size through the portal',
    (size) => {
      const { container } = render(
        <div data-theme="dark">
          <Tooltip defaultOpen>
            <Tooltip.Trigger>Help</Tooltip.Trigger>
            <Tooltip.Content size={size} className="consumer-tooltip">
              Description
            </Tooltip.Content>
          </Tooltip>
        </div>,
      );
      const panel = screen.getByRole('tooltip');
      expect(panel).toHaveAttribute('data-size', size);
      expect(panel).toHaveAttribute('data-theme', 'dark');
      expect(panel).toHaveClass('consumer-tooltip');
      expect(panel).not.toHaveAttribute('size');
      expect(container).not.toContainElement(panel);
    },
  );

  it('passes closeOnClick through to the primitive without blocking actions', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Tooltip defaultOpen closeOnClick={false}>
        <Tooltip.Trigger onClick={onClick}>Action</Tooltip.Trigger>
        <Tooltip.Content size="small">Feedback</Tooltip.Content>
      </Tooltip>,
    );
    const panel = screen.getByRole('tooltip');
    await user.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledOnce();
    expect(screen.getByRole('tooltip')).toBe(panel);
    expect(panel).toHaveAttribute('data-state', 'open');
  });

  it.each([false, true])(
    'preserves ordinary exit and skips it only for smooth handoff (%s)',
    (smoothTransition) => {
      vi.useFakeTimers();
      const original = window.getComputedStyle;
      vi.spyOn(window, 'getComputedStyle').mockImplementation((element, pseudo) => {
        const style = original(element, pseudo);
        if (element.getAttribute('role') === 'tooltip')
          Object.defineProperties(style, {
            animationName: { value: 'tooltip-exit', configurable: true },
            animationDuration: { value: '0.12s', configurable: true },
            animationDelay: { value: '0s', configurable: true },
          });
        return style;
      });
      render(
        <>
          <Tooltip smoothTransition={smoothTransition} openDelay={0}>
            <Tooltip.Trigger>First</Tooltip.Trigger>
            <Tooltip.Content>First description</Tooltip.Content>
          </Tooltip>
          <Tooltip smoothTransition={smoothTransition} openDelay={0}>
            <Tooltip.Trigger>Second</Tooltip.Trigger>
            <Tooltip.Content>Second description</Tooltip.Content>
          </Tooltip>
        </>,
      );
      fireEvent.pointerEnter(screen.getByRole('button', { name: 'First' }));
      const firstPanel = screen.getByRole('tooltip');
      fireEvent.pointerLeave(screen.getByRole('button', { name: 'First' }));
      act(() => vi.advanceTimersByTime(151));
      expect(firstPanel).toBeInTheDocument();
      expect(firstPanel).toHaveAttribute('data-state', 'closed');
      fireEvent.pointerEnter(screen.getByRole('button', { name: 'Second' }));
      if (smoothTransition) {
        expect(firstPanel).not.toBeInTheDocument();
        expect(screen.getAllByRole('tooltip', { hidden: true })).toHaveLength(1);
      } else {
        expect(firstPanel).toBeInTheDocument();
        expect(firstPanel).toHaveAttribute('aria-hidden', 'true');
        expect(firstPanel).toHaveAttribute('inert');
        expect(firstPanel).toHaveStyle({ pointerEvents: 'none' });
        act(() => vi.advanceTimersByTime(120));
        expect(firstPanel).not.toBeInTheDocument();
      }
      expect(screen.getByRole('tooltip')).toHaveTextContent('Second description');
    },
  );
  it('uses Virgo Button by default, renders semantic color and arrow, and syncs theme/RTL', async () => {
    const { container, rerender } = render(
      <div data-theme="dark">
        <Tooltip defaultOpen>
          <Tooltip.Trigger size="small" style={{ direction: 'rtl' }}>
            Details
          </Tooltip.Trigger>
          <Tooltip.Content placement="topStart" tone="brand">
            Description
          </Tooltip.Content>
        </Tooltip>
      </div>,
    );
    expect(screen.getByRole('button')).toHaveAttribute('data-size', 'small');
    const tooltip = screen.getByRole('tooltip');
    expect(tooltip).toHaveAttribute('data-tone', 'brand');
    expect(tooltip.querySelector('[data-slot="arrow"]')).toBeInTheDocument();
    expect(tooltip).toHaveAttribute('dir', 'rtl');
    expect(tooltip).toHaveAttribute('data-theme', 'dark');
    await act(async () => {
      container.firstElementChild?.setAttribute('data-theme', 'light');
    });
    expect(tooltip).toHaveAttribute('data-theme', 'light');
    rerender(
      <Tooltip defaultOpen>
        <Tooltip.Trigger>Details</Tooltip.Trigger>
        <Tooltip.Content arrow={false}>Description</Tooltip.Content>
      </Tooltip>,
    );
    expect(
      screen.getByRole('tooltip').querySelector('[data-slot="arrow"]'),
    ).not.toBeInTheDocument();
  });
  it('allows an unstyled custom trigger and preserves an existing accessible description', async () => {
    const user = userEvent.setup();
    render(
      <>
        <span id="hint">Existing hint</span>
        <Tooltip>
          <Tooltip.Trigger
            className="custom-trigger"
            aria-describedby="hint"
            render={(props) => <button {...props} />}
          >
            Custom
          </Tooltip.Trigger>
          <Tooltip.Content>More details</Tooltip.Content>
        </Tooltip>
      </>,
    );
    await user.tab();
    expect(screen.getByRole('button')).toHaveAttribute('class', 'custom-trigger');
    expect(screen.getByRole('button')).toHaveAccessibleDescription('Existing hint More details');
  });
});
