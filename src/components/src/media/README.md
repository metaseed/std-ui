# media

A CSS media query as a signal.

```ts
import { mediaQuery, isHandset, isDark } from '@std-ui-kit/components/media';

const wide = mediaQuery('(min-width: 1024px)');
t`${wide.get() ? t`<side-menu></side-menu>` : null}`;
```

| Export | Description |
| --- | --- |
| `mediaQuery(query)` | Signal that is `true` while `query` matches. One shared listener per distinct query. Never matches where `matchMedia` is missing (tests). |
| `isHandset` | `(max-width: 599.98px)`: phone-sized viewport. |
| `isDark` | `(prefers-color-scheme: dark)`. |

Read with `.get()` in templates and effects so they update when the query flips.