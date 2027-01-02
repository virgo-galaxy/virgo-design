import { resolve } from 'node:path';

import { compileString, NodePackageImporter } from 'sass';
import { describe, expect, expectTypeOf, it } from 'vitest';

import {
  optionalThemeRoles,
  requiredThemeRoles,
  tokenCatalog,
  tokenValues,
  type TokenVariable,
  tokenVars,
} from './catalog.js';
import { generateScss } from './css/generate-scss.js';
import { generateTailwindCss, tailwindTheme } from './tailwind.js';
import { getDefaultThemeTokens, validateThemeContract } from './validation.js';
import { vanillaExtractContract } from './vanilla-extract.js';

it('has unique classified canonical names', () => {
  expect(new Set(tokenCatalog.map(({ name }) => name)).size).toBe(tokenCatalog.length);
  expect(
    tokenCatalog.every(({ layer }) => ['foundation', 'semantic', 'component'].includes(layer)),
  ).toBe(true);
  expectTypeOf<keyof typeof tokenVars>().toEqualTypeOf<TokenVariable>();
  expectTypeOf<(typeof tokenVars)['--vd-text-primary']>().toEqualTypeOf<'var(--vd-text-primary)'>();
});
it('generates SCSS, TypeScript, Tailwind and vanilla-extract references to the same CSS properties', () => {
  const scss = generateScss();
  const css = compileString(
    `${scss}\n.probe { color: token('--vd-text-primary'); border-radius: token('--vd-shape-radius-8'); }`,
  ).css;
  expect(css).toContain('color: var(--vd-text-primary)');
  expect(css).toContain('border-radius: var(--vd-shape-radius-8)');
  expect(() => compileString(`${scss}\n.probe { color: token('--vd-typo'); }`)).toThrow(
    'Unknown Virgo token',
  );
  expect(tailwindTheme.colors['text-primary']).toBe(tokenVars['--vd-text-primary']);
  expect(generateTailwindCss()).toContain('@theme inline');
  expect(vanillaExtractContract).toBe(tokenVars);
  expect(tokenValues.light['--vd-control-medium-height']).toBe('36px');
});
describe('theme declaration validation', () => {
  it('accepts explicit defaults and additive optional roles without increasing the major', () => {
    const tokens = getDefaultThemeTokens();
    const result = validateThemeContract({ contractVersion: 1, tokens });
    expect(result.valid).toBe(true);
    expect(result.missingOptionalRoles).toEqual({ light: [], dark: [] });
    expect(result.completeness).toEqual({
      required: { implemented: 200, total: 200, percentage: 100 },
      optional: { implemented: 798, total: 798, percentage: 100 },
      overall: { implemented: 998, total: 998, percentage: 100 },
    });
    expect(validateThemeContract({ contractVersion: 2, tokens }).valid).toBe(false);
  });
  it('reports required omissions, unknown roles and invalid values independently', () => {
    const tokens = getDefaultThemeTokens();
    const { '--vd-data-sequential-10': omitted, ...light } = tokens.light;
    expect(omitted).toBeDefined();
    const result = validateThemeContract({
      contractVersion: 1,
      tokens: {
        light: {
          ...light,
          '--vd-unknown': '#fff',
          '--vd-text-primary': 'initial',
          '--vd-chrome-background': '#fff',
        },
        dark: tokens.dark,
      },
    });
    expect(result.valid).toBe(false);
    expect(result.missingRequiredRoles.light).toEqual(['--vd-data-sequential-10']);
    expect(result.unknownRoles.light).toEqual(['--vd-unknown', '--vd-chrome-background']);
    expect(result.invalidValues.light).toEqual(['--vd-text-primary']);
    expect(result.missingRequiredRoles.dark).toEqual([]);
    expect(result.completeness.required).toEqual({ implemented: 198, total: 200, percentage: 99 });
  });
  it('accepts required-only themes and exposes every optional fallback per appearance', () => {
    const base = getDefaultThemeTokens();
    const tokens = {
      light: Object.fromEntries(requiredThemeRoles.map((name) => [name, base.light[name]!])),
      dark: Object.fromEntries(requiredThemeRoles.map((name) => [name, base.dark[name]!])),
    };
    const result = validateThemeContract({ contractVersion: 1, tokens });
    expect(result.valid).toBe(true);
    expect(result.missingOptionalRoles).toEqual({
      light: optionalThemeRoles,
      dark: optionalThemeRoles,
    });
    expect(result.completeness).toEqual({
      required: { implemented: 200, total: 200, percentage: 100 },
      optional: { implemented: 0, total: 798, percentage: 0 },
      overall: { implemented: 200, total: 998, percentage: 20.04 },
    });
  });
  it('counts asymmetric optional declarations without counting unknown roles', () => {
    const base = getDefaultThemeTokens();
    const light = Object.fromEntries(
      [...requiredThemeRoles, ...optionalThemeRoles.slice(0, 2)].map((name) => [
        name,
        base.light[name]!,
      ]),
    );
    const dark = Object.fromEntries(
      [...requiredThemeRoles, ...optionalThemeRoles.slice(0, 3)].map((name) => [
        name,
        base.dark[name]!,
      ]),
    );
    const result = validateThemeContract({
      contractVersion: 1,
      tokens: { light: { ...light, '--vd-chrome-background': '#fff' }, dark },
    });
    expect(result.valid).toBe(false);
    expect(result.unknownRoles.light).toEqual(['--vd-chrome-background']);
    expect(result.missingOptionalRoles.light).toEqual(optionalThemeRoles.slice(2));
    expect(result.missingOptionalRoles.dark).toEqual(optionalThemeRoles.slice(3));
    expect(result.completeness.optional).toEqual({ implemented: 5, total: 798, percentage: 0.63 });
    const unknown = validateThemeContract({
      contractVersion: 1,
      tokens: {
        light: { ...light, '--vd-typo-one': '1px', '--vd-typo-two': '2px' },
        dark: { ...dark, '--vd-typo-three': '3px' },
      },
    });
    expect(unknown.valid).toBe(false);
    expect(unknown.unknownRoles).toEqual({
      light: ['--vd-typo-one', '--vd-typo-two'],
      dark: ['--vd-typo-three'],
    });
    expect(unknown.completeness).toEqual(result.completeness);
  });
  it('does not count invalid optional values as implemented', () => {
    const base = getDefaultThemeTokens();
    const name = optionalThemeRoles[0]!;
    const result = validateThemeContract({
      contractVersion: 1,
      tokens: { light: { ...base.light, [name]: '; broken' }, dark: base.dark },
    });
    expect(result.valid).toBe(false);
    expect(result.missingOptionalRoles.light).toEqual([]);
    expect(result.invalidValues.light).toEqual([name]);
    expect(result.completeness.optional.implemented).toBe(797);
  });
});

it.each(['24px', '#12gg00', 'var(--vd-brand-prmary)', 'inherit', 'linear-gradient(red,blue)'])(
  'rejects %s as a required text color and subtracts it from coverage',
  (value) => {
    const base = getDefaultThemeTokens();
    const result = validateThemeContract({
      contractVersion: 1,
      tokens: { ...base, light: { ...base.light, '--vd-text-primary': value } },
    });
    expect(result.valid).toBe(false);
    expect(result.invalidValues.light).toContain('--vd-text-primary');
    expect(result.completeness.required.implemented).toBe(199);
  },
);

it.each(['var(--product-text)', 'var(--vd-future-color, #fff)', 'oklch(45% 0.13 240)', '#0bfa'])(
  'accepts %s as a text color',
  (value) => {
    const base = getDefaultThemeTokens();
    expect(
      validateThemeContract({
        contractVersion: 1,
        tokens: { ...base, dark: { ...base.dark, '--vd-text-primary': value } },
      }).valid,
    ).toBe(true);
  },
);

it('rejects cycles in declaration aliases instead of allowing a silent invalid color', () => {
  const tokens = getDefaultThemeTokens();
  const result = validateThemeContract({
    contractVersion: 1,
    tokens: {
      light: {
        ...tokens.light,
        '--vd-text-primary': 'var(--vd-text-secondary)',
        '--vd-text-secondary': 'var(--vd-text-primary)',
      },
      dark: tokens.dark,
    },
  });
  expect(result.valid).toBe(false);
  expect(result.invalidValues.light).toEqual(
    expect.arrayContaining(['--vd-text-primary', '--vd-text-secondary']),
  );
});

it('consumes the built SCSS export through the actual package importer', () => {
  const css = compileString(
    "@use 'pkg:@virgo-design/tokens/scss' as vd; .probe { color: vd.token('--vd-text-primary'); }",
    { importers: [new NodePackageImporter(resolve('apps/website'))] },
  ).css;
  expect(css).toContain('color: var(--vd-text-primary)');
});
