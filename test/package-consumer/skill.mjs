import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const inspect = (...args) =>
  JSON.parse(
    execFileSync(process.execPath, ['inspect-project.mjs', '.', ...args], { encoding: 'utf8' }),
  );
const read = (path) => readFileSync(path, 'utf8');
const { packages } = inspect();
for (const [name, entry] of Object.entries(packages)) {
  const index = JSON.parse(read(entry.docs));
  assert.equal(index.name, name);
  assert.equal(index.version, entry.installed);
}
const lookup = (group, term) => inspect(group, term).query.match;
const drawer = read(lookup('ui', 'Drawer').file);
assert.match(drawer, /DrawerTriggerProps/);
assert.match(drawer, /DrawerContentProps/);
assert.match(lookup('ui', 'Textarea').file, /input\.md$/);
assert.notEqual(lookup('ui', 'Dialog').file, lookup('primitives', 'Dialog').file);
assert.equal(lookup('icons', 'SettingsIcon').id, 'settings');
assert.equal(lookup('tokens', '--vd-text-primary').layer, 'semantic');
assert.equal(lookup('ui', 'MissingComponent'), null);
