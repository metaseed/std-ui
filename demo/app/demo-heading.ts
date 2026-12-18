import { css, t, tag, UIElement } from '@std-ui-kit/core';
import '@std-ui-kit/components/theme-toggle';
import { pageOf } from './pages.js';
import { routerOf } from './router-of.js';

/** Heading of the current demo page, with the theme toggle. */
@tag('demo-heading')
export class DemoHeading extends UIElement {
	static override styles = css`
		.demo-app-bar {
			position: relative;
			background: var(--std-sys-color-surface-container);
			box-shadow: var(--std-elevation-1);
			padding: 1.25rem 1.5rem 1rem;
		}

		.demo-app-bar ui-theme-toggle button { position: absolute; top: 0.75rem; right: 1rem; }

		.demo-app-bar h1 {
			margin: 0 0 0.25rem;
			font-size: 1.75rem;
			font-weight: 400;
			letter-spacing: 0;
			color: var(--std-sys-color-on-surface);
		}

		.demo-app-bar .lead {
			margin: 0;
			max-width: 52rem;
			font-size: 0.95rem;
			color: var(--std-sys-color-on-surface-variant);
		}
	`;

	protected override template() {
		return () => {
			const page = pageOf(routerOf(this).location.get().pathname);
			return t`<header class="demo-app-bar"><ui-theme-toggle label="Change theme"></ui-theme-toggle><h1>${page?.heading ?? 'std-ui'}</h1><p class="lead">${page?.lead ?? ''}</p></header>`;
		};
	}
}