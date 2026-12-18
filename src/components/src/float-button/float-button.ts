// `<ui-float-button>`: a floating action button. It is one of three things, depending on what you give it:
//
//   <ui-float-button href="/new" label="New doc"></ui-float-button>          a link-shaped button
//   <ui-float-button label="Actions">                                        a toggle that opens whatever is inside it
//     <button type="button">Edit</button><button type="button">Share</button>
//   </ui-float-button>
//   <ui-float-button></ui-float-button>                                      a toggle whose `open` you drive from code
//
// The slotted content is yours (buttons, links, a menu card): style it with plain CSS or `base.css` inside `.ui-root`.
// Clicking inside the content, clicking outside it, or pressing Escape closes it; `open` (reflected) opens and closes it
// from code. Position with `--ui-float-right` / `--ui-float-bottom`; pick the glyphs with `icon` / `icon-open`.
import { attribute, css, state, t, tag, UIElement, unsafeHtml } from '@std-ui-kit/core';
import { event, ListenOn } from '@std-ui-kit/ext';
import { svgIcon } from '../icons/icons.js';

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
		/* catches the press outside the content; sits behind it, inside the host's own stacking context */
		.scrim { position: fixed; inset: 0; z-index: -1; }
		.fab {
			display: inline-flex; align-items: center; justify-content: center;
			box-sizing: border-box; width: var(--ui-float-size, 3.5rem); height: var(--ui-float-size, 3.5rem);
			border: 0; border-radius: 50%; padding: 0; text-decoration: none; cursor: pointer;
			font: inherit; color: var(--ui-on-accent); background: var(--ui-accent); box-shadow: var(--ui-shadow-24);
		}
		.fab:hover { background: color-mix(in srgb, var(--ui-accent) 90%, var(--ui-on-accent)); }
		.fab:focus-visible { outline: 2px solid var(--ui-focus); outline-offset: 2px; }
		.fab svg { width: 1.75rem; height: 1.75rem; }
		/* the icon element is replaced when it changes, so the animation plays on each swap (not on first render) */
		.fab.swapped svg { animation: swap 0.2s ease; }
		@keyframes swap { from { opacity: 0; transform: rotate(-90deg) scale(0.6); } }
		@media (prefers-reduced-motion: reduce) { .fab.swapped svg { animation: none; } }
	`;

	/** Reflected as the `open` attribute. */
	@attribute({ type: Boolean, reflect: true }) readonly open = state(false);
	/** Where the button goes when nothing is slotted. With content inside, the button toggles it instead. */
	@attribute() readonly href = state('');
	/** Icon shown while closed, and for a link: a built-in or registered icon name (see `icons`). */
	@attribute() readonly icon = state('plus');
	/** Icon shown while the content is open. Set it equal to `icon` to keep one icon. */
	@attribute({ name: 'icon-open' }) readonly iconOpen = state('close');
	/** Accessible name and tooltip of the button while it is a link or the content is closed. */
	@attribute() readonly label = state('Open actions');
	/** Accessible name and tooltip while the content is open. */
	@attribute({ name: 'label-close' }) readonly labelClose = state('Close actions');

	readonly #hasContent = state(false);
	readonly #swapped = state(false);

	protected override firstUpdated(): void {
		const slot = this.shadowRoot!.querySelector('slot')!;
		const sync = () => this.#hasContent.set(slot.assignedNodes().some((n) => n.nodeType === 1));
		slot.addEventListener('slotchange', sync);
		sync();
	}

	/** Escape closes the content. */
	@event(ListenOn.document, 'keydown')
	onKey(e: KeyboardEvent): void {
		if (e.key !== 'Escape' || !this.open.peek()) return;
		this.open.set(false);
		// Closing hides the focused content (display: none); put focus back on the button.
		this.shadowRoot?.querySelector<HTMLElement>('.fab')?.focus();
	}

	/** Clicking the content closes it. */
	@event(ListenOn.host, 'click')
	onItem(e: Event): void {
		if (e.target !== this) this.open.set(false);
	}

	protected override template() {
		return () => {
			const open = this.open.get();
			const link = this.href.get();
			const label = open ? this.labelClose.get() : this.label.get();
			const toggle = this.#hasContent.get() || !link;
			const glyph = unsafeHtml(svgIcon(open && toggle ? this.iconOpen.get() : this.icon.get()));
			return t`
				${open ? t`<div class="scrim" @click=${() => this.open.set(false)}></div>` : null}
				<div class="items"><slot></slot></div>
				${toggle
					? t`<button type="button" class=${this.#swapped.get() ? 'fab swapped' : 'fab'} aria-expanded=${String(open)} aria-label=${label} title=${label}
						@click=${(e: Event) => { e.stopPropagation(); this.#swapped.set(true); this.open.update((o) => !o); }}>${glyph}</button>`
					: t`<a class="fab" href=${link} aria-label=${label} title=${label}>${glyph}</a>`}`;
		};
	}
}

declare global {
	interface HTMLElementTagNameMap {
		'ui-float-button': UiFloatButton;
	}
}
