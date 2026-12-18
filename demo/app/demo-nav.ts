import { computed, css, t, tag, UIElement } from '@std-ui-kit/core';
import '@std-ui-kit/components/nav-bar';
import type { UiNavBar } from '@std-ui-kit/components/nav-bar';
import { PAGES, pageOf } from './pages.js';
import { routerOf } from './router-of.js';

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Sticky top bar: the demo pages, then the current page's section anchors (two `<ui-nav-bar>`s). */
@tag('demo-nav')
export class DemoNav extends UIElement {
	static override shadowRootOptions = { mode: 'open' } as const;

	static override styles = css`
		:host {
			position: sticky; top: 0; z-index: 10; display: block;
			background: var(--std-sys-color-surface-container);
			border-bottom: 1px solid var(--std-sys-color-outline-variant);
		}
		[hidden] { display: none !important; }
		.row { display: flex; align-items: center; gap: 0.25rem; padding: 0.5rem 1.5rem; overflow-x: auto; white-space: nowrap; scrollbar-width: none; }
		ui-nav-bar { flex: none; width: auto; }
		.sep { flex: none; width: 1px; height: 1.25rem; margin: 0 0.5rem; background: var(--std-sys-color-outline-variant); }
		.label { flex: none; padding: 0 0.5rem; font: 400 0.75rem/1 var(--ui-font, sans-serif); letter-spacing: 0.04em; text-transform: uppercase; color: var(--std-sys-color-outline); }
	`;

	protected override firstUpdated(): void {
		const pages = this.shadowRoot!.querySelector<UiNavBar>('#pages')!;
		const sections = this.shadowRoot!.querySelector<UiNavBar>('#sections')!;
		const location$ = () => routerOf(this).location;
		const page = computed(() => pageOf(location$().get().pathname));
		pages.items.set(PAGES.map((p) => ({ href: BASE + p.path, label: p.label })));
		pages.current = computed(() => { const p = page.get(); return p ? BASE + p.path : undefined; });
		sections.current = computed(() => location$().get().hash);
		this.effect(() => {
			sections.items.set((page.get()?.sections ?? []).map(([id, label]) => ({ href: `#${id}`, label })));
		});
	}

	protected override template() {
		return () => {
			const hidden = pageOf(routerOf(this).location.get().pathname)?.sections.length ? null : '';
			return t`<div class="row">
				<ui-nav-bar id="pages" label="Demos"></ui-nav-bar>
				<span class="sep" hidden=${hidden}></span><span class="label" hidden=${hidden}>On this page</span>
				<ui-nav-bar id="sections" label="Sections" hidden=${hidden}></ui-nav-bar>
			</div>`;
		};
	}
}