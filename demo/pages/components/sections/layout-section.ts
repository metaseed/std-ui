// `<ui-splitter>` with its collapse and scroll-sync buttons, and `<ui-popover>` (panel under a button).
import { bind, state, t, tag, UIElement } from '@std-ui/core';
import '@std-ui/components/splitter';
import '@std-ui/components/popover';

@tag('demo-components-layout-section')
export class DemoComponentsLayoutSection extends UIElement {
	readonly #open = state(false);

	protected override template() {
		return () => t`
			<section class="ui-root" id="layout">
				<h2>Splitter and popover</h2>
				<ui-splitter position="35" style="height: 8rem">
					<ui-splitter-scroll-sync slot="divider"></ui-splitter-scroll-sync>
					<ui-splitter-collapse slot="divider-end"></ui-splitter-collapse>
					<div class="card" slot="start">First pane</div>
					<div class="card">Second pane. Drag the divider, or focus it and use the arrow keys.</div>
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