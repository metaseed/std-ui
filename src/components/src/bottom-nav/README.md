# `<ui-bottom-nav>`

A fixed bottom bar of links with the current one highlighted.

```ts
const nav = document.querySelector('ui-bottom-nav')!;
nav.items.set([
	{ href: '/home', label: 'Home', glyph: '⌂' },
	{ href: '/me', label: 'Me', glyph: '☺' },
]);
nav.current = computed(() => router.location.get().pathname);   // optional: any signal of the current path
```

| Member | Description |
| --- | --- |
| `items` | Signal of `NavItem[]`: `{ href, label, glyph? }`. `glyph` is a short symbol or emoji above the label. |
| `current` | Optional signal of the current path. Without it the element reads `location.pathname` when it renders. |
| `label` attribute | Accessible name of the navigation, default `Primary`. |

`/` matches only itself; other items match their path and sub-paths (`/doc` is active on `/doc/edit`; query and hash
in `href` are ignored). The matching rule is exported as `isActive(current, href)`.