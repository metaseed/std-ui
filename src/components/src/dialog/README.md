# dialog (`confirm`, `alert`, `panel`, `modal`, `busy`)

Dialogs on the native `<dialog>` element: focus trap, Escape and the backdrop come from the browser. Each function
creates the element, shows it and removes it when it closes. Needs `base.css`.

```ts
import { confirm, alert, panel, modal, busy } from '@std-ui-kit/components/dialog';

if (await confirm('Delete this item?', { title: 'Delete', ok: 'Delete', variant: 'danger' })) remove();
await alert('Saved.');

const sheet = panel(contentNode, 'Tags', 'end');   // side drawer on the right
await sheet.closed;                                // resolves after it closes; sheet.close() closes it

const done = busy('Saving…');                      // blocking spinner
await save();
done();
```

A template as content: events and properties are bound in it, and the dialog closes itself from a handler.

```ts
import { t } from '@std-ui-kit/core';

const sheet = modal(
  t`<my-picker .items=${items} @pick=${(e: CustomEvent<Item>) => { choose(e.detail); sheet.close(); }}></my-picker>`,
  'Pick an item',
);
```

| Function | Returns | Description |
| --- | --- | --- |
| `confirm(message, options?)` | `Promise<boolean>` | `true` on OK, `false` on Cancel or Escape. Options: `title`, `ok`, `cancel`, `variant` (`'primary'` or `'danger'`). |
| `alert(message, title?)` | `Promise<void>` | One OK button. |
| `panel(content, label?, placement?)` | `Sheet` | `placement`: `'bottom'` (default), `'start'` (left drawer), `'end'` (right drawer). |
| `bottomSheet(content, label?)` | `Sheet` | `panel` placed at the bottom. |
| `modal(content, title, { closeLabel }?)` | `Sheet` | Centred modal with a title and a close button. |
| `busy(message?)` | `() => void` | No Escape, no backdrop close. Call the result to dismiss. |

`Sheet` is `{ closed: Promise<void>; close(): void }`. `content` is a DOM node (moved into the dialog), a string, or a template (`` t`<my-form .x=${x}></my-form>` ``), which is rendered into the dialog and disposed when it closes.

While a modal is open the page behind it cannot scroll, and [snackbars](../snackbar/README.md) move inside it so they stay
clickable (see [overlay-host](../overlay-host/README.md)). The element behind the functions is `<ui-dialog>`; use the
functions, not the element.