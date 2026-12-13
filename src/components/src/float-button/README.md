# `<ui-float-button>`

A floating action button. What it does depends on what you give it:

```html
<!-- a link-shaped button -->
<ui-float-button href="/new" label="New doc"></ui-float-button>

<!-- a toggle that opens the content inside it -->
<ui-float-button label="Actions" label-close="Close actions">
	<button type="button">Edit</button>
	<button type="button">Share</button>
</ui-float-button>
```

Any two icons work: `icon` is shown while closed, `icon-open` while open, and the swap fades in with a short turn
(none under `prefers-reduced-motion`).

```html
<!-- defaults: plus, then close -->
<ui-float-button label="Actions"><button type="button">Edit</button></ui-float-button>

<!-- your own pair -->
<ui-float-button icon="menu" icon-open="arrow-left" label="Menu" label-close="Close menu">
	<a href="/home">Home</a>
	<a href="/docs">Docs</a>
</ui-float-button>

<!-- one icon for both states -->
<ui-float-button icon="edit" icon-open="edit" href="/edit" label="Edit"></ui-float-button>
```

With slotted content the button toggles it (even if `href` is set); without content it is a link when `href` is set,
and otherwise a plain toggle whose `open` state you drive from code. The content is yours: buttons, links, or a menu
card. Style it with plain CSS or `base.css` (inside `.ui-root`).

Clicking the content, clicking anywhere outside it, or pressing Escape closes it.

| Attribute | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | string | none | Link target when nothing is slotted. |
| `icon` | string | `plus` | Icon while closed (and for a link): the name of a built-in or registered [icon](../icons/README.md). |
| `icon-open` | string | `close` | Icon while the content is open. Set it equal to `icon` to keep one icon. |
| `label` | string | `Open actions` | Accessible name and tooltip while it is a link or the content is closed. |
| `label-close` | string | `Close actions` | Accessible name and tooltip while the content is open. |
| `open` | boolean, reflected | `false` | Open state. Set it to open from code. |

| CSS property | Default | Description |
| --- | --- | --- |
| `--ui-float-right` | `1.25rem` | Distance from the right edge. |
| `--ui-float-bottom` | `1.25rem` | Distance from the bottom edge. |
| `--ui-float-size` | `3.5rem` | Diameter of the button. |

Colours come from `--ui-accent` / `--ui-on-accent`.
