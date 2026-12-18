# overlay host and scroll lock

Plumbing the dialogs use, exported so you can build your own modal that plays well with them.

**Overlay host.** A modal `<dialog>` makes everything outside it inert, including the top layer, so a snackbar shown on
the page behind it could not be clicked. A modal registers an element of its own as a host; whoever shows messages
asks for the topmost host and renders there.

```ts
import { registerOverlayHost, topOverlayHost, onOverlayHostChange } from '@std-ui-kit/components/overlay-host';

const unregister = registerOverlayHost(myDialogElement);   // call unregister() when the modal closes
(topOverlayHost() ?? document.body).append(message);
const stop = onOverlayHostChange(() => relocate());
```

**Scroll lock.** `lockPageScroll()` / `unlockPageScroll()` stop and restore page scrolling. They are counted, so stacked
overlays unlock only when the last one is gone, and `scrollbar-gutter: stable` keeps the page from jumping sideways.