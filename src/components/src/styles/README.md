# Design tokens and base styles

The look of every component. Two stylesheets, both plain CSS:

| File | What it holds |
| --- | --- |
| `tokens.css` | CSS custom properties on `:root` (`--ui-*`): colours, spacing, radius, type, elevation, motion. Layer `ui-tokens`. |
| `base.css` | Styles for native elements and a few helper classes, scoped to `.ui-root`. Layer `ui-base`. |

```ts
import '@std-ui/components/tokens.css';
import '@std-ui/components/base.css';
```

```html
<body><my-app class="ui-root">…</my-app></body>
```

Put `ui-root` on your app element. Nothing outside it is restyled. Dialogs, panels and the snackbar stack add `ui-root`
themselves because they render in the top layer, outside your app element.

## Light and dark

Every colour is a `light-dark(light, dark)` pair, and `color-scheme` follows `data-theme` on `<html>`. Use
[`theme`](../theme/README.md) to switch; without it the OS setting decides.

## Tokens

| Group | Tokens |
| --- | --- |
| Brand | `--ui-primary`, `--ui-on-primary`, `--ui-accent`, `--ui-on-accent` |
| Surfaces | `--ui-surface` (page), `--ui-surface-2` (cards, dialogs), `--ui-on-surface`, `--ui-on-surface-muted` |
| Lines | `--ui-outline` (input borders), `--ui-divider` (separators), `--ui-focus` (focus ring) |
| Status | `--ui-error`, `--ui-on-error`, `--ui-warning` |
| Overlay | `--ui-scrim`, `--ui-snackbar-bg`, `--ui-snackbar-on`, `--ui-snackbar-action` |
| Space | `--ui-space-1` (4px) `-2` `-3` `-4` `-6` |
| Shape | `--ui-radius-s` (controls, 4px), `--ui-radius-m` (cards, dialogs, sheets, 8px), `--ui-radius-full` (chips) |
| Type | `--ui-font`, `--ui-font-code`, `--ui-font-size`, `--ui-line-height`, `--ui-font-size-small` |
| Misc | `--ui-touch` (44px minimum target), `--ui-shadow-2`, `--ui-shadow-24`, `--ui-duration` |

Naming: `--ui-on-<role>` is the colour of text and icons drawn on `<role>`.

## Make it yours

The tokens sit in a cascade layer, so any normal rule overrides them:

```css
:root {
	--ui-primary: light-dark(#0b57d0, #a8c7fa);
	--ui-on-primary: light-dark(#fff, #062e6f);
	--ui-radius-m: 12px;
}
```

Keep text/background pairs at WCAG AA (4.5:1 for text, 3:1 for borders and the focus ring) when you change colours.
Add your own tokens in your own namespace (`--app-*`) rather than `--ui-*`.

## Native elements (inside `.ui-root`)

| Markup | Result |
| --- | --- |
| `<button>`, `<a class="button">` | outlined button. Add `primary`, `accent`, `danger` (filled) or `text` (no border) |
| `<button class="icon">` / `<a class="icon">` | round icon button (see [icon-button](../icon-button/README.md)); `icon-danger` for destructive |
| `<label>`, `<input>`, `<textarea>`, `<select>` | label above a bordered field; invalid fields turn red |
| `.hint`, `.hint.error` | helper and error text under a field |
| `.chip` | tag; use `<a>` for a link, `<button aria-pressed>` for a toggle |
| `.card` | raised surface |
| `.callout`, `.callout.warning`, `.callout.danger` | note with a coloured edge |
| `.spinner`, `.spinner.center` | loading indicator |
| `ul.tree` | nested `<details>` tree (see [tree](../tree/README.md)) |
| `ui-tabs` | tab strip (see [tabs](../tabs/README.md)) |
| `nav.menu-nav` | vertical list of links for a side menu |