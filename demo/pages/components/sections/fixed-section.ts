// Components that pin themselves to the viewport are added on demand here, so they do not cover the rest of the page.
import { state, t, tag, UIElement } from '@std-ui-kit/core';
import '@std-ui-kit/components/float-button';
import '@std-ui-kit/components/reading-progress';
import '@std-ui-kit/components/bottom-nav';
import type { UiBottomNav } from '@std-ui-kit/components/bottom-nav';

@tag('demo-components-fixed-section')
export class DemoComponentsFixedSection extends UIElement {
	readonly #shown = state<ReadonlySet<string>>(new Set());
	readonly #els = new Map<string, HTMLElement>();

	protected override disconnect(): void {
		for (const el of this.#els.values()) el.remove();
		this.#els.clear();
	}

	#toggle(name: string, make: () => HTMLElement): void {
		const el = this.#els.get(name);
		if (el) {
			el.remove();
			this.#els.delete(name);
		} else {
			const created = make();
			this.#els.set(name, created);
			document.body.append(created);
		}
		this.#shown.set(new Set(this.#els.keys()));
	}

	#floatButton(): HTMLElement {
		const el = document.createElement('ui-float-button');
		el.className = 'ui-root';
		el.innerHTML = '<button type="button">Edit</button><button type="button">Share</button>';
		return el;
	}

	#bottomNav(): HTMLElement {
		const el = document.createElement('ui-bottom-nav') as UiBottomNav;
		el.items.set([{ href: '#fixed', label: 'Home', glyph: '⌂' }, { href: '#theme', label: 'Theme', glyph: '◐' }]);
		el.current = { get: () => '/' }; // the demo has no matching route: mark the first item
		return el;
	}

	protected override template() {
		const on = (name: string) => this.#shown.get().has(name);
		return () => t`
			<section class="ui-root" id="fixed">
				<h2>Fixed-position components</h2>
				<p>Toggle each one; it is added to the page and removed again.</p>
				<p>
					<button type="button" aria-pressed=${String(on('float'))} @click=${() => this.#toggle('float', () => this.#floatButton())}>ui-float-button</button>
					<button type="button" aria-pressed=${String(on('progress'))} @click=${() => this.#toggle('progress', () => document.createElement('ui-reading-progress'))}>ui-reading-progress</button>
					<button type="button" aria-pressed=${String(on('nav'))} @click=${() => this.#toggle('nav', () => this.#bottomNav())}>ui-bottom-nav</button>
				</p>
				<p class="hint">Also available: <code>&lt;ui-pull-refresh&gt;</code> (touch devices only).</p>
			</section>`;
	}
}