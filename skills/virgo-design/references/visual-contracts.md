# Visual contracts

When matching an existing application, preserve geometry, state and behavior. Use Virgo icons
at their intended footprint. Subtle chamfers suit straight edges and terminals. Keep circular
lenses, dials and recognizable marks intact. Check the smallest size in both appearances.

## Tokens and themes

Use the [Token catalogue](https://design.virgogalaxy.com/docs/tokens.md) for names and
the [theme guide](https://design.virgogalaxy.com/docs/themes.md) for runtime setup.

- **Colors** provides palette and conversion utilities. For a screen, choose a role such as
  `var(--vd-text-primary)` before reaching for a raw palette step.
- **Tokens** defines shared scales, semantic roles and component contracts. Prefer a semantic
  color for a text, surface or state role. Use the spacing and radius scales for repeated geometry.
  Keep product-specific dimensions local when no shared role fits. A component's internal token
  is a poor default for unrelated product styles.
- **Themes** supplies the values. `data-virgo-theme` selects a preset and `data-theme` selects
  light or dark appearance. Inspect both on the actual DOM ancestor of a failing element.
  Compare computed properties at the trigger and the portal. For local theme scopes, check
  the installed `PortalProvider` contract and portal target.
- **Fonts** supplies self-hosted assets. Reuse the application's font stack. When adding a language,
  check glyph coverage, fallback width and loading cost before adding more font files.

Example of a compact product layout using shared roles and local geometry.

```css
.record {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: var(--vd-spacing-12);
  color: var(--vd-text-primary);
  border-block-end: 1px solid var(--vd-border-subtle);
}
```

For a theme bug, reproduce with the selected preset in both appearances. Check stylesheet order,
runtime selection and the computed value before proposing a new token. A fallback color from a
catalogue is a diagnostic value. Copying it into CSS freezes that appearance.

## Icons and charts

Check [icon exports](https://design.virgogalaxy.com/docs/icons.md) before choosing a component.
Prefer a named import for a known icon. A dynamic registry is useful for a searchable icon
picker and unnecessarily broad for one button. Check dedicated brand and artwork entry points.
Use the button's accessible name for a decorative child icon.

For a [chart](https://design.virgogalaxy.com/docs/charts.md), start with the question and unit.

- One compact trend can use `@virgo-design/charts/sparkline` without loading ECharts.
- For comparable series with axes and tooltips, start with the compound `Chart` API.
- Use `@virgo-design/charts/echarts` for an option the public compound parts cannot express.
  Check load boundaries in the consuming app.

Provide a measurable parent height for responsive charts, localize values and units, keep the
same series identity across filters and supply a textual takeaway or accessible data alternative.
Verify empty data, zero, negative values where meaningful, narrow widths and appearance changes.
