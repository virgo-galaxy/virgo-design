# @virgo-design/ui

[![npm version](https://img.shields.io/npm/v/@virgo-design/ui)](https://www.npmjs.com/package/@virgo-design/ui)

Virgo Design's styled React components, built on primitives, icons and the shared
token/theme contract. Applications own business state and translation resources.

## Installation

Requires React and React DOM 18 or later. With Vite or Next.js, install the UI package.

```sh
pnpm add @virgo-design/ui
```

## Usage

```tsx
import { Button } from '@virgo-design/ui';

export function Example() {
  return <Button type="button">Save changes</Button>;
}
```

Named imports bring the component, its dependencies and shared light/dark tokens into the
production build. No CSS import or runtime style injection is required. Keep interactive
components in a client boundary in the Next.js App Router. Use `LocaleProvider` for built-in
text and your own translations for application copy.

For an official preset, install `@virgo-design/themes`, import just
`@virgo-design/themes/virgo.css` and set `data-virgo-theme="virgo"` on the root.
Set `data-theme="dark"` for dark mode. Import other presets only when needed.

**Upgrading from 0.1.5 or earlier** — Remove global UI and token CSS imports once you
verify the new bundle. Keep explicit tokens on pages that need them without a styled
component. The unlayered `@virgo-design/ui/styles.css` remains available for manual
pipelines. Loading it alongside automatic styles includes the full library again.

## Tailwind CSS v4

Declare the layer order before importing Tailwind so the reset stays below components
and utilities can override defaults.

```css
@layer theme, base, virgo, components, utilities;
@import 'tailwindcss';
```

Apply width utilities to the Select root for a fixed field width. Use `className` on
`Select.Trigger` for its border or text. Portaled panels inherit theme and direction.
For application variables scoped below the document root, style the panel directly or
use a positioned `PortalProvider` container within that scope.

### Control styling

Set these custom properties on a surrounding element or on the control's class.
The Switch visual control, rail, thumb and label expose `data-slot="visual-control"`,
`data-slot="rail"`, `data-slot="thumb"` and `data-slot="label"`. The native switch
input uses `data-slot="control"`. The thumb travels the remaining width after both insets.

```css
.preferences {
  --vd-switch-width: 36px;
  --vd-switch-height: 20px;
  --vd-switch-thumb-width: 14px;
  --vd-switch-thumb-height: 14px;
  --vd-switch-thumb-inset: 3px;
  --vd-switch-background-checked: var(--vd-brand-primary);
  --vd-switch-thumb-checked: var(--vd-brand-foreground);
  --vd-slider-track-height: 4px;
  --vd-slider-track: var(--vd-border-default);
  --vd-slider-fill: var(--vd-brand-primary);
  --vd-slider-thumb-size: 16px;
  --vd-slider-thumb: var(--vd-surface-default);
  --vd-slider-thumb-border: 2px solid var(--vd-brand-primary);
}
```

Other toggle overrides include `--vd-switch-background`, `--vd-switch-background-hover`,
`--vd-switch-background-checked-hover` and `--vd-switch-thumb-background`. Both Slider and
Slider.Range support the slider variables. Range exposes `track`, `range` and `thumb` slots.
The single slider renders a native range input. Pass a number to that input and an array to Range.

### Shortcuts, fields and panels

```tsx
import { Kbd, Select, Textarea, Tooltip } from '@virgo-design/ui';

export function Preferences() {
  return (
    <Tooltip.Provider openDelay={250}>
      <Select defaultValue="en" typeaheadOnTrigger>
        <Select.Trigger aria-label="Language" />
        <Select.Content alignItemWithTrigger scrollArrows>
          <Select.Group label="Recent">
            <Select.Option value="en">English</Select.Option>
          </Select.Group>
          <Select.Separator />
          <Select.Option value="ja">日本語</Select.Option>
        </Select.Content>
      </Select>
      <Textarea aria-label="Notes" autoSize minRows={2} maxRows={6} />
      <Kbd.Group aria-label="Control K" size="small">
        <Kbd>Ctrl</Kbd>
        <Kbd>K</Kbd>
      </Kbd.Group>
    </Tooltip.Provider>
  );
}
```

Select opens beside its trigger by default. With `alignItemWithTrigger`, vertical placements
try to center the initial selection over the trigger within the viewport. `alignOffset` on
Select.Content, Menu.Content, Menu.SubmenuContent, Popover.Content and Tooltip.Content shifts
the panel along the cross axis before collision handling. Positive values move right or down.
Set `openDelay` on a single Tooltip to override its provider. Keyboard focus opens immediately.

When aligned, opening with an arrow key focuses the current enabled selection. Enable
`typeaheadOnTrigger` for prefix selection while a single Select is closed. Declare options
directly or inside groups and fragments. Set `textValue` on rich options for keyboard matching.
Use `scrollArrows` on Select.Content for hover scrolling in long lists.

With `autoSize`, Textarea calls `onHeightChange(height, { rowHeight, rows })` on the first
measurement and when the measured height or visible row metrics change. Heights are in pixels.

### Notifications

Create one manager for each mounted Toaster. For server-rendered applications, create it
inside the client component so requests cannot share a mutable notification queue.

```tsx
import { useState } from 'react';
import { Button, createToastManager, Toaster } from '@virgo-design/ui';

export function Save({ save }: { save: () => Promise<void> }) {
  const [toast] = useState(createToastManager);
  async function submit() {
    const id = toast.info('Saving…', { id: 'save', duration: 0 });
    try {
      await save();
      toast.success('Saved', { id });
    } catch {
      toast.error('Save failed', { id, priority: 'assertive' });
    }
  }
  return (
    <>
      <Button onClick={submit}>Save</Button>
      <Toaster manager={toast} placement="top-center" style={{ insetBlockStart: '7rem' }} />
    </>
  );
}
```

`show`, `success`, `info`, `warning` and `error` return an ID. Reusing an ID replaces the
message. `update(id, { title, description })` merges changes into an existing message.
Both restart the timer and preserve focus. Use `dismiss(id)` to remove one message or
`dismiss()` to clear the stack. Use the declarative Toast parts for custom actions.

With the default portal, press F8 to reach a notification while a modal is open.
Escape returns focus to the top dialog without closing it.

## Package exports

- `@virgo-design/ui`: components, public types, `LocaleProvider` and `PortalProvider`.
- `/locale`: built-in `enUS`, `zhCN`, `zhTW`, `jaJP` and `koKR` packs and the complete `UILocale` contract.
- `/metadata`: component metadata for documentation and tooling.
- `/toast`: `Toast`, `Toaster`, `createToastManager` and related types. Prefer
  `import('@virgo-design/ui/toast')` when loading a notification viewport dynamically.
- `/styles.css`: full, unlayered component styles for manual pipelines.

Connect the application's language to `LocaleProvider` using one of these locale packs or a complete custom
`UILocale` pack. Component APIs are documented in the Virgo Design website's Components section.

## Offline documentation

The npm archive includes `docs/index.json` with the package version and public entry points, plus `docs/README.md`. Follow the index to individual Markdown files for props, defaults and examples. For instance, read `docs/button.md` for Button. Read these files from the installed package directory. They are not runtime imports.
