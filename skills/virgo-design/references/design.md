# Page design

Start with the decision a person must make on this screen. Sketch the information order in one
sentence before picking surfaces. Preserve the product's visual identity and density.

## Build a hierarchy

- **Work queue.** Show identity, filters, count and the primary action close to the records.
  Give the table the available width. Use tabular digits for comparable numbers. Reserve row
  actions for the common operation and group secondary operations in an accessible menu.
- **Dashboard.** Connect each summary to a time range or comparison and the action it informs.
  Place the most important trend before supporting breakdowns. Use a common baseline for comparable
  series. A raw count without context can often live beside the list heading.
- **Settings.** Align related fields, descriptions and errors. Constrain text measure independently
  of the application shell. Keep saving and unsaved state close to the affected settings.
- **Public pages.** Match the requested editorial voice and brand. Use typography, spacing and
  meaningful imagery to express hierarchy. A Pro sidebar is useful only when the product needs it.

Use spacing and headings to group related elements. A surface earns a boundary when it groups a
distinct interaction, scroll region or independent unit. Avoid nesting a card around every heading,
metric and row. Choose one dominant action in a local decision. Reserve status colors for actual
state, with a readable text equivalent.

## Check the geometry

Inspect the shell, content column, panel and long labels at narrow, normal and wide widths.
A constrained reading column and a full-width work area solve different problems. Trace computed
widths when a dashboard uses only a sliver of the viewport. Check flex and grid minimum sizes,
inherited max-width, duplicate wrappers and sidebar reservations. Use `minmax(0, 1fr)` or
`min-inline-size: 0` on the shrinking track when content is forcing its width.

Let secondary controls wrap or move into an overflow menu. Keep table overflow local to the table
and preserve row identity. Avoid hiding page overflow to conceal clipped focus rings, popovers
or labels. Inspect a long name, an empty screen, realistic data, open overlays and the return
navigation. Compare light and dark appearances in the actual application.
