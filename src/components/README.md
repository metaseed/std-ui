# @std-ui-kit/components

Ready-made, themeable UI components for [`@std-ui-kit/core`](../core/README.md): dialogs, snackbar, tabs, splitter, form
input, buttons and more, plus the design tokens and light/dark switching they share. Standard Web Components, no
framework runtime, no CSS-in-JS.

## Install

```sh
npm install @std-ui-kit/components @std-ui-kit/core @std-ui-kit/ext
```

`@std-ui-kit/core` and `@std-ui-kit/ext` are peer dependencies. Components use standard decorators, so compile with esbuild or
TypeScript (`target: ES2022`) like the rest of std-ui.

## Set up (once)

```ts
import '@std-ui-kit/components/tokens.css';   // design tokens (--ui-*)
import '@std-ui-kit/components/base.css';     // native element styles, scoped to .ui-root
import '@std-ui-kit/components';              // registers every <ui-*> element (or import single components, below)
import { initTheme } from '@std-ui-kit/components/theme';

initTheme();                              // light/dark, remembered
```

```html
<my-app class="ui-root"></my-app>
```

Then use them:

```ts
import { confirm } from '@std-ui-kit/components/dialog';
import { snackbar } from '@std-ui-kit/components/snackbar';

if (await confirm('Delete it?', { variant: 'danger' })) snackbar('Deleted', { variant: 'success' });
```

```html
<ui-tabs></ui-tabs>  <ui-splitter position="40">…</ui-splitter>  <ui-input label="Name"></ui-input>
```

## Components

Each has its own README with attributes, events, CSS properties and examples.

| Area | Component | Use it for |
| --- | --- | --- |
| Buttons | [`<ui-icon-button>`](src/icon-button/README.md) | Round icon button around a native `<a>`/`<button>` |
| | [`<ui-float-button>`](src/float-button/README.md) | Floating action button / speed dial |
| Forms | [`<ui-input>`](src/input/README.md) | Labelled text field with `formBind` validation |
| Navigation | [`<ui-tabs>`](src/tabs/README.md) | Accessible tab strip |
| | [`<ui-nav-bar>`](src/nav-bar/README.md) | Scrolling strip of link pills (pages or #anchors) |
| | [`<ui-bottom-nav>`](src/bottom-nav/README.md) | Mobile bottom navigation |
| Theme | [`<ui-theme-toggle>`](src/theme-toggle/README.md) | Light/dark icon button |
| | [`treeKeys`](src/tree/README.md) | Keyboard support for a `<details>` tree |
| Overlays | [`confirm` / `alert` / `panel` / `modal` / `busy`](src/dialog/README.md) | Native-`<dialog>` based dialogs, drawers, sheets |
| | [`snackbar`](src/snackbar/README.md) | Messages, actions, countdown-to-act |
| | [`undoable`](src/undoable/README.md) | Delete with a way back |
| | [`<ui-popover>`](src/popover/README.md) | Panel under a header button |
| | [overlay host, scroll lock](src/overlay-host/README.md) | Building blocks for custom modals |
| Layout | [`<ui-splitter>`](src/splitter/README.md) | Resizable two-pane layout (+ collapse, scroll-sync buttons) |
| | [`linkScroll()`](src/scroll-link/README.md) | Keeps two scrolling elements at the same place (proportional or your own mapping) |
| Feedback | [`<ui-pull-refresh>`](src/pull-refresh/README.md) | Pull-to-refresh on touch |
| | [`<ui-reading-progress>`](src/reading-progress/README.md) | Reading progress bar |
| Design | [tokens and base styles](src/styles/README.md) | Colours, spacing, type, helper classes |
| | [`theme`](src/theme/README.md) | Light / dark / system switching |
| | [`icons`](src/icons/README.md) | Inline SVG icon set, extensible |
| | [`media`](src/media/README.md) | Media queries as signals |

## Import options

| Import | Gives you |
| --- | --- |
| `@std-ui-kit/components` | Everything; registers all elements |
| `@std-ui-kit/components/<name>` | One component (`dialog`, `snackbar`, `tabs`, `splitter`, `theme`, ...); registers only its elements |
| `@std-ui-kit/components/tokens.css`, `base.css` | The stylesheets |

## Conventions

- **Prefix.** Elements are `ui-*`, CSS variables `--ui-*`, events `ui-*` (or the native-style `value-change`,
  `is-open-change`). Your own app keeps its own prefix.
- **Light DOM first.** Components that wrap native controls render in light DOM so forms, links and your CSS work
  as usual; each README says which.
- **Signals for state.** Attributes are mirrored by signals (`el.open.get()`, `el.open.set(true)`), so templates update
  automatically.
- **Accessible by default.** Roles, keyboard support and labels are built in. Every visible-to-screen-reader text can
  be replaced (`label`, `label-open`, `dismissLabel`, `closeLabel`...) for translation.
- **Theming** is only CSS custom properties: see [styles](src/styles/README.md).
- **Browser support:** a current evergreen browser (`light-dark()`, `popover`, `@layer`, `<dialog>`).

## Try it

The std-ui demo app has a **components** page with every component live next to its source: `npm run demo` from the repo root, then open `/components`.

## Develop

```sh
npm test -w @std-ui-kit/components       # vitest (jsdom)
npm run build -w @std-ui-kit/components  # tsc + copy css to dist
```