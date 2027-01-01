# @virgo-design/primitives

## 0.1.5

### Patch Changes

- 892289e: Add optional closed-trigger typeahead and rich label matching to Select. Respect the CSS height limit before choosing a popup side. Preserve the aligned selection on keyboard open, respect IME composition and keep Escape in the top overlay. UI adds hover scroll arrows for long lists and auto-size measurements for Textarea.
- 23230ce: Keep portalled notifications interactive above nested dialogs. Return focus to the active dialog after leaving or dismissing a notification and ignore empty notification regions on F8.

## 0.1.4

### Patch Changes

- 27d3f4d: Add Select.Group, Select.Separator and optional selected-item alignment. Adjust the cross-axis position of menus, popovers, tooltips and selects with alignOffset. Set a shared hover delay on Tooltip.Provider.
- 8363bd9: Show shortcuts with Kbd and Kbd.Group. Create a scoped toast manager and mount Toaster to show, replace, update and dismiss notifications by ID. Toast.Root accepts a timerKey to restart dismissal.
- e175276: Read the packaged guides in English, Simplified Chinese, Traditional Chinese, Japanese and Korean. UI and Primitives also include localized API and accessibility notes. The original English document paths remain available.
- ab0da42: Focus the Select list only after it is visible so keyboard navigation and Escape work inside dialogs, including when all options are disabled.

## 0.1.3

### Patch Changes

- be710d1: Include a versioned documentation index and offline guide in the npm archive. UI and Primitives also include a Markdown reference for each documented component with TypeScript signatures, property defaults and examples.

## 0.1.2

### Patch Changes

- c873c89: Let input methods handle candidate navigation and confirmation in Command.Input.
- 1466c99: Keep controls in sync with native form resets, mount scoped portals in the correct container and restore focus after dialogs close. Preserve inert content on React 18 and improve menu semantics. Preserve component modules for tree shaking.

## 0.1.1

### Patch Changes

- Align the package version with the Virgo Design `0.1.1` release. No package-specific API changes.

## 0.1.0

### Minor Changes

- d3f17a3: Add the Virgo Design libraries for React components, interaction primitives, icons, charts,
  design tokens, themes, fonts and color utilities. Include JavaScript and TypeScript entry points,
  stylesheets, SVG assets and self-hosted font resources.
