# `<ui-nav-bar>`

A horizontal strip of link pills with the current one marked; scrolls sideways when it does not fit. For the fixed
mobile bar use [`<ui-bottom-nav>`](../bottom-nav/README.md).

```ts
const bar = document.querySelector('ui-nav-bar')!;
bar.items.set([{ href: '/home', label: 'Home' }, { href: '/docs', label: 'Docs' }]);
bar.current = computed(() => router.location.get().pathname);   // optional: any signal
```

| Member | Description |
| --- | --- |
| `items` | Signal of `NavBarItem[]`: `{ href, label }`. |
| `current` | Signal of the current path (or hash). May be assigned at any time; without it `location.pathname` is read on render. |
| `label` attribute | Accessible name of the navigation, default `Navigation`. |

Path links use the rule of `isActive` (`/` matches only itself, others match sub-paths) and get `aria-current="page"`.
In-page anchors use `#hash` hrefs with a `current` signal of the current hash; they match exactly and get
`aria-current="location"`. Style it with `--ui-primary`, `--ui-surface-2`, `--ui-on-surface(-muted)` and `--ui-radius-full`.