// Buttons and small surfaces from `base.css` (plain classes on native elements), plus `<ui-icon-button>`.
import { t, tag, UIElement } from '@std-ui-kit/core';
import '@std-ui-kit/components/icon-button';

@tag('demo-components-buttons-section')
export class DemoComponentsButtonsSection extends UIElement {
	protected override template() {
		return () => t`
			<section class="ui-root" id="buttons">
				<h2>Buttons, chips, cards</h2>
				<p>
					<button type="button" class="primary">Primary</button>
					<button type="button">Outlined</button>
					<button type="button" class="text">Text</button>
					<button type="button" class="accent">Accent</button>
					<button type="button" class="danger">Danger</button>
					<button type="button" disabled>Disabled</button>
				</p>
				<p>
					<ui-icon-button icon="edit" label="Edit"><button type="button"></button></ui-icon-button>
					<ui-icon-button icon="eye" label="View"><a href="#buttons"></a></ui-icon-button>
					<ui-icon-button icon="trash" label="Delete"><button type="button" class="icon-danger"></button></ui-icon-button>
				</p>
				<p>
					<a class="chip" href="#buttons">link chip</a>
					<button type="button" class="chip" aria-pressed="true">selected</button>
					<button type="button" class="chip" aria-pressed="false">not selected</button>
				</p>
				<div class="card"><strong>Card</strong><p class="hint">Surface, outline and radius come from the tokens.</p></div>
				<p class="callout">A callout. Also <code>.callout.warning</code> and <code>.callout.danger</code>.</p>
				<p><span class="spinner" role="status" aria-label="Loading"></span></p>
			</section>`;
	}
}