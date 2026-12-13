// `<ui-float-button>`: a floating action button that expands into a speed dial of the buttons placed inside it.
//
//   <ui-float-button label-open="Open actions" label-close="Close actions">
//     <button type="button">Edit</button>
//     <button type="button">Share</button>
//   </ui-float-button>
//
// The slotted buttons are your own plain `<button>`s (styled by `styles/base.css` inside `.ui-root`); clicking one closes
// the dial, Escape closes it too. Position it with `--ui-float-right` / `--ui-float-bottom` (default 1.25rem).
// Attribute `open` (reflected) opens and closes it from code.
import { attribute, css, state, t, tag, UIElement } from '@std-ui/core';
import { event, ListenOn } from '@std-ui/ext';

@tag('ui-float-button')
export class UiFloatButton extends UIElement {
	static override shadowRootOptions = { mode: 'open' } as const;
	static override styles = css`
		:host {
			position: fixed;
			right: var(--ui-float-right, 1.25rem);
			bottom: var(--ui-float-bottom, 1.25rem);
			display: flex;
			flex-direction: column;
			align-items: flex-end;
			gap: var(--ui-space-3);
			z-index: 10;
		}
		.items { display: none; flex-direction: column; align-items: flex-end; gap: var(--ui-space-3); }
		:host([open]) .items { display: flex; }
		.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
		.fab {
			width: 3.5rem; height: 3.5rem; border: 0; border-radius: 50%; padding: 0;
			font: inherit; font-size: 1.75rem; line-height: 1; cursor: pointer;
			color: var(--ui-on-accent); background: var(--ui-accent); box-shadow: var(--ui-shadow-24);
		}
		.fab:hover { background: color-mix(in srgb, var(--ui-accent) 90%, var(--ui-on-accent)); }
		.fab:focus-visible { outline: 2px solid var(--ui-focus); outline-offset: 2px; }
	`;

	/** Reflected as the `open` attribute. */
	@attribute({ type: Boolean, reflect: true }) readonly open = state(false);
	/** Accessible name of the toggle while the dial is closed. */
	@attribute({ name: 'label-open' }) readonly labelOpen = state('Open actions');
	/** Accessible name of the toggle while the dial is open. */
	@attribute({ name: 'label-close' }) readonly labelClose = state('Close actions');

	/** Escape closes the dial. */
	@event(ListenOn.document, 'keydown')
	onKey(e: KeyboardEvent): void {
		if (e.key !== 'Escape' || !this.open.peek()) return;
		this.open.set(false);
		// Closing hides the focused action (display: none); put focus back on the toggle.
		this.shadowRoot?.querySelector<HTMLElement>('.fab')?.focus();
	}

	/** Clicking an action closes the speed dial. */
	@event(ListenOn.host, 'click')
	onItem(e: Event): void {
		if (e.target !== this) this.open.set(false);
	}
	protected override template() {
		return () => {
			const open = this.open.get();
			return t`
				<div class="items"><slot></slot></div>
				<button
					type="button"
					class="fab"
					aria-expanded=${String(open)}
					@click=${(e: Event) => {
						e.stopPropagation();
						this.open.update((open) => !open);
					}}
				><span class="sr">${open ? this.labelClose.get() : this.labelOpen.get()}</span><span aria-hidden="true">${open ? '×' : '+'}</span></button>`;
		};
	}
}

declare global {
	interface HTMLElementTagNameMap {
		'ui-float-button': UiFloatButton;
	}
}
