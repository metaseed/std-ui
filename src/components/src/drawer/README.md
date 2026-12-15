# `<ui-drawer>`

A side or bottom panel that the page shows and hides with a signal: the element form of [`panel()`](../dialog/README.md).

```ts
const open = state(false);

t`<button @click=${() => open.set(true)}>Menu</button>
  <ui-drawer placement="start" label="Menu" .isOpen=${bind(open)}>
    <ui-menu .items=${items} @ui-select=${() => open.set(false)}></ui-menu>
  </ui-drawer>`
```

| Member | Description |
| --- | --- |
| `isOpen` (attribute `open`, reflected) | Signal. `bind(signal)` makes it two-way (event `is-open-change`): the page opens it with its signal, and the drawer sets it back to `false` when the user closes it (Escape, a click on the backdrop). |
| `placement` (attribute) | `start` (left drawer, default), `end` (right drawer) or `bottom` (bottom sheet). |
| `label` (attribute) | Accessible name of the panel. |
| `modeless` (attribute) | No modal backdrop: the page outside the drawer stays usable, and a scrim covers only what is below `--ui-panel-top`. The scrim and Escape close it. No focus trap. |

The content is the element's children. It is a native modal `<dialog>` (needs `base.css`): focus trap, Escape and the
backdrop come from the browser, the page behind does not scroll, and [snackbars](../snackbar/README.md) move inside it
while it is open.

### Below a top bar

`modeless` with `--ui-panel-top` set to the bottom edge of a bar keeps the bar (and the button that opens the drawer) working, so the
same button can close it:

```ts
t`<button @click=${() => open.update((v) => !v)}>${open.get() ? 'Close' : 'Menu'}</button>
  <ui-drawer modeless style="--ui-panel-top: 54px" .isOpen=${bind(open)}>...</ui-drawer>`
```n
A modeless drawer closes at once (signal and dialog together). A modal one reacts to the dialog's `close` event.

Use `panel()` when the content is made on demand and nothing needs to track the open state; use `<ui-drawer>` when the
page already has a signal for it. After the user closes the drawer, the browser fires the dialog's `close` event a moment
later, and only then does `isOpen` become `false`.
