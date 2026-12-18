// `<ui-tabs>` (tab strip) and `treeKeys` (keyboard support for a tree of nested <details>).
import { state, t, tag, UIElement } from '@std-ui-kit/core';
import { treeKeys } from '@std-ui-kit/components/tree';
import '@std-ui-kit/components/tabs';

const TABS = [
	{ id: 'one', label: 'One' },
	{ id: 'two', label: 'Two' },
	{ id: 'three', label: 'Three' },
];

@tag('demo-components-navigation-section')
export class DemoComponentsNavigationSection extends UIElement {
	readonly #tab = state('one');

	protected override connect(): void {
		queueMicrotask(() => {
			const tree = this.querySelector<HTMLElement>('ul.tree');
			if (tree) this.onDisconnect(treeKeys(tree));
		});
	}

	protected override template() {
		return () => t`
			<section class="ui-root" id="navigation">
				<h2>Tabs and tree</h2>
				<ui-tabs id="demo-tabs" .tabs=${TABS} @ui-tab-change=${(e: CustomEvent<string>) => this.#tab.set(e.detail)}></ui-tabs>
				<p role="tabpanel" aria-labelledby=${`demo-tabs-tab-${this.#tab.get()}`}>Panel: ${this.#tab.get()}</p>
				<ul class="tree" role="tree" aria-label="Tree">
					<li role="none">
						<details open>
							<summary role="treeitem">Workspace</summary>
							<ul role="group">
								<li role="none"><a role="treeitem" href="#navigation" aria-current="page">Current item</a></li>
								<li role="none">
									<details>
										<summary role="treeitem">Nested</summary>
										<ul role="group"><li role="none"><a role="treeitem" href="#navigation">Leaf</a></li></ul>
									</details>
								</li>
							</ul>
						</details>
					</li>
				</ul>
				<p class="hint">Focus a row and use the arrow keys, Home, End.</p>
			</section>`;
	}
}