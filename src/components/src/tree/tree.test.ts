import { describe, expect, it } from 'vitest';
import { treeKeys, visibleRows } from './tree.js';

const key = (el: Element, k: string) => el.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }));

describe('treeKeys', () => {
	function make() {
		const root = document.createElement('ul');
		root.innerHTML = `
			<li><details open><summary id="a">A</summary><ul>
				<li><a role="treeitem" id="a1" href="#1">A1</a></li>
				<li><details><summary id="b">B</summary><ul><li><a role="treeitem" id="b1" href="#2">B1</a></li></ul></details></li>
			</ul></details></li>
			<li><a role="treeitem" id="c" href="#3">C</a></li>`;
		document.body.append(root);
		const off = treeKeys(root);
		const focus = (id: string) => root.querySelector<HTMLElement>(`#${id}`)!;
		return { root, off, focus };
	}

	it('lists only rows that are reachable', () => {
		const { root } = make();
		expect(visibleRows(root).map((r) => r.id)).toEqual(['a', 'a1', 'b', 'c']);
		root.remove();
	});

	it('moves with Down/Up, opens with Right and closes with Left', () => {
		const { root, focus } = make();
		focus('a').focus();
		key(focus('a'), 'ArrowDown');
		expect(document.activeElement?.id).toBe('a1');
		key(focus('a1'), 'ArrowDown');
		expect(document.activeElement?.id).toBe('b');
		key(focus('b'), 'ArrowRight'); // opens B
		expect((focus('b').parentElement as HTMLDetailsElement).open).toBe(true);
		key(focus('b'), 'ArrowRight'); // already open: into the first child
		expect(document.activeElement?.id).toBe('b1');
		key(focus('b1'), 'ArrowLeft'); // leaf: to its parent row
		expect(document.activeElement?.id).toBe('b');
		key(focus('b'), 'ArrowLeft'); // open node: closes
		expect((focus('b').parentElement as HTMLDetailsElement).open).toBe(false);
		key(focus('b'), 'End');
		expect(document.activeElement?.id).toBe('c');
		root.remove();
	});
});
