import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import './drawer.js';
import type { UiDrawer } from './drawer.js';

// jsdom may not have the dialog methods: a small stand-in (open flag, `close` event)
beforeEach(() => {
	const proto = HTMLDialogElement.prototype;
	proto.show = function (this: HTMLDialogElement) {
		this.setAttribute('open', '');
	};
	proto.showModal = function (this: HTMLDialogElement) {
		this.setAttribute('open', '');
	};
	proto.close = function (this: HTMLDialogElement) {
		if (!this.hasAttribute('open')) return;
		this.removeAttribute('open');
		this.dispatchEvent(new Event('close'));
	};
});
afterEach(() => {
	document.body.innerHTML = '';
});

async function make(open = false, attrs = '') {
	const root = document.createElement('div');
	root.innerHTML = `<ui-drawer placement="end" label="Side" ${attrs} ${open ? 'open' : ''}><p id="content">Hello</p></ui-drawer>`;
	document.body.append(root);
	const drawer = root.querySelector('ui-drawer') as UiDrawer;
	let changes = 0;
	drawer.addEventListener('is-open-change', () => changes++);
	await drawer.updateComplete;
	return { drawer, dialog: () => drawer.querySelector('dialog')!, changes: () => changes };
}

describe('<ui-drawer>', () => {
	it('shows its content in a dialog placed by `placement`, closed at first', async () => {
		const { dialog } = await make();
		expect(dialog().open).toBe(false);
		expect(dialog().classList.contains('end')).toBe(true);
		expect(dialog().getAttribute('aria-label')).toBe('Side');
		expect(dialog().querySelector('#content')).not.toBeNull();
	});

	it('opens and closes with its signal', async () => {
		const { drawer, dialog, changes } = await make();
		drawer.isOpen.set(true);
		await drawer.updateComplete;
		expect(dialog().open).toBe(true);
		drawer.isOpen.set(false);
		await drawer.updateComplete;
		expect(dialog().open).toBe(false);
		expect(changes()).toBe(0); // closed by the page: nothing to tell it
	});

	it('is open from the start when it has the open attribute', async () => {
		const { dialog } = await make(true);
		expect(dialog().open).toBe(true);
	});

	it('sets its signal back to false and tells the binding when the user closes it', async () => {
		const { drawer, dialog, changes } = await make(true);
		dialog().dispatchEvent(new MouseEvent('click', { bubbles: true })); // a click on the backdrop targets the dialog itself
		expect(dialog().open).toBe(false);
		expect(drawer.isOpen.peek()).toBe(false);
		expect(changes()).toBe(1);
	});

	it('modeless: shows a scrim, and a press on it or Escape closes the drawer at once', async () => {
		const { drawer, dialog, changes } = await make(true, 'modeless');
		expect(dialog().open).toBe(true);
		expect(dialog().classList.contains('modeless')).toBe(true);
		const scrim = drawer.querySelector('.ui-drawer-scrim')!;
		expect(scrim).not.toBeNull();
		scrim.dispatchEvent(new Event('pointerdown', { bubbles: true }));
		expect(dialog().open).toBe(false);
		expect(drawer.isOpen.peek()).toBe(false);
		expect(changes()).toBe(1);
		await drawer.updateComplete;
		expect(drawer.querySelector('.ui-drawer-scrim')).toBeNull();

		drawer.isOpen.set(true);
		await drawer.updateComplete;
		expect(dialog().open).toBe(true);
		document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
		expect(dialog().open).toBe(false);
		expect(drawer.isOpen.peek()).toBe(false);
	});
});
