import { afterEach, describe, expect, it } from 'vitest';
import './accordion.js';
import './accordion-item.js';
import type { UiAccordionItem } from './accordion-item.js';

afterEach(() => {
	document.body.innerHTML = '';
});

async function make(attrs = '') {
	const root = document.createElement('div');
	root.innerHTML = `<ui-accordion ${attrs}><ui-accordion-item id="a" label="A" open></ui-accordion-item><ui-accordion-item id="b" label="B"></ui-accordion-item></ui-accordion>`;
	document.body.append(root);
	await Promise.resolve();
	await Promise.resolve();
	const a = root.querySelector('#a') as UiAccordionItem;
	const b = root.querySelector('#b') as UiAccordionItem;
	/** What a click on the heading does: the details toggles, then tells the item. */
	const user = (item: UiAccordionItem) => {
		const d = item.querySelector('details')!;
		d.open = !d.open;
		d.dispatchEvent(new Event('toggle'));
	};
	return { a, b, user };
}

describe('ui-accordion', () => {
	it('opening one item closes the others', async () => {
		const { a, b, user } = await make();
		user(b);
		expect(b.isOpen.peek()).toBe(true);
		expect(a.isOpen.peek()).toBe(false);
	});

	it('closing an item leaves the others as they are', async () => {
		const { a, b, user } = await make();
		user(a);
		expect(a.isOpen.peek()).toBe(false);
		expect(b.isOpen.peek()).toBe(false);
	});

	it('multiple keeps the others open', async () => {
		const { a, b, user } = await make('multiple');
		user(b);
		expect(a.isOpen.peek()).toBe(true);
		expect(b.isOpen.peek()).toBe(true);
	});
});
