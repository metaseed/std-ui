# `<ui-theme-toggle>`

An icon button that flips between the light and dark theme: the sun while light is applied, the moon while dark is.

```html
<ui-theme-toggle label="Change theme"></ui-theme-toggle>
```

| Member | Description |
| --- | --- |
| `label` attribute | Accessible name and tooltip; the applied theme is appended, e.g. `Change theme (dark)`. Default `Change theme`. |

It calls `toggleTheme()` from [`theme`](../theme/README.md), so call `initTheme()` once at startup. The element renders
a light-DOM `<button class="icon">`: put it inside a `.ui-root` (see [styles](../styles/README.md)) and place it with
ordinary CSS on `ui-theme-toggle button`.