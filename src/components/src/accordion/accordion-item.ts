// `<ui-accordion-item>`: a section that folds. Its `label` is the clickable heading with a chevron at the right end; the
// element's children are the content. Built on a native `<details>` (keyboard, find-in-page and no-JS state come from the
// browser).
//
//   <ui-accordion-item label="metasong/iam-test" open>...content...</ui-accordion-item>
//   t`<ui-accordion-item label="Tags" .isOpen=${bind(open)}>...</ui-accordion-item>`
//
// `isOpen` is a signal (attribute `open`, reflected): `bind()` makes it two-way (event `is-open-change`). Light DOM; styles
// are in `base.css` (put `ui-root` on the app element).
import { attribute, slot, slotted, state, t, tag, UIElement } from '@std-ui-kit/core';

@tag('ui-accordion-item')
@slotted()
export class UiAccordionItem extends UIElement {
	@attribute({ name: 'open', reflect: true, type: Boolean }) readonly isOpen = state(false);
	/** The heading: the text of the clickable row. */
	@attribute() readonly label = state('');

	#onToggle(e: Event): void {
		const open = (e.target as HTMLDetailsElement).open;
		if (open === this.isOpen.peek()) return;
		this.isOpen.set(open);
		this.dispatchEvent(new Event('is-open-change')); // the event `bind()` listens for on `.isOpen`
	}

	protected override template() {
		return () => t`<details class="ui-accordion-item" ?open=${this.isOpen.get()} @toggle=${(e: Event) => this.#onToggle(e)}><summary>${this.label.get()}</summary><div class="ui-accordion-item-body">${slot()}</div></details>`;
	}
}

declare global {
	interface HTMLElementTagNameMap {
		'ui-accordion-item': UiAccordionItem;
	}
}
