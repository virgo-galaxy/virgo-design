# Review a Virgo consumer

Start with the requested route or interaction. Keep findings grounded in the installed release,
user impact and observable behavior. Separate a preference about density from a broken workflow.

| Symptom                         | First evidence                                                        | Verification                                                         |
| ------------------------------- | --------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Invalid import or prop          | Installed exports, declaration of the specific part and wrapper types | Run the consuming project's type check without casts or suppressions |
| Unstyled or mismatched controls | Global stylesheet order, cascade layers, theme scope and portal host  | Compare computed values in both appearances                          |
| Duplicate or missing messages   | Active locale, provider, product translation keys and cached data     | Switch language with the interaction open                            |
| Trapped or lost keyboard focus  | Trigger semantics, nested portals, removal of the focused row         | Complete the flow using only the keyboard                            |
| Dashboard shrinks or overflows  | Widths of the shell, grid tracks, content parent and sidebar          | Revisit the route at phone, laptop and wide desktop widths           |
| A new import grows a bundle     | Public subpaths, icon registry, chart engine, fonts and CSS imports   | Compare a production consumer build before and after                 |

## Evidence to return

For a defect, name the affected file and line, reproduction conditions, impact, expected behavior
and a targeted fix. If a newer API would help, identify the exact affected package and verify that
a compatible release exists. Do not recommend a coordinated upgrade solely because versions differ.

After implementation, use the consumer's own type check, affected tests and production build
when available. For visible changes exercise the main flow plus a failure or empty state. Visit
a deep link directly, navigate back and inspect the result after refresh. Include the versions,
routes and checks actually used. Keep untested cases explicit.
