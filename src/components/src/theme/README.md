# theme

Light / dark switching on top of the [design tokens](../styles/README.md). The tokens pick their colours with
`light-dark()`; this module sets `data-theme` on `<html>` so `color-scheme` follows the user's choice, and remembers it.

```ts
import { initTheme, setTheme, toggleTheme, theme, themeChoice } from '@std-ui-kit/components/theme';

initTheme();              // once at startup: restore the saved choice, keep data-theme in sync
setTheme('dark');         // 'light' | 'dark' | 'system'
toggleTheme();            // flip between light and dark
```

## API

| Export | Description |
| --- | --- |
| `initTheme(options?)` | Restores the saved choice and keeps `data-theme` on the root updated. Returns a function that stops syncing. |
| `setTheme(choice)` | Applies and saves `'light'`, `'dark'` or `'system'` (follow the OS; clears the saved value). |
| `toggleTheme()` | Switches light and dark. |
| `theme` | Signal: the theme applied now, `'light'` or `'dark'`. |
| `themeChoice` | Signal: what the user picked, including `'system'`. |

`options`: `root` (element for `data-theme`, default `document.documentElement`) and `storageKey` (default
`'std-ui.theme'`).

## Example: a theme button

```ts
t`<button type="button" @click=${toggleTheme}>${theme.get() === 'dark' ? 'Light' : 'Dark'} mode</button>`
```

Reading `theme.get()` inside a template makes the label follow the theme.