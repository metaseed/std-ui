# `<ui-dropdown>`

A button that opens an action menu under it: [`<ui-menu mode="menu">`](../menu/README.md) in a popup.

```ts
t`<ui-dropdown label="File actions" .items=${items} @ui-select=${(e) => run(e.detail.item)}>
    <button slot="trigger" type="button">Actions ▾</button>
  </ui-dropdown>`
```

| Member | Description |
| --- | --- |
| `items` | What `<ui-menu>` takes: an array, or a signal of one (a `computed` keeps `checked` rows current). |
| `isOpen` (attribute `open`, reflected) | Signal. `bind(signal)` makes it two-way (event `is-open-change`). |
| `align` (attribute) | `start` (default) or `end`: which edge of the opener the menu lines up with. |
| `label` (attribute) | Accessible name of the menu. |
| `show(at?)` / `hide()` | Open (focusing the first, or with `'last'` the last item) / close and return focus to the opener. |
| `ui-select` event | From the menu, passed through. The dropdown closes after it. |

The element in the `trigger` slot is the opener and gets `aria-haspopup` and `aria-expanded`. When it is a [`<ui-icon-button>`](../icon-button/README.md), the opener is the button inside it: `<ui-icon-button slot="trigger" icon="more-vert" label="Actions"><button type="button"></button></ui-icon-button>`.

| Key | Where | Effect |
| --- | --- | --- |
| Click, ArrowDown, ArrowUp | opener | Open; focus the first (ArrowUp: last) item. Enter and Space click a button. |
| Up, Down, Home, End, a letter | menu | Move between rows. Right and Left open and close a submenu. |
| Escape | anywhere in it | Close; focus returns to the opener. |
| Tab | menu | Close; focus moves on. |

Also closes on a press outside and when an item is chosen. The panel is a manual `popover` (top layer) placed from the
opener's rectangle, so ancestors with `overflow: hidden` cannot clip it. It goes above the opener when there is no room
below, follows scroll and resize, and `--ui-dropdown-min-width` (default `12rem`) sets its minimum width.
