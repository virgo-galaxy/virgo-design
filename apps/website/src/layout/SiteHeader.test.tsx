import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it } from 'vitest';

import { setAppLocale } from '@/i18n';
import { AppearanceContext } from '@/shared/theme/appearance-context';

import { SiteHeader } from './SiteHeader';

function renderHeader(initialEntry = '/') {
  return render(
    <AppearanceContext.Provider value={{ appearance: 'light', setAppearance: () => {} }}>
      <MemoryRouter initialEntries={[initialEntry]}>
        <SiteHeader />
      </MemoryRouter>
    </AppearanceContext.Provider>,
  );
}

afterEach(async () => {
  await setAppLocale('en-US');
  window.localStorage.clear();
});

describe('SiteHeader', () => {
  it('uses the official logo and real text in one Home link', () => {
    renderHeader();

    const brand = screen.getByRole('link', { name: 'Virgo Design' });
    const logo = brand.querySelector('svg');

    expect(brand).toHaveAttribute('href', '/');
    expect(brand).toHaveTextContent('Virgo Design');
    expect(logo).toHaveAttribute('viewBox', '0 0 590 470');
    expect(logo?.querySelectorAll('[data-brand-track]')).toHaveLength(2);
    expect(logo?.querySelector('ellipse')).toHaveAttribute('rx', '62.65');
    expect(logo).toHaveAttribute('aria-hidden', 'true');
  });

  it('self-hosts the site header with fixed Layout composition and NavigationMenu state', () => {
    renderHeader('/tokens/foundations/typography');

    const header = screen.getByRole('banner');
    const navigation = screen.getByRole('navigation', { name: 'Primary navigation' });

    expect(header).toHaveAttribute('data-position', 'fixed');
    expect(header.style.getPropertyValue('--vd-layout-header-height')).toBe(
      'var(--layout-header-height)',
    );
    expect(header).toHaveAttribute('data-content-align', 'start');
    expect(header.querySelector('[data-slot="header-logo"]')).toContainElement(
      screen.getByRole('link', { name: 'Virgo Design' }),
    );
    expect(header.querySelector('[data-slot="header-content"]')).toContainElement(navigation);
    expect(header.querySelector('[data-slot="header-actions"]')).toContainElement(
      screen.getByRole('group', { name: 'Global controls' }),
    );
    const controls = screen.getByRole('group', { name: 'Global controls' });
    expect(controls).toHaveAttribute('data-material', 'glass');
    const controlButtons = within(controls).getAllByRole('button');
    expect(controlButtons).toHaveLength(3);
    controlButtons.forEach((button) => expect(button).toHaveAttribute('data-size', 'small'));
    expect(controls.querySelector('[data-orientation="vertical"]')).toHaveAttribute(
      'data-decorative',
      '',
    );
    expect(within(navigation).getByRole('link', { name: 'Tokens' })).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  it('localizes the global controls group label', async () => {
    const user = userEvent.setup();
    renderHeader();

    const languageControl = screen.getByRole('button', { name: 'Language' });
    expect(screen.getByRole('group', { name: 'Global controls' })).toBeInTheDocument();

    await user.click(languageControl);
    await user.click(await screen.findByText('简体中文'));

    expect(await screen.findByRole('group', { name: '全局控制' })).toBeInTheDocument();
  });

  it('keeps the existing single-row navigation limited to design pages', () => {
    renderHeader('/colors');

    const navigation = screen.getByRole('navigation', { name: 'Primary navigation' });

    expect(
      within(navigation)
        .getAllByRole('link')
        .map((link) => [link.textContent, link.getAttribute('href')]),
    ).toEqual([
      ['Colors', '/colors'],
      ['Fonts', '/fonts'],
      ['Tokens', '/tokens'],
      ['Themes', '/themes'],
      ['Icons', '/icons'],
    ]);
    expect(within(navigation).queryByRole('link', { name: 'Resources' })).not.toBeInTheDocument();
  });

  it.each([
    '/components',
    '/components/button',
    '/primitives',
    '/primitives/dialog',
    '/charts',
    '/skills/virgo-design',
  ])('keeps the existing single-row navigation limited to development pages on %s', (path) => {
    renderHeader(path);
    const navigation = screen.getByRole('navigation', { name: 'Primary navigation' });
    expect(
      within(navigation)
        .getAllByRole('link')
        .map((link) => [link.textContent, link.getAttribute('href')]),
    ).toEqual([
      ['Primitives', '/primitives'],
      ['Components', '/components'],
      ['Charts', '/charts'],
      ['AI Skill', '/skills/virgo-design'],
    ]);
    expect(screen.getAllByRole('navigation')).toHaveLength(1);
  });

  it('keeps Colors active independently of Tokens', () => {
    renderHeader('/colors');

    const navigation = screen.getByRole('navigation', { name: 'Primary navigation' });
    expect(within(navigation).getByRole('link', { name: 'Colors' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(within(navigation).getByRole('link', { name: 'Tokens' })).not.toHaveAttribute(
      'aria-current',
    );
  });

  it('keeps Fonts active independently of the typography tokens', () => {
    renderHeader('/fonts');

    const navigation = screen.getByRole('navigation', { name: 'Primary navigation' });
    expect(within(navigation).getByRole('link', { name: 'Fonts' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(within(navigation).getByRole('link', { name: 'Tokens' })).not.toHaveAttribute(
      'aria-current',
    );
  });

  it.each(['/icons', '/icons/settings', '/icons/studio'])('keeps Icons active on %s', (path) => {
    renderHeader(path);

    const navigation = screen.getByRole('navigation', { name: 'Primary navigation' });
    expect(within(navigation).getByRole('link', { name: 'Icons' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(within(navigation).getByRole('link', { name: 'Tokens' })).not.toHaveAttribute(
      'aria-current',
    );
  });
});
