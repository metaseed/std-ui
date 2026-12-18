// `<ui-theme-toggle>`: an icon button that flips between light and dark (see `theme`). Shows the sun while the light
// theme is applied and the moon while the dark one is. Needs `base.css` inside `.ui-root`, and `initTheme()` at startup.
//
//   <ui-theme-toggle label="Change theme"></ui-theme-toggle>
import { attribute, css, state, t, tag, UIElement, unsafeHtml } from '@std-ui-kit/core';
import { svgIcon } from '../icons/icons.js';
import { theme, toggleTheme } from '../theme/theme.js';

@tag('ui-theme-toggle')
export class UiThemeToggle extends UIElement {
	static override styles = css`:host { display: contents; }`;

	/** Accessible name; the applied theme is appended, e.g. "Change theme (dark)". */
	@attribute() readonly label = state('Change theme');

	protected override template() {
		return () => {
			const applied = theme.get();
			const name = `${this.label.get()} (${applied})`;
			return t`<button type="button" class="icon" aria-label=${name} title=${name} @click=${toggleTheme}>${unsafeHtml(svgIcon(applied === 'dark' ? 'moon' : 'sun'))}</button>`;
		};
	}
}

declare global {
	interface HTMLElementTagNameMap {
		'ui-theme-toggle': UiThemeToggle;
	}
}