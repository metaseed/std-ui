import { describe, expect, it } from 'vitest';
import './index.js';
import type { UiSplitter, UiSplitterCollapse, UiSplitterScrollSync } from './index.js';

const key = (el: Element, k: string) => el.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }));

function make(inner = '<div slot="start">1</div><div>2</div>', vertical = false): UiSplitter {
	const splitter = document.createElement('ui-splitter') as UiSplitter;
	if (vertical) splitter.setAttribute('vertical', '');
	splitter.innerHTML = inner;
	document.body.append(splitter);
	return splitter;
}

describe('<ui-splitter>', () => {
	it('renders a focusable separator between the panes and exposes the position', () => {
		const splitter = make();
		const sep = splitter.querySelector<HTMLElement>('[role=separator]')!;
		expect([...splitter.children].map((el) => el.textContent)).toEqual(['1', '', '2']);
		expect(splitter.children[1]).toBe(sep);
		expect(sep.tabIndex).toBe(0);
		expect(sep.getAttribute('aria-valuenow')).toBe('50');
		expect(splitter.style.getPropertyValue('--ui-splitter-pos')).toBe('50%');
		splitter.remove();
		document.body.append(splitter);
		expect(splitter.querySelectorAll('[role=separator]').length).toBe(1);
		expect(splitter.children.length).toBe(3);
		splitter.remove();
	});

	it('moves with the arrow keys within 10-90, fires ui-splitter-change and updates aria-valuenow', async () => {
		const splitter = make();
		const sep = splitter.querySelector<HTMLElement>('[role=separator]')!;
		const seen: number[] = [];
		splitter.addEventListener('ui-splitter-change', (e) => seen.push((e as CustomEvent<number>).detail));
		key(sep, 'ArrowRight');
		expect(splitter.position).toBe(52);
		await splitter.updateComplete;
		expect(sep.getAttribute('aria-valuenow')).toBe('52');
		key(sep, 'Home');
		expect(splitter.position).toBe(10);
		key(sep, 'ArrowLeft'); // already at the limit: no change, no event
		key(sep, 'End');
		expect(splitter.position).toBe(90);
		expect(seen).toEqual([52, 10, 90]);
		splitter.remove();
	});

	it('uses Up/Down when vertical, and follows the vertical attribute', async () => {
		const splitter = make(undefined, true);
		const sep = splitter.querySelector<HTMLElement>('[role=separator]')!;
		expect(sep.getAttribute('aria-orientation')).toBe('horizontal');
		key(sep, 'ArrowDown');
		expect(splitter.position).toBe(52);
		splitter.removeAttribute('vertical');
		await splitter.updateComplete;
		expect(sep.getAttribute('aria-orientation')).toBe('vertical');
		splitter.remove();
	});

	it('puts slot="divider" children on the divider; their keys and pointers do not move it', () => {
		const splitter = make('<button slot="divider">x</button><div slot="start">1</div><div>2</div>');
		const sep = splitter.querySelector<HTMLElement>('[role=separator]')!;
		const button = sep.querySelector('button')!;
		expect(button.textContent).toBe('x');
		key(button, 'ArrowRight');
		button.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true }));
		expect(splitter.position).toBe(50);
		splitter.remove();
	});
});

describe('<ui-splitter-scroll-sync>', () => {
	it('toggles synced and fires a bubbling ui-splitter-scroll-sync', async () => {
		const splitter = make('<ui-splitter-scroll-sync slot="divider"></ui-splitter-scroll-sync><div slot="start">1</div><div>2</div>');
		const link = splitter.querySelector<UiSplitterScrollSync>('ui-splitter-scroll-sync')!;
		const button = link.querySelector('button')!;
		expect(link.parentElement!.getAttribute('role')).toBe('separator');
		expect(button.getAttribute('aria-pressed')).toBe('false');
		const seen: boolean[] = [];
		splitter.addEventListener('ui-splitter-scroll-sync', (e) => seen.push((e as CustomEvent<boolean>).detail));
		button.click();
		await link.updateComplete;
		expect(link.synced.get()).toBe(true);
		expect(button.getAttribute('aria-pressed')).toBe('true');
		expect(seen).toEqual([true]);
		link.synced.set(false);
		await link.updateComplete;
		expect(button.getAttribute('aria-pressed')).toBe('false');
		splitter.remove();
	});

	it('mirrors the scroll position by proportion while synced, unless manual', async () => {
		const splitter = make('<ui-splitter-scroll-sync slot="divider"></ui-splitter-scroll-sync><div slot="start">1</div><div>2</div>');
		const link = splitter.querySelector<UiSplitterScrollSync>('ui-splitter-scroll-sync')!;
		const a = splitter.querySelector<HTMLElement>('[slot=start]');
		const b = splitter.querySelector<HTMLElement>(':scope > div:not([slot]):not([role])');
		// jsdom does no layout: fake the scroll geometry and record scrollTo
		for (const [el, height] of [[a!, 300], [b!, 500]] as const) {
			Object.defineProperty(el, 'scrollHeight', { value: height });
			Object.defineProperty(el, 'clientHeight', { value: 100 });
			el.scrollTo = ((o: ScrollToOptions) => { el.scrollTop = o.top!; }) as typeof el.scrollTo;
		}
		a!.scrollTop = 100; // half of 200
		a!.dispatchEvent(new Event('scroll'));
		expect(b!.scrollTop).toBe(0); // not synced yet
		link.synced.set(true);
		await new Promise((r) => setTimeout(r, 0)); // the effect links the panes
		a!.dispatchEvent(new Event('scroll'));
		expect(b!.scrollTop).toBe(200); // half of 400
		link.manual.set(true);
		await new Promise((r) => setTimeout(r, 0));
		a!.scrollTop = 200;
		a!.dispatchEvent(new Event('scroll'));
		expect(b!.scrollTop).toBe(200);
		splitter.remove();
	});
});

describe('<ui-splitter-scroll-sync> link', () => {
	it('scrolls the targets it is given, with their mapping, instead of the panes; re-links when assigned while on', async () => {
		const splitter = make('<ui-splitter-scroll-sync slot="divider"></ui-splitter-scroll-sync><div slot="start">1</div><div>2</div>');
		const toggle = splitter.querySelector<UiSplitterScrollSync>('ui-splitter-scroll-sync')!;
		const mk = () => {
			const el = document.createElement('div');
			el.scrollTo = ((o: ScrollToOptions) => { el.scrollTop = o.top!; }) as typeof el.scrollTo;
			return el;
		};
		const [x, y] = [mk(), mk()];
		toggle.synced.set(true);
		toggle.link = () => ({ a: x, b: y, toB: (a) => a.scrollTop * 2 });
		x.scrollTop = 10;
		x.dispatchEvent(new Event('scroll'));
		expect(y.scrollTop).toBe(20);
		toggle.link = undefined; // back to the panes: x no longer drives anything
		x.scrollTop = 30;
		x.dispatchEvent(new Event('scroll'));
		expect(y.scrollTop).toBe(20);
		splitter.remove();
	});
});

describe('<ui-splitter-collapse>', () => {
	const inner = '<ui-splitter-collapse slot="divider-end"></ui-splitter-collapse><div slot="start">1</div><div>2</div>';

	it('collapses and restores the second pane; a collapsed divider does not move', async () => {
		const splitter = make(inner);
		const sep = splitter.querySelector<HTMLElement>('[role=separator]')!;
		const collapse = splitter.querySelector<UiSplitterCollapse>('ui-splitter-collapse')!;
		const button = () => collapse.querySelector('button')!;
		expect(collapse.parentElement).toBe(sep);
		expect(button().getAttribute('aria-label')).toBe('Hide the right pane');
		expect(button().getAttribute('aria-expanded')).toBe('true');

		button().click();
		await splitter.updateComplete;
		expect(splitter.collapsed.get()).toBe(true);
		expect(splitter.hasAttribute('collapsed')).toBe(true);
		expect(button().getAttribute('aria-label')).toBe('Show the right pane');
		expect(sep.tabIndex).toBe(-1);
		key(sep, 'ArrowRight');
		expect(splitter.position).toBe(50);

		button().click();
		await splitter.updateComplete;
		expect(splitter.hasAttribute('collapsed')).toBe(false);
		expect(sep.tabIndex).toBe(0);
		splitter.remove();
	});

	it('names the bottom pane when vertical', () => {
		const splitter = make(inner, true);
		expect(splitter.querySelector('ui-splitter-collapse button')!.getAttribute('aria-label')).toBe('Hide the bottom pane');
		splitter.remove();
	});
});
