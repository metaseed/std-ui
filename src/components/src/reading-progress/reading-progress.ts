// `<ui-reading-progress>`: a thin bar fixed to the top of the viewport showing how far the page (or a scrollable
// element) has been read.
//
//   <ui-reading-progress></ui-reading-progress>                          the window
//   <ui-reading-progress target="#article"></ui-reading-progress>        a scrollable element (CSS selector)
import { attribute, css, state, t, tag, UIElement } from '@std-ui-kit/core';

/** Percentage read, clamped to 0-100; content that does not scroll counts as 0. */
export function readingPercent(scrollTop: number, maxScrollTop: number): number {
	if (maxScrollTop <= 0) return 0;
	return Math.min(100, Math.max(0, (scrollTop / maxScrollTop) * 100));
}

type Scroller = HTMLElement | Window;

function scrollTopOf(scroller: Scroller): number {
	return scroller instanceof HTMLElement ? scroller.scrollTop : window.scrollY || 0;
}

function maxScrollTopOf(scroller: Scroller): number {
	const el = scroller instanceof HTMLElement ? scroller : document.documentElement;
	return el.scrollHeight - el.clientHeight;
}

@tag('ui-reading-progress')
export class UiReadingProgress extends UIElement {
	static override shadowRootOptions = { mode: 'open' } as const;
	static override styles = css`
		:host { position: fixed; inset: 0 0 auto 0; height: 2px; z-index: 11; pointer-events: none; }
		div { height: 100%; background: var(--ui-primary); transition: width 0.1s linear; }
	`;

	/** CSS selector of the scrollable element to follow. Empty (default) follows the window. */
	@attribute() readonly target = state('');
	/** Accessible name of the progress bar. */
	@attribute() readonly label = state('Reading position');
	readonly #percent = state(0);

	protected override connect(): void {
		const selector = this.target.peek();
		const scroller: Scroller = (selector ? document.querySelector<HTMLElement>(selector) : null) ?? window;
		const update = (): void => this.#percent.set(readingPercent(scrollTopOf(scroller), maxScrollTopOf(scroller)));
		scroller.addEventListener('scroll', update, { passive: true });
		window.addEventListener('resize', update);
		update();
		this.onDisconnect(() => {
			scroller.removeEventListener('scroll', update);
			window.removeEventListener('resize', update);
		});
	}

	protected override template() {
		return () => {
			const percent = this.#percent.get();
			return t`<div role="progressbar" aria-label=${this.label.get()} aria-valuemin="0" aria-valuemax="100" aria-valuenow=${String(Math.round(percent))} style=${`width: ${percent}%`}></div>`;
		};
	}
}

declare global {
	interface HTMLElementTagNameMap {
		'ui-reading-progress': UiReadingProgress;
	}
}
