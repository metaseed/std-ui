import { afterEach, describe, expect, it } from 'vitest';
import './dropdown.js';
import type { UiDropdown } from './dropdown.js';

afterEach(() => {
	document.body.innerHTML = '';
});

async function make() {
	const dd = document.createElement('ui-dropdown') as UiDropdown;
	dd.items = [{ id: 'a', label: 'Alpha' }, { id: 'b', label: 'Beta' }];
	const btn = document.createElement('button');
	btn.slot = 'trigger';
	btn.textContent = 'Open';
	dd.append(btn);
	document.body.append(dd);
	await dd.updateComplete;
	return { dd, btn };
}
const menu = (dd: UiDropdown) => dd.shadowRoot!.querySelector('ui-menu');
const key = (el: Element, k: string) => el.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, composed: true }));
const settle = async (dd: UiDropdown) => {
	await dd.updateComplete;
	await Promise.resolve();
};

describe('<ui-dropdown>', () => {
	it('uses the button inside a <ui-icon-button> trigger as the opener', async () => {
		const dd = document.createElement('ui-dropdown') as UiDropdown;
		dd.items = [{ id: 'a', label: 'Alpha' }];
		dd.innerHTML = '<ui-icon-button slot="trigger" icon="menu" label="More"><button type="button"></button></ui-icon-button>';
		document.body.append(dd);
		await dd.updateComplete;
		const btn = dd.querySelector('button')!;
		btn.click();
		await settle(dd);
		expect(btn.getAttribute('aria-expanded')).toBe('true');
		expect(dd.querySelector('ui-icon-button')!.hasAttribute('aria-expanded')).toBe(false);
	});
	it('opens on click, sets aria on the opener, and focuses the first item', async () => {
		const { dd, btn } = await make();
		expect(menu(dd)).toBeNull();
		btn.click();
		await settle(dd);
		expect(menu(dd)).not.toBeNull();
		expect(btn.getAttribute('aria-expanded')).toBe('true');
		expect(btn.getAttribute('aria-haspopup')).toBe('menu');
		const m = menu(dd)!;
		await (m as unknown as { updateComplete: Promise<void> }).updateComplete;
		expect(m.shadowRoot!.activeElement?.textContent).toContain('Alpha');
	});

	it('opens with ArrowDown on the opener', async () => {
		const { dd, btn } = await make();
		key(btn, 'ArrowDown');
		await settle(dd);
		expect(dd.isOpen.peek()).toBe(true);
	});

	it('closes on Escape and returns the focus to the opener', async () => {
		const { dd, btn } = await make();
		btn.click();
		await settle(dd);
		key(dd, 'Escape');
		await settle(dd);
		expect(menu(dd)).toBeNull();
		expect(document.activeElement).toBe(btn);
	});

	it('closes on a press outside, and when an item is chosen (ui-select still reaches the page)', async () => {
		const { dd, btn } = await make();
		btn.click();
		await settle(dd);
		document.body.dispatchEvent(new Event('pointerdown', { bubbles: true, composed: true }));
		await settle(dd);
		expect(menu(dd)).toBeNull();

		const picked: string[] = [];
		dd.addEventListener('ui-select', (e) => picked.push((e as CustomEvent).detail.item.id));
		btn.click();
		await settle(dd);
		const m = menu(dd)!;
		await (m as unknown as { updateComplete: Promise<void> }).updateComplete;
		m.shadowRoot!.querySelectorAll<HTMLElement>('[data-row]')[1]!.click();
		await settle(dd);
		expect(picked).toEqual(['b']);
		expect(menu(dd)).toBeNull();
	});
});
