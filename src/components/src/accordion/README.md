# `<ui-accordion>` and `<ui-accordion-item>`

`<ui-accordion-item>` is one section that folds: a heading row with a chevron at its right end, and the content under it. A
native `<details>` inside, so keyboard (Enter / Space), find-in-page and screen readers work without extra code. It works
on its own. `<ui-accordion>` groups items so that opening one closes the others.

```ts
// a single section
const open = state(true);
t`<ui-accordion-item label="metasong/iam-test" .isOpen=${bind(open)}><ul>...</ul></ui-accordion-item>`

// a group: one open at a time (add `multiple` to allow several)
t`<ui-accordion>
    <ui-accordion-item label="One" open>...</ui-accordion-item>
    <ui-accordion-item label="Two">...</ui-accordion-item>
  </ui-accordion>`
```

| Element | Member | Description |
| --- | --- | --- |
| `ui-accordion-item` | `label` (attribute) | The heading text. |
| `ui-accordion-item` | `isOpen` (attribute `open`, reflected) | Signal. `bind(signal)` makes it two-way (event `is-open-change`). |
| `ui-accordion` | `multiple` (attribute) | Any number of items open at once. Default: opening one closes the others. |

Light DOM; the look is in `base.css` (`ui-root` on the app element): the chevron points down when closed and up when
open, and `prefers-reduced-motion` turns the turn animation off. Override `--ui-accordion-item-gap` for the space under the
heading.
