# `<ui-pull-refresh>`

Pull-to-refresh by touch for the page it is in. It draws nothing itself: while connected, dragging down from the top of
the page moves the content down and shows a round indicator; a release past the threshold fires `refresh`.

```ts
import type { PullRefreshEvent } from '@std-ui-kit/components/pull-refresh';

t`<ui-pull-refresh @refresh=${(e: PullRefreshEvent) => e.detail.wait(list.reload())}></ui-pull-refresh>`
```

Give `wait()` a promise and the indicator spins until it settles (at least `min-show` ms). Add
`html { overscroll-behavior-y: contain }` so the browser's own pull-to-reload stays out.

| Attribute | Default | Description |
| --- | --- | --- |
| `content` | `main` | CSS selector of the element that moves down with the finger. |
| `top-bar` | `.top-bar` | CSS selector of a fixed bar the indicator sits below. |
| `threshold` | `90` | Resisted pull distance (px) that arms the refresh. |
| `hold` | `56` | Where the content rests while loading (px). |
| `min-show` | `900` | Minimum time the loading state shows (ms). |
| `size` | `42` | Indicator diameter (px). |

Attributes are read when the element connects. It stops listening when detached (works in keep-alive pages). For use
without the element: `pullToRefresh(onRefresh, options)` returns a stop function; `createPull()` is the bare gesture.