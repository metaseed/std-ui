# `<ui-popover>`

A small panel that opens under a header button (full width on phones). Closes on Escape and on a press outside.

```ts
const open = state(false);

t`<button class="opener" @click=${() => open.update((v) => !v)}>Options</button>
  <ui-popover .isOpen=${bind(open)} ignore=".opener">
    <ui-input label="Name"></ui-input>
  </ui-popover>`
```

| Member | Description |
| --- | --- |
| `isOpen` (attribute `open`, reflected) | Signal. `bind(signal)` makes it two-way (event `is-open-change`), so the panel sets it back to `false` when it closes itself. |
| `ignore` (attribute) | CSS selector of elements that do not count as "outside", usually the opener. A press on them does not close the popover, and they still get their click. |

On open, the element marked `autofocus` gets focus, else the first input inside.

| CSS property | Default | Description |
| --- | --- | --- |
| `--ui-popover-top`, `--ui-popover-right` | `0` | Position (it is `position: fixed`). |
| `--ui-popover-width` | `22rem` | Width, capped to the viewport. |
| `--ui-popover-offset` | `0px` | Vertical shift (e.g. to follow a bar that hides on scroll). |
| `--ui-popover-transition` | `none` | Transition for that shift. |