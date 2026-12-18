// `<ui-splitter-scroll-sync>`: a toggle on the divider of an `<ui-splitter>` (put it in the splitter with
// `slot="divider"`). While `synced` is on, scrolling one pane scrolls the other to the same proportion. The panes are
// the splitter's children that scroll themselves (`overflow: auto`). The toggle also fires `ui-splitter-scroll-sync`
// (bubbles, detail = the new `synced` value). Set `link` to scroll other elements, or with your own mapping, instead;
// with `manual` it only holds the state and you sync yourself.
//
//   <ui-splitter><ui-splitter-scroll-sync slot="divider"></ui-splitter-scroll-sync><div slot="start">…</div><div>…</div></ui-splitter>
import { attribute, css, state, t, tag, UIElement } from '@std-ui-kit/core';
import { linkScroll, type LinkScrollOptions } from '../scroll-link/scroll-link.js';
import { dividerButtonStyles } from './divider-button.js';

/** The two scroll targets of a toggle, and how to map between them. */
export interface ScrollTargets extends LinkScrollOptions {
	a: HTMLElement;
	b: HTMLElement;
}

@tag('ui-splitter-scroll-sync')
export class UiSplitterScrollSync extends UIElement {
	static override styles = [
		dividerButtonStyles,
		css`
			button[aria-pressed='true'] { color: var(--ui-primary); }
			.slash { display: none; }
			button[aria-pressed='false'] .slash { display: inline; }
		`,
	];

	/** Whether the panes scroll together; off by default. */
	readonly synced = state(false);
	/** Only hold the state, do not mirror the scrolling (for panes that scroll something nested, or custom logic). */
	@attribute({ type: Boolean }) readonly manual = state(false);

	/**
	 * What to link while on: `{ a, b }` plus any `linkScroll` option (`toA`, `toB`, ...). Return `undefined` to fall back
	 * to the splitter's two panes. Read each time the toggle turns on; assigning it while on re-links at once.
	 */
	get link(): (() => ScrollTargets | undefined) | undefined {
		return this.#linkSource;
	}
	set link(source: (() => ScrollTargets | undefined) | undefined) {
		this.#linkSource = source;
		this.#refresh();
	}

	#linkSource: (() => ScrollTargets | undefined) | undefined;
	#stop: (() => void) | undefined;

	protected override connect(): void {
		// Link while on. The effect tracks the two signals only; the rest is read with peek.
		this.effect(() => {
			this.synced.get();
			this.manual.get();
			this.#refresh();
		});
	}

	protected override disconnect(): void {
		this.#stop?.();
		this.#stop = undefined;
	}

	#refresh(): void {
		this.#stop?.();
		this.#stop = undefined;
		if (this.isConnected && this.synced.peek() && !this.manual.peek()) this.#stop = this.#start();
	}

	#start(): (() => void) | undefined {
		const custom = this.#linkSource?.();
		if (custom) return linkScroll(custom.a, custom.b, custom);
		// Default: the splitter's own scrolling panes, its children other than the divider (which holds this toggle).
		const panes = [...(this.closest('ui-splitter')?.children ?? [])].filter((c): c is HTMLElement => !c.contains(this) && !c.getAttribute('slot')?.startsWith('divider'));
		return panes.length === 2 ? linkScroll(panes[0]!, panes[1]!) : undefined;
	}
	protected override template() {
		return () => {
			const on = this.synced.get();
			const label = on ? 'Scroll sync is on: click to turn it off' : 'Scroll sync is off: click to turn it on';
			return t`<button
				type="button"
				aria-pressed=${String(on)}
				aria-label=${label}
				title=${label}
				@click=${() => {
					this.synced.set(!on);
					this.dispatchEvent(new CustomEvent('ui-splitter-scroll-sync', { detail: !on, bubbles: true }));
				}}
			><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/><line class="slash" x1="3" y1="3" x2="21" y2="21"/></svg></button>`;
		};
	}
}

declare global {
	interface HTMLElementTagNameMap {
		'ui-splitter-scroll-sync': UiSplitterScrollSync;
	}
}
