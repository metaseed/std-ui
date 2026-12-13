# `<ui-icon-button>`

Turns the native `<a>` or `<button>` inside it into a round icon button: adds the icon, an accessible name and the look.

```html
<ui-icon-button icon="eye" label="View"><a href="/items/5"></a></ui-icon-button>
<ui-icon-button icon="save" label="Save"><button type="button"></button></ui-icon-button>
```

The real element stays yours: events, `disabled`, `href`, `aria-pressed` and your own CSS keep working. The wrapper has
`display: contents`, so it does not affect layout. Keep the child empty; the icon is put inside it.

| Attribute | Type | Description |
| --- | --- | --- |
| `icon` | string | Name in the [icon registry](../icons/README.md). |
| `label` | string | Sets `aria-label` and `title` on the child. Leave off to set them yourself. |

Add `class="icon-danger"` on the child for a destructive (error-coloured) button. Needs `base.css` inside `.ui-root`.