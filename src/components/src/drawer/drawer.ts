// `<ui-drawer>`: a side or bottom panel that the page shows and hides with a signal. The element-form of `panel()`.
//
//   const open = state(false);
//   t`<button @click=${() => open.set(true)}>Menu</button>
//     <ui-drawer placement="start" label="Menu" .isOpen=${bind(open)}>
//       <ui-menu .items=${items} @ui-select=${() => open.set(false)}></ui-menu>
//     </ui-drawer>`
//
// `isOpen` is a signal (attribute `open`), so `bind()` makes it two-way (event `is-open-change`): the page opens it by
// setting its signal, and the drawer sets it back to false when the user closes it (Escape, a click on the backdrop).
// `placement` is `start` (left drawer), `end` (right drawer) or `bottom` (bottom sheet). The content is the element's
// children. It is a native modal `<dialog>`: focus trap, Escape and the backdrop come from the browser; the page behind
// does not scroll, and snackbars move inside it while it is open (see overlay-host). Light DOM; styles are in `base.css`.
import { attribute, slot, slotted, state, t, tag, UIElement } from '@std-ui-kit/core';
import { event, ListenOn, query } from '@std-ui-kit/ext';
import { registerOverlayHost } from '../overlay-host/overlay-host.js';
import { lockPageScroll, unlockPageScroll } from '../overlay-host/scroll-lock.js';

@tag('ui-drawer')
@slotted()
export class UiDrawer extends UIElement {
	@attribute({ name: 'open', reflect: true }) readonly isOpen = state(false);
	@attribute({ reflect: true }) readonly placement = state<'start' | 'end' | 'bottom'>('start');
	/** Accessible name of the panel. */
	@attribute() readonly label = state('');
	/**
	 * Without the modal backdrop: the page outside the drawer stays usable, and the drawer covers only what is under
	 * `--ui-panel-top` (set it to the bottom of a top bar, so the bar keeps working, e.g. its menu button). A scrim over the
	 * rest of the page closes it, and so does Escape. There is no focus trap.
	 */
	@attribute({ type: Boolean, reflect: true }) readonly modeless = state(false);

	@query<HTMLDialogElement>('dialog') dialogEl!: HTMLDialogElement | null;
	@query<HTMLElement>('[data-body]') bodyEl!: HTMLElement | null;

	#locked = false;
	#unhost?: () => void;

	protected override template() {
		// `isOpen` is read here so that a change re-renders, and `updated()` then opens or closes the dialog
		return () => {
			const open = this.isOpen.get();
			const modeless = this.modeless.get();
			return t`${open && modeless ? t`<div class="ui-drawer-scrim" @pointerdown=${() => this.#close()}></div>` : null}<dialog data-open=${String(open)} class=${`ui-dialog ui-root ui-panel ${this.placement.get()}${modeless ? ' modeless' : ''}`} aria-label=${this.label.get()} @close=${() => this.#onClose()} @click=${(e: Event) => this.#onClick(e)}><div data-body>${slot()}</div></dialog>`;
		};
	}

	/** Escape closes a modeless drawer (a modal dialog handles it itself). */
	@event(ListenOn.document, 'keydown')
	onKey(e: KeyboardEvent): void {
		if (e.key === 'Escape' && this.modeless.peek() && this.isOpen.peek()) this.#close();
	}

	/** Closes the dialog and updates the signal at once, without waiting for the dialog's `close` event. */
	#close(): void {
		const dialog = this.dialogEl;
		if (dialog?.open) dialog.close();
		this.#onClose();
	}

	/** After each render: make the native dialog match `isOpen`. */
	protected override updated(): void {
		const dialog = this.dialogEl;
		if (!dialog) return;
		const open = this.isOpen.peek();
		if (open && !dialog.open) {
			this.#locked = true;
			lockPageScroll();
			if (this.modeless.peek()) dialog.show();
			else {
				dialog.showModal();
				if (this.bodyEl) this.#unhost = registerOverlayHost(this.bodyEl);
			}
		} else if (!open && dialog.open) {
			dialog.close();
		}
	}

	/** A click on the backdrop targets the dialog element itself (it has no padding). */
	#onClick(e: Event): void {
		if (e.target === this.dialogEl) this.#close();
	}

	/** The dialog closed (Escape, backdrop, or `isOpen` set to false): give the page back, and tell the binding. */
	#onClose(): void {
		this.#release();
		if (this.isOpen.peek()) {
			this.isOpen.set(false);
			this.dispatchEvent(new Event('is-open-change')); // the event `bind()` listens for on `.isOpen`
		}
	}

	#release(): void {
		this.#unhost?.();
		this.#unhost = undefined;
		if (this.#locked) {
			this.#locked = false;
			unlockPageScroll();
		}
	}

	/** Removed from the page while open (a route change): give the page its scrolling back. */
	protected override disconnect(): void {
		this.#release();
	}
}

declare global {
	interface HTMLElementTagNameMap {
		'ui-drawer': UiDrawer;
	}
}
