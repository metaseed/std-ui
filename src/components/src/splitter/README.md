# splitter

Two resizable panes with a draggable divider (WAI-ARIA window splitter), plus optional divider buttons. Light DOM.

```html
<ui-splitter position="40">
	<ui-splitter-scroll-sync slot="divider"></ui-splitter-scroll-sync>
	<ui-splitter-collapse slot="divider-end"></ui-splitter-collapse>
	<div slot="start">first pane</div>
	<div>second pane</div>
</ui-splitter>
```

## `<ui-splitter>`

The child with `slot="start"` is the first pane; the other child is the second. The divider is drawn between them.

| Attribute / member | Description |
| --- | --- |
| `position` | First pane's share in percent, 10-90, default 50. Also a property (`el.position = 30`). |
| `vertical` | Stack the panes (divider is horizontal). |
| `collapsed` (reflected) | Hide the second pane; the divider moves to the end and cannot be dragged. |
| `ui-splitter-change` event | The position changed by drag or keys; `detail` is the new value. |

Drag the divider, or use Left/Right (Up/Down when vertical) in steps of 2, Home/End for the limits. Slotted children of
the divider (`slot="divider"` above the grip, `slot="divider-end"` below) show while it is hovered or focused.

## `<ui-splitter-collapse>`

Put it in the splitter with `slot="divider-end"`. A chevron button that hides and shows the second pane (sets
`collapsed`). While collapsed it is the only control left, always visible.

## `<ui-splitter-scroll-sync>`

Put it in the splitter with `slot="divider"`. A toggle: while `synced` (signal, off by default) is on, scrolling one pane
scrolls the other to the same proportion. By default the scrolling elements are the splitter's two panes, so they must scroll themselves (`overflow: auto`).
Set `link` to use other elements, or your own position mapping:

```ts
toggle.link = () => ({
	a: editor.scrollDOM, b: preview,              // what scrolls, if not the panes
	toB: (a) => previewTopFor(a.scrollTop),       // optional: any option of linkScroll()
	toA: (b) => editorTopFor(b.scrollTop),
});
```

`link` is read each time the toggle turns on (return `undefined` to fall back to the panes); assigning it while on
re-links at once, and `toggle.link = undefined` unlinks. See [`linkScroll()`](../scroll-link/README.md) for the options.

| Attribute / member | Description |
| --- | --- |
| `synced` | Signal, on/off. |
| `link` | Optional function returning `{ a, b, ...linkScroll options }`: the elements to scroll and how to map them. Default: the two panes. |
| `manual` | Only hold the state; move nothing (sync entirely your own way). |
| `ui-splitter-scroll-sync` event | Bubbles when the user toggles it; `detail` is the new `synced` value. |

Colours and focus ring come from the [tokens](../styles/README.md).