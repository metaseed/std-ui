// Theme: `setTheme` / `theme` / `themeChoice` from `@std-ui-kit/components/theme`, and the design tokens they switch.
// Every colour is a `light-dark()` pair, so flipping `data-theme` on <html> restyles everything at once.
import { t, tag, UIElement } from '@std-ui-kit/core';
import { setTheme, theme, themeChoice, toggleTheme } from '@std-ui-kit/components/theme';

const SWATCHES = ['primary', 'accent', 'surface', 'surface-2', 'on-surface', 'on-surface-muted', 'outline', 'divider', 'error', 'warning'];

@tag('demo-components-theme-section')
export class DemoComponentsThemeSection extends UIElement {
	protected override template() {
		return () => t`
			<section class="ui-root" id="theme">
				<h2>Theme and tokens</h2>
				<p>Applied: <strong>${theme.get()}</strong> (choice: ${themeChoice.get()}).</p>
				<p>
					<button type="button" @click=${() => setTheme('light')}>Light</button>
					<button type="button" @click=${() => setTheme('dark')}>Dark</button>
					<button type="button" @click=${() => setTheme('system')}>System</button>
					<button type="button" class="text" @click=${toggleTheme}>Toggle</button>
				</p>
				<div style="display: flex; flex-wrap: wrap; gap: var(--ui-space-2)">
					${SWATCHES.map((name) => t`<span class="chip"><i style=${`display: inline-block; width: 1em; height: 1em; margin-inline-end: 0.4em; border-radius: 50%; border: 1px solid var(--ui-outline); background: var(--ui-${name})`}></i>--ui-${name}</span>`)}
				</div>
			</section>`;
	}
}