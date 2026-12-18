// `<ui-input>` is a labelled native input that works with `formBind()`: validation text replaces the hint once the field was left.
import { t, tag, UIElement } from '@std-ui-kit/core';
import { check, formBind, formUi, minLength, required, store } from '@std-ui-kit/ext';
import '@std-ui-kit/components/input';

@tag('demo-components-form-section')
export class DemoComponentsFormSection extends UIElement {
	readonly #form = (() => {
		const form = store({ title: '' }).with(check).with(formUi);
		form.title.check.validators.set([required(), minLength(3, 'At least 3 characters')]);
		return form;
	})();

	protected override template() {
		const title = this.#form.title;
		return () => t`
			<section class="ui-root" id="form">
				<h2>Form: ui-input and formBind</h2>
				<ui-input label="Title" hint="Required, at least 3 characters" .value=${formBind(title)}></ui-input>
				<p>value: "${title.get()}" - valid: ${String(title.check.valid.get())} - touched: ${String(title.formUi.touched.get())}</p>
				<p>
					<button type="button" @click=${() => title.formUi.disabled.own.update((disabled) => !disabled)}>Toggle disabled</button>
					<button type="button" @click=${() => title.formUi.touchAll()}>Touch all (submit)</button>
				</p>
			</section>`;
	}
}