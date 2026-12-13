# `<ui-tabs>`

A WAI-ARIA tab strip: roving tabindex, Left/Right/Home/End keys. It draws the tabs only; you show the matching panel.

```ts
const TABS = [{ id: 'info', label: 'Info' }, { id: 'history', label: 'History' }];

t`<ui-tabs .tabs=${TABS} selected="info" @ui-tab-change=${(e: CustomEvent<string>) => show(e.detail)}></ui-tabs>
  <section role="tabpanel" aria-labelledby="…-tab-info">…</section>`
```

| Member | Type | Description |
| --- | --- | --- |
| `tabs` | store of `{ id, label }` | The tabs. Set with `.tabs=${list}` in a template or `el.tabs.set(list)`. Editing the list redraws only the changed tabs. |
| `selected` (attribute) | string | Id of the selected tab. An unknown id means the first tab. |
| `ui-tab-change` event | `CustomEvent<string>` | The user picked another tab; `detail` is its id. Bubbles. |

Each tab button gets `id="<tabs id>-tab-<tab id>"`, so a panel can point to it with `aria-labelledby`. Styled by
`base.css` inside `.ui-root`.