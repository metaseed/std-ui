// `<ui-splitter>` with its collapse and scroll-sync buttons, and `<ui-popover>` (panel under a button).
// Scroll sync: the toggle on the divider mirrors the panes' scrolling by itself (the panes scroll: `overflow: auto`).
import { bind, state, t, tag, UIElement } from '@std-ui-kit/core';
import '@std-ui-kit/components/splitter';
import '@std-ui-kit/components/popover';

/** `n` numbered lines, enough to make a pane scroll. */
const lines = (n: number) => Array.from({ length: n }, (_, i) => t`<p>Line ${i + 1}</p>`);

@tag('demo-components-layout-section')
export class DemoComponentsLayoutSection extends UIElement {
	readonly #open = state(false);

	protected override template() {
		return () => t`
			<section class="ui-root" id="layout">
				<h2>Splitter and popover</h2>
				<ui-splitter position="35" style="height: 12rem">
					<ui-splitter-scroll-sync slot="divider"></ui-splitter-scroll-sync>
					<ui-splitter-collapse slot="divider-end"></ui-splitter-collapse>
					<div class="card pane" slot="start" tabindex="0" style="overflow: auto">First pane${lines(24)}</div>
					<div class="card pane" tabindex="0" style="overflow: auto">Second pane. Drag the divider, or focus it and use the arrow keys. Turn on the scroll-sync toggle on the divider, then scroll one pane.${lines(24)}</div>
				</ui-splitter>
				<p>
					<button type="button" class="opener" @click=${() => this.#open.update((open) => !open)}>Toggle popover</button>
				</p>
				<ui-popover .isOpen=${bind(this.#open)} ignore=".opener" style="--ui-popover-top: 6rem; --ui-popover-right: 2rem; --ui-popover-width: 18rem">
					<p>Closes on Escape or a press outside.</p>
					<button type="button" @click=${() => this.#open.set(false)}>Close</button>
				</ui-popover>
			</section>`;
	}
}