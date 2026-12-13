# `<ui-float-button>`

A floating action button that expands into a speed dial of the buttons you put inside it.

```html
<ui-float-button label-open="Open actions" label-close="Close actions">
	<button type="button">Edit</button>
	<button type="button">Share</button>
</ui-float-button>
```

Clicking an action or pressing Escape closes the dial.

| Attribute | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | boolean, reflected | `false` | Open state. Set it to open from code. |
| `label-open` | string | `Open actions` | Accessible name of the toggle while closed. |
| `label-close` | string | `Close actions` | Accessible name while open. |

| CSS property | Default | Description |
| --- | --- | --- |
| `--ui-float-right` | `1.25rem` | Distance from the right edge. |
| `--ui-float-bottom` | `1.25rem` | Distance from the bottom edge. |

Slotted buttons are normal `<button>`s styled by `base.css` (use `class="accent"` etc.).