# @virgo-design/ui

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
