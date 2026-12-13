import { beforeEach, describe, expect, it } from 'vitest';
import { installMatchMedia } from '../testing/match-media.js';

beforeEach(() => {
	localStorage.clear();
	installMatchMedia();
});

describe('<ui-theme-toggle>', () => {
	it('shows the icon of the applied theme and flips it on click', async () => {
		await import('./theme-toggle.js');
		const { initTheme, setTheme, theme } = await import('../theme/theme.js');
		initTheme();
		setTheme('light');
		const el = document.createElement('ui-theme-toggle');
		el.setAttribute('label', 'Theme');
		document.body.append(el);
		await el.updateComplete;
		const button = el.querySelector('button')!;
		expect(button.getAttribute('aria-label')).toBe('Theme (light)');
		button.click();
		await el.updateComplete;
		expect(theme.get()).toBe('dark');
		expect(el.querySelector('button')!.getAttribute('aria-label')).toBe('Theme (dark)');
		el.remove();
	});
});