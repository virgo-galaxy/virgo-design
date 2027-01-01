// @vitest-environment node
import { createHash } from 'node:crypto';
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

import { c as archive } from 'tar';
import { beforeAll, describe, expect, it, vi } from 'vitest';

import {
  alreadyPublished,
  packedDependencies,
  publishInPhases,
  readPackedPlan,
  waitForPublished,
} from '../scripts/release.mjs';
import { prepareRelease, publicVersions, selectReleases } from '../scripts/release-plan.mjs';

describe('independent package releases', () => {
  let packages;
  let config;
  let assembleReleasePlan;
  beforeAll(async () => {
    const require = createRequire(import.meta.url);
    const changesets = createRequire(require.resolve('@changesets/cli/package.json'));
    const { getPackages } = changesets('@manypkg/get-packages');
    const { readConfig } = changesets('@changesets/config');
    ({ assembleReleasePlan } = changesets('@changesets/assemble-release-plan'));
    const root = fileURLToPath(new URL('../', import.meta.url));
    packages = await getPackages(root);
    const result = await readConfig(root, packages);
    expect(result.errors).toBeUndefined();
    config = result.config;
  });

  function plan(name, type = 'patch', workspace = packages) {
    return assembleReleasePlan(
      [{ id: 'independent-release', summary: 'Package change', releases: [{ name, type }] }],
      workspace,
      config,
    ).releases.filter((release) => release.type !== 'none');
  }

  it.each(['ui', 'icons', 'colors', 'tokens', 'create'])(
    'can release %s without bumping unrelated packages',
    (name) => {
      const releases = plan(`@virgo-design/${name}`);
      expect(releases.map((release) => release.name)).toEqual([`@virgo-design/${name}`]);
    },
  );

  it('includes UI when an icon update leaves its supported range', () => {
    const releases = plan('@virgo-design/icons', 'minor');
    expect(releases.map((release) => release.name).sort()).toEqual([
      '@virgo-design/icons',
      '@virgo-design/ui',
    ]);
  });

  it('keeps different package versions independent', () => {
    const workspace = { ...packages, packages: structuredClone(packages.packages) };
    workspace.packages.find(
      (pkg) => pkg.packageJson.name === '@virgo-design/ui',
    ).packageJson.version = '0.1.5';
    const releases = plan('@virgo-design/ui', 'patch', workspace);
    expect(releases).toHaveLength(1);
    expect(releases[0].newVersion).toBe('0.1.6');
  });

  it('allows another public package without changing the existing release group', () => {
    const workspace = {
      ...packages,
      packages: [
        ...packages.packages,
        {
          dir: `${packages.rootDir}/packages/release-fixture`,
          relativeDir: 'packages/release-fixture',
          packageJson: { name: '@virgo-design/release-fixture', version: '0.1.0' },
        },
      ],
    };
    expect(
      plan('@virgo-design/release-fixture', 'patch', workspace).map((release) => release.name),
    ).toEqual(['@virgo-design/release-fixture']);
  });
});

const bytes = Buffer.from('packed library');
const release = {
  name: '@virgo-design/ui',
  version: '0.1.2',
  tag: 'latest',
  integrity: `sha512-${createHash('sha512').update(bytes).digest('base64')}`,
};
const info = {
  'dist-tags': { latest: release.version },
  versions: {
    [release.version]: {
      dist: {
        integrity: release.integrity,
        tarball: 'https://registry.npmjs.org/@virgo-design/ui/-/ui-0.1.2.tgz',
      },
    },
  },
};

describe('release selection', () => {
  const ui = { ...release, kind: 'publish', access: 'public' };
  const icons = { ...ui, name: '@virgo-design/icons' };
  const versions = new Map([ui, icons].map(({ name, version }) => [name, version]));
  const plan = { version: 1, plan: [[icons], [ui]] };

  it('selects all pending releases or exactly one, allowing an empty selection', () => {
    expect(selectReleases(plan, 'all-pending', versions)).toEqual([[icons], [ui]]);
    expect(selectReleases(plan, ui.name, versions)).toEqual([[ui]]);
    expect(selectReleases({ version: 1, plan: [[icons]] }, ui.name, versions)).toEqual([]);
    expect(() => selectReleases(plan, undefined, versions)).toThrow('Unknown release selection');
  });

  it.each([
    { name: '@virgo-design/website' },
    { version: '0.1.1' },
    { tag: 'next' },
    { access: 'restricted' },
    { kind: 'tag' },
  ])('rejects an unexpected release %o', (change) => {
    expect(() =>
      selectReleases({ version: 1, plan: [[{ ...ui, ...change }]] }, 'all-pending', versions),
    ).toThrow();
  });

  it('rejects duplicate releases', () => {
    expect(() =>
      selectReleases({ version: 1, plan: [[ui], [ui]] }, 'all-pending', versions),
    ).toThrow('Duplicate release');
  });

  it('preserves tested bytes and detects archive corruption on retry', async () => {
    const cwd = await mkdtemp(join(tmpdir(), 'virgo-plan-'));
    try {
      const version = (await publicVersions()).get(ui.name);
      const manifest = { ...ui, version };
      await mkdir(join(cwd, 'package'));
      await mkdir(join(cwd, 'tested'));
      await writeFile(join(cwd, 'package/package.json'), JSON.stringify(manifest));
      await writeFile(join(cwd, 'plan.json'), JSON.stringify({ version: 1, plan: [[manifest]] }));
      const file = join(cwd, 'tested', `virgo-design-ui-${version}.tgz`);
      await archive({ file, cwd, gzip: true }, ['package/package.json']);
      expect(await prepareRelease(cwd, 'all-pending')).toBe(true);
      const packed = join(cwd, 'packed');
      const [item] = await readPackedPlan(packed);
      expect(item.version).toBe(version);
      await writeFile(item.archive, bytes);
      await expect(readPackedPlan(packed)).rejects.toThrow('archive integrity mismatch');
    } finally {
      await rm(cwd, { recursive: true, force: true });
    }
  });
});

describe('npm release verification', () => {
  it('resumes only matching versions and fails closed on registry errors', async () => {
    const fetchImpl = async () => Response.json(info);
    expect(await alreadyPublished(release, { fetchImpl })).toBe(true);
    expect(await alreadyPublished({ ...release, version: '0.1.10' }, { fetchImpl })).toBe(false);
    await expect(
      alreadyPublished({ ...release, integrity: 'other' }, { fetchImpl }),
    ).rejects.toThrow('different archive');
    await expect(
      alreadyPublished(release, { fetchImpl: async () => new Response(null, { status: 503 }) }),
    ).rejects.toThrow('cannot confirm npm state');
    const older = { ...release, version: '0.1.1' };
    await expect(alreadyPublished(older, { fetchImpl })).rejects.toThrow('latest backwards');
    expect(await alreadyPublished(older, { fetchImpl, verifyOnly: true })).toBe(false);
  });

  it('keeps verified tags if a later phase fails', async () => {
    const verified = vi.fn();
    const cli = { name: '@virgo-design/create', version: '0.1.2' };
    await expect(
      publishInPhases([cli, release], {
        publish: vi.fn(),
        verified,
        verify: vi.fn().mockResolvedValueOnce(undefined).mockRejectedValue(new Error('failed')),
      }),
    ).rejects.toThrow('failed');
    expect(verified).toHaveBeenCalledExactlyOnceWith(release);
  });

  it('waits when a version is listed but its archive is not downloadable yet', async () => {
    const fetchImpl = vi
      .fn()
      .mockResolvedValueOnce(Response.json(info))
      .mockResolvedValueOnce(new Response(null, { status: 404 }))
      .mockResolvedValueOnce(Response.json(info))
      .mockResolvedValueOnce(new Response(bytes));
    const sleep = vi.fn().mockResolvedValue(undefined);
    await waitForPublished([release], { fetchImpl, sleep, log: vi.fn() });
    expect(sleep).toHaveBeenCalledOnce();
    expect(fetchImpl).toHaveBeenCalledTimes(4);
  });

  it('rejects an existing version that contains different bytes', async () => {
    const fetchImpl = vi
      .fn()
      .mockResolvedValueOnce(Response.json(info))
      .mockResolvedValueOnce(new Response('different archive'));
    await expect(waitForPublished([release], { fetchImpl })).rejects.toThrow(
      'downloaded archive integrity mismatch',
    );
  });

  it('accepts an exact template dependency even when latest has advanced', async () => {
    const fetchImpl = vi
      .fn()
      .mockResolvedValueOnce(Response.json({ ...info, 'dist-tags': { latest: '0.1.3' } }))
      .mockResolvedValueOnce(new Response(bytes));
    await waitForPublished([{ name: release.name, version: release.version }], { fetchImpl });
    expect(fetchImpl).toHaveBeenCalledTimes(2);
  });

  it('fails with a retry instruction when npm visibility times out', async () => {
    const fetchImpl = vi.fn().mockResolvedValue(new Response(null, { status: 404 }));
    await expect(
      waitForPublished([release], { fetchImpl, timeoutMs: 0, log: vi.fn() }),
    ).rejects.toThrow('do not bump versions to retry an accepted upload');
  });

  it('reads internal version floors from the archived manifest and checks its identity', async () => {
    const cwd = await mkdtemp(join(tmpdir(), 'virgo-release-'));
    try {
      const file = join(cwd, 'package.tgz');
      await mkdir(join(cwd, 'package'));
      await writeFile(
        join(cwd, 'package', 'package.json'),
        JSON.stringify({
          name: release.name,
          version: release.version,
          dependencies: { '@virgo-design/tokens': '^0.1.7', react: '>=18' },
        }),
      );
      await archive({ file, cwd, gzip: true }, ['package/package.json']);
      expect(await packedDependencies(file, release)).toEqual([
        { name: '@virgo-design/tokens', version: '0.1.7' },
      ]);
      await expect(packedDependencies(file, { ...release, version: '0.1.9' })).rejects.toThrow(
        'Packed version does not match',
      );
    } finally {
      await rm(cwd, { recursive: true, force: true });
    }
  });

  it('verifies dependency floors before uploading a selected package', async () => {
    const dependency = { name: '@virgo-design/primitives', version: '0.1.2' };
    const publish = vi.fn();
    const verify = vi.fn().mockRejectedValue(new Error('not downloadable'));
    await expect(
      publishInPhases([{ ...release, dependencies: [dependency] }], { publish, verify }),
    ).rejects.toThrow('not downloadable');
    expect(verify).toHaveBeenCalledWith([dependency]);
    expect(publish).not.toHaveBeenCalled();
  });

  it('orders dependent archives and rejects cycles before any upload', async () => {
    const primitive = { name: '@virgo-design/primitives', version: '0.1.2' };
    const ui = { ...release, dependencies: [primitive] };
    const publish = vi.fn();
    const verify = vi.fn();
    await publishInPhases([ui, primitive], { publish, verify });
    expect(publish.mock.calls).toEqual([[primitive], [ui]]);
    publish.mockClear();
    await expect(
      publishInPhases([ui, { ...primitive, dependencies: [ui] }], { publish, verify }),
    ).rejects.toThrow('Circular dependencies');
    expect(publish).not.toHaveBeenCalled();
  });

  it('recovers the original integrity without uploading or requiring latest', async () => {
    const publish = vi.fn();
    const verify = vi.fn();
    await publishInPhases([release], { publish, verify, verifyOnly: true });
    expect(verify).toHaveBeenCalledExactlyOnceWith([
      { name: release.name, version: release.version, integrity: release.integrity },
    ]);
    expect(publish).not.toHaveBeenCalled();
  });

  it('publishes the generator only after library downloads pass verification', async () => {
    const calls = [];
    const cli = { name: '@virgo-design/create', version: '0.1.2' };
    await publishInPhases([cli, release], {
      publish: async (pkg) => calls.push(`publish ${pkg.name}`),
      verify: async (pkgs) => calls.push(`verify ${pkgs.map((pkg) => pkg.name).join(',')}`),
    });
    expect(calls).toEqual([
      'publish @virgo-design/ui',
      'verify @virgo-design/ui',
      'publish @virgo-design/create',
      'verify @virgo-design/create',
    ]);
  });

  it('stops before publishing the generator when a library cannot be downloaded', async () => {
    const publish = vi.fn();
    await expect(
      publishInPhases([release, { name: '@virgo-design/create' }], {
        publish,
        verify: async () => {
          throw new Error('library unavailable');
        },
      }),
    ).rejects.toThrow('library unavailable');
    expect(publish).toHaveBeenCalledExactlyOnceWith(release);
  });
});
