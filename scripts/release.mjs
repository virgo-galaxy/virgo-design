import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { appendFile, readFile } from 'node:fs/promises';
import path from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

import { t as listArchive } from 'tar';

import { publicVersions, selectReleases } from './release-plan.mjs';

const registry = 'https://registry.npmjs.org/';
const generator = '@virgo-design/create';

export async function packedDependencies(archive, release) {
  const chunks = [];
  await listArchive({
    file: archive,
    filter: (name) => name === 'package/package.json',
    onReadEntry(entry) {
      entry.on('data', (chunk) => chunks.push(chunk));
    },
  });
  const manifest = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  assert.equal(manifest.name, release.name, 'Packed package does not match the plan');
  assert.equal(manifest.version, release.version, 'Packed version does not match the plan');

  // The workspace publishes exact, caret or tilde ranges. Verify the actual lower
  // bounds in the tarball, which may differ from the checkout on a retry.
  return Object.entries(manifest.dependencies ?? {})
    .filter(([name]) => name.startsWith('@virgo-design/'))
    .map(([name, range]) => {
      const match = /^[~^]?(\d+\.\d+\.\d+)$/.exec(range);
      assert(match, `${release.name}: unsupported dependency ${name}@${range}`);
      return { name, version: match[1] };
    });
}

export async function readPackedPlan(directory) {
  const root = path.resolve(directory);
  const plan = JSON.parse(await readFile(path.join(root, 'publish-plan.json'), 'utf8'));
  assert.equal(plan.version, 1, 'Unsupported packed release plan');
  assert(Array.isArray(plan.plan), 'Missing release plan');
  const releases = [];
  const names = new Set();
  for (const release of plan.plan.flat()) {
    assert.equal(release.kind, 'publish', 'Only public npm releases are supported');
    assert.equal(release.access, 'public');
    assert.equal(release.tag, 'latest', 'Use this workflow for the latest npm tag');
    assert(!names.has(release.name), `Duplicate release: ${release.name}`);
    names.add(release.name);
    const archive = path.resolve(root, release.tarball.path);
    assert(archive.startsWith(`${root}${path.sep}`), 'Archive must be inside the packed directory');
    const bytes = await readFile(archive);
    assert.equal(
      `sha256-${createHash('sha256').update(bytes).digest('base64')}`,
      release.tarball.integrity,
      `${release.name}: archive integrity mismatch`,
    );
    releases.push({
      ...release,
      archive,
      dependencies: await packedDependencies(archive, release),
      integrity: `sha512-${createHash('sha512').update(bytes).digest('base64')}`,
    });
  }
  return releases;
}

async function request(url, fetchImpl) {
  try {
    return await fetchImpl(url, {
      headers: { 'Cache-Control': 'no-cache', Accept: 'application/json' },
      signal: AbortSignal.timeout(15_000),
    });
  } catch (error) {
    if (error instanceof TypeError || ['AbortError', 'TimeoutError'].includes(error.name))
      return undefined;
    throw error;
  }
}

function retryable(response) {
  return !response || response.status === 404 || response.status === 429 || response.status >= 500;
}

async function metadata(name, fetchImpl) {
  const response = await request(`${registry}${encodeURIComponent(name)}`, fetchImpl);
  if (retryable(response)) return undefined;
  assert(response.ok, `${name}: registry returned HTTP ${response.status}`);
  return response.json();
}

// A failed registry read must never be mistaken for an unpublished version.
export async function alreadyPublished(release, { fetchImpl = fetch, verifyOnly = false } = {}) {
  const { name, version, integrity } = release;
  const info = await metadata(name, fetchImpl);
  assert(info?.versions, `${name}: cannot confirm npm state, retry the workflow`);
  const existing = info.versions[version];
  if (existing) {
    assert.equal(
      existing.dist.integrity,
      integrity,
      `${name}@${version}: npm contains a different archive`,
    );
    return true;
  }
  if (!verifyOnly) {
    const latest = info['dist-tags']?.latest;
    assert.match(latest, /^\d+\.\d+\.\d+$/);
    assert(
      version.localeCompare(latest, 'en', { numeric: true }) > 0,
      `${name}: refusing to move latest backwards`,
    );
  }
  return false;
}

export async function waitForPublished(
  releases,
  {
    fetchImpl = fetch,
    timeoutMs = 25 * 60_000,
    intervalMs = 10_000,
    sleep = delay,
    now = Date.now,
    log = console.log,
  } = {},
) {
  const deadline = now() + timeoutMs;
  let pending = [...releases];
  let previous;
  while (pending.length) {
    const results = await Promise.all(
      pending.map(async (release) => {
        const info = await metadata(release.name, fetchImpl);
        const version = info?.versions?.[release.version];
        if (!version) return false;
        const integrity = release.integrity ?? version.dist.integrity;
        assert.equal(typeof integrity, 'string', `${release.name}: missing npm integrity`);
        assert.equal(
          version.dist.integrity,
          integrity,
          `${release.name}@${release.version}: npm contains a different archive`,
        );
        if (release.tag && info['dist-tags']?.[release.tag] !== release.version) return false;
        const url = new URL(version.dist.tarball);
        assert.equal(url.origin, registry.slice(0, -1), 'Unexpected npm tarball origin');
        const response = await request(url, fetchImpl);
        if (retryable(response)) return false;
        assert(response.ok, `${release.name}: tarball returned HTTP ${response.status}`);
        const bytes = Buffer.from(await response.arrayBuffer());
        assert.equal(
          `sha512-${createHash('sha512').update(bytes).digest('base64')}`,
          integrity,
          `${release.name}: downloaded archive integrity mismatch`,
        );
        return true;
      }),
    );
    pending = pending.filter((_, index) => !results[index]);
    if (!pending.length) return;
    const message = pending.map(({ name, version }) => `${name}@${version}`).join(', ');
    if (message !== previous) log(`Waiting for npm downloads: ${message}`);
    previous = message;
    assert(
      now() < deadline,
      `npm has not made these versions downloadable: ${message}. Retry this workflow later; do not bump versions to retry an accepted upload.`,
    );
    await sleep(Math.min(intervalMs, deadline - now()));
  }
}

function run(command, args, capture = false) {
  return new Promise((resolve, reject) => {
    const env = { ...process.env, CI: 'true' };
    delete env.GH_TOKEN;
    if (command !== 'npm') {
      delete env.ACTIONS_ID_TOKEN_REQUEST_URL;
      delete env.ACTIONS_ID_TOKEN_REQUEST_TOKEN;
    }
    const child = spawn(command, args, {
      stdio: ['ignore', capture ? 'pipe' : 'inherit', 'inherit'],
      env,
    });
    let output = '';
    if (capture) child.stdout.on('data', (chunk) => (output += chunk));
    child.once('error', reject);
    child.once('exit', (code) =>
      code === 0 ? resolve(output.trim()) : reject(new Error(`${command} exited ${code}`)),
    );
  });
}

export function releasePhases(releases) {
  const phases = [];
  const remaining = new Set(releases);
  while (remaining.size) {
    const names = new Set(Array.from(remaining, (release) => release.name));
    const phase = Array.from(remaining).filter(({ name, dependencies = [] }) => {
      if (name === generator && remaining.size > 1) return false;
      return dependencies.every((dependency) => !names.has(dependency.name));
    });
    assert(phase.length, 'Circular dependencies in the packed release plan');
    phases.push(phase);
    for (const release of phase) remaining.delete(release);
  }
  return phases;
}

export async function publishInPhases(releases, { publish, verify, verified, verifyOnly = false }) {
  if (verifyOnly) {
    // An accepted version remains recoverable after latest moves forward.
    await verify(releases.map(({ name, version, integrity }) => ({ name, version, integrity })));
    for (const release of releases) await verified?.(release);
    return;
  }
  for (const phase of releasePhases(releases)) {
    const dependencies = phase.flatMap((release) => release.dependencies ?? []);
    if (dependencies.length) await verify(dependencies);
    for (const release of phase) await publish(release);
    await verify(phase);
    for (const release of phase) await verified?.(release);
  }
}

async function tagRelease(release, sha) {
  const tag = `${release.name}@${release.version}`;
  const endpoint = `https://api.github.com/repos/${process.env.GITHUB_REPOSITORY}/git`;
  const headers = {
    Authorization: `Bearer ${process.env.GH_TOKEN}`,
    Accept: 'application/vnd.github+json',
  };
  const existing = await fetch(`${endpoint}/ref/tags/${encodeURIComponent(tag)}`, { headers });
  if (existing.ok) {
    let { object } = await existing.json();
    while (object.type === 'tag') {
      const response = await fetch(
        `https://api.github.com/repos/${process.env.GITHUB_REPOSITORY}/git/tags/${object.sha}`,
        { headers },
      );
      assert(response.ok, `Could not resolve existing tag ${tag}`);
      ({ object } = await response.json());
    }
    assert.equal(object.sha, sha, `${tag} already points to another commit`);
    return;
  }
  assert.equal(existing.status, 404, `Could not check existing tag ${tag}`);
  const response = await fetch(`${endpoint}/refs`, {
    method: 'POST',
    headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify({ ref: `refs/tags/${tag}`, sha }),
  });
  assert(response.ok, `Could not create ${tag}: HTTP ${response.status}`);
}

async function main() {
  const { values } = parseArgs({
    options: {
      'pack-dir': { type: 'string' },
      execute: { type: 'boolean' },
      'verify-only': { type: 'boolean' },
    },
  });
  assert(values['pack-dir'], 'Provide --pack-dir from changeset pack');
  const releases = await readPackedPlan(values['pack-dir']);
  console.log(
    JSON.stringify(
      releasePhases(releases).map((phase) =>
        phase.map(({ name, version, dependencies }) => ({ name, version, dependencies })),
      ),
      null,
      2,
    ),
  );
  const verifyOnly = values['verify-only'];
  assert(!(values.execute && verifyOnly), 'Choose either publication or recovery');
  if ((!values.execute && !verifyOnly) || !releases.length) return;
  const selection = process.env.RELEASE_PACKAGE;
  const plan = selectReleases({ version: 1, plan: [releases] }, selection, await publicVersions());
  assert.equal(
    plan.flat().length,
    releases.length,
    'Packed plan differs from the release selection',
  );
  assert.equal(
    process.env.GITHUB_WORKFLOW_REF,
    'virgo-galaxy/virgo-design/.github/workflows/publish-packages.yml@refs/heads/main',
  );
  assert(
    process.env.ACTIONS_ID_TOKEN_REQUEST_URL,
    'Publish from the trusted GitHub Actions workflow',
  );
  assert(process.env.GH_TOKEN && process.env.GITHUB_REPOSITORY, 'Missing GitHub workflow identity');
  const sha = await run('git', ['rev-parse', 'HEAD'], true);
  assert.equal(sha, process.env.GITHUB_SHA, 'Wrong release commit');
  const accepted = await Promise.all(
    releases.map((release) => alreadyPublished(release, { verifyOnly })),
  );
  const selected = releases.filter((release, index) => {
    if (!verifyOnly || accepted[index]) return true;
    console.warn(`Skipping unpublished ${release.name}@${release.version} during tag recovery`);
    return false;
  });
  await publishInPhases(selected, {
    verifyOnly,
    publish: async (release) => {
      if (release.name === generator) {
        const versions = JSON.parse(
          await readFile(new URL('../cli/config/library-versions.json', import.meta.url), 'utf8'),
        );
        await waitForPublished(
          Object.entries(versions).map(([name, version]) => ({ name, version })),
        );
      }
      if (await alreadyPublished(release)) return;
      await run('npm', [
        'publish',
        release.archive,
        '--access',
        release.access,
        '--tag',
        release.tag,
        '--ignore-scripts',
        `--registry=${registry}`,
      ]);
    },
    verify: waitForPublished,
    verified: async (release) => {
      if (release.name === generator)
        await run('pnpm', [
          'check:cli',
          '--archive',
          release.archive,
          '--template',
          'starter-vite-react-tailwind',
          '--startup',
        ]);
      await tagRelease(release, sha);
      const line = `Verified and tagged ${release.name}@${release.version}`;
      console.log(line);
      if (process.env.GITHUB_STEP_SUMMARY)
        await appendFile(process.env.GITHUB_STEP_SUMMARY, `- ${line}\n`);
    },
  });
  console.log(`Verified ${selected.length} of ${releases.length} planned releases.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  await main();
