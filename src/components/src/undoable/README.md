# `undoable()`

"Do it with a way back": the thing disappears now, a countdown notification offers to cancel, and the real action runs
when the countdown ends. Built on the [snackbar countdown](../snackbar/README.md).

```ts
import { undoable } from '@std-ui-kit/components/undoable';

undoable('Item deleted', {
	seconds: 5,
	hide: () => list.hide(id),               // out of sight now
	restore: () => list.show(id),            // cancelled, or the action ended
	commit: () => api.delete(id),            // runs when the countdown ends
	onError: (e) => snackbar(String(e), { variant: 'danger' }),
});
```

| Option | Description |
| --- | --- |
| `hide` | Takes the item out of sight now. |
| `restore` | Brings it back: on cancel, and after `commit` finished (done or failed) so the UI re-reads the truth. |
| `commit` | The real action (async). A failure goes to `onError`. |
| `seconds` | Time to change one's mind, default 5. |
| `cancelLabel`, `onError` | Optional. |