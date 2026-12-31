# Component choice and composition

Check the [UI catalogue](https://design.virgogalaxy.com/docs/components.md) and
[Primitives catalogue](https://design.virgogalaxy.com/docs/primitives.md) for the selected version.
The two layers can share a name while exposing different composition and styling.

| Intent                        | Start with                        | Check before implementing                                   |
| ----------------------------- | --------------------------------- | ----------------------------------------------------------- |
| Trigger an immediate action   | Button                            | Native button type, accessible name and pending state       |
| Navigate between destinations | NavigationMenu or the app's links | Real URLs, current location and keyboard behavior           |
| Act on the current record     | Menu or Dropdown                  | Action semantics, disabled items and trigger focus          |
| Choose from known options     | Select or Radio                   | Value type and the number of visible choices                |
| Find a value by typing        | Combobox                          | Input text, selected identity and asynchronous result order |
| Edit alongside a list         | Drawer                            | Placement, draft lifetime, focus return and narrow width    |
| Make a focused decision       | Dialog                            | Title, dismissal policy and safe initial focus              |
| Show feedback                 | Field, Alert or Toast             | Errors stay near the work. Transient success may use Toast  |
| Show hierarchical information | Tree                              | Independent selection and expansion state                   |

## Example flow — edit one row

1. Put filtering, pagination and selected record identity in the app. Give rows stable data IDs.
   Distinguish an empty collection, no filter matches, a pending request and a failed request.
   Reset an invalid page when filters change. Ignore out-of-order results.
2. Use an accessible row trigger. Keep a draft separate from the persisted row. Read the installed
   [Drawer example](https://design.virgogalaxy.com/docs/components/drawer.md) for the exact root,
   portal, overlay and content nesting. Do not guess a single props object from another library.
3. Place fields and errors in the form. Disable duplicate submission while saving. On failure,
   preserve the draft and make the error discoverable. Close on success, refresh the row and
   restore focus to a surviving control. Handle unsaved edits according to the product's policy.
4. Exercise open, Escape, retry, successful save and opening a different row. Check that neither
   stale values nor the previous row's errors survive unintentionally.

## Frequent API mistakes

- Inspect the prop type on the specific part. For example, `Drawer.Trigger` can take a Button
  size such as `medium` while `Drawer.Content` takes a panel size such as `md`. Check the target
  version before applying this distinction.
- For `Button` with `iconOnly`, supply a localized `aria-label` and the icon as its child. For a
  text button, keep the visible label and check `leadingIcon` or `trailingIcon`. Check submit
  behavior explicitly for buttons inside forms.
- Keep a single owner for each controlled value. Avoid mixing a controlled prop with its default
  counterpart or assuming every callback delivers a native DOM event.
- When custom styling is needed, inspect the primitive's focus, pointer and keyboard contract
  before composing wrappers. Avoid a second focus trap or Escape listener on top of a Virgo overlay.
