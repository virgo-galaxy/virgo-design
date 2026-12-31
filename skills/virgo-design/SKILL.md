---
name: virgo-design
description: Build, integrate, debug, or review React interfaces using Virgo Design, @virgo-design packages, Virgo Pro, or the Virgo project generator. Use when the user requests Virgo Design or the target application already uses it, including component selection, API compatibility, theming, accessibility, charts, and localization.
---

# Virgo Design

Work from the consuming application's perspective. Preserve its framework, routing, styling system,
package manager, language and product conventions. A Pro demo is an example of composition.
Its mock data, navigation and permissions belong to the demo.

Answer in the user's language. For human-facing examples and documentation, follow the
project's locale choices. Virgo Design supports English, Simplified and Traditional Chinese,
Japanese and Korean. Keep public names and imports unchanged. Use the installed page's
`translations` map or the package's `guides` map in `docs/index.json` when present. The online
indexes use `/docs/{locale}/index.json` for `zh-CN`, `zh-TW`, `ja-JP` and `ko-KR`. English and
older packages use the original paths.

## Establish the contract

1. Identify the app that will import the component. Inspect its manifest, installed dependencies,
   global styles and nearest theme and locale providers. In a workspace, start in the target app.
2. Use the optional read-only helper below, or inspect files directly. Resolve the script path
   relative to this Skill's directory. Pass the path to the **application** as the first argument.
3. Treat each package independently. Its installed `package.json` exports and TypeScript declarations
   govern imports and props. A requested semver range does not establish an installed version.
   Check the relevant component parts, event payloads and defaults before writing JSX.
4. Prefer matching local `docs/index.json` and the linked Markdown examples. Read only the relevant
   page. Older packages may only have a README and declarations. For missing documentation, use
   the [official index](https://design.virgogalaxy.com/docs/index.json) or
   [guide list](https://design.virgogalaxy.com/llms.txt). Compare versions before copying an
   example. If the target version is unknown, state the assumption. Keep dependency upgrades
   separate from ordinary UI changes.

## Inspect a project

The helper requires Node.js and a `node_modules` installation. It reads JSON and file locations,
without installing dependencies, executing package code, contacting the network or writing files.
With Yarn PnP, use the project's own resolution tools and type information instead.

```sh
node "<skill-dir>/scripts/inspect-project.mjs" .
node "<skill-dir>/scripts/inspect-project.mjs" ./apps/web ui Drawer
node "<skill-dir>/scripts/inspect-project.mjs" . primitives Dialog
node "<skill-dir>/scripts/inspect-project.mjs" . tokens --vd-text-primary
node "<skill-dir>/scripts/inspect-project.mjs" . icons SettingsIcon
```

A lookup reports the exact local document or inventory entry when available. A missing index or
an unmatched name is inconclusive about runtime support. Inspect the public declarations. Never
import a `docs/` path, a source file or an internal helper into the app.

## Choose the work

- **New app or existing project integration** — [Setup and templates](references/setup.md).
- **Page design or a visual review** — [Layout, hierarchy and density](references/design.md).
- **Component choice and interaction** — [Composition patterns](references/composition.md).
- **Theme, Token, icon or chart work** — [Visual contracts](references/visual-contracts.md).
- **Forms, overlays, language or keyboard behavior** — [Accessibility and localization](references/inclusion.md).
- **Troubleshooting, review or final verification** — [Review guide](references/review.md).

Use styled `@virgo-design/ui` components for Virgo presentation. Reach for
`@virgo-design/primitives` when the product needs custom presentation with Virgo interaction
semantics. The app owns business state, fetching, permissions and translated product copy.
Reuse the existing layer before introducing a wrapper.

## Deliver

For an implementation, run relevant project checks and exercise the changed user journey when
possible. Report actual verification and any missing evidence. For a review, give concrete
findings in severity order with locations, effects and the smallest justified fixes. Keep
review-only requests read-only. Installing the Skill does not authorize a package upgrade or release.
