// `<ui-nav-bar>`: a horizontal strip of link pills with the current one marked. Scrolls sideways when it does not fit.
//
//   const bar = document.querySelector('ui-nav-bar')!;
//   bar.items.set([{ href: '/home', label: 'Home' }, { href: '/docs', label: 'Docs' }]);
//   bar.current = computed(() => router.location.get().pathname);   // any signal; without one, location.pathname
//
// For in-page anchors use `#hash` hrefs and a `current` signal of the current hash: they match exactly and are marked
// `aria-current="location"` (path links use `aria-current="page"`).
import { attribute, css, map, state, t, tag, UIElement, type SignalLike } from '@std-ui-kit/core';
import { isActive } from '../bottom-nav/is-active.js';

export interface NavBarItem {
	href: string;
	label: string;
}

@tag('ui-nav-bar')
export class UiNavBar extends UIElement {
	static override shadowRootOptions = { mode: 'open' } as const;
	static override styles = css`
		:host { display: block; max-width: 100%; }
		nav { display: flex; align-items: center; gap: 0.25rem; overflow-x: auto; white-space: nowrap; scrollbar-width: none; }
		a {
			flex: none;
			padding: 0.35rem 0.75rem;
			border-radius: var(--ui-radius-full, 16px);
			font: 500 0.875rem/1.2 var(--ui-font, system-ui, sans-serif);
			color: var(--ui-on-surface-muted);
			text-decoration: none;
		}
		a:hover { color: var(--ui-primary); background: color-mix(in srgb, var(--ui-primary) 10%, transparent); }
		a[aria-current] { color: var(--ui-on-surface); background: color-mix(in srgb, var(--ui-primary) 18%, var(--ui-surface-2)); }
		a:focus-visible { outline: 2px solid var(--ui-focus); outline-offset: 2px; }
	`;

	readonly items = state<readonly NavBarItem[]>([]);
	/** Accessible name of the navigation landmark. */
	@attribute() readonly label = state('Navigation');
	readonly #current = state<SignalLike<string | undefined> | undefined>(undefined);

	/** The current path (or hash, for `#hash` links), as a signal; may be assigned at any time. When unset, `location.pathname` is used. */
	get current(): SignalLike<string | undefined> | undefined {
		return this.#current.peek();
	}
	set current(source: SignalLike<string | undefined> | undefined) {
		this.#current.set(source);
	}

	protected override template() {
		return () => {
			const source = this.#current.get();
			const current = source ? source.get() : location.pathname;
			return t`<nav aria-label=${this.label.get()}>${map(this.items, (item) => {
				const hash = item.href.startsWith('#');
				return t`<a href=${item.href} aria-current=${isActive(current, item.href) ? (hash ? 'location' : 'page') : null}>${item.label}</a>`;
			})}</nav>`;
		};
	}
}

declare global {
	interface HTMLElementTagNameMap {
		'ui-nav-bar': UiNavBar;
	}
}