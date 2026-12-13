import { describe, expect, it } from 'vitest';
import { linkScroll } from './scroll-link.js';

// jsdom does no layout: fake the scroll geometry and make scrollTo move scrollTop
function pane(scrollHeight: number): HTMLElement {
	const el = document.createElement('div');
	Object.defineProperty(el, 'scrollHeight', { value: scrollHeight });
	Object.defineProperty(el, 'clientHeight', { value: 100 });
	el.scrollTo = ((o: ScrollToOptions) => { el.scrollTop = o.top!; }) as typeof el.scrollTo;
	return el;
}
const scrolled = (el: HTMLElement, top: number) => { el.scrollTop = top; el.dispatchEvent(new Event('scroll')); };

describe('linkScroll', () => {
	it('mirrors by proportion both ways, and ignores the echo of the follower', () => {
		const a = pane(300);
		const b = pane(500);
		const stop = linkScroll(a, b);
		scrolled(a, 100);
		expect(b.scrollTop).toBe(200);
		scrolled(b, 200); // echo of the move above: must not drive a again
		expect(a.scrollTop).toBe(100);
		stop();
		scrolled(a, 200);
		expect(b.scrollTop).toBe(200);
	});

	it('does nothing while disabled, and uses custom mappings', () => {
		const a = pane(300);
		const b = pane(500);
		let on = false;
		linkScroll(a, b, { enabled: () => on, toB: (from) => from.scrollTop + 1000 });
		scrolled(a, 50);
		expect(b.scrollTop).toBe(0);
		on = true;
		scrolled(a, 60);
		expect(b.scrollTop).toBe(1060);
	});
});