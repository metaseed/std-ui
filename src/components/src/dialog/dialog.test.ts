import { t } from '@std-ui-kit/core';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { alert, busy, confirm, modal, panel } from './dialog.js';

// jsdom may not have the dialog methods: a small stand-in (open flag, returnValue, `close` event)
beforeEach(() => {
	const proto = HTMLDialogElement.prototype;
	proto.showModal = function (this: HTMLDialogElement) {
		this.setAttribute('open', '');
	};
	proto.close = function (this: HTMLDialogElement, value?: string) {
		if (value !== undefined) this.returnValue = value;
		if (!this.hasAttribute('open')) return;
		this.removeAttribute('open');
		this.dispatchEvent(new Event('close'));
	};
});
afterEach(() => {
	document.body.innerHTML = '';
});

const flush = async (): Promise<void> => {
	for (let i = 0; i < 4; i++) await Promise.resolve();
};
const dialog = () => document.querySelector<HTMLDialogElement>('ui-dialog dialog');
const button = (text: string) => [...document.querySelectorAll('ui-dialog button')].find((b) => b.textContent === text) as HTMLButtonElement;

describe('confirm / alert', () => {
	it('resolves true on OK and removes the dialog', async () => {
		const answer = confirm('Delete it?', { title: 'Delete', ok: 'Yes', variant: 'danger' });
		await flush();
		expect(dialog()!.open).toBe(true);
		expect(dialog()!.querySelector('h2')!.textContent).toBe('Delete');
		expect(dialog()!.getAttribute('aria-labelledby')).toBe(dialog()!.querySelector('h2')!.id);
		expect(button('Yes').className).toBe('danger');
		button('Yes').click();
		expect(await answer).toBe(true);
		expect(document.querySelector('ui-dialog')).toBeNull();
	});

	it('resolves false on Cancel and when closed without a value (Escape)', async () => {
		const a = confirm('Sure?');
		await flush();
		button('Cancel').click();
		expect(await a).toBe(false);

		const b = confirm('Sure?');
		await flush();
		dialog()!.close();
		expect(await b).toBe(false);
	});

	it('shows the message as text and alert has one OK button', async () => {
		const done = alert('<b>x</b>');
		await flush();
		expect(dialog()!.querySelector('p')!.textContent).toBe('<b>x</b>');
		expect(dialog()!.querySelector('b')).toBeNull();
		expect(document.querySelectorAll('ui-dialog footer button')).toHaveLength(1);
		button('OK').click();
		await done;
	});
});

describe('panel / modal / busy', () => {
	it('panel moves the content in, closes on a backdrop click and resolves `closed`', async () => {
		const node = document.createElement('p');
		node.textContent = 'tags';
		const sheet = panel(node, 'Tags', 'end');
		await flush();
		expect(dialog()!.className).toContain('ui-panel end');
		expect(dialog()!.getAttribute('aria-label')).toBe('Tags');
		expect(dialog()!.querySelector('[data-body] p')).toBe(node);
		dialog()!.click(); // the target is the dialog itself: the backdrop
		await sheet.closed;
		expect(document.querySelector('ui-dialog')).toBeNull();
	});

	it('a click inside the panel does not close it', async () => {
		const sheet = panel('hello', 'x');
		await flush();
		dialog()!.querySelector<HTMLElement>('[data-body]')!.click();
		expect(dialog()!.open).toBe(true);
		sheet.close();
		await sheet.closed;
	});

	it('modal has a title and a close button', async () => {
		const sheet = modal('body', 'Title');
		await flush();
		expect(dialog()!.querySelector('h2')!.textContent).toBe('Title');
		expect(dialog()!.getAttribute('aria-labelledby')).toBe(dialog()!.querySelector('h2')!.id);
		document.querySelector<HTMLButtonElement>('ui-dialog ui-icon-button[label="Close"] button')!.click();
		await sheet.closed;
	});

	it('busy ignores Escape and goes away when the returned function is called', async () => {
		const done = busy('Saving');
		await flush();
		const cancel = new Event('cancel', { cancelable: true });
		dialog()!.dispatchEvent(cancel);
		expect(cancel.defaultPrevented).toBe(true);
		expect(dialog()!.textContent).toContain('Saving');
		done();
		expect(document.querySelector('ui-dialog')).toBeNull();
	});
});

describe('modal with a template', () => {
	it('renders the template into the body', async () => {
		const sheet = modal(t`<p class="mine">Hi ${'there'}</p>`, 'Title');
		await flush();
		expect(document.querySelector('ui-dialog .mine')?.textContent).toBe('Hi there');
		sheet.close();
		await sheet.closed;
	});
});
