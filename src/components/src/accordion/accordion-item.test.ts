import { afterEach, describe, expect, it } from 'vitest';
import './accordion-item.js';
import type { UiAccordionItem } from './accordion-item.js';

afterEach(() => {
	document.body.innerHTML = '';
});

async function make(attrs = '') {
	const root = document.createElement('div');
	root.innerHTML = `<ui-accordion-item label="Source" ${attrs}><p id="content">Hello</p></ui-accordion-item>`;
	document.body.append(root);
	const el = root.querySelector('ui-accordion-item') as UiAccordionItem;
	await Promise.resolve();
	await Promise.resolve();
	return el;
}

describe('ui-accordion-item', () => {
	it('shows its label and content, closed by default', async () => {
		const el = await make();
		expect(el.querySelector('summary')?.textContent).toBe('Source');
		expect(el.querySelector('details')?.open).toBe(false);
		expect(el.querySelector('#content')).not.toBeNull();
	});

	it('the open attribute opens it', async () => {
		const el = await make('open');
		expect(el.isOpen.peek()).toBe(true);
		expect(el.querySelector('details')?.open).toBe(true);
	});

	it('the signal follows the user and tells the binding', async () => {
		const el = await make();
		let changes = 0;
		el.addEventListener('is-open-change', () => changes++);
		const details = el.querySelector('details')!;
		details.open = true;
		details.dispatchEvent(new Event('toggle'));
		expect(el.isOpen.peek()).toBe(true);
		expect(changes).toBe(1);
	});

	it('setting the signal opens the details', async () => {
		const el = await make();
		el.isOpen.set(true);
		await Promise.resolve();
		await Promise.resolve();
		expect(el.querySelector('details')?.open).toBe(true);
	});
});
