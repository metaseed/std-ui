import { afterEach, describe, expect, it } from 'vitest';
import './float-button.js';
import type { UiFloatButton } from './float-button.js';

const tick = () => new Promise((r) => setTimeout(r, 0));
const fab = (el: UiFloatButton) => el.shadowRoot!.querySelector<HTMLElement>('.fab')!;

async function make(html: string): Promise<UiFloatButton> {
	document.body.innerHTML = html;
	const el = document.querySelector('ui-float-button')!;
	await tick();
	return el;
}

afterEach(() => { document.body.innerHTML = ''; });

describe('<ui-float-button>', () => {
	it('is a link when it has href and no content', async () => {
		const el = await make('<ui-float-button href="/new" label="New doc"></ui-float-button>');
		expect(fab(el).tagName).toBe('A');
		expect(fab(el).getAttribute('href')).toBe('/new');
		expect(fab(el).getAttribute('aria-label')).toBe('New doc');
	});

	it('toggles its content, even with href', async () => {
		const el = await make('<ui-float-button href="/new"><button id="a">A</button></ui-float-button>');
		expect(fab(el).tagName).toBe('BUTTON');
		fab(el).click();
		await tick();
		expect(el.open.get()).toBe(true);
		expect(fab(el).getAttribute('aria-expanded')).toBe('true');
	});

	it('closes on Escape, on an outside press and on a click in the content', async () => {
		const el = await make('<ui-float-button><button id="a">A</button></ui-float-button>');
		for (const close of [
			() => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })),
			() => el.shadowRoot!.querySelector<HTMLElement>('.scrim')!.click(),
			() => el.querySelector<HTMLElement>('#a')!.click(),
		]) {
			el.open.set(true);
			await tick();
			close();
			await tick();
			expect(el.open.get()).toBe(false);
		}
	});

	it('uses label-close while open', async () => {
		const el = await make('<ui-float-button label="Go" label-close="Stop"><button>A</button></ui-float-button>');
		expect(fab(el).getAttribute('aria-label')).toBe('Go');
		el.open.set(true);
		await tick();
		expect(fab(el).getAttribute('aria-label')).toBe('Stop');
	});
});
