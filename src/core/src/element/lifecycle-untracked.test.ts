import { describe, expect, it } from 'vitest';
import { tag, UIElement } from './ui-element.js';
import { state } from '../reactive/index.js';
import { t } from './template/tag-funcs/html/index.js';

// A child inserted while a parent renders must not subscribe the parent to what its lifecycle hooks read.
describe('lifecycle hooks are untracked', () => {
	const inner = state(0);

	@tag('el-untracked-child')
	class Child extends UIElement {
		connectReads = 0;
		protected override connect(): void {
			this.connectReads = inner.get();
			this.onDisconnect(() => { inner.get(); });
		}
		protected override disconnect(): void { inner.get(); }
	}

	@tag('el-untracked-parent')
	class Parent extends UIElement {
		renders = 0;
		protected override template() {
			return () => { this.renders++; return t`<el-untracked-child></el-untracked-child>`; };
		}
	}

	it('does not re-render the parent when a signal read in the child connect() changes', async () => {
		const parent = document.createElement('el-untracked-parent') as Parent;
		document.body.append(parent);
		expect(parent.renders).toBe(1);
		expect((parent.firstElementChild as Child).connectReads).toBe(0);
		inner.set(1);
		await Promise.resolve();
		await Promise.resolve();
		expect(parent.renders).toBe(1);
		parent.remove();
	});
});