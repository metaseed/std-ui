// `<ui-menu>` in its two modes: `nav` (a list of links with a submenu) and `menu` (an action menu in `<ui-dropdown>`).
// `items` takes an array or a signal: the dropdown's list is a `computed`, so the checkbox item follows its state.
import { computed, state, t, tag, UIElement } from '@std-ui-kit/core';
import { registerIcons, strokeIcon, type MenuItem, type MenuSelectDetail } from '@std-ui-kit/components';
import '@std-ui-kit/components/menu';
import '@std-ui-kit/components/dropdown';

registerIcons({
	file: strokeIcon('<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>'),
	trash: strokeIcon('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'),
});

const NAV: readonly MenuItem[] = [
	{ href: '#menu', label: 'Overview', icon: 'file' },
	{
		id: 'guides',
		label: 'Guides',
		open: true,
		children: [
			{ href: '#menu-start', label: 'Getting started' },
			{ href: '#menu-api', label: 'API', children: [{ href: '#menu-api-items', label: 'Items' }, { href: '#menu-api-events', label: 'Events' }] },
		],
	},
	{ href: '#menu-about', label: 'About', disabled: true },
];

@tag('demo-components-menu-section')
export class DemoComponentsMenuSection extends UIElement {
	readonly #wrap = state(true);
	readonly #last = state('(nothing chosen yet)');

	readonly #actions = computed((): readonly MenuItem[] => [
		{ id: 'new', label: 'New file', icon: 'file', go: () => this.#last.set('New file') },
		{ id: 'more', label: 'Export as', children: [{ id: 'pdf', label: 'PDF' }, { id: 'md', label: 'Markdown' }] },
		{ type: 'divider' },
		{ type: 'group', label: 'View' },
		{ id: 'wrap', label: 'Word wrap', checked: this.#wrap.get(), go: () => this.#wrap.update((v) => !v) },
		{ id: 'locked', label: 'Share (not allowed)', disabled: true },
		{ type: 'divider' },
		{ id: 'delete', label: 'Delete', icon: 'trash', danger: true },
	]);

	#onSelect = (e: CustomEvent<MenuSelectDetail>): void => this.#last.set(e.detail.item.label);

	protected override template() {
		return () => t`
			<section class="ui-root" id="menu">
				<h2>Menu and dropdown</h2>
				<h3>Navigation menu (<code>mode="nav"</code>)</h3>
				<div class="card" style="max-width: 18rem">
					<ui-menu label="Docs" .items=${NAV} .current="#menu"></ui-menu>
				</div>
				<p class="hint">Right and Left open and close a submenu; Up, Down, Home, End and typing a letter move between rows.</p>

				<h3>Action menu (<code>mode="menu"</code> in <code>&lt;ui-dropdown&gt;</code>)</h3>
				<ui-dropdown label="File actions" .items=${this.#actions} @ui-select=${this.#onSelect}>
					<button slot="trigger" type="button">Actions ▾</button>
				</ui-dropdown>
				<p>Last chosen: <strong>${this.#last.get()}</strong>. Word wrap is <strong>${this.#wrap.get() ? 'on' : 'off'}</strong>.</p>
				<p class="hint">Click, or focus the button and press Enter, Space or ArrowDown (ArrowUp opens on the last row). Escape, Tab, a press outside or choosing an item closes it.</p>
			</section>`;
	}
}
