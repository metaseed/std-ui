# icons

A small built-in icon set as inline SVG (24x24, `currentColor`). No request, no icon font.

```ts
import { svgIcon, registerIcons } from '@std-ui/components/icons';
import { unsafeHtml, t } from '@std-ui/core';

t`<span>${unsafeHtml(svgIcon('trash'))}</span>`;

registerIcons({ rocket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">…</svg>' });
```

| Export | Description |
| --- | --- |
| `svgIcon(name)` | The `<svg>` string, or `''` for an unknown name. |
| `hasIcon(name)` | Whether the name exists. |
| `registerIcons(map)` | Adds or replaces icons. Use `currentColor` so icons follow the text colour. |
| `icons` | The registry object (read-only use). |

Built-in names: `menu close search home edit save back forward plus check copy user chevron-right chevron-down
arrow-up arrow-left sun moon trash undo redo eye note tree tag refresh explore message flask external` and the filled
glyphs `play wrap fullscreen bold italic strike quote list-bullet list-number code code-block link image copy-filled`.
`<ui-icon-button>` uses this registry for its `icon` attribute.