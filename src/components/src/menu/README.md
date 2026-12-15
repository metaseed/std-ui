# `<ui-menu>`

A vertical list of links and actions: a side/navigation menu (`mode="nav"`) or an action menu (`mode="menu"`). For a popup
action menu use [`<ui-dropdown>`](../dropdown/README.md), which wraps this element and adds the open and close behaviour.

```ts
const menu = document.querySelector('ui-menu')!;
menu.items = [
  { href: '/home', label: 'Home', icon: 'home' },
  { type: 'divider' },
  { type: 'group', label: 'Account' },
  { id: 'more', label: 'Export as', children: [{ id: 'pdf', label: 'PDF' }, { id: 'md', label: 'Markdown' }] },
  { id: 'out', label: 'Sign out', icon: 'logout', danger: true, go: () => signOut() },
];  // or a signal: menu.items = computed(() => ...)
menu.current = computed(() => router.location.get().pathname);   // or a plain string
menu.addEventListener('ui-select', (e) => console.log(e.detail.item.id));
```

In a template: `t`<ui-menu .items=${items} .current=${path}></ui-menu>``. A property binding passes the plain value, so a
signal bound this way is read when the surrounding template renders; the template re-renders when that signal changes.

## A fuller example

A component that owns its menu as data: the list is a `computed`, so the checkbox row, the disabled state and the
submenu follow the component's own signals, and one `ui-select` listener handles every row.

```ts
@tag('doc-toolbar')
class DocToolbar extends UIElement {
  readonly #wrap = state(true);
  readonly #canShare = state(false);
  readonly #last = state('');

  readonly #items = computed((): readonly MenuItem[] => [
    { id: 'new', label: 'New file', icon: 'file', go: () => this.#create() },
    { id: 'export', label: 'Export as', children: [{ id: 'pdf', label: 'PDF' }, { id: 'md', label: 'Markdown' }] },
    { type: 'divider' },
    { type: 'group', label: 'View' },
    { id: 'wrap', label: 'Word wrap', checked: this.#wrap.get(), go: () => this.#wrap.update((v) => !v) },
    { id: 'share', label: 'Share', disabled: !this.#canShare.get() },
    { type: 'divider' },
    { id: 'delete', label: 'Delete', icon: 'trash', danger: true },
  ]);

  protected override template() {
    return () => t`
      <ui-menu mode="menu" label="File actions" .items=${this.#items}
        @ui-select=${(e: CustomEvent<MenuSelectDetail>) => this.#last.set(e.detail.item.id ?? '')}></ui-menu>
      <p>Last: ${this.#last.get()}, wrap ${this.#wrap.get() ? 'on' : 'off'}</p>`;
  }
}
```

To show the same list as a popup under a button, wrap it in [`<ui-dropdown>`](../dropdown/README.md) instead:
`<ui-dropdown .items=${this.#items}><button slot="trigger">Actions</button></ui-dropdown>`. It takes the same `items`
and re-emits `ui-select`. A live version of both is in the demo app (components page, "Menu").

## Members

| Member | Description |
| --- | --- |
| `items` | `MenuItem[]` or a signal of one (the menu follows it): an entry, `{ type: 'divider' }` or `{ type: 'group', label }`. |
| `mode` (attribute) | `nav` (default): `<nav>` landmark, `aria-current="page"` on the current link. `menu`: `role="menu"` with `menuitem` / `menuitemcheckbox`. |
| `label` (attribute) | Accessible name. |
| `current` | Optional current path: a string or a signal of one. Default `location.pathname`. Only used in `nav` mode. A `#hash` link matches exactly, other links match their path and sub-paths (`isActive`). |
| `focusFirst(last?)` | Focus the first (or last) enabled row, e.g. when a popup opens. |
| `ui-select` event | Bubbles, composed; `detail.item` is the chosen entry. Fired after the item's `go()`. Not fired for submenu parents or disabled items. |

## Entries

| Field | Description |
| --- | --- |
| `label` | Text of the row (required). |
| `id` | Key passed back in `ui-select`; also keeps a submenu's open state when the list is rebuilt. |
| `icon` | Name of a registered icon (`registerIcons`). |
| `href` | Renders an `<a>`; without it the row is a `<button>`. |
| `disabled` | Dimmed, skipped by the keys, does nothing. |
| `danger` | Destructive action, shown in the error colour. |
| `checked` | Makes it a checkbox item (`menuitemcheckbox` in `menu` mode) and shows a check mark when `true`. The menu does not toggle it: update the entry, e.g. from `go()` with a `computed` list. |
| `go()` | Called when the entry is chosen, before `ui-select`. |
| `children` | Makes it a submenu (see below). |
| `open` | A submenu that starts expanded. Later toggles by the user are kept. |

## Submenus

Submenus expand inline, as an indented accordion, in both modes. Choosing the parent toggles it (`aria-expanded`) and does
not fire `ui-select`. They nest to any depth. Give a submenu an `id` so it stays open when the list is rebuilt.

## Keys

| Key | Effect |
| --- | --- |
| Up, Down | Previous / next enabled row (wraps). |
| Home, End | First / last enabled row. |
| Right | On a closed submenu: open it and move into it. On an open one: move to its first row. |
| Left | On an open submenu: close it. On a nested row: move to the parent row. |
| A letter | Type-ahead: the next row starting with the typed text (a repeated letter cycles). |

Enter and Space activate the focused row (it is a native link or button).

Shadow DOM, styled through the `--ui-*` tokens (`--ui-primary`, `--ui-divider`, `--ui-surface-2`, `--ui-error`, `--ui-focus`).
