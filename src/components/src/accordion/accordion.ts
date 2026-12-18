// `<ui-accordion>`: a group of `<ui-accordion-item>`s. By default opening one closes the others; with `multiple` any number
// can be open. The group only reacts to what the user (or a binding) opens: items keep their own `isOpen` signal.
//
//   <ui-accordion>
//     <ui-accordion-item label="One" open>...</ui-accordion-item>
//     <ui-accordion-item label="Two">...</ui-accordion-item>
//   </ui-accordion>
//
// Light DOM, no styles of its own (the items are styled in `base.css`).
import { attribute, state, tag, UIElement } from '@std-ui-kit/core';
import type { UiAccordionItem } from './accordion-item.js';

@tag('ui-accordion')
export class UiAccordion extends UIElement {
	/** Any number of items may be open at once. */
	@attribute({ type: Boolean, reflect: true }) readonly multiple = state(false);

	protected override connect(): void {
		// `is-open-change` does not bubble, but a capturing listener on an ancestor still sees it
		const onChange = (e: Event): void => {
			const item = e.target as UiAccordionItem;
			if (this.multiple.peek() || !item.isOpen?.peek() || item.closest('ui-accordion') !== this) return;
			for (const other of this.querySelectorAll<UiAccordionItem>('ui-accordion-item')) {
				if (other !== item && other.closest('ui-accordion') === this) other.isOpen.set(false);
			}
		};
		this.addEventListener('is-open-change', onChange, true);
		this.onDisconnect(() => this.removeEventListener('is-open-change', onChange, true));
	}
}

declare global {
	interface HTMLElementTagNameMap {
		'ui-accordion': UiAccordion;
	}
}
