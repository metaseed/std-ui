// `<ui-accordion>` (a group: one section open at a time) and `<ui-accordion-item>` (one section that folds, also on its own).
import { bind, state, t, tag, UIElement } from '@std-ui-kit/core';
import '@std-ui-kit/components/accordion';

@tag('demo-components-accordion-section')
export class DemoComponentsAccordionSection extends UIElement {
	/** A standalone item whose open state the page owns. */
	readonly #open = state(true);

	protected override template() {
		return () => t`
			<section class="ui-root" id="accordion">
				<h2>Accordion</h2>
				<h3>Group: one open at a time</h3>
				<ui-accordion>
					<ui-accordion-item label="What is it?" open><p>A group of sections; opening one closes the others.</p></ui-accordion-item>
					<ui-accordion-item label="Keyboard"><p>Tab to a heading, then Enter or Space.</p></ui-accordion-item>
					<ui-accordion-item label="Styling"><p>Light DOM, styled by <code>base.css</code>.</p></ui-accordion-item>
				</ui-accordion>
				<h3>Group with <code>multiple</code></h3>
				<ui-accordion multiple>
					<ui-accordion-item label="First" open><p>Stays open...</p></ui-accordion-item>
					<ui-accordion-item label="Second" open><p>...while this one opens too.</p></ui-accordion-item>
				</ui-accordion>
				<h3>One item, bound to a signal</h3>
				<ui-accordion-item label="Details" .isOpen=${bind(this.#open)}><p>The page can open and close it.</p></ui-accordion-item>
				<p><button type="button" @click=${() => this.#open.update((v) => !v)}>${this.#open.get() ? 'Close' : 'Open'} it from the page</button></p>
			</section>`;
	}
}
