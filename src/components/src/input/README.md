# `<ui-input>`

A labelled text field that works as a std-ui form control with `formBind()`, including validation messages.

```ts
import { store, check, formUi, formBind, required } from '@std-ui-kit/ext';

const form = store({ title: '' }).with(check).with(formUi);
form.title.check.validators.set([required()]);

t`<ui-input label="Title" hint="Shown in the list" .value=${formBind(form.title)}></ui-input>`;
```

The error text replaces the hint once the user has left the field. Light DOM, styled by `base.css` inside `.ui-root`.

| Attribute | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | string | `''` | Text above the field. |
| `type` | string | `text` | Native input type. |
| `placeholder` | string | `''` | |
| `hint` | string | `''` | Helper text under the field. |
| `disabled` | boolean, reflected | `false` | |
| `readonly` | boolean, reflected | `false` | |

| Member | Description |
| --- | --- |
| `value` | Signal with the text. `formBind` / `bind(node, { event: 'value-change' })` read and write it. |
| `value-change` event | Fires on every edit (bubbles). |
| `setErrors(property, errors)` | Called by `formBind`; you rarely call it yourself. |
| `validity`, `validationMessage`, `focus()` | Forwarded to the inner `<input>`. |
| `mergeErrors(map)` | Helper: one de-duplicated message from several properties' errors. |