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

Put it in the splitter with `slot="divider"`. A toggle that only holds the on/off state: `synced` (signal, off by
default). Whoever syncs the scrolling reads it or listens for `ui-splitter-scroll-sync` (bubbles; `detail` is the new
value).

Colours and focus ring come from the [tokens](../styles/README.md).