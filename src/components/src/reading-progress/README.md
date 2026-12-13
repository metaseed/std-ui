# `<ui-reading-progress>`

A thin bar fixed to the top of the viewport showing how far the page, or a scrollable element, has been read.

```html
<ui-reading-progress></ui-reading-progress>
<ui-reading-progress target="#article" label="Article progress"></ui-reading-progress>
```

| Attribute | Default | Description |
| --- | --- | --- |
| `target` | `''` | CSS selector of a scrollable element. Empty follows the window. |
| `label` | `Reading position` | Accessible name of the `progressbar`. |

The bar uses `--ui-primary`. `readingPercent(scrollTop, maxScrollTop)` is exported (0-100, `0` when nothing scrolls).