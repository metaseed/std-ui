# icons

A small built-in icon set as inline SVG (24x24, `currentColor`). No request, no icon font.

```ts
import { svgIcon, registerIcons } from '@std-ui-kit/components/icons';
import { unsafeHtml, t } from '@std-ui-kit/core';

t`<span>${unsafeHtml(svgIcon('trash'))}</span>`;

registerIcons({ rocket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">…</svg>' });
```

| Export | Description |
| --- | --- |
| `svgIcon(name)` | The `<svg>` string, or `''` for an unknown name. |
| `hasIcon(name)` | Whether the name exists. |
| `registerIcons(map)` | Adds or replaces icons. Use `currentColor` so icons follow the text colour. |
| `icons` | The registry object (read-only use). |

Built-in names: `menu close search home edit save back forward plus check copy user chevron-right chevron-down arrow-up
arrow-left sun moon trash undo redo eye refresh external`. `<ui-icon-button>` and `<ui-float-button>` use this registry
for their `icon` attributes.

## Your own icons

Keep app-specific glyphs in your app and add them at startup, so the shared set stays small. Build them with the
helpers, or pass any complete `<svg>` string:

```ts
// my-app/icons.ts: import it (for its side effect) in each module that names one of these
import { filledIcon, registerIcons, strokeIcon } from '@std-ui-kit/components';

registerIcons({
	flask: strokeIcon('<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/>'), // inner markup, stroked
	play: filledIcon('M8 5v14l11-7z'),                                                           // one path `d`, filled
});
```

| Helper | Description |
| --- | --- |
| `strokeIcon(body, options?)` | A stroked icon from inner SVG markup (paths, circles). Options: `viewBox` (default 24), `strokeWidth` (default 2). |
| `filledIcon(d, options?)` | A filled icon from one path `d` (Material style). Option: `viewBox` (default 24). |

Icons draw in `currentColor` and take their size from the CSS around them, so colour and size are not options. For anything else (several fills, gradients) pass a complete `<svg>` string to `registerIcons`.

Register before the first render that uses the name; a module that reads `svgIcon('x')` at load time must import your
registration file first.