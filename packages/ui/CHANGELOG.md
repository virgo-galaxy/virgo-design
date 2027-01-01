# @virgo-design/ui

## 0.1.6

### Patch Changes

- 8398497: Named UI imports now load the component styles and shared token defaults automatically in CSS-aware production builds. Remove redundant global UI and token imports when upgrading from 0.1.5. The full stylesheet remains available for manual pipelines. Use `@virgo-design/ui/toast` for lazy notification views.

## 0.1.5

### Patch Changes

- 892289e: Add optional closed-trigger typeahead and rich label matching to Select. Respect the CSS height limit before choosing a popup side. Preserve the aligned selection on keyboard open, respect IME composition and keep Escape in the top overlay. UI adds hover scroll arrows for long lists and auto-size measurements for Textarea.
- 23230ce: Keep portalled notifications interactive above nested dialogs. Return focus to the active dialog after leaving or dismissing a notification and ignore empty notification regions on F8.
- Updated dependencies [892289e]
- Updated dependencies [23230ce]
- Updated dependencies [870bbbe]
  - @virgo-design/primitives@0.1.5
  - @virgo-design/icons@0.1.6

## 0.1.4

### Patch Changes

- 1145893: Opt into automatic Textarea height with row bounds. Customize Switch and Slider geometry and colors using CSS variables and style the Switch rail and thumb using stable slots.
- 27d3f4d: Add Select.Group, Select.Separator and optional selected-item alignment. Adjust the cross-axis position of menus, popovers, tooltips and selects with alignOffset. Set a shared hover delay on Tooltip.Provider.
- 8363bd9: Show shortcuts with Kbd and Kbd.Group. Create a scoped toast manager and mount Toaster to show, replace, update and dismiss notifications by ID. Toast.Root accepts a timerKey to restart dismissal.
- e175276: Read the packaged guides in English, Simplified Chinese, Traditional Chinese, Japanese and Korean. UI and Primitives also include localized API and accessibility notes. The original English document paths remain available.
- Updated dependencies [27d3f4d]
- Updated dependencies [8363bd9]
- Updated dependencies [e175276]
- Updated dependencies [ab0da42]
- Updated dependencies [91ccf31]
  - @virgo-design/primitives@0.1.4
  - @virgo-design/icons@0.1.5
  - @virgo-design/tokens@0.1.4

## 0.1.3

### Patch Changes

- be710d1: Include a versioned documentation index and offline guide in the npm archive. UI and Primitives also include a Markdown reference for each documented component with TypeScript signatures, property defaults and examples.
- Updated dependencies [be710d1]
  - @virgo-design/icons@0.1.4
  - @virgo-design/primitives@0.1.3
  - @virgo-design/tokens@0.1.3

## 0.1.2

### Patch Changes

- 0f19367: Keep filtered command items and empty groups hidden when applying component layout styles.
- b66c5fe: Allow compatible updates of internal library dependencies without republishing dependent packages.
  Public libraries now use caret dependency ranges and are versioned independently.
- 184e3b3: Add Traditional Chinese, Japanese and Korean packs to `@virgo-design/ui/locale` as `zhTW`, `jaJP` and `koKR`.
- 1466c99: Reduce JavaScript retained by named imports while preserving the shared stylesheet. Improve reset behavior, narrow controls, localized labels, step states and native theme handling. Export both Dropdown trigger prop types.
- 1a27ec9: Expose card tab close buttons outside the tablist. Delete and pointer activation still close tabs. Query close buttons from the Tabs root instead of the tablist.
- 43eaee1: Include the displayed month, year, page size and color format in default control names. Value-style color triggers now use the displayed text as their name and describe the action separately. Explicit trigger labels still take precedence. Update tests that match the previous default names exactly.
- Updated dependencies
  - @virgo-design/icons@0.1.3
  - @virgo-design/primitives@0.1.2
  - @virgo-design/tokens@0.1.2

## 0.1.1

### Patch Changes

- Add an optional `icon` prop to `SegmentedControl.Item` for decorative icons before labels. Icon sizing, spacing, and colors follow the control's size and state.
- Updated dependencies:
  - @virgo-design/icons@0.1.1
  - @virgo-design/primitives@0.1.1
  - @virgo-design/tokens@0.1.1

## 0.1.0

### Minor Changes

- d3f17a3: Add the Virgo Design libraries for React components, interaction primitives, icons, charts,
  design tokens, themes, fonts and color utilities. Include JavaScript and TypeScript entry points,
  stylesheets, SVG assets and self-hosted font resources.

### Patch Changes

- Updated dependencies [d3f17a3]
  - @virgo-design/icons@0.1.0
  - @virgo-design/primitives@0.1.0
  - @virgo-design/tokens@0.1.0
