// `<ui-menu>`: a vertical list of actions and links. One component for a side/navigation menu and for an action menu.
//
//   const menu = document.querySelector('ui-menu')!;
//   menu.items = [
//     { id: 'home', label: 'Home', icon: 'home', href: '/home' },
//     { type: 'divider' },
//     { type: 'group', label: 'Account' },
//     { id: 'theme', label: 'Dark theme', checked: true },
//     { id: 'out', label: 'Sign out', icon: 'logout', danger: true, go: () => signOut() },
//   ];   // or a signal / computed of that array: menu.items = computed(...)
//   menu.current = computed(() => router.location.get().pathname);   // optional, marks the current link
//   menu.addEventListener('ui-select', (e) => console.log(e.detail.item));
//
// The API follows the common libraries: a data model like Ant Design / Element `items`, `select` events like
// Angular Material's `mat-menu` / Shoelace `sl-select`, and the WAI-ARIA menu keys (Up/Down/Home/End, type-ahead).
//
// `mode`: `nav` (default) is a `<nav>` of links (`aria-current` on the current one); `menu` is a `role="menu"` list of
// `menuitem` (or `menuitemcheckbox` when an item has `checked`), for popups. Items with `href` render as `<a>`, others
// as `<button>`. Choosing an item runs its `go()`, then fires `ui-select` (bubbles, composed, `detail.item`). A disabled
// item is skipped by the keys and does nothing. An item with children is a submenu that expands inline (Right/Left). Shadow DOM; colours come from the `styles/tokens.css` variables.
import { attribute, css, state, t, tag, unsafeHtml, UIElement, type SignalLike } from '@std-ui-kit/core';
import { event, ListenOn } from '@std-ui-kit/ext';
import { isActive } from '../bottom-nav/is-active.js';
import { svgIcon } from '../icons/icons.js';

export interface MenuEntry {
	type?: 'item';
	/** Stable key, passed back in the `ui-select` event. */
	id?: string;
	label: string;
	/** Name of a registered icon (see `registerIcons`). */
	icon?: string;
	/** Renders a link. Without it the item is a button. */
	href?: string;
	disabled?: boolean;
	/** Destructive action, shown in the error colour. */
	danger?: boolean;
	/** Makes the item a checkbox item (`mode="menu"`): `true` shows a check mark. */
	checked?: boolean;
	/** Called when the item is chosen, before `ui-select`. */
	go?(): void;
	/** Makes the item a submenu: choosing it expands or collapses the nested items (no `ui-select`, no `href`). */
	children?: readonly MenuItem[];
	/** A submenu that starts expanded. Later toggles by the user are kept. */
	open?: boolean;
}
export interface MenuDivider {
	type: 'divider';
}
/** A non-interactive heading for the items after it. */
export interface MenuGroup {
	type: 'group';
	label: string;
}
export type MenuItem = MenuEntry | MenuDivider | MenuGroup;

/** The current path: a string, or a signal of one (a template property binding passes the plain value). */
export type MenuCurrent = string | SignalLike<string | undefined> | undefined;

/** Menu entries, or a signal of them. */
export type MenuSource = readonly MenuItem[] | SignalLike<readonly MenuItem[]>;
const resolve = (s: MenuSource): readonly MenuItem[] => (Array.isArray(s) ? s : (s as SignalLike<readonly MenuItem[]>).get());

export interface MenuSelectDetail {
	item: MenuEntry;
}

const ROW = '[data-row]:not([disabled]):not([aria-disabled="true"])';

@tag('ui-menu')
export class UiMenu extends UIElement {
	static override shadowRootOptions = { mode: 'open', delegatesFocus: false } as const;
	static override styles = css`
		:host { display: block; }
		.list { display: flex; flex-direction: column; }
		.row {
			display: flex; align-items: center; gap: var(--ui-space-3, 0.75rem);
			width: 100%; box-sizing: border-box; padding: var(--ui-space-3, 0.75rem) var(--ui-space-2, 0.5rem);
			border: 0; background: none; font: inherit; text-align: start; cursor: pointer;
			color: inherit; text-decoration: none; border-radius: var(--ui-radius-s, 4px);
		}
		.row:hover, .row:focus-visible { background: var(--ui-divider); }
		.row:focus-visible { outline: 2px solid var(--ui-focus); outline-offset: -2px; }
		.row[aria-current] { color: var(--ui-primary); font-weight: 500; background: var(--ui-surface-2); }
		.row[aria-disabled='true'] { opacity: 0.5; cursor: default; pointer-events: none; }
		.row.danger { color: var(--ui-error, #b3261e); }
		.icon { display: inline-flex; flex: none; width: 1.25rem; height: 1.25rem; }
		.icon svg { width: 100%; height: 100%; }
		.label { flex: 1; }
		.check { flex: none; width: 1rem; }
		.chevron { flex: none; width: 1rem; transition: transform 0.15s; }
		.row[aria-expanded='true'] .chevron { transform: rotate(90deg); }
		.sub { display: flex; flex-direction: column; margin-inline-start: var(--ui-space-4, 1rem); }
		hr { width: 100%; margin: var(--ui-space-1, 0.25rem) 0; border: 0; border-top: 1px solid var(--ui-divider); }
		.group { padding: var(--ui-space-2, 0.5rem) var(--ui-space-2, 0.5rem) var(--ui-space-1, 0.25rem); font-size: 0.75rem; color: var(--ui-on-surface-muted); }
	`;

	readonly #items = state<MenuSource>([]);

	/** The entries: an array, or a signal of one (then the menu follows it). May be assigned at any time. */
	get items(): MenuSource {
		return this.#items.peek();
	}
	set items(source: MenuSource) {
		this.#items.set(source);
	}
	/** `nav` (links, `<nav>` landmark) or `menu` (`role="menu"`). */
	@attribute() readonly mode = state<'nav' | 'menu'>('nav');
	/** Accessible name of the list. */
	@attribute() readonly label = state('Menu');
	readonly #current = state<MenuCurrent>(undefined);

	/** The current path (a string or a signal), to mark the current link. When unset, `location.pathname` is used. */
	get current(): MenuCurrent {
		return this.#current.peek();
	}
	set current(source: MenuCurrent) {
		this.#current.set(source);
	}

	#typed = '';
	#typedAt = 0;

	#rows(): HTMLElement[] {
		return [...(this.shadowRoot?.querySelectorAll<HTMLElement>(ROW) ?? [])];
	}

	/** Moves focus to the first (or `last`) enabled row. */
	focusFirst(last = false): void {
		const rows = this.#rows();
		(last ? rows[rows.length - 1] : rows[0])?.focus();
	}

	/** Submenus the user has toggled; an item not in the map follows its own `open`. */
	readonly #toggled = state<ReadonlyMap<MenuEntry | string, boolean>>(new Map());
	/** Open state is kept by id when the entry has one, so a rebuilt list (a computed) keeps its submenus open. */
	static #stateKey = (item: MenuEntry): MenuEntry | string => item.id ?? item;

	#isOpen(item: MenuEntry): boolean {
		return this.#toggled.get().get(UiMenu.#stateKey(item)) ?? item.open ?? false;
	}

	#setOpen(item: MenuEntry, open: boolean, intoChild = false): void {
		const key = (this.shadowRoot?.activeElement as HTMLElement | null)?.dataset.key;
		this.#toggled.set(new Map(this.#toggled.peek()).set(UiMenu.#stateKey(item), open));
		// the render replaces the rows, so give the focus back to the row that had it
		if (key !== undefined) {
			void this.updateComplete.then(() => {
				const own = this.shadowRoot?.querySelector<HTMLElement>(`[data-key="${key}"]`);
				(intoChild ? (own?.nextElementSibling?.querySelector<HTMLElement>(ROW) ?? own) : own)?.focus();
			});
		}
	}

	#choose(item: MenuEntry, e: Event): void {
		if (item.disabled) {
			e.preventDefault();
			return;
		}
		if (item.children) {
			this.#setOpen(item, !(this.#toggled.peek().get(UiMenu.#stateKey(item)) ?? item.open ?? false));
			return;
		}
		if (!item.href) e.preventDefault();
		item.go?.();
		this.dispatchEvent(new CustomEvent<MenuSelectDetail>('ui-select', { detail: { item }, bubbles: true, composed: true }));
	}

	@event(ListenOn.host, 'keydown')
	onKey(e: KeyboardEvent): void {
		const rows = this.#rows();
		const i = rows.indexOf(this.shadowRoot!.activeElement as HTMLElement);
		let target: HTMLElement | undefined;
		switch (e.key) {
			case 'ArrowDown': target = rows[(i + 1) % rows.length]; break;
			case 'ArrowUp': target = rows[(i - 1 + rows.length) % rows.length]; break;
			case 'Home': target = rows[0]; break;
			case 'End': target = rows[rows.length - 1]; break;
			case 'ArrowRight': {
				const item = this.#itemOf(rows[i]);
				if (!item?.children) return;
				if (this.#isOpen(item)) target = rows[i + 1];
				else {
					this.#setOpen(item, true, true);
				}
				break;
			}
			case 'ArrowLeft': {
				const row = rows[i];
				const parent = row?.closest('.sub')?.previousElementSibling as HTMLElement | null | undefined;
				const own = this.#itemOf(row);
				if (own?.children && this.#isOpen(own)) this.#setOpen(own, false);
				else if (parent) target = parent;
				else return;
				break;
			}
			default: {
				if (e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey || e.key === ' ') return;
				const now = Date.now();
				this.#typed = (now - this.#typedAt > 700 ? '' : this.#typed) + e.key.toLowerCase();
				this.#typedAt = now;
				const from = this.#typed.length === 1 ? i + 1 : i; // a repeated first letter cycles; a longer prefix stays
				const ordered = [...rows.slice(from), ...rows.slice(0, from)];
				target = ordered.find((r) => r.textContent?.trim().toLowerCase().startsWith(this.#typed));
				if (!target) return;
			}
		}
		e.preventDefault();
		target?.focus();
	}

	#keys = new Map<string, MenuEntry>();
	#itemOf(row: HTMLElement | undefined): MenuEntry | undefined {
		return row ? this.#keys.get(row.dataset.key ?? '') : undefined;
	}

	#render(items: readonly MenuItem[], isMenu: boolean, path: string | undefined, prefix: string): unknown[] {
		return items.map((item, n) => {
			if (item.type === 'divider') return t`<hr role="separator">`;
			if (item.type === 'group') return t`<div class="group" role="presentation">${item.label}</div>`;
			const key = `${prefix}${n}`;
			this.#keys.set(key, item);
			const sub = item.children;
			const expanded = sub ? this.#isOpen(item) : false;
			const current = item.href && isActive(path, item.href) ? 'page' : null;
			const role = !isMenu ? null : item.checked === undefined ? 'menuitem' : 'menuitemcheckbox';
			const content = [
				item.icon ? t`<span class="icon" aria-hidden="true">${unsafeHtml(svgIcon(item.icon))}</span>` : null,
				t`<span class="label">${item.label}</span>`,
				item.checked !== undefined ? t`<span class="check" aria-hidden="true">${item.checked ? '✓' : ''}</span>` : null,
				sub ? t`<span class="chevron" aria-hidden="true">›</span>` : null,
			];
			const cls = item.danger ? 'row danger' : 'row';
			const disabled = item.disabled ? 'true' : null;
			const click = (e: Event): void => this.#choose(item, e);
			const row =
				item.href && !sub
					? t`<a class=${cls} data-row data-key=${key} href=${item.href} role=${role} aria-current=${current} aria-disabled=${disabled} tabindex=${item.disabled ? '-1' : null} @click=${click}>${content}</a>`
					: t`<button class=${cls} data-row data-key=${key} type="button" role=${role} aria-checked=${item.checked === undefined ? null : String(item.checked)} aria-haspopup=${sub && isMenu ? 'menu' : null} aria-expanded=${sub ? String(expanded) : null} aria-disabled=${disabled} @click=${click}>${content}</button>`;
			return sub && expanded
				? [row, t`<div class="sub" role=${isMenu ? 'menu' : 'group'}>${this.#render(sub, isMenu, path, `${key}.`)}</div>`]
				: row;
		});
	}

	protected override template() {
		return () => {
			const isMenu = this.mode.get() === 'menu';
			const source = this.#current.get();
			const path = isMenu ? undefined : typeof source === 'string' ? source : source ? source.get() : location.pathname;
			this.#keys = new Map();
			const body = this.#render(resolve(this.#items.get()), isMenu, path, '');
			return isMenu
				? t`<div class="list" role="menu" aria-label=${this.label.get()}>${body}</div>`
				: t`<nav class="list" aria-label=${this.label.get()}>${body}</nav>`;
		};
	}
}
declare global {
	interface HTMLElementTagNameMap {
		'ui-menu': UiMenu;
	}
	interface HTMLElementEventMap {
		'ui-select': CustomEvent<MenuSelectDetail>;
	}
}
