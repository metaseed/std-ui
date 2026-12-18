// `<ui-dropdown>`: a button that opens a `<ui-menu mode="menu">` under it (an action menu / popup menu).
//
//   <ui-dropdown .items=${items} @ui-select=${(e) => run(e.detail.item)}>
//     <button slot="trigger" type="button">Actions</button>
//   </ui-dropdown>
//
// The element in the `trigger` slot is the opener: a click, Enter, Space or ArrowDown on it opens the menu and focuses
// the first item (ArrowUp focuses the last). It gets `aria-haspopup="menu"` and `aria-expanded`. The menu closes on
// Escape, Tab, a press outside, and when an item is chosen (the `ui-select` event of the menu passes through). Closing
// by Escape or by choosing an item returns the focus to the opener.
//
// `items` is what `<ui-menu>` takes (an array or a signal of one). `isOpen` (attribute `open`) is a signal like the
// popover's, so `bind()` makes it two-way (event `is-open-change`). `align="end"` lines the menu up with the right edge
// of the opener. Place and size it with `--ui-dropdown-min-width`. Shadow DOM; colours from the `styles/tokens.css` variables.
import { attribute, css, state, t, tag, UIElement } from '@std-ui-kit/core';
import { event, ListenOn } from '@std-ui-kit/ext';
import '../menu/menu.js';
import type { MenuSource } from '../menu/menu.js';

/** Browsers without the popover API (and test DOMs) just get a fixed-position panel. */
const HAS_POPOVER = typeof HTMLElement !== 'undefined' && 'showPopover' in HTMLElement.prototype;

@tag('ui-dropdown')
export class UiDropdown extends UIElement {
	static override shadowRootOptions = { mode: 'open' } as const;
	static override styles = css`
		:host { position: relative; display: inline-block; }
		/* in the top layer (popover), placed from the opener's rectangle, so no ancestor can clip it */
		.panel {
			position: fixed; inset: auto; margin: 0; overflow: auto; max-height: calc(100vh - 1rem);
			min-width: var(--ui-dropdown-min-width, 12rem); box-sizing: border-box; padding: var(--ui-space-1, 0.25rem);
			background: var(--ui-surface); color: var(--ui-on-surface); border: 1px solid var(--ui-divider);
			border-radius: 0.5rem; box-shadow: 0 4px 16px rgb(0 0 0 / 0.2);
		}
	`;

	readonly #items = state<MenuSource>([]);
	/** The menu entries: an array, or a signal of one. */
	get items(): MenuSource {
		return this.#items.peek();
	}
	set items(source: MenuSource) {
		this.#items.set(source);
	}

	@attribute({ name: 'open', reflect: true }) readonly isOpen = state(false);
	/** `start` (default) or `end`: which edge of the opener the menu lines up with. */
	@attribute({ reflect: true }) readonly align = state<'start' | 'end'>('start');
	/** Accessible name of the menu. */
	@attribute() readonly label = state('Actions');

	#focusAfterOpen: 'first' | 'last' = 'first';
	#stopTracking: (() => void) | undefined;
	#wasOpen = false;

	get #trigger(): HTMLElement | null {
		const slotted = this.querySelector<HTMLElement>(':scope > [slot="trigger"]');
		// a <ui-icon-button> is a wrapper: the opener is the button or link inside it
		return slotted?.localName === 'ui-icon-button' ? (slotted.querySelector<HTMLElement>('button, a') ?? slotted) : slotted;
	}

	#setOpen(open: boolean, returnFocus = false): void {
		if (this.isOpen.peek() === open) return;
		this.isOpen.set(open);
		this.dispatchEvent(new Event('is-open-change')); // the event `bind()` listens for on `.isOpen`
		if (!open && returnFocus) this.#trigger?.focus();
	}

	/** Opens the menu and focuses its first (or last) item. */
	show(at: 'first' | 'last' = 'first'): void {
		this.#focusAfterOpen = at;
		this.#setOpen(true);
	}
	hide(): void {
		this.#setOpen(false, true);
	}

	#onTriggerClick = (): void => {
		if (this.isOpen.peek()) this.hide();
		else this.show();
	};

	#onTriggerKey = (e: KeyboardEvent): void => {
		if (e.key === 'ArrowDown') this.show('first');
		else if (e.key === 'ArrowUp') this.show('last');
		else return;
		e.preventDefault();
	};

	/** Escape closes (focus back to the opener); Tab closes and lets the focus move on. */
	@event(ListenOn.host, 'keydown')
	onKey(e: KeyboardEvent): void {
		if (!this.isOpen.peek()) return;
		if (e.key === 'Escape') {
			e.preventDefault();
			this.hide();
		} else if (e.key === 'Tab') this.#setOpen(false);
	}

	/** A press outside the dropdown closes it. On the document, in the capture phase. */
	@event(ListenOn.document, 'pointerdown', { capture: true })
	onPress(e: Event): void {
		if (this.isOpen.peek() && !e.composedPath().includes(this)) this.#setOpen(false);
	}

	/** Choosing an item closes the menu (the event goes on to the page's listener). */
	#onSelect = (): void => this.hide();

	/** Puts the panel under the opener (above it when there is no room), inside the viewport. */
	#place(): void {
		const panel = this.shadowRoot?.querySelector<HTMLElement>('.panel');
		if (!panel) return;
		const r = this.getBoundingClientRect();
		const { width, height } = panel.getBoundingClientRect();
		let top = r.bottom + 4;
		if (top + height > innerHeight - 4 && r.top - height - 4 >= 4) top = r.top - height - 4;
		const left = this.align.peek() === 'end' ? r.right - width : r.left;
		panel.style.top = `${Math.max(4, top)}px`;
		panel.style.left = `${Math.min(Math.max(4, left), Math.max(4, innerWidth - width - 4))}px`;
	}

	/** After the render: keep the opener's ARIA state, and on open move the focus into the menu. */
	protected override updated(): void {
		const open = this.isOpen.peek();
		const trigger = this.#trigger;
		if (trigger) {
			trigger.setAttribute('aria-haspopup', 'menu');
			trigger.setAttribute('aria-expanded', String(open));
		}
		if (open && !this.#wasOpen) {
			this.shadowRoot?.querySelector<HTMLElement>('.panel')?.showPopover?.();
			// the menu has just been created: its rows exist after its own first render, then the size is known
			const menu = this.shadowRoot?.querySelector('ui-menu');
			const last = this.#focusAfterOpen === 'last';
			void menu?.updateComplete.then(() => {
				this.#place();
				this.#place();
				menu.focusFirst(last);
			});
			const follow = (): void => this.#place();
			addEventListener('resize', follow);
			addEventListener('scroll', follow, true);
			this.#stopTracking = () => {
				removeEventListener('resize', follow);
				removeEventListener('scroll', follow, true);
			};
		}
		if (!open) {
			this.#stopTracking?.();
			this.#stopTracking = undefined;
		}
		this.#wasOpen = open;
	}

	protected override template() {
		return () => t`
			<slot name="trigger" @click=${this.#onTriggerClick} @keydown=${this.#onTriggerKey}></slot>
			${this.isOpen.get() ? t`<div class="panel" popover=${HAS_POPOVER ? 'manual' : null}><ui-menu mode="menu" label=${this.label.get()} .items=${this.#items.get()} @ui-select=${this.#onSelect}></ui-menu></div>` : null}`;
	}
}

declare global {
	interface HTMLElementTagNameMap {
		'ui-dropdown': UiDropdown;
	}
}
