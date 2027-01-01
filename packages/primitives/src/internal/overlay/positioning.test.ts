import { describe, expect, it } from 'vitest';

import { getArrowInset, type PhysicalPlacement, positionOverlay } from './positioning';

describe('Overlay positioning', () => {
  const anchor = { left: 400, top: 300, width: 100, height: 40 };
  const menu = { left: 0, top: 0, width: 160, height: 120 };
  const viewport = { width: 1000, height: 800 };
  it('uses the row limit before flipping a list without item alignment', () => {
    const place = (top: number) =>
      positionOverlay(
        { ...anchor, top },
        { ...menu, height: 900 },
        viewport,
        'bottomStart',
        4,
        'ltr',
        false,
        20,
        { itemMaxHeight: 224 },
      );
    expect(place(500)).toMatchObject({ side: 'bottom', top: 544, maxHeight: 224 });
    expect(place(700)).toMatchObject({ side: 'top', top: 472, maxHeight: 224 });
  });

  it('shifts the cross axis before clamping, including after a flip', () => {
    const placement = (side: PhysicalPlacement, alignOffset: number) =>
      positionOverlay({ ...anchor, left: 940 }, menu, viewport, side, 6, 'ltr', false, 20, {
        alignOffset,
      });
    expect(placement('rightTop', -4)).toMatchObject({ side: 'left', top: 296 });
    expect(placement('rightTop', -500).top).toBe(8);
    expect(placement('bottomRight', 99).left).toBe(832);
    expect(placement('topRight', -120).left).toBe(760);
  });

  it('can align a selected item to the trigger center, clamped to the viewport', () => {
    const align = (itemCenter: number) =>
      positionOverlay(anchor, menu, viewport, 'bottomEnd', 4, 'ltr', false, 20, { itemCenter });
    expect(align(90)).toMatchObject({ top: 230, left: 340 });
    expect(align(500).top).toBe(8);
  });

  it('fits long aligned lists at both edges and respects a CSS row limit', () => {
    const place = (top: number, itemCenter: number) =>
      positionOverlay(
        { ...anchor, top },
        { ...menu, height: 1600 },
        viewport,
        'bottomStart',
        4,
        'ltr',
        false,
        20,
        { itemCenter, itemMaxHeight: 224 },
      );
    expect(place(60, 1500)).toMatchObject({ top: 8, maxHeight: 172 });
    expect(place(700, 60)).toMatchObject({ top: 660, maxHeight: 132 });
    expect(place(300, 800)).toMatchObject({ top: 208, maxHeight: 224 });
  });

  it('mirrors logical Start/End in RTL while keeping physical placements unchanged', () => {
    expect(positionOverlay(anchor, menu, viewport, 'bottomStart', 8, 'ltr').left).toBe(400);
    expect(positionOverlay(anchor, menu, viewport, 'bottomStart', 8, 'rtl').left).toBe(340);
    expect(positionOverlay(anchor, menu, viewport, 'topEnd', 8, 'rtl').left).toBe(400);
    expect(positionOverlay(anchor, menu, viewport, 'bottomLeft', 8, 'rtl').left).toBe(400);
  });
  it.each<[PhysicalPlacement, number, number]>([
    ['bottomLeft', 400, 348],
    ['bottom', 370, 348],
    ['bottomRight', 340, 348],
    ['topLeft', 400, 172],
    ['top', 370, 172],
    ['topRight', 340, 172],
    ['leftTop', 232, 300],
    ['left', 232, 260],
    ['leftBottom', 232, 220],
    ['rightTop', 508, 300],
    ['right', 508, 260],
    ['rightBottom', 508, 220],
  ])('positions %s', (placement, left, top) => {
    expect(positionOverlay(anchor, menu, viewport, placement, 8)).toMatchObject({
      left,
      top,
      placement,
    });
  });
  it('flips at the bottom, shifts at the right and retains arrow alignment', () => {
    expect(
      positionOverlay(
        { left: 930, top: 750, width: 50, height: 30 },
        menu,
        viewport,
        'bottomLeft',
        8,
      ),
    ).toMatchObject({ placement: 'topLeft', top: 622, left: 832, arrowX: 123 });
  });
  it('constrains a tall menu and flips horizontal placements', () => {
    const tall = positionOverlay(anchor, { ...menu, height: 900 }, viewport, 'bottomLeft', 8);
    expect(tall.maxHeight).toBe(444);
    expect(tall.top).toBe(348);
    expect(positionOverlay({ ...anchor, left: 940 }, menu, viewport, 'rightTop', 8).placement).toBe(
      'leftTop',
    );
  });
  it.each<[PhysicalPlacement, 'arrowX' | 'arrowY', number]>([
    ['bottomLeft', 'arrowX', 20],
    ['bottomRight', 'arrowX', 140],
    ['rightTop', 'arrowY', 20],
    ['rightBottom', 'arrowY', 100],
  ])('keeps the arrow clear of rounded corners for %s', (placement, axis, expected) => {
    const smallTrigger = { ...anchor, width: 24, height: 24 };
    expect(positionOverlay(smallTrigger, menu, viewport, placement, 8)[axis]).toBe(expected);
  });
  it('centers the arrow when the panel is too small for corner insets', () => {
    const tiny = { ...menu, width: 24, height: 24 };
    expect(positionOverlay(anchor, tiny, viewport, 'bottomRight', 8).arrowX).toBe(12);
    expect(positionOverlay(anchor, tiny, viewport, 'rightBottom', 8).arrowY).toBe(12);
  });
  it.each(['left', 'right'] as const)(
    'retains top, center and bottom alignment for a short %s tooltip',
    (side) => {
      const tooltip = { ...menu, height: 34 };
      const positions = ['Top', '', 'Bottom'].map((alignment) =>
        positionOverlay(
          anchor,
          tooltip,
          viewport,
          `${side}${alignment}` as PhysicalPlacement,
          8,
          'ltr',
          true,
          20,
        ),
      );
      expect(positions.map(({ top }) => top)).toEqual([300, 303, 306]);
      expect(positions.every(({ arrowY }) => arrowY === 17)).toBe(true);
    },
  );
  it.each([7, 10, 12])(
    'distinguishes upper, middle and lower pointers on short tooltips with a %ipx corner inset',
    (inset) => {
      const trigger = { ...anchor, height: 28 };
      const tooltip = { ...menu, height: 34 };
      for (const side of ['left', 'right'] as const) {
        const positions = ['Top', '', 'Bottom'].map((alignment) =>
          positionOverlay(
            trigger,
            tooltip,
            viewport,
            `${side}${alignment}` as PhysicalPlacement,
            8,
            'ltr',
            true,
            inset,
          ),
        );
        expect(positions.map(({ top }) => top)).toEqual([300, 297, 294]);
        expect(positions.map(({ arrowY }) => arrowY)).toEqual([14, 17, 20]);
        expect(positions.every(({ top, arrowY }) => top + arrowY === 314)).toBe(true);
      }
    },
  );
  it.each([14, 16])(
    'keeps horizontal alignment distinct beside a %ipx round corner with tucked shoulders',
    (radius) => {
      const trigger = { ...anchor, height: 28 };
      const tooltip = { ...menu, height: 34 };
      const rootHalfSize = (12 - 3) * 1.15 * Math.SQRT1_2;
      const rootDepth = 1.5 + 3 * 0.75 * Math.SQRT1_2;
      const inset = getArrowInset(radius, 0, rootHalfSize, rootDepth);
      expect(inset).toBeLessThan(trigger.height / 2);
      const cornerY = inset - rootHalfSize;
      const cornerX = radius - Math.sqrt(radius ** 2 - (radius - cornerY) ** 2);
      expect(cornerX).toBeCloseTo(rootDepth);
      for (const side of ['left', 'right'] as const) {
        const positions = ['Top', '', 'Bottom'].map((alignment) =>
          positionOverlay(
            trigger,
            tooltip,
            viewport,
            `${side}${alignment}` as PhysicalPlacement,
            8,
            'ltr',
            true,
            inset,
          ),
        );
        expect(positions.map(({ top }) => top)).toEqual([300, 297, 294]);
        expect(positions.map(({ arrowY }) => arrowY)).toEqual([14, 17, 20]);
      }
    },
  );
  it('retains existing corner clearance for an arrow without an inset root', () => {
    expect(getArrowInset(6, 0, 6)).toBe(12);
    expect(getArrowInset(2, 2, 6)).toBe(10);
  });
  it.each([26, 28])('keeps a wider pointer clear of themed corners with a %ipx inset', (inset) => {
    const smallTrigger = { ...anchor, width: 24, height: 24 };
    for (const placement of ['bottomEnd', 'bottomStart', 'rightTop', 'rightBottom'] as const) {
      const result = positionOverlay(
        smallTrigger,
        menu,
        viewport,
        placement,
        8,
        'ltr',
        true,
        inset,
      );
      if (result.side === 'top' || result.side === 'bottom') {
        expect(result.left + result.arrowX).toBe(smallTrigger.left + smallTrigger.width / 2);
        expect(result.arrowX).toBeGreaterThanOrEqual(inset);
        expect(menu.width - result.arrowX).toBeGreaterThanOrEqual(inset);
      } else {
        expect(result.top + result.arrowY).toBe(smallTrigger.top + smallTrigger.height / 2);
        expect(result.arrowY).toBeGreaterThanOrEqual(inset);
        expect(menu.height - result.arrowY).toBeGreaterThanOrEqual(inset);
      }
    }
  });
  it.each<PhysicalPlacement>([
    'bottomLeft',
    'bottom',
    'bottomRight',
    'topLeft',
    'top',
    'topRight',
    'leftTop',
    'left',
    'leftBottom',
    'rightTop',
    'right',
    'rightBottom',
  ])('aligns the arrow to a small trigger center for %s', (placement) => {
    const smallTrigger = { ...anchor, width: 24, height: 24 };
    const result = positionOverlay(smallTrigger, menu, viewport, placement, 8, 'ltr', true);
    if (result.side === 'top' || result.side === 'bottom') {
      expect(result.left + result.arrowX).toBe(smallTrigger.left + smallTrigger.width / 2);
      expect(result.arrowX).toBeGreaterThanOrEqual(20);
      expect(menu.width - result.arrowX).toBeGreaterThanOrEqual(20);
    } else {
      expect(result.top + result.arrowY).toBe(smallTrigger.top + smallTrigger.height / 2);
      expect(result.arrowY).toBeGreaterThanOrEqual(20);
      expect(menu.height - result.arrowY).toBeGreaterThanOrEqual(20);
    }
  });
  it.each(['ltr', 'rtl'] as const)(
    'preserves trigger alignment for logical placements in %s',
    (dir) => {
      const smallTrigger = { ...anchor, width: 24, height: 24 };
      for (const placement of ['bottomStart', 'bottomEnd', 'topStart', 'topEnd'] as const) {
        const result = positionOverlay(smallTrigger, menu, viewport, placement, 8, dir, true);
        expect(result.left + result.arrowX).toBe(412);
      }
    },
  );
  it('keeps the panel within the viewport when exact arrow alignment is impossible', () => {
    const result = positionOverlay(
      { left: 976, top: 300, width: 24, height: 24 },
      menu,
      viewport,
      'bottomRight',
      8,
      'ltr',
      true,
    );
    expect(result.left + menu.width).toBe(viewport.width - 8);
    expect(result.arrowX).toBe(menu.width - 20);
  });
});
