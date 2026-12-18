import { afterEach, describe, expect, it } from 'vitest';
import { state } from '@std-ui-kit/core';
import './menu.js';
import type { MenuItem, MenuSelectDetail } from './menu.js';

afterEach(() => {
	document.body.innerHTML = '';
});

async function make(mode: 'nav' | 'menu' = 'nav') {
	const menu = document.createElement('ui-menu');
	menu.mode.set(mode);
	menu.items = [
		{ id: 'a', label: 'Alpha', href: '/alpha' },
		{ type: 'divider' },
		{ id: 'b', label: 'Beta', disabled: true },
		{ id: 'c', label: 'Gamma', checked: true },
	];
	menu.current = state('/alpha/x');
	document.body.append(menu);
	await menu.updateComplete;
	return menu;
}
const rows = (m: HTMLElement) => [...m.shadowRoot!.querySelectorAll<HTMLElement>('[data-row]')];

describe('<ui-menu>', () => {
	it('renders links and buttons, marks the current link', async () => {
		const m = await make();
		expect(m.shadowRoot!.querySelector('nav')).not.toBeNull();
		expect(rows(m).map((r) => r.tagName)).toEqual(['A', 'BUTTON', 'BUTTON']);
		expect(rows(m)[0]!.getAttribute('aria-current')).toBe('page');
	});

	it('uses menu roles in menu mode', async () => {
		const m = await make('menu');
		expect(m.shadowRoot!.querySelector('[role=menu]')).not.toBeNull();
		expect(rows(m).map((r) => r.getAttribute('role'))).toEqual(['menuitem', 'menuitem', 'menuitemcheckbox']);
	});

	it('runs go() and fires ui-select, but not for disabled items', async () => {
		const m = await make();
		const picked: string[] = [];
		m.addEventListener('ui-select', (e) => picked.push((e as CustomEvent<MenuSelectDetail>).detail.item.id!));
		rows(m)[1]!.click();
		rows(m)[2]!.click();
		expect(picked).toEqual(['c']);
	});

	it('moves focus with arrows, skipping disabled rows, and wraps', async () => {
		const m = await make();
		m.focusFirst();
		const key = (k: string) => m.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true }));
		expect(m.shadowRoot!.activeElement).toBe(rows(m)[0]);
		key('ArrowDown');
		expect(m.shadowRoot!.activeElement?.textContent).toContain('Gamma');
		key('ArrowDown');
		expect(m.shadowRoot!.activeElement).toBe(rows(m)[0]);
		key('End');
		expect(m.shadowRoot!.activeElement?.textContent).toContain('Gamma');
	});
	it('expands submenus with click and ArrowRight/ArrowLeft, without firing ui-select for the parent', async () => {
		const m = document.createElement('ui-menu');
		m.items = [{ label: 'More', children: [{ id: 'x', label: 'X' }, { id: 'y', label: 'Y' }] }, { id: 'z', label: 'Z' }];
		document.body.append(m);
		await m.updateComplete;
		let fired = 0;
		m.addEventListener('ui-select', () => fired++);
		expect(rows(m)).toHaveLength(2);
		rows(m)[0]!.click();
		await m.updateComplete;
		expect(fired).toBe(0);
		expect(rows(m).map((r) => r.textContent!.trim())).toEqual(['More›', 'X', 'Y', 'Z']);
		expect(rows(m)[0]!.getAttribute('aria-expanded')).toBe('true');
		rows(m)[1]!.focus();
		m.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
		expect(m.shadowRoot!.activeElement).toBe(rows(m)[0]);
		m.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
		await m.updateComplete;
		await Promise.resolve();
		expect(rows(m)).toHaveLength(2);
		expect(m.shadowRoot!.activeElement).toBe(rows(m)[0]);
		m.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
		await m.updateComplete;
		await Promise.resolve();
		expect(m.shadowRoot!.activeElement?.textContent).toContain('X');
	});

	it('follows a signal given as items', async () => {
		const list = state<readonly MenuItem[]>([{ label: 'One' }]);
		const m = document.createElement('ui-menu');
		m.items = list;
		document.body.append(m);
		await m.updateComplete;
		expect(rows(m)).toHaveLength(1);
		list.set([{ label: 'One' }, { label: 'Two' }]);
		await m.updateComplete;
		expect(rows(m)).toHaveLength(2);
	});
});
