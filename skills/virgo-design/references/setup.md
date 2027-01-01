# Setup and templates

## An existing React app

Trace the application entry and a nearby working screen first. Keep the existing styling choice
(including Tailwind, SCSS Modules or vanilla-extract) and any local wrappers that carry product
behavior. Add only packages needed by the requested feature. Check the installed peer ranges for
React and React DOM. For official styled UI, the [setup guide](https://design.virgogalaxy.com/docs/getting-started.md)
shows the basic imports.

For UI versions after 0.1.5, start with a named import.

```tsx
import { Button } from '@virgo-design/ui';
```

The production bundler includes shared token defaults and the styles of retained components.
Do not add the full `@virgo-design/ui/styles.css` to this path. For dynamic notifications use
`import('@virgo-design/ui/toast')` to keep the rest of the namespace out of the async chunk.
Import the selected preset such as `@virgo-design/themes/virgo.css` and set the matching
`data-virgo-theme`. For switchable themes, check for `@virgo-design/themes/load-styles` and await
`loadThemeStyles(id)` before switching. Keep this loader in the client. Declare
`@layer theme, base, virgo, components, utilities;` before Tailwind.

For UI 0.1.5 and earlier, keep explicit Tokens, theme and UI stylesheets in that order.
Keep explicit Tokens for standalone pages using variables without styled UI. Charts needs
its own stylesheet. Headless-only use can keep the app's own CSS. Verify the production
CSS and JS output and computed styles when migrating.

In Vite, look for the root entry. In Next.js App Router, keep global styles in the layout and put
interactive state, event handlers and browser-only theme setup behind a focused client boundary.
Match the initial appearance during server rendering and hydration. Keep static content server
renderable where possible. A new button should not require changing every route.

## A new project

Use [Virgo Create](https://design.virgogalaxy.com/docs/create.md) when a scaffold is requested.
Check the selected generator version's help, template manifest, Node and pnpm requirements.
Use an empty or new destination. Keep an existing application intact.

| Starting point | Appropriate when                                                        |
| -------------- | ----------------------------------------------------------------------- |
| Minimal        | A focused reproduction or a blank page with Virgo wired in              |
| Starter        | The team wants a starting application but owns the product shell        |
| Pro            | The team wants to study or reuse a working application layout and flows |

Select Vite + React or Next.js App Router independently from the CSS strategy. For example,
a new Vite + React Starter with SCSS Modules can start with this command.

```sh
pnpm create @virgo-design ./virgo-app --template starter-vite-react-scss-modules
```

For reproducible work, check the generator's exact template ID and dependency defaults. A CLI
version and its generated library versions can differ. Exercise a fresh install and one route
outside the Virgo monorepo before claiming the scaffold is portable.
