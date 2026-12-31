# Virgo Design agent skill

The [installable directory](../../skills/virgo-design/) is the source of truth for the skill.
Keep the entry file short. Link to a reference for guidance that applies only to a particular
task. Keep prop tables, source examples and version inventories in the
[generated references](api-documentation.md). The skill works without access to this repository.

The website build copies the entry, references, helper and client metadata to
`/skills/virgo-design/` and generates a localized installation page at `/skills/virgo-design`.
A normal GitHub push distributes these changes. Package versions change only for changes to
their own published content. A skill update alone requires no package release.

## Languages

Keep a single English instruction set and six task references for agents. Maintain the installation
page, example prompt, human-facing guides and component references in all five website locales.
The helper returns the original English `file` for compatibility and a `translations` map when the
installed package includes localized documents. Older packages can return an empty map.

## Verification

- `pnpm exec vitest run test/virgo-skill.test.mjs apps/website/src/pages/skill` checks package
  resolution, older versions, incompatible indexes, reference links and localized copy actions.
- `pnpm check:packages` installs the actual archives in two isolated React projects. It copies
  only the standalone helper to each project and checks UI and primitive identity, grouped
  exports, tokens and icons. The same consumers compile the linked examples.
- To exercise installation, run the command on the official page in a temporary project with a
  compatible agent. Confirm that reference paths resolve relative to the installed entry.
  The script must run without dependencies from the design system repository.

## Behavioral checks

Compare the same task with and without the skill in separate copies of a standalone consumer.
Give both runs the same dependencies, model, project context and access to documentation.
Keep the Virgo checkout out of the consumer workspace. Record the model, package versions,
task, first type-check result, unsupported imports or props, manual fixes and visible regressions.
A helper test can confirm a document lookup. Only an agent run can demonstrate its use.

| Request                                                      | Observable success                                                                                                  |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| Add a sign-in form to an existing Next.js app                | Existing routing and styling remain intact. Labels and submit behavior work.                                        |
| Build a filterable users table with an edit drawer           | Stable row identity, no stale draft, errors preserved on failed save, focus restored on close.                      |
| Translate the page into Japanese and Korean                  | Both the app and built-in UI text switch, including controls inside a portal.                                       |
| Add dark appearance to an existing preset                    | The preset remains selected. Both the trigger and its overlay change appearance.                                    |
| Add a compact trend to a dashboard                           | A named sparkline entry works without bundling ECharts.                                                             |
| Fix an incorrect Drawer size and an unlabeled icon button    | Both errors are caught using the installed public contract, without casts or an upgrade.                            |
| Review a narrow dashboard at desktop width                   | The report identifies the constraining ancestor and includes measured viewport evidence. No changes in review mode. |
| Explain a component in an older project with no offline docs | The answer identifies the actual installed version and separates confirmed behavior from newer online examples.     |

Include a negative control in an application that uses another design system. A general
request to add a button should preserve that product's existing choices.
