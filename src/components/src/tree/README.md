# tree (`treeKeys`)

Keyboard support for a tree of nested `<details>`. The markup and look are plain HTML and CSS (`base.css`); this adds
the standard tree keys.

```html
<ul class="tree" role="tree">
	<li role="none">
		<details>
			<summary role="treeitem">Folder</summary>
			<ul role="group"><li role="none"><a role="treeitem" href="/items/2">Leaf</a></li></ul>
		</details>
	</li>
</ul>
```

```ts
import { treeKeys } from '@std-ui-kit/components/tree';

const stop = treeKeys(document.querySelector('ul.tree')!);   // returns a function that removes the listener
```

| Key | Action |
| --- | --- |
| Down / Up | Next / previous visible row |
| Home / End | First / last visible row |
| Right | Open a closed node; on an open node, move to its first child |
| Left | Close an open node; otherwise move to the parent |
| Enter / Space | Toggle (native) |

`visibleRows(root)` returns the rows the user can reach now (not inside a closed node). Mark the current page with
`aria-current="page"` for the highlight.