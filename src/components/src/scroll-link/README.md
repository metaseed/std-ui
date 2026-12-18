# `linkScroll()`

Keeps two scrolling elements at the same place: whichever the user scrolls drives the other.

```ts
import { linkScroll } from '@std-ui-kit/components/scroll-link';

const stop = linkScroll(paneA, paneB);                       // same proportion
const stop2 = linkScroll(editorScroller, preview, {          // your own mapping
	enabled: () => linked,
	toB: (editor, preview) => previewTopFor(editor.scrollTop),
	toA: (preview, editor) => editorTopFor(preview.scrollTop),
});
stop();                                                      // remove the listeners
```

| Option | Description |
| --- | --- |
| `enabled` | Checked on every scroll; while it returns `false` the elements scroll independently. Default: always on. |
| `toB(a, b)` / `toA(b, a)` | The `scrollTop` to give the follower for the driver's position; return `undefined` to leave it. Default: `proportionalTop`. |
| `settle` | Milliseconds during which the follower's own scroll events count as echoes. Default `120`. |

The follower is moved with an instant (not smooth) scroll, and only when it is more than 1px off, so the two do not
chase each other. `proportionalTop(from, to)` is exported for use inside your own mapping.

[`<ui-splitter-scroll-sync>`](../splitter/README.md) uses it for the two panes of a splitter.