# Release guide

## Package scope

Public libraries under `packages/` are versioned independently with Changesets, configured in
[`.changeset/config.json`](.changeset/config.json). Only changed packages and dependents that need
a new dependency range are released. New public libraries get their own versions and changelogs.
The repository root, documentation website and Pro applications are private workspaces and are
excluded from package versioning and npm publication. Their `0.0.0` versions do not represent a
shared version for the libraries.

The [project generator](cli/README.md) has its own version. In a batch it ships last.

## Versions, commits and tags

A release can contain many commits. Ordinary commits do not require an immediate version bump or
npm publication; Changesets collects library and generator changes for the next release.

Version numbers use `major.minor.patch`. During `0.x` development, this project uses:

| Change                                        | Example           |
| --------------------------------------------- | ----------------- |
| Compatible fix, improvement or API addition   | `0.1.0` → `0.1.1` |
| Milestone explicitly chosen by the maintainer | `0.1.x` → `0.2.0` |
| Public API ready for a stability commitment   | `1.0.0`           |

Use patch releases for ongoing compatible work, regardless of the number of commits or packages
involved. A milestone is a separate decision for each package. Preserve existing props, exports,
default behavior and documented CSS contracts within the current minor line. Prefer an additive
alternative and deprecate the previous API with migration guidance. If an incompatible change
is unavoidable, hold it for a deliberately approved milestone and document migration steps.
Reaching `1.0.0` requires an explicit stability decision based on sustained production use. After `1.0.0`, use
minor releases for compatible new functionality and major releases for incompatible API changes.
See [Semantic Versioning](https://semver.org/) for the version rules.

A package version identifies a published artifact; a Git release tag identifies its source
commit. Later commits do not update that release. Keep published versions and release tags
unchanged, and publish changes under a new version when another release is needed.
Use package-specific tags such as `@virgo-design/ui@0.1.2`; different package tags may point to the
same commit without sharing a version number.

## Record changes

For a library or generator change, run from the repository root:

```sh
pnpm changeset
pnpm changeset status
```

Select the affected packages and change level. Describe the API or behavior change and any action
consumers need to take. Commit the changeset with the implementation.

When a library release should also become the default for newly generated projects, update
`cli/config/library-versions.json` and include `@virgo-design/create` in the changeset. Changesets
updates its version and `cli/CHANGELOG.md`. The generator remains independently versioned; its
default dependency list can contain different library versions that have been tested together.

Use `workspace:^` for compatible dependencies between public libraries. For example, a dependency
on a workspace package at `0.1.1` is packed as `^0.1.1`, which allows compatible patch releases
without requiring the dependent to be republished. Changesets includes dependents when an update
leaves their supported range. When code starts using a newly added API, include its dependent in
the changeset and ensure the packed dependency range requires the version that introduced it.
Private applications can keep `workspace:*` to use the current checkout.

For example, a compatible UI improvement can release only `@virgo-design/ui@0.1.2`, while the other
libraries and generator stay at `0.1.1`. Adding icons can release only the icons package; UI needs
a release if its implementation also changes to use them. Library releases do not automatically
change the generator's default dependency versions.

## Validate packages

Use the Node.js version in `.nvmrc` and the pnpm version in the root `packageManager` field:

```sh
pnpm install --frozen-lockfile
pnpm all
pnpm check:packages
```

`pnpm all` checks generated files, builds the libraries, runs type, lint, formatting and test
checks, and builds the applications. `pnpm check:packages` builds the libraries and validates their
tarballs in projects outside the workspace. It checks:

- Archive contents, public export targets, dependency versions, licenses and README files.
- Package metadata with publint and TypeScript exports with Are the Types Wrong.
- Installation with React 18 and the workspace React 19 version.
- Bundler and NodeNext type resolution, server rendering and JavaScript imports.
- CSS, fonts, SVG assets and SCSS, Tailwind CSS and vanilla-extract integration.

The [CI workflow](.github/workflows/ci.yml) runs code checks, three test shards, application builds
and package consumer validation as separate jobs. The **Workspace checks** result requires every
job to pass. Application builds prepare the libraries once before building the seven applications.
Template CI jobs build and pack the current libraries, then use `--local-packages` to install
their archives through overrides in temporary projects. They do not require unpublished versions
to exist on npm, and these overrides are not written into distributed templates.

Archives and the validation report are written to `.artifacts/packages/`. Successful temporary
consumer projects are removed; failed projects are retained for investigation. Package validation
does not upload archives to npm.

To pack libraries that have already been built:

```sh
pnpm pack:packages
```

This checks archive contents without rebuilding the libraries or running consumer projects.

## Update versions

Prepare package versions and changelogs directly on `main`:

```sh
pnpm version:packages
```

Review package versions, dependency updates and changelogs, run the validation commands, then
commit and push on `main`. There is no automatic version branch or release PR. Preparing versions
does not publish them, and a normal code commit does not start npm publication.

## Publish packages

When shipping the generator, review its [default library versions](cli/config/library-versions.json)
before committing. Wait for CI on the exact `main` commit. In the
[Publish packages workflow](.github/workflows/publish-packages.yml), choose one package or
`all-pending`. The latter selects public workspace versions missing from npm. It does not bump
versions or include private workspaces. A selection with nothing pending completes without uploads.
To pin the batch to the commit you reviewed, run this on an up-to-date local `main` branch.

```sh
gh workflow run publish-packages.yml --ref main -f package=all-pending -f expected_sha="$(git rev-parse HEAD)"
```

1. CI tests the library archives with consumers and starts a Starter project using the generator
   and those archives. The release downloads the tested tarballs from successful CI for this
   commit. It checks the selected names, versions and integrity before publishing via npm OIDC.
2. Each batch follows the dependency order in the packed manifests. The workflow verifies that
   the exact dependency floors are downloadable before uploading dependents. Single-package
   runs never add other packages. Publish missing dependencies first or choose `all-pending`.
3. For each phase, verify the npm version, `latest` and downloaded bytes before creating the
   package-specific Git tags. The generator waits for its pinned dependencies and must also
   generate and start a standalone Starter project against npm before tagging.

### Recover a failed run

Use **Re-run failed jobs** on the original release within 14 days. It restores the packed plan,
skips matching uploads, verifies downloads and recovers missing tags. An integrity mismatch or
conflicting tag stops the run. npm scanning can delay downloads for up to the workflow's
25-minute wait per check. If it times out, retry when npm is ready. Keep the accepted version.

If `main` has advanced, the old run can only verify accepted uploads and restore their tags at the
original commit. It skips unpublished versions and never moves `latest`. Review the remaining
versions on current `main` before a fresh dispatch. If tested CI archives expire before the first
dispatch, run CI on `main` again. An expired release artifact cannot be used for recovery.

The publishing command defaults to inspection only. To inspect a prepared pack directory locally:

```sh
pnpm release:publish --pack-dir .artifacts/release/packed
```

The workflow supplies `--execute` and its OIDC identity for actual publication. Website deployment
and Pro application distribution remain separate from npm publication. Updating a package does
not update packages that users have already installed.

## Configure npm trusted publishing

Configure each package once in npm settings or with a recent npm CLI supporting `npm trust`.
Check existing relationships first. Keep a matching publisher and add only missing grants.
For example, to configure Colors, run the second command only if the first shows no publisher.

```sh
npm trust list @virgo-design/colors
npm trust github @virgo-design/colors --repo virgo-galaxy/virgo-design --file publish-packages.yml --allow-publish
```

Complete any sign-in or two-factor prompts on npm. Future runs use GitHub OIDC without a stored
npm publishing token. Keep the following fields aligned with the workflow.

| Field                | Value                                      |
| -------------------- | ------------------------------------------ |
| Provider             | GitHub Actions                             |
| Organization or user | `virgo-galaxy`                             |
| Repository           | `virgo-design`                             |
| Workflow filename    | `publish-packages.yml`                     |
| Environment          | Leave empty                                |
| Allowed action       | Allow direct publishing with `npm publish` |

The workflow must already exist on GitHub. Configure packages when their next real release is
ready: npm requires a new trust configuration to complete its first successful publish within
two days. Each package needs its own configuration; adding a new public package also requires
setting up its npm package and publishing authorization. See the
[npm trusted publishing documentation](https://docs.npmjs.com/trusted-publishers/).
