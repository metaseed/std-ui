# snackbar

Short messages in a stack at the bottom centre, built on the `popover` attribute (top layer, no z-index fights).

```ts
import { snackbar } from '@std-ui-kit/components/snackbar';

snackbar('Saved', { variant: 'success' });
snackbar('Item deleted', { action: { label: 'Undo', run: undo }, duration: 8000 });
snackbar('Connection lost', { variant: 'danger', duration: 0 });   // stays until dismissed
```

## Options

| Option | Default | Description |
| --- | --- | --- |
| `variant` | `'neutral'` | `'neutral'`, `'success'` or `'danger'` (danger uses `role="alert"`). |
| `duration` | `4000` | ms until it disappears; `0` keeps it until the user dismisses it. |
| `showTimeout` | `false` | A thin line along the bottom edge shrinks over `duration`. |
| `action` | none | `{ label, run }`: a text button. |
| `dismissLabel` | `Dismiss` | Accessible name of the ✕ shown when `duration` is `0`. |
| `countdown` | none | "Undo before it happens", below. |

## Countdown

For risky actions: nothing runs when the user asks; the action runs when the counter reaches 0, and ✕ cancels.

```ts
snackbar('Deleting item…', {
	countdown: { seconds: 5, onExpire: () => api.delete(id), onCancel: () => show(id), cancelLabel: 'Cancel delete' },
});
```

The timer pauses while the pointer or focus is on the bar. If the page is hidden or closed, the action runs at once
(the user asked for it). Exactly one of `onExpire` / `onCancel` is called, once. [`undoable()`](../undoable/README.md)
wraps this pattern.