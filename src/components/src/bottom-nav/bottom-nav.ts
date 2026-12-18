// `<ui-bottom-nav>`: a fixed bottom bar of links with the current one highlighted.
//
//   const nav = document.querySelector('ui-bottom-nav');
//   nav.items.set([{ href: '/home', label: 'Home', glyph: '⌂' }, { href: '/me', label: 'Me', glyph: '☺' }]);
//   nav.current = computed(() => router.location.get().pathname);   // optional: any signal of the current path
//
// `items` is a signal, so it can be set before or after connecting. The current path comes from the optional `current`
// signal (wire it to your router); without one the element reads `location.pathname` when it renders.
import { attribute, css, map, state, t, tag, UIElement, type SignalLike } from '@std-ui-kit/core';
import { isActive } from './is-active.js';

export { isActive };

export interface NavItem {
	href: string;
	label: string;
	/** Optional short glyph or emoji shown above the label. */
	glyph?: string;
}

@tag('ui-bottom-nav')
export class UiBottomNav extends UIElement {
	static override shadowRootOptions = { mode: 'open' } as const;
	static override styles = css`
		:host {
			position: fixed;
			inset: auto 0 0 0;
			display: flex;
			background: var(--ui-surface-2);
			border-top: 1px solid var(--ui-divider);
			z-index: 9;
		}
		a {
			flex: 1;
			display: flex;
			flex-direction: column;
			align-items: center;
			gap: 0.125rem;
			padding: 0.5rem 0.25rem;
			color: var(--ui-on-surface-muted);
			text-decoration: none;
			font-size: 0.75rem;
		}
		a[aria-current='page'] { color: var(--ui-primary); font-weight: 500; }
		.glyph { font-size: 1.5rem; line-height: 1; }
	`;

	readonly items = state<readonly NavItem[]>([]);
	/** Accessible name of the navigation landmark. */
	@attribute() readonly label = state('Primary');
	/** The current path, as a signal. When unset, `location.pathname` is used. */
	current?: SignalLike<string | undefined>;

	protected override template() {
		return () => {
			const path = this.current ? this.current.get() : location.pathname;
			return t`<nav style="display: contents" aria-label=${this.label.get()}>${map(
				this.items,
				(item) => t`<a href=${item.href} aria-current=${isActive(path, item.href) ? 'page' : null}>
					${item.glyph ? t`<span class="glyph" aria-hidden="true">${item.glyph}</span>` : null}
					<span>${item.label}</span></a>`,
			)}</nav>`;
		};
	}
}


declare global {
	interface HTMLElementTagNameMap {
		'ui-bottom-nav': UiBottomNav;
	}
}
