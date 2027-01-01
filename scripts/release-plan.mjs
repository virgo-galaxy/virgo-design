import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { appendFile, copyFile, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const readJson = async (file) => JSON.parse(await readFile(file, 'utf8'));

export async function publicVersions() {
  const versions = new Map();
  const libraries = await readdir('packages', { withFileTypes: true });
  const directories = libraries
    .filter((entry) => entry.isDirectory())
    .map((entry) => `packages/${entry.name}`);
  for (const directory of [...directories, 'cli']) {
    const manifest = await readJson(path.join(directory, 'package.json'));
    if (manifest.private) continue;
    assert.match(manifest.name, /^@virgo-design\/[a-z0-9-]+$/);
    assert.match(manifest.version, /^\d+\.\d+\.\d+$/);
    assert(!versions.has(manifest.name), `Duplicate package: ${manifest.name}`);
    versions.set(manifest.name, manifest.version);
  }
  return versions;
}

export function selectReleases(plan, selection, versions) {
  assert.equal(plan.version, 1, 'Unsupported release plan');
  assert(selection === 'all-pending' || versions.has(selection), 'Unknown release selection');
  const seen = new Set();
  return plan.plan
    .map((group) =>
      group.filter((release) => {
        if (selection !== 'all-pending' && release.name !== selection) return false;
        assert.equal(release.kind, 'publish');
        assert.equal(release.tag, 'latest');
        assert.equal(release.access, 'public');
        assert(
          versions.has(release.name) && versions.get(release.name) === release.version,
          `Not a public workspace version: ${release.name}@${release.version}`,
        );
        assert(!seen.has(release.name), `Duplicate release: ${release.name}`);
        seen.add(release.name);
        return true;
      }),
    )
    .filter((group) => group.length);
}

// Keep the packed plan format used by release.mjs, without rebuilding anything
// after the consumer tests. A retry restores this directory as a single artifact.
export async function prepareRelease(directory, selection) {
  const source = await readJson(path.join(directory, 'plan.json'));
  const plan = selectReleases(source, selection, await publicVersions());
  const output = path.join(directory, 'packed');
  await mkdir(path.join(output, 'packages'), { recursive: true });
  for (const release of plan.flat()) {
    const filename = `${release.name.slice(1).replace('/', '-')}-${release.version}.tgz`;
    const relative = `packages/${filename}`;
    const file = path.join(output, relative);
    await copyFile(path.join(directory, 'tested', filename), file);
    const digest = createHash('sha256')
      .update(await readFile(file))
      .digest('base64');
    release.tarball = { path: relative, integrity: `sha256-${digest}` };
  }
  await writeFile(
    path.join(output, 'publish-plan.json'),
    JSON.stringify({ version: 1, plan }, null, 2),
  );
  return plan.length > 0;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const ready = await prepareRelease(process.argv[2], process.env.RELEASE_PACKAGE);
  if (!ready) console.log('No unpublished versions for this selection.');
  if (process.env.GITHUB_OUTPUT) await appendFile(process.env.GITHUB_OUTPUT, `ready=${ready}\n`);
}
